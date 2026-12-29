export type Lang = 'de' | 'en';

export interface ProjectLink {
  kind: 'repo' | 'demo' | 'site';
  label: string;
  href: string;
}

/** Which inline SVG diagram a case study shows. */
export type DiagramId = 'shop' | 'tud' | 'soc' | 'qa';

/** Screenshot keys, see src/components/Shot.astro. */
export type ShotId = 'ajschool' | 'shop-de' | 'shop-en' | 'wme' | 'boardgame-de' | 'boardgame-en' | 'sustainability';

/** Section anchors – language specific, mapped 1:1 for the language switch. */
export type SectionKey = 'projects' | 'about' | 'journey' | 'stack' | 'contact';

export interface CaseStudy {
  id: string;
  title: string;
  period: string;
  place: string;
  badge: string;
  /** One remark tied to the figure. Only facts that also appear in the text. */
  margin: string;
  caption: string;
  role: string;
  architecture: string;
  outcome: string;
  metric?: string;
  stack: string[];
  links: ProjectLink[];
  note?: string;
  specsTitle: string;
  specs: string[];
  shot?: ShotId;
  shotAlt?: string;
  diagram?: DiagramId;
  /** Localised labels rendered inside the SVG. */
  diagramLabels?: Record<string, string>;
  diagramTitle?: string;
  diagramDesc?: string;
}

export interface ArchiveItem {
  id: string;
  title: string;
  period: string;
  place: string;
  summary: string;
  facts?: string[];
  stack: string[];
  links: ProjectLink[];
  shot?: ShotId;
  shotAlt?: string;
  /** Recording hosted on this site; the cues are both the captions and the transcript. */
  video?: { file: 'sisdon'; label: string; transcript: string; cues: { from: number; to: number; text: string }[] };
}

export interface TimelineItem {
  period: string;
  place: string;
  title: string;
  org: string;
  details: string[];
}

export interface Dict {
  meta: { title: string; description: string; ogLocale: string; ogAlt: string };
  sections: Record<SectionKey, string>;
  nav: {
    skip: string;
    labels: Record<SectionKey, string>;
    toDark: string;
    toLight: string;
    themeHint: string;
    switchTo: string;
    home: string;
    primary: string;
  };
  hero: { name: [string, string]; lead: string; cvDe: string; cvEn: string; photoAlt: string };
  copyEmail: { copy: string; copied: string; srCopied: string };
  projects: {
    title: string;
    intro: string;
    archiveTitle: string;
    listTitle: string;
    figure: string;
    labels: Record<'period' | 'place' | 'type' | 'stack' | 'links' | 'architecture' | 'note', string>;
    cases: CaseStudy[];
    privacyNote: string;
    archive: ArchiveItem[];
  };
  about: {
    title: string;
    paragraphs: string[];
    benchTitle: string;
    modules: { code: string; name: string; focus: string }[];
    interestsTitle: string;
    interests: string[];
  };
  journey: {
    title: string;
    eduTitle: string;
    workTitle: string;
    education: TimelineItem[];
    experience: TimelineItem[];
  };
  stack: {
    title: string;
    blocks: { title: string; note: string; items: string[] }[];
    pillarsTitle: string;
    pillars: { title: string; text: string }[];
    languagesTitle: string;
    languages: { name: string; level: string; detail: string }[];
    certsTitle: string;
    certs: { name: string; date: string; issuer: string }[];
    awardsTitle: string;
    awards: string[];
  };
  contact: {
    title: string;
    lead: string;
    text: string;
    cvTitle: string;
    cvNote: string;
    profilesLabel: string;
    factsTitle: string;
    facts: { term: string; value: string }[];
    factsNote: string;
  };
  footer: { rights: string; built: string; privacy: string; top: string };
  note: {
    linkLabel: string;
    title: string;
    metaDescription: string;
    lead: string;
    back: string;
    update: string;
    meta: { term: string; value: string }[];
    sections: { heading: string; paragraphs: string[]; code?: string; codeCaption?: string }[];
    table: { caption: string; head: string[]; rows: string[][] };
    footnote: string;
  };
  spamDemo: {
    back: string;
    title: string;
    metaDescription: string;
    heading: string;
    lead: string;
    noScript: string;
    inputLabel: string;
    keyHint: string;
    inputHint: string;
    placeholder: string;
    contact: string;
    thread: string;
    submit: string;
    examplesTitle: string;
    /** Messages stay in English in both languages: the network knows no other. */
    examples: { label: string; text: string; note?: string }[];
    result: Record<'spam' | 'ham' | 'score' | 'towards' | 'away' | 'threshold' | 'unknown' | 'empty' | 'unreadable' | 'failed', string>;
    sections: { heading: string; paragraphs: string[] }[];
    /** Words in braces are replaced by numbers that follow the slider. */
    limit: Record<
      'title' | 'text' | 'move' | 'folder' | 'spam' | 'ham' | 'caught' | 'alarms' | 'missed' | 'passed' | 'baseline' | 'note' | 'slider' | 'strict' | 'lenient' | 'reset' | 'valueText',
      string
    >;
    recent: { title: string; text: string; cost: string; test: string; all: string; of: string; kinds: Record<string, string>; caveats: string[] };
    table: { title: string; caption: string; head: string[] } & Record<'precision' | 'recall' | 'falseAlarms' | 'missed' | 'f1' | 'f1Mean', string>;
    tableNote: string;
    source: string;
    privacyLink: string;
    meta: { term: string; value: string }[];
  };
  socDemo: {
    back: string;
    title: string;
    metaDescription: string;
    simulation: string;
    heading: string;
    lead: string;
    noScript: string;
    ruleset: Record<'legend' | 'original' | 'corrected', string>;
    incident: {
      title: string;
      lanes: Record<'attacker' | 'soc', string>;
      step: string;
      way: string;
      entry: string;
      next: string;
      again: string;
      silent: string;
      rule: string;
      missed: string;
      summary: string;
      first: string;
      never: string;
      dodge: string;
      restore: string;
      /** In the order of data.steps; the two ways in the order of the events there. */
      steps: { name: string; title: string; tactic: string; ways: { label: string; technique: string; why: string }[] }[];
    };
    explorer: { title: string; hint: string };
    list: string;
    count: string;
    events: Record<string, string>;
    sources: Record<string, string>;
    event: string;
    editHint: string;
    reset: string;
    verdict: Record<'fires' | 'none' | 'level' | 'medium' | 'high' | 'critical' | 'original' | 'closest' | 'nothingClose', string>;
    condition: Record<'met' | 'unmet' | 'exception' | 'exceptionUnmet' | 'parent' | 'empty', string>;
    chain: Record<'title' | 'none' | 'wazuh' | 'shuffle' | 'file' | 'noFile' | 'thehive' | 'caseTitle' | 'severity' | 'tags' | 'renamed', string>;
    versions: Record<'title' | 'text' | 'hit' | 'miss', string> & Record<'original' | 'renumbered' | 'corrected', { label: string; why: string }>;
    rules: { title: string; text: string; before: string; now: string; items: Record<string, { name: string; before: string; now: string }> };
    sections: { heading: string; paragraphs: string[] }[];
    privacyLink: string;
    meta: { term: string; value: string }[];
  };
  petriDemo: {
    back: string;
    title: string;
    metaDescription: string;
    simulation: string;
    heading: string;
    lead: string;
    noScript: string;
    scenario: { legend: string; items: Record<'blocked' | 'paper' | 'full' | 'empty', { name: string; hint: string }> };
    strategy: { legend: string; fifo: string; fit: string };
    places: Record<'slots' | 'queue' | 'free' | 'printing' | 'paper' | 'done', string>;
    transitions: Record<'submit' | 'start' | 'page' | 'finish' | 'refill', string>;
    guards: Record<'fifo' | 'fit' | 'page' | 'refill', string>;
    key: string[];
    bindings: Record<'submit' | 'start' | 'page' | 'finish' | 'refill' | 'bw' | 'color' | 'page1' | 'pages', string>;
    blocked: Record<'noSlot' | 'queueEmpty' | 'noPrinter' | 'headNeedsB' | 'noneFits' | 'idle' | 'noPaper' | 'printed' | 'notReady' | 'trayFull', string>;
    controls: Record<'title' | 'undo' | 'run' | 'pause' | 'restart' | 'step' | 'start' | 'finished' | 'stuck' | 'undone', string>;
    marking: Record<'title' | 'none' | 'job' | 'printer' | 'run' | 'sheets' | 'front', string>;
    invariants: Record<'title' | 'slots' | 'printers' | 'jobs' | 'holds' | 'broken', string>;
    /** The state graph. `counts` and `waits` describe one strategy, `row` one marking. */
    space: Record<'title' | 'text' | 'allFinish' | 'allStuck' | 'nothing' | 'play' | 'legend' | 'counts' | 'waits' | 'waitsOne' | 'noWaits' | 'jumped' | 'now', string> & {
      key: Record<'here' | 'walked' | 'finished' | 'stuck' | 'held' | 'ghost', string>;
      table: Record<'title' | 'number' | 'state' | 'go' | 'goTo' | 'row' | 'next' | 'idle' | 'run' | 'finished' | 'stuck' | 'held' | 'here', string>;
    };
    sections: { heading: string; paragraphs: string[] }[];
    plate: { term: string; value: string }[];
    privacyLink: string;
  };
  qaReport: {
    back: string;
    title: string;
    metaDescription: string;
    kind: string;
    heading: string;
    summary: string;
    facts: { term: string; value: string }[];
    contents: string;
    sections: Record<'scope' | 'defects' | 'tests' | 'coverage' | 'cost' | 'limits' | 'method', { heading: string; paragraphs: string[] }>;
    defectLabels: Record<'effect' | 'cause' | 'fix' | 'found', string>;
    defects: { id: string; name: string; effect: string; cause: string; fix: string; found: string }[];
    table: { caption: string; test: string; given: string; step: string; repaired: string; pass: string; fail: string; error: string; total: string; totals: string[]; rows: string[] };
    measures: { caption: string; measure: string; given: string; repaired: string; rows: [string, string, string][] };
    timing: { caption: string; size: string; repaired: string; tail: string; rows: [string, string, string][] };
    privacyLink: string;
  };
  privacy: {
    title: string;
    metaDescription: string;
    updated: string;
    back: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  notFound: { title: string; text: string; back: string };
}
