/**
 * Coloured Petri net of a small print room. Pure functions, no DOM: the page and the tests use the same code.
 *
 * Colour sets:  JOB = (id, colour?, pages) · QUEUE = list of JOB · PRINTER = A | B · SHEETS = 0..10
 * A marking is the content of all places. A binding says which transition fires, and with which tokens.
 */
export interface Job {
  id: number;
  color: boolean;
  pages: number;
}
export type Printer = 'A' | 'B';
export interface Run {
  printer: Printer;
  job: Job;
  left: number;
}
export interface Marking {
  /** Plain tokens: free slots in the queue. */
  slots: number;
  /** One token holding a list. */
  queue: Job[];
  free: Printer[];
  printing: Run[];
  /** One token holding a number. */
  paper: number;
  done: Job[];
}
/** fifo: only the job at the front may start. fit: each printer takes the first job it can print. */
export type Strategy = 'fifo' | 'fit';
export type TransitionId = 'submit' | 'start' | 'page' | 'finish' | 'refill';
export interface Binding {
  t: TransitionId;
  printer?: Printer;
  job?: Job;
}

export const CAPACITY = 4;
export const TRAY = 10;
export const PRINTERS: Printer[] = ['A', 'B'];
export const PLACES = ['slots', 'queue', 'free', 'printing', 'paper', 'done'] as const;
export const TRANSITIONS: TransitionId[] = ['submit', 'start', 'page', 'finish', 'refill'];
/** The jobs a visitor can submit. */
export const KINDS = [
  { color: false, pages: 1 },
  { color: false, pages: 3 },
  { color: true, pages: 2 },
];

/** Printer A only prints black and white. */
export const suits = (p: Printer, j: Job) => p === 'B' || !j.color;

const pick = (m: Marking, p: Printer, strategy: Strategy): Job | undefined =>
  strategy === 'fifo' ? m.queue.slice(0, 1).find((j) => suits(p, j)) : m.queue.find((j) => suits(p, j));

/** All bindings that are enabled in a marking. */
export function enabled(m: Marking, strategy: Strategy): Binding[] {
  const out: Binding[] = [];
  if (m.slots > 0) {
    const id = Math.max(0, ...[...m.queue, ...m.printing.map((r) => r.job), ...m.done].map((j) => j.id)) + 1;
    for (const kind of KINDS) out.push({ t: 'submit', job: { id, ...kind } });
  }
  for (const printer of m.free) {
    const job = pick(m, printer, strategy);
    if (job) out.push({ t: 'start', printer, job });
  }
  for (const { printer, job, left } of m.printing) {
    if (left > 0 && m.paper > 0) out.push({ t: 'page', printer, job });
    if (left === 0) out.push({ t: 'finish', printer, job });
  }
  if (m.paper < TRAY) out.push({ t: 'refill' });
  return out;
}

const byName = (a: Printer, b: Printer) => a.localeCompare(b);

/** The marking after firing an enabled binding. The old marking stays untouched. */
export function fire(m: Marking, b: Binding): Marking {
  switch (b.t) {
    case 'submit':
      return { ...m, slots: m.slots - 1, queue: [...m.queue, b.job!] };
    case 'start':
      return {
        ...m,
        slots: m.slots + 1,
        queue: m.queue.filter((j) => j.id !== b.job!.id),
        free: m.free.filter((p) => p !== b.printer),
        printing: [...m.printing, { printer: b.printer!, job: b.job!, left: b.job!.pages }].sort((x, y) => byName(x.printer, y.printer)),
      };
    case 'page':
      return { ...m, paper: m.paper - 1, printing: m.printing.map((r) => (r.printer === b.printer ? { ...r, left: r.left - 1 } : r)) };
    case 'finish':
      return {
        ...m,
        free: [...m.free, b.printer!].sort(byName),
        printing: m.printing.filter((r) => r.printer !== b.printer),
        done: [...m.done, b.job!],
      };
    case 'refill':
      return { ...m, paper: TRAY };
  }
}

/** Jobs that are still waiting or being printed. */
export const open = (m: Marking) => m.queue.length + m.printing.length;

/** Properties that hold in every reachable marking. */
export function invariants(m: Marking) {
  const printers = [...m.free, ...m.printing.map((r) => r.printer)].sort(byName).join();
  const ids = [...m.queue, ...m.printing.map((r) => r.job), ...m.done].map((j) => j.id);
  return {
    slots: m.slots + m.queue.length === CAPACITY,
    printers: printers === PRINTERS.join(),
    jobs: new Set(ids).size === ids.length,
  };
}

/** The rule leaves a free printer waiting although a job in the queue suits it. That is no deadlock: the other one goes on. */
export const held = (m: Marking, strategy: Strategy) => m.free.some((p) => !pick(m, p, strategy) && m.queue.some((j) => suits(p, j)));

/**
 * Finished jobs never come back, so the open ones and the paper identify a marking within one search.
 * The order in which jobs were finished makes no difference to what can happen next.
 */
export const key = (m: Marking) => `${m.queue.map((j) => j.id)}|${m.printing.map((r) => `${r.printer}${r.job.id}:${r.left}`)}|${m.paper}`;

/** Enabled bindings when nobody hands in new jobs or refills the paper. */
export const closed = (m: Marking, strategy: Strategy) => enabled(m, strategy).filter((b) => b.t !== 'submit' && b.t !== 'refill');

/** Visits every marking that can be reached without new jobs and without a refill. */
export function stateSpace(start: Marking, strategy: Strategy) {
  const seen = new Set([key(start)]);
  const queue: { m: Marking; from?: number; by?: Binding }[] = [{ m: start }];
  const result = { markings: 0, steps: 0, finished: 0, stuck: 0, held: 0, trace: null as Binding[] | null };
  for (let i = 0; i < queue.length; i++) {
    const { m } = queue[i];
    const next = closed(m, strategy);
    result.steps += next.length;
    if (held(m, strategy)) result.held++;
    if (next.length === 0) {
      if (open(m) === 0) result.finished++;
      else if (result.stuck++ === 0) {
        // Breadth first: the first dead marking with open jobs has the shortest way.
        result.trace = [];
        for (let n = queue[i]; n.by; n = queue[n.from!]) result.trace.unshift(n.by);
      }
    }
    for (const by of next) {
      const after = fire(m, by);
      const k = key(after);
      if (!seen.has(k)) {
        seen.add(k);
        queue.push({ m: after, from: i, by });
      }
    }
  }
  result.markings = queue.length;
  return result;
}

export interface Node {
  m: Marking;
  /** Steps from the start. Every step moves a job on, so all ways to a marking have the same length. */
  depth: number;
  /** Can also be reached when jobs are taken in order. */
  fifo: boolean;
}
export interface Edge {
  from: number;
  to: number;
  by: Binding;
  fifo: boolean;
}

/** The state space as a graph, for both strategies at once: whatever works in order also works with the first suitable job. */
export function stateGraph(start: Marking) {
  const index = new Map([[key(start), 0]]);
  const nodes: Node[] = [{ m: start, depth: 0, fifo: true }];
  const edges: Edge[] = [];
  for (let from = 0; from < nodes.length; from++) {
    const { m, depth, fifo } = nodes[from];
    const inOrder = closed(m, 'fifo');
    for (const by of closed(m, 'fit')) {
      const after = fire(m, by);
      const k = key(after);
      let to = index.get(k);
      if (to === undefined) {
        to = nodes.push({ m: after, depth: depth + 1, fifo: false }) - 1;
        index.set(k, to);
      }
      const both = fifo && inOrder.some((b) => b.t === by.t && b.printer === by.printer && b.job!.id === by.job!.id);
      if (both) nodes[to].fifo = true;
      edges.push({ from, to, by, fifo: both });
    }
  }
  return { nodes, edges, index };
}
export type Graph = ReturnType<typeof stateGraph>;

/** One way from the start to a node, as steps. */
export function wayTo(graph: Graph, node: number, strategy: Strategy): Edge[] {
  const way: Edge[] = [];
  while (node !== 0) {
    const edge = graph.edges.find((e) => e.to === node && (strategy === 'fit' || e.fifo))!;
    way.unshift(edge);
    node = edge.from;
  }
  return way;
}

const bw = (id: number, pages: number): Job => ({ id, color: false, pages });
const color = (id: number, pages: number): Job => ({ id, color: true, pages });

export const SCENARIOS = {
  /** B prints in colour and is busy. A is free, but the job at the front needs colour. */
  blocked: { slots: 1, queue: [color(2, 2), bw(3, 1), bw(4, 3)], free: ['A'], printing: [{ printer: 'B', job: color(1, 3), left: 3 }], paper: 10, done: [] },
  /** One sheet for two pages: whoever gets it finishes, the other one waits for ever. */
  paper: {
    slots: 4,
    queue: [],
    free: [],
    printing: [
      { printer: 'A', job: bw(1, 1), left: 1 },
      { printer: 'B', job: color(2, 2), left: 1 },
    ],
    paper: 1,
    done: [],
  },
  /** No room for new jobs until a printer takes one out of the queue. */
  full: {
    slots: 0,
    queue: [bw(3, 1), color(4, 2), bw(5, 3), bw(6, 1)],
    free: [],
    printing: [
      { printer: 'A', job: bw(1, 3), left: 1 },
      { printer: 'B', job: color(2, 2), left: 2 },
    ],
    paper: 10,
    done: [],
  },
  empty: { slots: 4, queue: [], free: ['A', 'B'], printing: [], paper: 10, done: [] },
} satisfies Record<string, Marking>;

export type ScenarioId = keyof typeof SCENARIOS;
