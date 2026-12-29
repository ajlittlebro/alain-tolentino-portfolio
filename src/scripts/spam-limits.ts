// What the test shows for every position of the limit. Used to build the page and by the slider.
import data from '../assets/spam/limits.json';

export const COLUMNS = data.ham.length;
/** Positions of the slider: 0 is the original limit, one step is one column of the diagram. */
export const LOW = data.low;
export const HIGH = LOW + COLUMNS;

const sum = (counts: number[]) => counts.reduce((a, b) => a + b, 0);
const kinds = Object.entries(data.kinds);
export const ham = data.ham;
export const spam = data.spam;
export const HAM = sum(ham);
export const SPAM = sum(spam);
export const REPORTED = data.scams;
/** Share found at the original limit, for the three readings of an anonymised date. */
export const READINGS = Object.values(data.found);
export const kindTotals = Object.fromEntries(kinds.map(([name, counts]) => [name, sum(counts)]));

export function at(position: number) {
  const from = position - LOW;
  const above = (counts: number[]) => sum(counts.slice(from));
  const found = Object.fromEntries(kinds.map(([name, counts]) => [name, above(counts)]));
  const caught = above(spam);
  const alarms = above(ham);
  return {
    limit: 1 / (1 + Math.exp(-(data.limit + position * data.step))),
    caught,
    alarms,
    missed: SPAM - caught,
    passed: HAM - alarms,
    baseline: data.baseline[from],
    recent: sum(Object.values(found)),
    found,
  };
}

export function formats(lang: string) {
  const whole = new Intl.NumberFormat(lang);
  const three = new Intl.NumberFormat(lang, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 1 });
  const percent = new Intl.NumberFormat(lang, { style: 'percent' });
  return {
    whole: (n: number) => whole.format(n),
    limit: (n: number) => (n < 0.001 ? small : three).format(n),
    percent: (part: number, all: number) => percent.format(part / all),
  };
}
