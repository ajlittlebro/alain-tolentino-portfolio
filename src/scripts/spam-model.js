// Runs the trained network (embedding, bidirectional LSTM, one sigmoid unit) without any library.
// The tokeniser follows text.py rule by rule.

const TOKEN =
  /([a-z0-9._%+-]+@[a-z0-9-]+\.[a-z0-9.-]+)|(https?:\/\/[^ \t\r\n]+|www\.[^ \t\r\n]+|[a-z0-9-]+\.(?:com|net|org|info|biz|co\.uk|de|me|tv)(?![a-z0-9])[^ \t\r\n]*)|([0-9]+(?:[.,:/-][0-9]+)*)|[a-zà-öø-ÿ]+(?:'[a-zà-öø-ÿ]+)*|[£$€!?]/g;

/** @param {string} text */
const clean = (text) => text.toLowerCase().replaceAll('\u2019', "'").replaceAll('&amp;', '&');

/** For each position in the cleaned text, where it came from ("&amp;" becomes shorter, "\u0130" longer). @param {string} text */
function origins(text) {
  /** @type {number[]} */
  const at = [];
  for (const m of text.matchAll(/&amp;|[^]/giu)) for (let i = clean(m[0]).length; i > 0; i--) at.push(m.index);
  return [...at, text.length];
}

/** Tokens with their position in the original text. @param {string} text @param {number} maxLen */
function matches(text, maxLen) {
  const out = [];
  const at = origins(text);
  for (const m of clean(text).matchAll(TOKEN)) {
    if (out.length === maxLen) break;
    out.push({ token: m[1] ? '<email>' : m[2] ? '<url>' : m[3] ? '<num>' : m[0], start: at[m.index], end: at[m.index + m[0].length] });
  }
  return out;
}

/** @param {string} text @param {number} maxLen */
export const tokenize = (text, maxLen) => matches(text, maxLen).map((m) => m.token);

/** IEEE 754 half precision to number. @param {number} h */
function half(h) {
  const exp = (h >> 10) & 31;
  const frac = h & 1023;
  const value = exp ? 2 ** (exp - 15) * (1 + frac / 1024) : 2 ** -14 * (frac / 1024);
  return h & 0x8000 ? -value : value;
}

/** @param {number} x */
const sigmoid = (x) => 1 / (1 + Math.exp(-x));

/**
 * @param {{ maxLen: number, units: number, embed: number, threshold: number, vocab: string[], shapes: number[][] }} meta
 * @param {ArrayBuffer} buffer half-precision weights, little endian, in the order of meta.shapes
 */
export function createModel(meta, buffer) {
  const { units, embed, maxLen } = meta;
  const view = new DataView(buffer);
  let offset = 0;
  const tensors = meta.shapes.map((shape) => {
    const t = new Float32Array(shape.reduce((a, b) => a * b, 1));
    for (let i = 0; i < t.length; i++, offset += 2) t[i] = half(view.getUint16(offset, true));
    return t;
  });
  if (offset !== buffer.byteLength) throw new Error('Weights do not match the description');
  const [embedding, fk, fr, fb, bk, br, bb, dense, bias] = tensors;
  const vocab = new Map(meta.vocab.map((word, i) => [word, i]));

  /** Bias plus embedding times kernel depends on the token only, so it is computed once per token. */
  const projection = (kernel, b) => {
    const cache = new Map();
    return (id) => {
      let z = cache.get(id);
      if (!z) {
        z = Float64Array.from(b);
        for (let i = 0; i < embed; i++) {
          const e = embedding[id * embed + i];
          for (let j = 0; j < 4 * units; j++) z[j] += e * kernel[i * 4 * units + j];
        }
        cache.set(id, z);
      }
      return z;
    };
  };
  const forwardInput = projection(fk, fb);
  const backwardInput = projection(bk, bb);

  /** Last hidden state of one LSTM direction. Gate order as in Keras: input, forget, cell, output. */
  const lstm = (ids, input, recurrent) => {
    const h = new Float64Array(units);
    const c = new Float64Array(units);
    const z = new Float64Array(4 * units);
    for (const id of ids) {
      z.set(input(id));
      for (let i = 0; i < units; i++) {
        for (let j = 0; j < 4 * units; j++) z[j] += h[i] * recurrent[i * 4 * units + j];
      }
      for (let u = 0; u < units; u++) {
        c[u] = sigmoid(z[units + u]) * c[u] + sigmoid(z[u]) * Math.tanh(z[2 * units + u]);
        h[u] = sigmoid(z[3 * units + u]) * Math.tanh(c[u]);
      }
    }
    return h;
  };

  /** Value before the sigmoid: differences stay visible when the score is close to 0 or 1. */
  const logit = (ids) => {
    const forward = lstm(ids, forwardInput, fr);
    const backward = lstm([...ids].reverse(), backwardInput, br);
    let s = bias[0];
    for (let u = 0; u < units; u++) s += forward[u] * dense[u] + backward[u] * dense[units + u];
    return s;
  };

  /**
   * Spam score of a text and, per distinct token, how much the logit drops when that token is left out.
   * @param {string} text
   */
  const classify = (text) => {
    const spans = matches(text, maxLen);
    const tokens = spans.map((s) => s.token);
    if (!tokens.length) return null;
    const ids = tokens.map((t) => vocab.get(t) ?? 1);
    const full = logit(ids);
    const score = sigmoid(full);
    const effects = [...new Set(tokens)].map((token) => ({
      token,
      known: vocab.has(token),
      effect: full - logit(ids.filter((_, i) => tokens[i] !== token)),
    }));
    return {
      score,
      spam: score >= meta.threshold,
      tokens: tokens.length,
      unknown: ids.filter((i) => i === 1).length,
      effects,
      spans,
    };
  };

  return { score: (text) => sigmoid(logit(tokenize(text, maxLen).map((t) => vocab.get(t) ?? 1))), classify };
}
