import {
  closed, enabled, fire, invariants, key, open, SCENARIOS, stateGraph, stateSpace, TRANSITIONS, wayTo,
  type Binding, type Graph, type Job, type Marking, type Run, type ScenarioId, type Strategy, type TransitionId,
} from './petri-engine';
import { arrange, createMap, kindOf } from './petri-graph';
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
/** Where in the history the state graph starts. New jobs, a refill or an unreachable marking start a new one; taking them back returns to the old one. */
let starts = [0];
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
  chart();
  const run = $<HTMLButtonElement>('[data-run]');
  run.textContent = timer ? l.controls.pause : l.controls.run;
  run.disabled = !timer && closed(marking, strategy).length === 0;
  // A disabled button loses the keyboard focus, so hand it to its neighbour.
  if ((active === undo && undo.disabled) || (active === run && run.disabled)) $('[data-restart]').focus({ preventScroll: true });
};

/* Moves */

const stop = () => {
  clearInterval(timer);
  timer = 0;
};
const apply = (b: Binding) => {
  history.push(marking);
  marking = fire(marking, b);
  if (b.t === 'submit' || b.t === 'refill') starts.push(history.length);
  fly(b.t);
  say(fill(l.controls.step, { n: history.length, transition: l.transitions[b.t], binding: describe(b) }));
};
/** One step made by hand. */
const step = (b: Binding) => {
  stop();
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
  marking = SCENARIOS[scenario];
  history = [];
  starts = [0];
  $('[data-hint]').textContent = l.scenario.items[scenario].hint;
  say(fill(l.controls.start, { name: l.scenario.items[scenario].name }));
  render();
};

/* The state graph */

const upright = matchMedia('(max-width: 59.99rem)');
const table = $<HTMLDetailsElement>('[data-table]');
let drawn = '';
let listed = '';
let graph: Graph;
/** Number of each node as shown to the reader: layer by layer, in the order of the drawing. */
let numbers: number[] = [];
let trace: Binding[] | null = null;

const start = () => history[starts[starts.length - 1]] ?? marking;
const reachable = (node: number | undefined) => node !== undefined && (strategy === 'fit' || graph.nodes[node].fifo);

const situation = (node: number) => {
  const { m } = graph.nodes[node];
  const s = l.space.table;
  const printer = (p: 'A' | 'B') => {
    const run = m.printing.find((r) => r.printer === p);
    return run ? fill(s.run, { printer: p, id: run.job.id, pages: pages(run.left) }) : fill(s.idle, { printer: p });
  };
  const text = fill(s.row, { queue: list(m.queue.map((j) => `${j.id}`)), a: printer('A'), b: printer('B'), paper: m.paper });
  const kind = kindOf(graph, node, strategy);
  return kind === 'plain' ? text : `${text} (${s[kind]})`;
};

const jump = (node: number) => {
  if (!reachable(node)) return;
  stop();
  const from = starts[starts.length - 1];
  const way = wayTo(graph, node, strategy);
  marking = start();
  history = history.slice(0, from);
  // Fired step by step: a node stands for every order of finished jobs, but this way has only one.
  for (const { by } of way) {
    history.push(marking);
    marking = fire(marking, by);
  }
  say(fill(l.space.jumped, { id: numbers[node], n: graph.nodes[node].depth, state: situation(node) }));
  render();
};
const map = createMap($('[data-map]'), (node) => `${numbers[node]}. ${situation(node)}`, jump);

/** The lines of the drawing in words. */
const following = (node: number) => {
  const next = graph.edges.filter((e) => e.from === node && (strategy === 'fit' || e.fifo)).map((e) => numbers[e.to]);
  return next.length ? fill(l.space.table.next, { list: next.sort((a, b) => a - b).join(', ') }) : '';
};

/** The same markings as text, for the keyboard and for screen readers. Only built when it is open. */
const tabulate = () => {
  if (!table.open) return;
  const body = table.querySelector('tbody')!;
  // Turning the phone changes the drawing only. The table and the focus in it stay.
  const content = `${JSON.stringify(start())} ${strategy}`;
  if (listed !== content) {
    listed = content;
    const order = numbers.map((n, node) => [n, node]).sort((a, b) => a[0] - b[0]).map(([, node]) => node);
    body.replaceChildren(
      ...order.filter(reachable).map((node) => {
        const row = document.createElement('tr');
        row.dataset.row = `${node}`;
        const number = Object.assign(document.createElement('th'), { scope: 'row', textContent: `${numbers[node]}` });
        const text = Object.assign(document.createElement('td'), { textContent: `${situation(node)}. ${following(node)}` });
        const go = Object.assign(document.createElement('button'), { type: 'button', textContent: l.space.table.go, ariaLabel: fill(l.space.table.goTo, { id: numbers[node] }) });
        go.addEventListener('click', () => jump(node));
        const cell = document.createElement('td');
        cell.append(go);
        row.append(number, text, cell);
        return row;
      }),
    );
  }
  body.querySelector('[aria-current]')?.removeAttribute('aria-current');
  body.querySelector(`[data-row="${graph.index.get(key(marking))}"]`)?.setAttribute('aria-current', 'step');
};

/** Brings the graph up to date with the net. It is only drawn again when it is a different one. */
function chart() {
  const from = start();
  // The whole marking, not its key: the same numbers can stand for other kinds of jobs.
  const id = `${JSON.stringify(from)} ${strategy} ${upright.matches}`;
  if (id !== drawn) {
    drawn = id;
    graph = stateGraph(from);
    const layers = arrange(graph);
    layers.flat().forEach((node, i) => (numbers[node] = i + 1));
    numbers.length = graph.nodes.length;
    map.draw(graph, layers, strategy, upright.matches);
    for (const name of ['fifo', 'fit'] as const) {
      const r = stateSpace(from, name);
      const waits = r.held === 0 ? l.space.noWaits : r.held === 1 ? l.space.waitsOne : fill(l.space.waits, { n: r.held });
      $(`[data-count="${name}"]`).textContent = open(from) === 0 ? '' : `${fill(l.space.counts, { markings: r.markings, steps: r.steps })} ${waits}`;
      if (name !== strategy) continue;
      // Never a mix: no step but printing uses paper, so sheets minus open pages stays the same in every run.
      $('[data-answer]').textContent = open(from) === 0 ? l.space.nothing : r.stuck === 0 ? l.space.allFinish : l.space.allStuck;
      trace = r.trace?.length ? r.trace : null;
      $('[data-play]').hidden = !trace;
      const has = { stuck: r.stuck > 0, finished: r.finished > 0, held: r.held > 0, ghost: graph.nodes.some((n) => !n.fifo) && name === 'fifo' };
      for (const [mark, shown] of Object.entries(has)) $(`[data-mark="${mark}"]`).hidden = !shown;
    }
  }
  if (!reachable(graph.index.get(key(marking)))) {
    // The rule does not lead here from the start of this graph, so a new one starts here.
    starts.push(history.length);
    chart();
    return;
  }
  map.move([...history.slice(starts[starts.length - 1]), marking].map((m) => graph.index.get(key(m))!));
  const at = graph.index.get(key(marking))!;
  $('[data-now]').textContent = fill(l.space.now, { id: numbers[at], state: situation(at) });
  tabulate();
}
table.addEventListener('toggle', tabulate);
upright.addEventListener('change', chart);
$('[data-play]').addEventListener('click', () => {
  // Every playback begins where the graph begins.
  const from = starts[starts.length - 1];
  marking = start();
  history = history.slice(0, from);
  const way = [...trace!];
  play(() => way.shift());
});

$('[data-run]').addEventListener('click', () => {
  if (timer) {
    stop();
    render();
    return;
  }
  play(() => {
    const options = closed(marking, strategy);
    return options[Math.floor(Math.random() * options.length)];
  });
});
$('[data-undo]').addEventListener('click', () => {
  stop();
  marking = history.pop() ?? marking;
  if (starts[starts.length - 1] > history.length) starts.pop();
  say(fill(l.controls.undone, { n: history.length + 1 }));
  render();
});
$('[data-restart]').addEventListener('click', reset);
root.addEventListener('change', (e) => {
  const input = e.target as HTMLInputElement;
  if (input.name === 'scenario') {
    scenario = input.value as ScenarioId;
    reset();
  } else if (input.matches('[data-strategy]')) {
    strategy = input.value as Strategy;
    stop();
    same();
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

/** The rule can be chosen in two places. */
const same = () => all<HTMLInputElement>('[data-strategy]').forEach((i) => (i.checked = i.value === strategy));

// A reload may bring back the choices made before.
scenario = $<HTMLInputElement>('[name=scenario]:checked').value as ScenarioId;
strategy = $<HTMLInputElement>('[name=strategy]:checked').value as Strategy;
same();
reset();
