// Moves the limit through the test messages. Both sliders on the page stand for the same limit.
import { at, formats, HAM, kindTotals, LOW, REPORTED, SPAM } from './spam-limits';

const f = formats(document.documentElement.lang);
const sliders = document.querySelectorAll<HTMLInputElement>('input[data-limit]');
const resets = document.querySelectorAll<HTMLButtonElement>('[data-reset]');
const columns = document.querySelectorAll<SVGGElement>('[data-column]');

function show(position: number) {
  const now = at(position);
  const numbers: Record<string, string> = {
    limit: f.limit(now.limit),
    caught: f.whole(now.caught),
    alarms: f.whole(now.alarms),
    missed: f.whole(now.missed),
    passed: f.whole(now.passed),
    baseline: f.whole(now.baseline),
  };
  document.querySelectorAll<HTMLElement>('[data-out]').forEach((e) => (e.textContent = numbers[e.dataset.out!]));
  columns.forEach((c) => c.classList.toggle('over', Number(c.dataset.column) >= position));

  const bar = (name: string, part: number, all: number) => {
    const row = document.querySelector<HTMLElement>(`[data-bar="${name}"]`)!;
    row.style.setProperty('--share', `${part / all}`);
    row.querySelector('[data-share]')!.textContent = f.percent(part, all);
    row.querySelector('[data-part]')!.textContent = f.whole(part);
  };
  bar('test', now.caught, SPAM);
  bar('recent', now.recent, REPORTED);
  for (const [name, part] of Object.entries(now.found)) bar(name, part, kindTotals[name]);

  document.documentElement.style.setProperty('--moved', `${(position - LOW) / (Number(sliders[0].max) - LOW)}`);
  sliders.forEach((s) => {
    s.value = `${position}`;
    s.setAttribute('aria-valuetext', s.dataset.valuetext!.replace(/\{(\w+)\}/g, (_, key) => ({ ...numbers, spam: f.whole(SPAM), ham: f.whole(HAM), recent: f.percent(now.recent, REPORTED) })[key as string]!));
  });
  resets.forEach((r) => (r.disabled = position === 0));
}

sliders.forEach((s) => s.addEventListener('input', () => show(s.valueAsNumber)));
resets.forEach((r) =>
  r.addEventListener('click', () => {
    show(0);
    r.closest('[data-limit-control]')!.querySelector('input')!.focus();
  }),
);
show(sliders[0].valueAsNumber); // A reload may bring back the position the visitor left.
