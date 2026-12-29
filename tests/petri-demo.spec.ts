import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { closed, enabled, fire, held, invariants, key, open, SCENARIOS, stateGraph, stateSpace, wayTo, type Binding, type Marking, type Strategy } from '../src/scripts/petri-engine';

const of = (m: Marking, s: Strategy, t: Binding['t']) => enabled(m, s).filter((b) => b.t === t);
const papers = (m: Marking) => m.queue.reduce((n, j) => n + j.pages, 0) + m.printing.reduce((n, r) => n + r.left, 0);

test('strict order blocks printer A, the first suitable job does not', () => {
  expect(of(SCENARIOS.blocked, 'fifo', 'start')).toEqual([]);
  expect(of(SCENARIOS.blocked, 'fit', 'start').map((b) => [b.printer, b.job!.id])).toEqual([['A', 3]]);
  // Taking a job out of the middle keeps the order of the others.
  expect(fire(SCENARIOS.blocked, of(SCENARIOS.blocked, 'fit', 'start')[0]).queue.map((j) => j.id)).toEqual([2, 4]);
});

test('the search finds the runs worked out by hand', () => {
  // Two printers, one page each, one sheet: print and finish on A, or print and finish on B.
  expect(stateSpace(SCENARIOS.paper, 'fifo')).toMatchObject({ markings: 5, steps: 4, finished: 0, stuck: 2 });
  expect(stateSpace(SCENARIOS.empty, 'fifo')).toMatchObject({ markings: 1, steps: 0, finished: 1, stuck: 0 });
  // One job, two pages: assign (A or B), print, print, finish.
  const one: Marking = { ...SCENARIOS.empty, slots: 3, queue: [{ id: 1, color: false, pages: 2 }] };
  expect(stateSpace(one, 'fifo')).toMatchObject({ markings: 8, steps: 8, finished: 1, stuck: 0 });
});

test('long random runs keep the invariants, and the search agrees with the paper count', () => {
  let seed = 7;
  const random = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
  for (const strategy of ['fifo', 'fit'] as const) {
    for (const start of Object.values(SCENARIOS)) {
      let m: Marking = start;
      for (let i = 0; i < 400; i++) {
        const options = enabled(m, strategy);
        const before = structuredClone(m);
        const next = fire(m, options[random(options.length)]);
        expect(m, 'firing must not change the old marking').toEqual(before);
        m = next;
        expect(invariants(m)).toEqual({ slots: true, printers: true, jobs: true });
        expect(m.paper).toBeGreaterThanOrEqual(0);
        expect(m.paper).toBeLessThanOrEqual(10);
        if (i % 40 === 0) {
          const r = stateSpace(m, strategy);
          expect(r.stuck === 0, 'stuck exactly when the paper runs out').toBe(papers(m) <= m.paper);
          let end = m;
          for (const b of r.trace ?? []) end = fire(end, b);
          if (r.trace) expect([closed(end, strategy).length, open(end) > 0]).toEqual([0, true]);
        }
      }
    }
  }
});

test('the graph holds exactly what the search finds, for both rules', () => {
  let seed = 11;
  const random = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
  const starts: Marking[] = [...Object.values(SCENARIOS), { ...SCENARIOS.full, paper: 6 }];
  for (let m: Marking = SCENARIOS.empty, i = 0; i < 300; i++) {
    const options = enabled(m, 'fit');
    m = fire(m, options[random(options.length)]);
    if (i % 6 === 0) starts.push(m);
  }
  for (const start of starts) {
    const graph = stateGraph(start);
    for (const strategy of ['fifo', 'fit'] as const) {
      const r = stateSpace(start, strategy);
      const nodes = graph.nodes.flatMap((n, i) => (strategy === 'fit' || n.fifo ? [i] : []));
      expect(nodes.length).toBe(r.markings);
      expect(graph.edges.filter((e) => strategy === 'fit' || e.fifo).length).toBe(r.steps);
      expect(nodes.filter((i) => held(graph.nodes[i].m, strategy)).length).toBe(r.held);
      if (strategy === 'fit') expect(r.held).toBe(0);
      // The way really leads there, one layer per step, using only what the rule allows.
      const wrong = nodes.filter((i) => {
        const way = wayTo(graph, i, strategy);
        let m = start;
        for (const { by } of way) {
          if (!closed(m, strategy).some((b) => JSON.stringify(b) === JSON.stringify(by))) return true;
          m = fire(m, by);
        }
        return way.length !== graph.nodes[i].depth || key(m) !== key(graph.nodes[i].m);
      });
      expect(wrong).toEqual([]);
    }
    expect(graph.edges.filter((e) => graph.nodes[e.to].depth !== graph.nodes[e.from].depth + 1)).toEqual([]);
  }
});

const PAGES = [
  { path: '/demos/petri-netz/', paper: 'Papier reicht nicht', fit: 'erster passender Auftrag', take: 'Drucker A nimmt Auftrag 3', needsB: 'frei ist nur Drucker A', undo: 'Schritt zurück', undone: 'Schritt 1 zurückgenommen', name: 'Blockierte Schlange', rule: 'Zuteilung: erster passender Auftrag', jumped: 'Sprung zu Markierung', table: 'Alle Markierungen als Tabelle', stuck: 'Jeder Ablauf bleibt', play: /Kürzesten Weg/, end: 'Stillstand', run: 'Laufen lassen', pause: 'Anhalten', done: 'Ende erreicht' },
  { path: '/en/demos/petri-net/', paper: 'Not enough paper', fit: 'first suitable job', take: 'Printer A takes job 3', needsB: 'only printer A is free', undo: 'Step back', undone: 'Step 1 taken back', name: 'Blocked queue', rule: 'Assignment: first suitable job', jumped: 'Jumped to marking', table: 'All markings as a table', stuck: 'Every run gets stuck', play: /shortest way/, end: 'Stuck', run: 'Let it run', pause: 'Pause', done: 'The end' },
];

for (const t of PAGES) {
  test.describe(`Petri net ${t.path}`, () => {
    test('the assignment rule unblocks the queue, and a step can be taken back by keyboard', async ({ page }) => {
      await page.goto(t.path);
      await expect(page.locator('[data-fire="start"]')).toContainText(t.needsB);
      await expect(page.getByRole('status')).toContainText(t.name);
      await page.locator('[name=strategy]').and(page.getByLabel(t.fit)).check();
      await expect(page.getByRole('status')).toContainText(t.rule);
      const take = page.getByRole('button', { name: t.take });
      await take.focus();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('status')).toContainText(t.take);
      await expect(page.locator('[data-marking="slots"]')).toHaveText('2');
      // The button is gone, the focus stays with its transition.
      await expect(page.locator('[data-fire="start"] h3')).toBeFocused();
      await page.getByRole('button', { name: t.undo }).click();
      await expect(page.getByRole('status')).toContainText(t.undone);
      await expect(page.locator('[data-marking="slots"]')).toHaveText('1');
      await expect(take).toBeVisible();
    });

    test('the graph shows the dead ends and plays the way there', async ({ page }) => {
      await page.goto(t.path);
      await page.getByLabel(t.paper).check();
      await expect(page.locator('[data-answer]')).toContainText(t.stuck);
      await expect(page.locator('.map .node')).toHaveCount(5);
      await expect(page.locator('.map .node.stuck')).toHaveCount(2);
      await expect(page.locator('.map .node.finished')).toHaveCount(0);
      await expect(page.locator('[data-count="fifo"]')).toContainText(/5 .* 4 /);
      await page.getByRole('button', { name: t.play }).click();
      await expect(page.getByRole('status')).toContainText(t.end);
      await expect(page.locator('[data-marking="paper"]')).toHaveText(/^0/);
      // Played again, the way starts from the same marking and with the same numbers.
      await page.getByRole('button', { name: t.play }).click();
      await expect(page.getByRole('status')).toContainText(/ 1\./);
      await expect(page.getByRole('status')).toContainText(t.end);
      await expect(page.getByRole('status')).toContainText(/ 2\./);
    });

    test('an automatic run can be paused and ends with every job done', async ({ page }) => {
      await page.clock.install();
      await page.goto(t.path);
      await page.getByRole('button', { name: t.run }).click();
      // The buttons are rebuilt at every step; the focus must stay on the same choice.
      const choice = page.locator('[data-fire="submit"] button').nth(2);
      await choice.focus();
      await page.clock.runFor(2000);
      await expect(choice).toBeFocused();
      await expect(page.getByRole('status')).toHaveAttribute('aria-live', 'off');
      await page.getByRole('button', { name: t.pause }).click();
      const paused = await page.getByRole('status').textContent();
      await page.clock.runFor(5000);
      await expect(page.getByRole('status')).toHaveText(paused!);
      await page.getByRole('button', { name: t.run }).click();
      await page.clock.runFor(30_000);
      await expect(page.getByRole('status')).toContainText(t.done);
      await expect(page.getByRole('status')).toHaveAttribute('aria-live', 'polite');
      await expect(page.locator('[data-marking="slots"]')).toHaveText('4');
      await expect(page.getByRole('button', { name: t.run })).toBeDisabled();
      await expect(page.locator('[data-restart]')).toBeFocused();
    });

    test('the rules are compared in one drawing, and a dot takes the net there', async ({ page }) => {
      await page.goto(t.path);
      const node = (kind: string) => page.locator(`.map .node.${kind}`);
      const places = () => page.locator('.map .node').evaluateAll((all) => all.map((n) => n.getAttribute('transform')));
      await expect(page.locator('.map .node')).toHaveCount(107);
      await expect(node('ghost')).toHaveCount(40);
      await expect(node('held')).toHaveCount(5);
      const before = await places();
      await page.locator('[name=compare][value=fit]').check();
      await expect(page.locator('[name=strategy][value=fit]')).toBeChecked();
      await expect(node('ghost')).toHaveCount(0);
      await expect(node('held')).toHaveCount(0);
      expect(await places(), 'the dots stay where they are').toEqual(before);

      await node('finished').click();
      await expect(page.locator('[data-now]')).toContainText(/ 107: /);
      await expect(page.getByRole('status')).toContainText(t.jumped);
      await expect(page.getByRole('status')).toContainText(t.done);
      await expect(page.locator('[data-marking="slots"]')).toHaveText('4');
      await expect(page.locator('[data-marking="paper"]')).toHaveText(/^1 /);
      await page.getByRole('button', { name: t.undo }).click();
      await expect(page.getByRole('status')).toContainText(/ 16 /);
      await page.locator('[data-restart]').click();

      // A3 is only possible with the second rule. Back in order, the graph starts again from here.
      await page.getByRole('button', { name: t.take }).click();
      await page.locator('[name=strategy][value=fifo]').check();
      await expect(page.locator('.map .walked')).toHaveAttribute('d', '');
      await expect(page.locator('.map .node').first()).not.toHaveClass(/ghost/);
      await page.getByRole('button', { name: t.undo }).click();
      await expect(page.locator('.map .node')).toHaveCount(107);
    });

    test('a jump keeps the order in which the jobs were done, and a dot out of reach does nothing', async ({ page }) => {
      await page.goto(t.path);
      // Job 1 frees printer B, so in order it is always done before job 3.
      for (const node of await page.locator('.map .node:not(.ghost)').evaluateAll((all) => all.map((n) => n.getAttribute('data-node')))) {
        await page.locator(`.map [data-node="${node}"]`).dispatchEvent('click', await page.locator(`.map [data-node="${node}"]`).evaluate((n) => {
          const box = n.getBoundingClientRect();
          return { clientX: box.x + box.width / 2, clientY: box.y + box.height / 2 };
        }));
        const done = (await page.locator('[data-marking="done"]').textContent())!;
        if (/ 3 \(/.test(done)) expect(done).toMatch(/ 1 \(.* 3 \(/);
      }
      await page.locator('[data-restart]').click();
      const status = await page.getByRole('status').textContent();
      for (const ghost of await page.locator('.map .node.ghost circle').all()) await ghost.click({ force: true });
      await expect(page.getByRole('status')).toHaveText(status!);
    });

    test('the line that stays in view never covers the text around the graph', async ({ page }) => {
      await page.goto(t.path);
      const overlaps = await page.evaluate(async () => {
        const now = document.querySelector('[data-now]')!;
        const others = [...document.querySelectorAll('.space > :not(:has([data-now]))')];
        const top = document.querySelector('.space')!.getBoundingClientRect().top + scrollY;
        const found: number[] = [];
        for (let y = top - innerHeight; y < top + 1200; y += 60) {
          scrollTo({ top: y, behavior: 'instant' });
          await new Promise(requestAnimationFrame);
          const a = now.getBoundingClientRect();
          if (others.some((o) => { const b = o.getBoundingClientRect(); return b.height > 0 && a.top < b.bottom - 1 && b.top < a.bottom - 1; })) found.push(y);
        }
        return found;
      });
      expect(overlaps).toEqual([]);
    });

    test('a new job starts a new graph, and taking it back returns to the old one', async ({ page }) => {
      await page.goto(t.path);
      await page.locator('[data-fire="page"] button').click();
      await page.locator('[data-fire="submit"] button').first().click();
      await expect(page.locator('.map .walked')).toHaveAttribute('d', '');
      const bigger = await page.locator('.map .node').count();
      expect(bigger).toBeGreaterThan(107);
      await page.getByRole('button', { name: t.undo }).click();
      await expect(page.locator('.map .node')).toHaveCount(107);
      await expect(page.locator('.map .walked')).toHaveAttribute('d', /^M.+L/);
    });

    for (const theme of ['light', 'dark'] as const) {
      test(`the table reaches every marking by keyboard and meets WCAG A/AA (${theme})`, async ({ page }) => {
        await page.addInitScript((value) => localStorage.setItem('theme', value), theme);
        await page.setViewportSize({ width: 320, height: 800 });
        await page.goto(t.path);
        await page.getByText(t.table).focus();
        await page.keyboard.press('Enter');
        const rows = page.locator('[data-table] tbody tr');
        await expect(rows).toHaveCount(67);
        await expect(rows.first().locator('td').first()).toContainText(/ 2\.$/);
        const last = rows.last().getByRole('button');
        await last.focus();
        await page.keyboard.press('Enter');
        await expect(page.getByRole('status')).toContainText(t.done);
        await expect(last).toBeFocused();
        await expect(rows.last()).toHaveAttribute('aria-current', 'step');
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        expect(results.violations).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
      });
    }
  });
}
