/** Places the state graph in layers, one per step, and draws it. */
import { closed, held, key, open, type Edge, type Graph, type Strategy } from './petri-engine';

/** Order of the nodes within each layer: every node goes next to the average of its neighbours, and the order with the fewest crossings wins. */
export function arrange({ nodes, edges }: Graph): number[][] {
  const layers: number[][] = [];
  nodes.forEach((n, i) => (layers[n.depth] ??= []).push(i));
  for (const layer of layers) layer.sort((a, b) => key(nodes[a].m).localeCompare(key(nodes[b].m)));
  const before: number[][] = nodes.map(() => []);
  const after: number[][] = nodes.map(() => []);
  for (const e of edges) {
    before[e.to].push(e.from);
    after[e.from].push(e.to);
  }
  const place = new Array<number>(nodes.length).fill(0);
  const settle = (layer: number[]) => layer.forEach((n, i) => (place[n] = i - (layer.length - 1) / 2));
  layers.forEach(settle);
  const crossings = () => {
    let count = 0;
    for (const layer of layers) {
      const lines = layer.flatMap((n) => after[n].map((to) => [place[n], place[to]]));
      for (let i = 0; i < lines.length; i++) for (let j = 0; j < i; j++) if ((lines[i][0] - lines[j][0]) * (lines[i][1] - lines[j][1]) < 0) count++;
    }
    return count;
  };
  const sweep = (list: number[][], neighbours: number[][]) => {
    for (const layer of list) {
      const wish = new Map(layer.map((n) => [n, neighbours[n].length ? neighbours[n].reduce((sum, k) => sum + place[k], 0) / neighbours[n].length : place[n]]));
      layer.sort((a, b) => wish.get(a)! - wish.get(b)!);
      settle(layer);
    }
  };
  let best = { count: crossings(), layers: layers.map((l) => [...l]) };
  for (let i = 0; i < 12 && best.count > 0; i++) {
    if (i % 2) sweep([...layers].reverse(), after);
    else sweep(layers, before);
    const count = crossings();
    if (count < best.count) best = { count, layers: layers.map((l) => [...l]) };
  }
  return best.layers;
}

export type Kind = 'plain' | 'held' | 'finished' | 'stuck';
export const kindOf = (graph: Graph, i: number, strategy: Strategy): Kind => {
  const { m } = graph.nodes[i];
  if (closed(m, strategy).length === 0) return open(m) === 0 ? 'finished' : 'stuck';
  return held(m, strategy) ? 'held' : 'plain';
};

const SHAPES: Record<Kind, string> = {
  plain: '<circle r="5"/>',
  held: '<circle r="8"/><text y="4" text-anchor="middle">A</text>',
  finished: '<circle r="9"/><path d="M-4 0l3 3l5 -6"/>',
  stuck: '<rect x="-8" y="-8" width="16" height="16"/><path d="M-4 -4L4 4M4 -4L-4 4"/>',
};
/** The same marks for the drawing and its key. */
export const mark = (kind: Kind) => SHAPES[kind];

const REACH = 26; // How far from a node a click still counts, in units of the drawing

export function createMap(host: HTMLElement, describe: (node: number) => string, jump: (node: number) => void) {
  let points: { x: number; y: number }[] = [];
  let allowed: (node: number) => boolean = () => false;

  const nearest = (event: MouseEvent) => {
    const svg = host.querySelector('svg')!;
    const box = svg.getBoundingClientRect();
    const scale = svg.viewBox.baseVal.width / box.width;
    const x = (event.clientX - box.left) * scale;
    const y = (event.clientY - box.top) * scale;
    let best = -1;
    let distance = REACH;
    points.forEach((p, i) => {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < distance) [best, distance] = [i, d];
    });
    // Never a neighbour instead of a node that this rule does not reach.
    return best >= 0 && allowed(best) ? best : -1;
  };
  host.addEventListener('click', (event) => {
    const node = nearest(event);
    if (node >= 0) jump(node);
  });
  host.addEventListener('pointermove', (event) => {
    const node = nearest(event);
    host.style.cursor = node >= 0 ? 'pointer' : '';
    host.querySelector('.hover')?.classList.remove('hover');
    if (node >= 0) host.querySelector(`[data-node="${node}"]`)!.classList.add('hover');
  });
  host.addEventListener('pointerleave', () => host.querySelector('.hover')?.classList.remove('hover'));

  /** A graph that scrolls sideways takes the focus, so the arrow keys can move it. */
  const scrolls = () => {
    const wide = host.scrollWidth > host.clientWidth;
    if (wide) host.tabIndex = 0;
    else host.removeAttribute('tabindex');
    return wide;
  };
  new ResizeObserver(scrolls).observe(host);

  return {
    /** Draws the whole graph. Positions depend on the graph only, so they stay when the strategy changes. */
    draw(graph: Graph, layers: number[][], strategy: Strategy, upright: boolean) {
      const most = Math.max(...layers.map((l) => l.length));
      const gap = upright ? Math.min(34, Math.max(20, 300 / most)) : Math.min(44, Math.max(20, 200 / most));
      const step = upright ? Math.max(28, Math.min(48, 300 / layers.length)) : Math.min(110, 1060 / Math.max(1, layers.length - 1));
      const across = Math.max(upright ? 300 : 0, (most - 1) * gap + 32);
      const along = (layers.length - 1) * step + 60;
      points = [];
      layers.forEach((layer, d) =>
        layer.forEach((n, i) => {
          const a = 30 + d * step;
          const c = across / 2 + (i - (layer.length - 1) / 2) * gap;
          points[n] = upright ? { x: c, y: a } : { x: a, y: c };
        }),
      );
      allowed = (n) => strategy === 'fit' || graph.nodes[n].fifo;
      const width = upright ? across : 1120;
      const height = upright ? along : across;
      const shift = upright ? 0 : (1120 - along) / 2;
      points.forEach((p) => (p.x += shift));
      const line = (e: Edge) => `M${points[e.from].x.toFixed(1)} ${points[e.from].y.toFixed(1)}L${points[e.to].x.toFixed(1)} ${points[e.to].y.toFixed(1)}`;
      const possible = (e: Edge) => strategy === 'fit' || e.fifo;
      host.innerHTML = `<svg viewBox="0 0 ${width} ${height}" ${upright ? `width="${width}" ` : ''}aria-hidden="true" focusable="false">
        <path class="ways ghost" d="${graph.edges.filter((e) => !possible(e)).map(line).join('')}"/>
        <path class="ways" d="${graph.edges.filter(possible).map(line).join('')}"/>
        <path class="walked" d=""/>
        ${points.map((p, i) => `<g class="node ${allowed(i) ? kindOf(graph, i, strategy) : 'ghost'}" data-node="${i}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})">${allowed(i) ? mark(kindOf(graph, i, strategy)) : '<circle r="3.5"/>'}</g>`).join('')}
        <circle class="here" r="13"/></svg>`;
      host.querySelectorAll('.node').forEach((g, i) => {
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
        title.textContent = describe(i);
        g.prepend(title);
      });
    },
    /** Shows where the net is and which nodes it came through. */
    move(nodes: number[]) {
      const at = points[nodes[nodes.length - 1]];
      host.querySelector('.here')!.setAttribute('transform', `translate(${at.x} ${at.y})`);
      host.querySelector('.walked')!.setAttribute('d', nodes.length > 1 ? `M${nodes.map((n) => `${points[n].x} ${points[n].y}`).join('L')}` : '');
      // Wide graphs scroll sideways on phones: keep the current node in view without moving the page.
      if (scrolls()) host.scrollLeft = at.x - host.clientWidth / 2;
    },
  };
}
