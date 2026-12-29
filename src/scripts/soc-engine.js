// Evaluates the 14 Wazuh rules of the demo the way wazuh-analysisd does. tests/soc-demo.spec.ts compares both.

/**
 * @typedef {{ field: string, pattern: string, negate?: boolean }} Condition
 * @typedef {{ id: number, level: number, parent: string, conditions: Condition[], description: string, mitre: string[], groups: string[], xml: string }} Rule
 * @typedef {{ source: string, field?: string, pattern?: string, words?: string[] }} Parent
 * @typedef {{ source: string, fields: Record<string, string> }} Event
 * @typedef {{ field: string, pattern: string, negate: boolean, ok: boolean, value: string, marks: [number, number][] }} Check
 * @typedef {{ rule: Rule, checks: Check[], ok: boolean }} Attempt
 */

/** Values as they arrive in the rules: Wazuh keeps XML entities and doubles backslashes. The web log is taken as it is. */
const ENCODED = /** @type {Record<string, string>} */ ({ '\\': '\\\\', '"': '\\"', '&': '&amp;', '<': '&lt;', '>': '&gt;', '\t': '\\t' });

/** @param {string} value @param {boolean} raw */
function encode(value, raw) {
  let text = '';
  /** Position in the original value for every position in the encoded one. @type {number[]} */
  const origin = [];
  for (let i = 0; i < value.length; i++) {
    const part = raw ? value[i] : (ENCODED[value[i]] ?? value[i]);
    for (let k = 0; k < part.length; k++) origin.push(i);
    text += part;
  }
  origin.push(value.length);
  return { text, origin };
}

/** Address and query are two columns of the web log; a further space starts the next column. @param {string} url */
const logged = (url) => url.split(/\s/, 2).join(' ');

/** @type {Map<string, RegExp>} */
const compiled = new Map();

/** PCRE2 pattern of a rule as a JavaScript expression. @param {string} pattern */
function expression(pattern) {
  let regex = compiled.get(pattern);
  if (!regex) {
    // \s covers more characters in JavaScript, for example the no-break space.
    const source = pattern.replace('(?i)', '').replace(/\\(.)/g, (pair, c) => (c === 's' ? '[ \\t-\\r]' : pair));
    regex = new RegExp(source, pattern.includes('(?i)') ? 'id' : 'd');
    compiled.set(pattern, regex);
  }
  return regex;
}

/** The event number is part of the source and not editable. @type {Record<string, string>} */
const EVENT_ID = { sysmon1: '1', sysmon11: '11', sysmon13: '13', security4663: '4663', mssql18456: '18456' };

/** @param {Event} event @param {string} field */
const valueOf = (event, field) => (field === 'win.system.eventID' ? (EVENT_ID[event.source] ?? '') : (event.fields[field] ?? ''));

/** @param {Event} event @param {Condition} condition @returns {Check} */
function check(event, { field, pattern, negate = false }) {
  const value = valueOf(event, field);
  const { text, origin } = encode(value, event.source === 'iis');
  const match = value ? expression(pattern).exec(event.source === 'iis' ? logged(text) : text) : null;
  /** @type {[number, number][]} */
  let marks = [];
  if (match?.indices) {
    // A pattern made of lookaheads matches nothing itself; its groups show what was found.
    const found = match[0] ? [match.indices[0]] : match.indices.slice(1).filter(Boolean);
    marks = found
      .map(([start, end]) => /** @type {[number, number]} */ ([origin[start], end > start ? origin[end - 1] + 1 : origin[end]]))
      .filter(([start, end]) => end > start)
      .sort((a, b) => a[0] - b[0]);
  }
  // Wazuh skips a rule if a field is missing, even if the condition is negated, and it drops empty fields.
  return { field, pattern, negate, ok: !!value && (negate ? !match : !!match), value, marks };
}

/** Whether an event gets as far as the stock rule that a rule depends on. @param {Parent | undefined} parent @param {Event} event */
function reaches(parent, event) {
  if (!parent || parent.source !== event.source) return false;
  if (!parent.field) return true;
  const value = valueOf(event, parent.field);
  if (parent.words) return parent.words.some((word) => logged(value).toLowerCase().includes(word));
  return expression(parent.pattern ?? '').test(encode(value, false).text);
}

/**
 * The first matching rule wins; higher levels are tried first, equal levels in the order of the file.
 * @param {{ parents: Record<string, Parent> }} data @param {Rule[]} rules @param {Event} event
 * @returns {{ fired?: Attempt, closest?: Attempt, attempts: Attempt[] }} attempts: every rule the event got to
 */
export function evaluate(data, rules, event) {
  const attempts = [...rules]
    .sort((a, b) => b.level - a.level)
    .filter((rule) => reaches(data.parents[rule.parent], event))
    .map((rule) => {
      const checks = rule.conditions.map((c) => check(event, c));
      return { rule, checks, ok: checks.every((c) => c.ok) };
    });
  const fired = attempts.find((a) => a.ok);
  if (fired) return { fired, attempts };
  // An exception that does not apply is no sign of a match.
  const hits = (/** @type {Attempt} */ a) => a.checks.filter((c) => c.ok && !c.negate && c.field !== 'win.system.eventID').length;
  const closest = attempts.filter(hits).sort((a, b) => hits(b) - hits(a))[0];
  return { closest, attempts };
}

/** Fills in the values of an event; without brackets around the name Wazuh leaves the text alone. @param {Rule} rule @param {Event} event */
export const describe = (rule, event) => rule.description.replace(/\$\(([\w.]+)\)/g, (_, field) => valueOf(event, field)).replace(/^Healthcare - /, '');

/** Wazuh's own classes. @param {number} level @returns {'critical' | 'high' | 'medium'} */
export const severity = (level) => (level >= 15 ? 'critical' : level >= 12 ? 'high' : 'medium');
