import { test, expect } from '@playwright/test';
import { closed, enabled, fire, invariants, open, SCENARIOS, stateSpace, type Binding, type Marking, type Strategy } from '../src/scripts/petri-engine';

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

const PAGES = [
  { path: '/demos/petri-netz/', paper: 'Papier reicht nicht', fit: 'erster passender Auftrag', take: 'Drucker A nimmt Auftrag 3', needsB: 'frei ist nur Drucker A', undo: 'Schritt zurück', undone: 'Schritt 1 zurückgenommen', name: 'Blockierte Schlange', rule: 'Zuteilung: erster passender Auftrag', check: 'Alle Abläufe prüfen', stuck: 'Jeder Ablauf bleibt', play: /Kürzesten Weg/, end: 'Stillstand', run: 'Laufen lassen', pause: 'Anhalten', done: 'Ende erreicht' },
  { path: '/en/demos/petri-net/', paper: 'Not enough paper', fit: 'first suitable job', take: 'Printer A takes job 3', needsB: 'only printer A is free', undo: 'Step back', undone: 'Step 1 taken back', name: 'Blocked queue', rule: 'Assignment: first suitable job', check: 'Check every run', stuck: 'Every run gets stuck', play: /shortest way/, end: 'Stuck', run: 'Let it run', pause: 'Pause', done: 'The end' },
];

for (const t of PAGES) {
  test.describe(`Petri net ${t.path}`, () => {
    test('the assignment rule unblocks the queue, and a step can be taken back by keyboard', async ({ page }) => {
      await page.goto(t.path);
      await expect(page.locator('[data-fire="start"]')).toContainText(t.needsB);
      await expect(page.getByRole('status')).toContainText(t.name);
      await page.getByLabel(t.fit).check();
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

    test('the check finds the dead end and plays the way there', async ({ page }) => {
      await page.goto(t.path);
      await page.getByLabel(t.paper).check();
      await page.getByRole('button', { name: t.check }).click();
      await expect(page.locator('[data-space] .answer')).toContainText(t.stuck);
      await expect(page.locator('[data-space] dd')).toHaveText(['5', '4', '0', '2']);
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
  });
}
