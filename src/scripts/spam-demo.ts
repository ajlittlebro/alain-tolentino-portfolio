// Connects the form on the spam demo page with the network. Nothing typed here leaves the page.
import { createModel } from './spam-model.js';
import metaUrl from '../assets/spam/spam-model.json?url';
import weightsUrl from '../assets/spam/spam-weights.bin?url';

type Model = ReturnType<typeof createModel>;

const form = document.querySelector<HTMLFormElement>('[data-spam-form]')!;
const input = form.querySelector('textarea')!;
const result = document.querySelector<HTMLElement>('[data-spam-result]')!;
const part = (name: string) => result.querySelector<HTMLElement>(`[data-${name}]`)!;
const text = JSON.parse(form.dataset.labels!) as Record<
  'spam' | 'ham' | 'score' | 'unknown' | 'empty' | 'unreadable' | 'failed' | 'number' | 'link' | 'email' | 'none',
  string
>;
const number = new Intl.NumberFormat(document.documentElement.lang, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const placeholders: Record<string, string> = { '<num>': text.number, '<url>': text.link, '<email>': text.email };

let loading: Promise<Model> | undefined;
const load = () =>
  (loading ??= Promise.all([metaUrl, weightsUrl].map(async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url}: ${response.status}`);
    return response;
  }))
    .then(async ([meta, weights]) => createModel(await meta.json(), await weights.arrayBuffer()))
    .catch((error) => {
      loading = undefined; // The next click tries again.
      throw error;
    }));

/** On a phone the result starts below the visible area. */
const show = () => {
  result.hidden = false;
  result.scrollIntoView({ block: 'nearest' });
};

const message = (value: string) => {
  part('verdict').textContent = value;
  part('details').hidden = true;
  show();
};

let run = 0;
async function check(note = '') {
  const current = ++run;
  let model: Model;
  try {
    model = await load();
  } catch {
    if (current === run) message(text.failed);
    return;
  }
  if (current !== run) return; // A newer request is on its way.

  const r = model.classify(input.value);
  if (!r) return message(input.value.trim() ? text.unreadable : text.empty);

  const words = (sign: 1 | -1) =>
    r.effects
      .filter((e) => e.known && e.effect * sign > 0.05)
      .sort((a, b) => (b.effect - a.effect) * sign)
      .slice(0, 4)
      .map((e) => placeholders[e.token] ?? e.token)
      .join(', ') || text.none;

  part('verdict').textContent = r.spam ? text.spam : text.ham;
  part('score').textContent = text.score.replace('{score}', number.format(r.score));
  part('fill').style.width = `${r.score * 100}%`;
  part('towards').textContent = words(1);
  part('away').textContent = words(-1);
  const remarks = [note, r.unknown / r.tokens >= 0.5 ? text.unknown.replace('{unknown}', `${r.unknown}`).replace('{total}', `${r.tokens}`) : ''];
  part('note').textContent = remarks.filter(Boolean).join(' ');
  part('details').hidden = false;
  show();
}

// An edited text no longer matches the verdict on screen.
input.addEventListener('input', () => {
  run++;
  result.hidden = true;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  void check();
});

form.querySelectorAll<HTMLButtonElement>('[data-example]').forEach((button) =>
  button.addEventListener('click', () => {
    input.value = button.dataset.example!;
    void check(button.dataset.note);
  }),
);

// Fetch the 170 KB before the first click, but never report a failure nobody asked about.
load().catch(() => {});
