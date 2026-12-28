/** What the visitor needs to know first. Shown directly below the name. */
import type { Lang } from '../i18n/types';

export const CAREER_FACTS: Record<Lang, { term: string; value: string }[]> = {
  de: [
    { term: 'Gesucht', value: 'Pflichtpraktikum' },
    { term: 'Ab', value: 'Ende März 2027' },
    { term: 'Dauer', value: '5–6 Monate, Vollzeit' },
  ],
  en: [
    { term: 'Looking for', value: 'Mandatory internship' },
    { term: 'From', value: 'Late March 2027' },
    { term: 'Length', value: '5–6 months, full-time' },
  ],
};
