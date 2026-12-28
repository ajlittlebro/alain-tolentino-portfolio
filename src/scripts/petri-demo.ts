import {
  closed, enabled, fire, invariants, open, SCENARIOS, stateSpace, TRANSITIONS,
  type Binding, type Job, type Marking, type Run, type ScenarioId, type Strategy, type TransitionId,
} from './petri-engine';
import type { PlaceId } from './petri-layout';
import type { Dict } from '../i18n';

type Labels = Pick<Dict['petriDemo'], 'scenario' | 'strategy' | 'transitions' | 'guards' | 'bindings' | 'blocked' | 'controls' | 'marking' | 'invariants' | 'space'>;

const SVG = 'http://www.w3.org/2000/svg';
const PACE = 1000;
const root = document.querySelector<HTMLElement>('[data-petri]')!;
const l: Labels = JSON.parse(root.dataset.labels!);
const $ = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
const all = <T extends Element = HTMLElement>(selector: string) => [...root.querySelectorAll<T>(selector)];
const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k: string) => `${values[k]}`);
const calm = matchMedia('(prefers-reduced-motion: reduce)');

let strategy: Strategy = 'fifo';
let scenario: ScenarioId = 'blocked';
let marking: Marking = SCENARIOS.blocked;
let history: Marking[] = [];
let timer = 0;

const pages = (n: number) => (n === 1 ? l.bindings.page1 : fill(l.bindings.pages, { n }));
const kind = (j: Job) => (j.color ? l.bindings.color : l.bindings.bw);
const jobText = (j: Job) => fill(l.marking.job, { id: j.id, kind: kind(j), pages: pages(j.pages) });
const describe = (b: Binding) => fill(l.bindings[b.t], { printer: b.printer ?? '', job: b.job?.id ?? '', kind: b.job ? kind(b.job) : '', pages: b.job ? pages(b.job.pages) : '' });

/* Drawing */

const shape = (tag: string, attributes: Record<string, string | number>, text?: string) => {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attributes)) node.setAttribute(k, `${v}`);
  if (text !== undefined) node.textContent = text;
  return node;
};

/** A token group; `key` tells tokens that were already there from new ones. */
const token = (key: string, x: number, y: number, ...parts: Element[]) => {
  const g = shape('g', { class: 'token', 'data-key': key, transform: `translate(${x} ${y})` });
  const inner = shape('g', {});
  inner.append(...parts);
  g.append(inner);
  return g;
};
const sheet = (j: Job, lines: number) => {
  const parts = [shape('path', { class: j.color ? 'leaf filled' : 'leaf', d: 'M-14 -18H8L14 -12V18H-14Z' }), shape('text', { class: j.color ? 'on' : '', x: 0, y: -1, 'text-anchor': 'middle' }, `${j.id}`)];
  for (let i = 0; i < lines; i++) parts.push(shape('path', { class: j.color ? 'line on' : 'line', d: `M-8 ${5 + i * 4}H8` }));
  return parts;
};
const machine = (p: string) => [
  shape('rect', { class: p === 'B' ? 'leaf filled' : 'leaf', x: -13, y: -13, width: 26, height: 26 }),
  shape('text', { class: p === 'B' ? 'on' : '', x: 0, y: 5, 'text-anchor': 'middle' }, p),
];

const tokens: Record<PlaceId, (m: Marking) => Element[]> = {
  slots: (m) => Array.from({ length: m.slots }, (_, i) => token(`s${i}`, i % 2 ? 10 : -10, i > 1 ? 10 : -10, shape('circle', { class: 'dot', r: 6 }))),
  // The front of the queue is on the right, next to the transition that takes it.
  queue: (m) => m.queue.map((j, i) => token(`j${j.id}`, 51 - i * 34, 0, ...sheet(j, j.pages))),
  free: (m) => m.free.map((p) => token(p, p === 'A' ? -17 : 17, 0, ...machine(p))),
  printing: (m) =>
    m.printing.flatMap((r: Run) => {
      const x = r.printer === 'A' ? -40 : 40;
      return [token(r.printer, x - 16, 0, ...machine(r.printer)), token(`j${r.job.id}`, x + 14, 0, ...sheet(r.job, r.left))];
    }),
  paper: (m) => [token(`n${m.paper}`, 0, 8, shape('text', { class: 'count', 'text-anchor': 'middle' }, `${m.paper}`))],
  done: (m) => (m.done.length === 0 ? [] : [token(`n${m.done.length}`, 0, 0, shape('path', { class: 'leaf', d: 'M-14 -18H8L14 -12V18H-14Z' }), shape('text', { x: 0, y: 6, 'text-anchor': 'middle' }, `${m.done.length}`))]),
};

const draw = (animate: boolean) => {
  for (const [place, build] of Object.entries(tokens)) {
    for (const group of all<SVGGElement>(`[data-tokens="${place}"]`)) {
      const before = new Set([...group.children].map((c) => c.getAttribute('data-key')));
      const next = build(marking);
      if (animate) for (const n of next) if (!before.has(n.getAttribute('data-key'))) n.classList.add('new');
      group.replaceChildren(...next);
    }
  }
};

/** Dots run along the arcs into the transition and out of it again. */
const fly = (t: TransitionId) => {
  if (calm.matches) return;
  for (const net of all<SVGSVGElement>('[data-net]')) {
    if (!net.getClientRects().length) continue;
    const layer = net.querySelector('[data-flight]')!;
    layer.replaceChildren();
    for (const [dir, delay] of [['in', 0], ['out', 260]] as const) {
      for (const arc of net.querySelectorAll<SVGPathElement>(`[data-arc="${t}-${dir}"] > path`)) {
        const dot = shape('circle', { class: 'flight', r: 6 }) as SVGCircleElement;
        layer.append(dot);
        const length = arc.getTotalLength();
        const frames = Array.from({ length: 13 }, (_, i) => {
          const p = arc.getPointAtLength((length * i) / 12);
          return { transform: `translate(${p.x}px, ${p.y}px)`, opacity: 1 };
        });
        dot.animate(frames, { duration: 260, delay, easing: 'ease-in-out' }).finished.then(() => dot.remove(), () => dot.remove());
      }
    }
  }
};

/* Text */

/** Why a transition cannot fire right now. */
const reason = (t: TransitionId, m: Marking): string => {
  const b = l.blocked;
  if (t === 'submit') return b.noSlot;
  if (t === 'start') {
    if (m.queue.length === 0) return b.queueEmpty;
    if (m.free.length === 0) return b.noPrinter;
    return strategy === 'fifo' ? b.headNeedsB : b.noneFits;
  }
  if (t === 'page') {
    if (m.printing.length === 0) return b.idle;
    return m.printing.every((r) => r.left === 0) ? b.printed : b.noPaper;
  }
  if (t === 'finish') return m.printing.length === 0 ? b.idle : b.notReady;
  return b.trayFull;
};

const list = (items: string[]) => (items.length ? items.join(', ') : l.marking.none);
const markingText: Record<PlaceId, (m: Marking) => string> = {
  slots: (m) => `${m.slots}`,
  queue: (m) => (m.queue.length > 1 ? l.marking.front : '') + list(m.queue.map(jobText)),
  free: (m) => list(m.free.map((printer) => fill(l.marking.printer, { printer }))),
  printing: (m) => list(m.printing.map((r) => fill(l.marking.run, { printer: r.printer, id: r.job.id, pages: pages(r.left) }))),
  paper: (m) => fill(l.marking.sheets, { n: m.paper }),
  done: (m) => list(m.done.map(jobText)),
};

const end = () => (closed(marking, strategy).length > 0 ? '' : open(marking) === 0 ? (marking.done.length ? l.controls.finished : '') : fill(l.controls.stuck, { n: open(marking) }));
const say = (text: string) => {
  const status = $('[data-status]');
  // One sentence per second is too much for a screen reader: during a run only the last one is read out.
  status.setAttribute('aria-live', timer ? 'off' : 'polite');
  status.textContent = [text, end()].filter(Boolean).join(' ');
};

const render = (animate = false) => {
  const focused = document.activeElement?.closest<HTMLElement>('[data-fire]');
  const label = document.activeElement?.textContent;
  const bindings = enabled(marking, strategy);
  draw(animate && !calm.matches);
  for (const t of TRANSITIONS) {
    const mine = bindings.filter((b) => b.t === t);
    const slot = $(`[data-fire="${t}"] > div`);
    slot.replaceChildren(
      ...(mine.length
        ? mine.map((b) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = describe(b);
            button.addEventListener('click', () => step(b));
            return button;
          })
        : [Object.assign(document.createElement('p'), { textContent: reason(t, marking) })]),
    );
    for (const g of all(`[data-transition="${t}"]`)) g.classList.toggle('enabled', mine.length > 0);
  }
  // The buttons are new. Keep the focus on the same choice, or on the heading, never on a different choice.
  if (focused) ([...focused.querySelectorAll('button')].find((b) => b.textContent === label) ?? focused.querySelector<HTMLElement>('h3'))!.focus({ preventScroll: true });
  for (const [place, text] of Object.entries(markingText)) $(`[data-marking="${place}"]`).textContent = text(marking);
  for (const [name, ok] of Object.entries(invariants(marking))) $(`[data-invariant="${name}"]`).textContent = ok ? l.invariants.holds : l.invariants.broken;
  for (const g of all('[data-guard="start"]')) g.textContent = l.guards[strategy];
  const undo = $<HTMLButtonElement>('[data-undo]');
  const active = document.activeElement;
  undo.disabled = history.length === 0;
  const run = $<HTMLButtonElement>('[data-run]');
  run.textContent = timer ? l.controls.pause : l.controls.run;
  run.disabled = !timer && closed(marking, strategy).length === 0;
  // A disabled button loses the keyboard focus, so hand it to its neighbour.
  if ((active === undo && undo.disabled) || (active === run && run.disabled)) $('[data-restart]').focus({ preventScroll: true });
};

/* Moves */

const forget = () => $('[data-space]').replaceChildren();
const stop = () => {
  clearInterval(timer);
  timer = 0;
};
const apply = (b: Binding) => {
  history.push(marking);
  marking = fire(marking, b);
  fly(b.t);
  say(fill(l.controls.step, { n: history.length, transition: l.transitions[b.t], binding: describe(b) }));
};
/** One step made by hand. */
const step = (b: Binding) => {
  stop();
  forget();
  apply(b);
  render(true);
};
/** Steps on a timer; `next` returns nothing at the end. */
const play = (next: () => Binding | undefined) => {
  const tick = () => {
    const b = next();
    if (!b || closed(fire(marking, b), strategy).length === 0) stop();
    if (b) apply(b);
    render(true);
  };
  stop();
  timer = window.setInterval(tick, PACE);
  tick();
};
const reset = () => {
  stop();
  forget();
  marking = SCENARIOS[scenario];
  history = [];
  $('[data-hint]').textContent = l.scenario.items[scenario].hint;
  say(fill(l.controls.start, { name: l.scenario.items[scenario].name }));
  render();
};

const check = () => {
  stop();
  render();
  const box = $('[data-space]');
  const add = (tag: string, text: string, parent: Element = box) => {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  };
  box.replaceChildren();
  if (open(marking) === 0) {
    add('p', l.space.nothing);
    return;
  }
  const r = stateSpace(marking, strategy);
  // Never a mix: no step but printing uses paper, so sheets minus open pages stays the same in every run.
  add('p', r.stuck === 0 ? l.space.allFinish : l.space.allStuck).className = 'answer';
  const dl = add('dl', '');
  for (const k of ['markings', 'steps', 'finished', 'stuck'] as const) {
    const row = add('div', '', dl);
    add('dt', l.space[k], row);
    add('dd', `${r[k]}`, row);
  }
  add('p', l.space.fresh);
  if (r.trace?.length) {
    const button = add('button', l.space.play) as HTMLButtonElement;
    button.type = 'button';
    const start = marking;
    const past = [...history];
    button.addEventListener('click', () => {
      // The way belongs to the marking that was checked, so playing it again starts there again.
      marking = start;
      history = [...past];
      const way = [...r.trace!];
      play(() => way.shift());
    });
  }
};

$('[data-run]').addEventListener('click', () => {
  if (timer) {
    stop();
    render();
    return;
  }
  forget();
  play(() => {
    const options = closed(marking, strategy);
    return options[Math.floor(Math.random() * options.length)];
  });
});
$('[data-undo]').addEventListener('click', () => {
  stop();
  forget();
  marking = history.pop() ?? marking;
  say(fill(l.controls.undone, { n: history.length + 1 }));
  render();
});
$('[data-restart]').addEventListener('click', reset);
$('[data-check]').addEventListener('click', check);
root.addEventListener('change', (e) => {
  const input = e.target as HTMLInputElement;
  if (input.name === 'scenario') {
    scenario = input.value as ScenarioId;
    reset();
  } else if (input.name === 'strategy') {
    strategy = input.value as Strategy;
    stop();
    forget();
    // The other rule can block the net or set it free.
    say(`${l.strategy.legend}: ${l.strategy[strategy]}.`);
    render();
  }
});
// The drawing is a shortcut for the mouse; everything in it is also in the list of buttons.
for (const g of all<SVGGElement>('[data-transition]')) {
  g.addEventListener('click', () => {
    const mine = enabled(marking, strategy).filter((b) => b.t === g.dataset.transition);
    if (mine.length === 1) step(mine[0]);
    else if (mine.length) $(`[data-fire="${g.dataset.transition}"] button`).focus();
  });
}

// A reload may bring back the choices made before.
scenario = $<HTMLInputElement>('[name=scenario]:checked').value as ScenarioId;
strategy = $<HTMLInputElement>('[name=strategy]:checked').value as Strategy;
reset();
