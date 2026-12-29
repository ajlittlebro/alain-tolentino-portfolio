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

/** The two ways of every step of the incident. */
const listed = [...data.events, ...data.other] as unknown as Event[];
const ways = data.steps.map((ids) => ids.map((id) => listed.find((e) => e.id === id)!));
const chosen = ways.map(() => 0);
const stepButtons = [...app.querySelectorAll<HTMLButtonElement>('[data-step]')];
const wayInputs = [...app.querySelectorAll<HTMLInputElement>('[name="way"]')];
let step = 0;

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

/** Wazuh 4.12 only knows the old number, so the rule keeps it. */
const RENAMED: Record<string, string> = { 'T1562.001': 'T1685' };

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

/** The upper part of a verdict: rule, level and what the rule is for. */
function heading({ rule }: Attempt) {
  const level = severity(rule.level);
  return [
    el('h3', '', fill(t.verdict.fires, { id: rule.id })),
    el('p', `severity ${level}`, fill(t.verdict.level, { level: rule.level, severity: t.verdict[level] })),
    el('p', 'about', t.names[rule.id]),
  ];
}

function showIncident() {
  const results = ways.map((pair, i) => run(pair[chosen[i]]).fired);
  const hits = results.filter((r) => r !== undefined);
  stepButtons.forEach((button, i) => {
    const fired = results[i];
    const seen = button.querySelector<HTMLElement>('[data-seen]')!;
    seen.className = fired ? `seen ${severity(fired.rule.level)}` : 'seen silent';
    seen.replaceChildren(
      ...(fired
        ? [el('b', '', fill(t.incident.rule, { id: fired.rule.id })), ' ', el('span', '', fill(t.verdict.level, { level: fired.rule.level, severity: t.verdict[severity(fired.rule.level)] }))]
        : [t.incident.silent]),
    );
    button.setAttribute('aria-pressed', `${i === step}`);
  });
  const summary = fill(t.incident.summary, { hits: hits.length, total: ways.length });
  const first = hits.length ? fill(t.incident.first, { n: results.findIndex((r) => r) + 1, level: Math.max(...hits.map((h) => h.rule.level)) }) : t.incident.never;
  $('summary').replaceChildren(el('b', '', summary), ` ${first}`);

  const text = t.incident.steps[step];
  const way = chosen[step];
  const event = ways[step][way];
  const fired = results[step];
  $('tactic').textContent = `${fill(t.incident.step, { n: step + 1 })} · ${text.tactic}, ${text.ways[way].technique}`;
  $('title').textContent = text.title;
  wayInputs.forEach((input, i) => {
    input.checked = i === way;
    input.parentElement!.querySelector('[data-way]')!.textContent = text.ways[i].label;
  });
  $('origin').textContent = t.sources[event.source];
  $('entry').replaceChildren(...Object.entries(event.fields).map(([field, value]) => el('div', '', el('dt', '', short(field)), el('dd', '', value))));

  const answer = $('answer');
  answer.classList.toggle('quiet', !fired);
  if (fired) answer.replaceChildren(...heading(fired), el('p', 'why', text.ways[way].why), evidence(fired));
  else {
    answer.replaceChildren(el('h3', '', t.verdict.none), el('p', 'why', corrected ? text.ways[way].why : t.verdict.original));
    // The rule that reports the other way of this step shows what is missing here.
    const id = run(ways[step][1 - way]).fired?.rule.id;
    const missed = run(event).attempts.find((a) => a.rule.id === id);
    if (missed) answer.append(el('p', 'missed', fill(t.incident.missed, { id: missed.rule.id, name: t.names[missed.rule.id] })), evidence(missed));
  }
  $('next').textContent = step === ways.length - 1 ? t.incident.again : t.incident.next;
  $('dodge').textContent = chosen.every(Boolean) ? t.incident.restore : t.incident.dodge;
  return `${summary}. ${fired ? fill(t.verdict.fires, { id: fired.rule.id }) : t.verdict.none}`;
}

function showVerdict() {
  const { fired, closest } = run(current);
  const verdict = $('verdict');
  const chain = $('chain');
  if (fired) {
    const { rule } = fired;
    const level = severity(rule.level);
    const text = describe(rule, current);
    verdict.replaceChildren(...heading(fired), evidence(fired), el('p', 'base', fill(t.condition.parent, { id: rule.parent })));
    const link = (name: string, ...content: (string | Node)[]) => el('li', '', el('b', '', name), el('div', '', ...content));
    const program = current.source === 'sysmon1' ? current.fields['win.eventdata.image'].split('\\').pop()! : '';
    const facts: [string, string][] = [
      [t.chain.caseTitle, text],
      [t.chain.severity, t.verdict[level]],
      [t.chain.tags, [...rule.mitre.map((id) => (RENAMED[id] ? fill(t.chain.renamed, { old: id, now: RENAMED[id] }) : id)), ...rule.groups].join(', ')],
    ];
    const list = el('dl', '', ...facts.map(([term, value]) => el('div', '', el('dt', '', term), el('dd', '', value))));
    chain.replaceChildren(
      el(
        'ol',
        '',
        link('Wazuh', fill(t.chain.wazuh, { id: rule.id, level: rule.level })),
        link('Shuffle', t.chain.shuffle),
        link('VirusTotal', program ? fill(t.chain.file, { file: program }) : t.chain.noFile),
        link('TheHive', t.chain.thehive, list),
      ),
    );
  } else {
    verdict.replaceChildren(el('h3', '', t.verdict.none));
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

function select(next: number) {
  step = next;
  announce(`${showIncident()}. ${t.incident.steps[step].title}`);
}
stepButtons.forEach((button, i) => button.addEventListener('click', () => select(i)));
$('next').addEventListener('click', () => {
  select((step + 1) % ways.length);
  // On narrow screens the new step begins above the button.
  if (matchMedia('(max-width: 60rem)').matches) {
    $('title').focus({ preventScroll: true });
    app.querySelector('.step')!.scrollIntoView({ block: 'start' });
  }
});
wayInputs.forEach((input, i) =>
  input.addEventListener('change', () => {
    chosen[step] = i;
    announce(showIncident());
  }),
);
$('dodge').addEventListener('click', () => {
  chosen.fill(chosen.every(Boolean) ? 0 : 1);
  announce(showIncident());
});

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
    const event = showVerdict();
    const incident = showIncident();
    announce(app.querySelector<HTMLDetailsElement>('.explorer')!.open ? `${event}. ${$('count').textContent}` : incident);
  }),
);
// Browsers restore the choice after a reload.
corrected = app.querySelector<HTMLInputElement>('[name="ruleset"]:checked')?.value !== 'original';

showIncident();
showEvent();
showList();
showVerdict();
