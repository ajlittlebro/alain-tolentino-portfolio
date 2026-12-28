// The console on the SOC demo page. Everything is evaluated here; nothing is sent.
import data from '../assets/soc/soc.json';
import { describe, evaluate, severity } from './soc-engine.js';

type Event = { id: string; source: string; fields: Record<string, string> };
type Attempt = NonNullable<ReturnType<typeof evaluate>['fired']>;
type Check = Attempt['checks'][number];

const app = document.querySelector<HTMLElement>('[data-console]')!;
const $ = <T extends HTMLElement>(name: string) => app.querySelector<T>(`[data-${name}]`)!;
const t = JSON.parse(app.dataset.labels!);
const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, key) => `${values[key] ?? ''}`);

const events: Event[] = data.events.map((e) => ({ id: e.id, source: e.source, fields: { ...(e.fields as unknown as Record<string, string>) } }));
const buttons = [...app.querySelectorAll<HTMLButtonElement>('[data-event]')];
let current = events[0];
let corrected = true;

const run = (event: Event) => evaluate(data as never, (corrected ? data.rules : data.original) as never, event);

function el(tag: string, className = '', ...children: (string | Node)[]) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

/** A value with the matching parts marked. */
function marked(check: Check) {
  const nodes: (string | Node)[] = [];
  let end = 0;
  for (const [from, to] of check.marks) {
    if (from < end) continue;
    nodes.push(check.value.slice(end, from), el('mark', '', check.value.slice(from, to)));
    end = to;
  }
  return [...nodes, check.value.slice(end)];
}

const short = (field: string) => field.replace(/^win\.(eventdata|system)\./, '');

/** One line per condition: field, value with the match, expression, result. */
function evidence(attempt: Attempt) {
  return el(
    'ul',
    'evidence',
    ...attempt.checks.map((c) => {
      const state = c.negate && c.value ? (c.ok ? t.condition.exception : t.condition.exceptionUnmet) : c.ok ? t.condition.met : t.condition.unmet;
      return el(
        'li',
        c.ok ? 'met' : 'unmet',
        el('p', 'state', el('b', '', short(c.field)), ` ${state}`),
        el('p', 'value', ...(c.value ? marked(c) : [t.condition.empty])),
        el('p', 'pattern', c.pattern),
      );
    }),
  );
}

function showVerdict() {
  const { fired, closest } = run(current);
  const verdict = $('verdict');
  const chain = $('chain');
  if (fired) {
    const { rule } = fired;
    const level = severity(rule.level);
    const text = describe(rule, current);
    verdict.replaceChildren(
      el('h2', '', fill(t.verdict.fires, { id: rule.id })),
      el('p', `severity ${level}`, fill(t.verdict.level, { level: rule.level, severity: t.verdict[level] })),
      el('p', 'about', t.names[rule.id]),
      evidence(fired),
      el('p', 'base', fill(t.condition.parent, { id: rule.parent })),
    );
    const step = (name: string, ...content: (string | Node)[]) => el('li', '', el('b', '', name), el('div', '', ...content));
    const program = current.source === 'sysmon1' ? current.fields['win.eventdata.image'].split('\\').pop()! : '';
    const facts: [string, string][] = [
      [t.chain.caseTitle, text],
      [t.chain.severity, t.verdict[level]],
      [t.chain.tags, [...rule.mitre, ...rule.groups].join(', ')],
    ];
    const list = el('dl', '', ...facts.map(([term, value]) => el('div', '', el('dt', '', term), el('dd', '', value))));
    chain.replaceChildren(
      el(
        'ol',
        '',
        step('Wazuh', fill(t.chain.wazuh, { id: rule.id, level: rule.level })),
        step('Shuffle', t.chain.shuffle),
        step('VirusTotal', program ? fill(t.chain.file, { file: program }) : t.chain.noFile),
        step('TheHive', t.chain.thehive, list),
      ),
    );
  } else {
    verdict.replaceChildren(el('h2', '', t.verdict.none));
    if (!corrected) verdict.append(el('p', 'about', t.verdict.original));
    else if (closest) verdict.append(el('p', 'about', fill(t.verdict.closest, { id: closest.rule.id, name: t.names[closest.rule.id] })), evidence(closest));
    else verdict.append(el('p', 'about', t.verdict.nothingClose));
    chain.replaceChildren(el('p', '', t.chain.none));
  }
  verdict.classList.toggle('quiet', !fired);
  return fired ? `${fill(t.verdict.fires, { id: fired.rule.id })}. ${t.names[fired.rule.id]}` : t.verdict.none;
}

const name = (event: Event) => buttons[events.indexOf(event)].querySelector('span')!.textContent;

function showList() {
  let hits = 0;
  events.forEach((event, i) => {
    const { fired } = run(event);
    if (fired) hits++;
    const tag = buttons[i].querySelector<HTMLElement>('[data-tag]')!;
    tag.className = fired ? `tag ${severity(fired.rule.level)}` : 'tag';
    tag.textContent = fired ? `${fired.rule.id}` : '–';
    buttons[i].querySelector('[data-spoken]')!.textContent = fired
      ? `, ${fill(t.verdict.fires, { id: fired.rule.id })}, ${t.verdict[severity(fired.rule.level)]}`
      : `, ${t.verdict.none}`;
    buttons[i].setAttribute('aria-pressed', `${event === current}`);
  });
  $('count').textContent = fill(t.count, { hits, total: events.length });
}

/** Tells screen readers the result, but only once typing has paused. */
let timer = 0;
function announce(text: string) {
  clearTimeout(timer);
  timer = window.setTimeout(() => {
    if ($('status').textContent !== text) $('status').textContent = text;
  }, 600);
}

function update() {
  showList();
  announce(`${name(current)}: ${showVerdict()}`);
}

const original = (event: Event) => data.events.find((e) => e.id === event.id)!.fields as unknown as Record<string, string>;
const showReset = () => ($('reset').hidden = Object.entries(original(current)).every(([field, value]) => current.fields[field] === value));

function showEvent() {
  $('source').textContent = t.sources[current.source];
  $('fields').replaceChildren(
    ...Object.entries(current.fields).map(([field, value]) => {
      const input = document.createElement('textarea');
      input.id = `field-${short(field)}`;
      input.rows = 1;
      input.maxLength = 400;
      input.spellcheck = false;
      input.autocapitalize = 'off';
      input.value = value;
      input.addEventListener('input', () => {
        // Pasted text may have several lines, an event value has one.
        if (/[\r\n]/.test(input.value)) input.value = input.value.replace(/[\r\n]+/g, ' ');
        current.fields[field] = input.value;
        fit(input);
        showReset();
        update();
      });
      // A value is a single line; Enter would only add a break that the event cannot contain.
      input.addEventListener('keydown', (e) => e.key === 'Enter' && e.preventDefault());
      const label = document.createElement('label');
      label.htmlFor = input.id;
      label.textContent = short(field);
      return el('div', '', label, input);
    }),
  );
  fitAll();
  showReset();
}

function fit(input: HTMLTextAreaElement) {
  input.style.height = 'auto';
  input.style.height = `${input.scrollHeight + 2}px`;
}
const fitAll = () => app.querySelectorAll('textarea').forEach(fit);
new ResizeObserver(fitAll).observe($('fields'));
void document.fonts.ready.then(fitAll);

buttons.forEach((button, i) =>
  button.addEventListener('click', () => {
    current = events[i];
    showEvent();
    update();
    // On narrow screens the result is below the list.
    if (matchMedia('(max-width: 60rem)').matches) {
      app.querySelector<HTMLElement>('#event')!.focus({ preventScroll: true });
      $('detail').scrollIntoView({ block: 'start' });
    }
  }),
);

$('reset').addEventListener('click', () => {
  current.fields = { ...original(current) };
  showEvent();
  update();
  $('fields').querySelector('textarea')!.focus();
});

app.querySelectorAll<HTMLInputElement>('[name="ruleset"]').forEach((radio) =>
  radio.addEventListener('change', () => {
    corrected = radio.value === 'corrected';
    showList();
    announce(`${showVerdict()}. ${$('count').textContent}`);
  }),
);
// Browsers restore the choice after a reload.
corrected = app.querySelector<HTMLInputElement>('[name="ruleset"]:checked')?.value !== 'original';

showEvent();
showList();
showVerdict();
