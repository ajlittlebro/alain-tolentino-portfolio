import { de } from './de';
import { en } from './en';
import type { Dict, Lang, SectionKey } from './types';

export type { ArchiveItem, CaseStudy, DiagramId, Dict, Lang, ProjectLink, SectionKey, ShotId, TimelineItem } from './types';
export { PROFILE, REPOS, CV } from './shared';

const dicts: Record<Lang, Dict> = { de, en };

export const getDict = (lang: Lang): Dict => dicts[lang];

/** Equivalent routes between languages. */
export const ROUTES = {
  home: { de: '/', en: '/en/' },
  privacy: { de: '/datenschutz/', en: '/en/privacy/' },
  note: { de: '/notizen/layout-shift/', en: '/en/notes/layout-shift/' },
  spamDemo: { de: '/demos/spam-erkennung/', en: '/en/demos/spam-detection/' },
  petriDemo: { de: '/demos/petri-netz/', en: '/en/demos/petri-net/' },
  qaReport: { de: '/berichte/qa-liste/', en: '/en/reports/qa-list/' },
  socDemo: { de: '/demos/soc-regeln/', en: '/en/demos/soc-rules/' },
} as const;

export type RouteKey = keyof typeof ROUTES;

export const SECTION_ORDER: SectionKey[] = ['projects', 'about', 'journey', 'stack', 'contact'];
