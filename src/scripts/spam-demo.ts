// The conversation on the spam demo page. Nothing typed here leaves the page.
import type { createModel } from './spam-model.js';
import metaUrl from '../assets/spam/spam-model.json?url';
import weightsUrl from '../assets/spam/spam-weights.bin?url';

type Answer = ReturnType<ReturnType<typeof createModel>['classify']>;
type Result = NonNullable<Answer>;
type Model = { classify: (text: string) => Promise<Answer> };

const chat = document.querySelector<HTMLElement>('[data-chat]')!;
const thread = chat.querySelector<HTMLElement>('[data-thread]')!;
const form = chat.querySelector('form')!;
const input = form.querySelector('textarea')!;
const template = chat.querySelector('template')!;
const text = JSON.parse(chat.dataset.labels!) as Record<'spam' | 'ham' | 'score' | 'towards' | 'away' | 'unknown' | 'empty' | 'unreadable' | 'failed', string>;
const number = new Intl.NumberFormat(document.documentElement.lang, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const PATIENCE = 20_000; // milliseconds until a silent thread counts as failed
const KEEP = 8; // messages that stay in the conversation

/** Starts the network in its own thread. */
async function start(meta: unknown, weights: ArrayBuffer): Promise<Model> {
  const worker = new Worker(new URL('./spam-worker.ts', import.meta.url), { type: 'module' });
  const ask = (message: object, transfer: Transferable[] = []) => {
    let timer = 0;
    return new Promise<Answer>((resolve, reject) => {
      timer = window.setTimeout(() => reject(new Error('No answer')), PATIENCE);
      worker.onmessage = ({ data }) => (data.error ? reject(new Error(data.error)) : resolve(data.result));
      worker.onerror = (event) => reject(new Error(event.message));
      worker.onmessageerror = () => reject(new Error('Unreadable answer'));
      worker.postMessage(message, transfer);
    })
      .catch((error) => {
        worker.terminate();
        loading = undefined; // The next message starts a new one.
        throw error;
      })
      .finally(() => clearTimeout(timer));
  };
  await ask({ meta, weights }, [weights]);
  return { classify: (text) => ask({ text }) }; // Messages are checked one after the other, see enqueue.
}

let loading: Promise<Model> | undefined;
const load = () =>
  (loading ??= Promise.all([metaUrl, weightsUrl].map(async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url}: ${response.status}`);
    return response;
  }))
    .then(async ([meta, weights]) => start(await meta.json(), await weights.arrayBuffer()))
    .catch((error) => {
      loading = undefined; // The next message tries again.
      throw error;
    }));

/** The few words that matter most, per direction. */
const strongest = (r: Result, sign: 1 | -1) =>
  r.effects
    .filter((e) => e.known && e.effect * sign > 0.05)
    .sort((a, b) => (b.effect - a.effect) * sign)
    .slice(0, 4)
    .map((e) => e.token);

/** Marks those words where they stand in the message. */
function mark(bubble: HTMLElement, message: string, r: Result) {
  const kind = new Map([...strongest(r, 1).map((t) => [t, 'towards'] as const), ...strongest(r, -1).map((t) => [t, 'away'] as const)]);
  const nodes: (string | HTMLElement)[] = [];
  let end = 0;
  for (const span of r.spans) {
    const name = kind.get(span.token);
    if (!name) continue;
    const word = document.createElement('mark');
    word.className = name;
    word.textContent = message.slice(span.start, span.end);
    nodes.push(message.slice(end, span.start), word);
    end = span.end;
  }
  bubble.replaceChildren(...nodes, message.slice(end));
}

/** Words as they appear in the message, for people who cannot see the marks. */
const spoken = (bubble: HTMLElement, name: 'towards' | 'away') => {
  const words = new Set([...bubble.querySelectorAll(`.${name}`)].map((m) => m.textContent!.toLowerCase()));
  return words.size ? `${text[name]}: ${[...words].join(', ')}.` : '';
};

/** Text put back into the field after a failed download; a later failure may replace it, the visitor's own text never. */
let restored = '';

async function check(message: string, { note = '', scroll = true, restore = false } = {}) {
  const item = (template.content.cloneNode(true) as DocumentFragment).firstElementChild as HTMLElement;
  const part = (name: string) => item.querySelector<HTMLElement>(`[data-${name}]`)!;
  const bubble = part('bubble');
  bubble.textContent = message;

  const fail = (reason: string) => {
    part('verdict').textContent = reason;
    part('details').remove();
    item.classList.add('plain');
  };
  let failed = false;
  if (!message.trim()) {
    bubble.remove();
    fail(text.empty);
  } else {
    try {
      const r = await (await load()).classify(message);
      if (!r) {
        fail(text.unreadable);
      } else {
        mark(bubble, message, r);
        item.classList.add(r.spam ? 'spam' : 'ham');
        part('verdict').textContent = r.spam ? text.spam : text.ham;
        part('score').textContent = text.score.replace('{score}', number.format(r.score));
        part('needle').style.left = `${r.score * 100}%`;
        part('words').textContent = [spoken(bubble, 'towards'), spoken(bubble, 'away')].filter(Boolean).join(' ');
        const unknown = r.unknown / r.tokens >= 0.5 ? text.unknown.replace('{unknown}', `${r.unknown}`).replace('{total}', `${r.tokens}`) : '';
        part('note').textContent = [note, unknown].filter(Boolean).join(' ');
      }
    } catch {
      failed = true;
      fail(text.failed);
    }
  }

  thread.append(item); // Complete, so that it is read out once and as a whole.
  while (thread.children.length > KEEP) thread.firstElementChild!.remove();
  if (failed && restore && (!input.value || input.value === restored)) input.value = restored = message;
  // The message at the top if everything fits, otherwise the end, where the verdict is.
  thread.scrollTop = item.offsetHeight + 32 > thread.clientHeight ? thread.scrollHeight : item.offsetTop - thread.offsetTop - 16;
  const target = item.offsetHeight + 32 > window.innerHeight ? item.querySelector('.answer')! : item;
  if (scroll) target.scrollIntoView({ block: 'nearest' });
}

// One after the other, so that answers keep the order of the messages.
let queue = Promise.resolve();
let used = false;
const enqueue = (...args: Parameters<typeof check>) => {
  used = true;
  return (queue = queue.then(() => check(...args)));
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  void enqueue(input.value, { restore: true });
  input.value = '';
});

// Enter sends where there is a real keyboard; on a touch keyboard it starts a new line.
input.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229 || matchMedia('(pointer: coarse)').matches) return;
  event.preventDefault();
  form.requestSubmit();
});

const examples = chat.querySelectorAll<HTMLButtonElement>('[data-example]');
examples.forEach((button) => button.addEventListener('click', () => void enqueue(button.dataset.example!, { note: button.dataset.note })));

// The page opens with a worked example; if the download fails, nobody has asked for anything yet.
load()
  .then(() => {
    if (!used) void enqueue(examples[0].dataset.example!, { note: examples[0].dataset.note, scroll: false });
  })
  .catch(() => {});
