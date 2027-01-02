import type { ReactNode } from 'react';
import type { OutsideLink } from '../shared/elsewhere';
import type { HistoryItem } from '../shared/history';
import type { BasicWords } from '../shared/words';
import type { SceneName } from './scenes';

export type Two = [quiet: string, loud: string];
export type Risk = 'high' | 'middle' | 'low';

export interface Finding {
  id: string;
  title: string;
  risk: Risk;
  means: string;
  fix: string;
  closed: string;
}

export interface SecureDevProject {
  slug: string;
  name: string;
  who: string;
  year: string;
  kind: string;
  line: string;
  about: string;
  scene: SceneName;
  brief: string[];
  days: { day: string; title: string; text: string }[];
  found: Finding[];
  /** What was built, with a few lines of it. */
  made?: { about: string; file: string; code: string; tools: string[] };
  /** What it looks like on a computer and on a phone. */
  shown?: { title: string; text: string; web: ReactNode; app: ReactNode };
  after: string;
}

export interface SecureDevContent {
  name: string;
  role: string;
  headline: Two;
  intro: string;
  email: string;
  report: { title: string; about: string; doors: number; open: number[]; found: Finding[] };
  places: string[];
  wall: SceneName[];
  crafts: { id: string; glyph: 'eye' | 'key' | 'shield'; title: string; text: string }[];
  gaps: { title: string; text: string }[];
  sayings: { id: string; text: string; when: string }[];
  facts: { id: string; value: number; unit: string; text: string }[];
  projects: SecureDevProject[];
  offers: {
    id: string;
    name: string;
    price: string;
    time: string;
    text: string;
    gets: string[];
    best?: boolean;
  }[];
  steps: { id: string; title: string; text: string; gets: string; scene: SceneName }[];
  promises: { title: string; text: string }[];
  questions: { id: string; question: string; answer: string }[];
  toolbox: { id: string; title: string; items: string[] }[];
  about: { headline: string; story: string[]; print: string };
  history: HistoryItem[];
  links: OutsideLink[];
  note?: string;
  words: BasicWords & {
    work: string;
    workAbout: string;
    allWork: string;
    seeWork: string;
    method: string;
    methodTitle: Two;
    methodAbout: string;
    about: string;
    risks: Record<Risk, string>;
    means: string;
    fix: string;
    doors: string;
    doorsLabel: string;
    found: string;
    placesAbout: string;
    wall: Two;
    wallAction: string;
    crafts: Two;
    craftsAbout: string;
    gaps: Two;
    gapsLabel: string;
    sayings: string;
    before: string;
    after: string;
    facts: Two;
    factsAbout: string;
    read: string;
    offers: Two;
    offersAbout: string;
    best: string;
    choose: string;
    gets: string;
    promises: string;
    questions: Two;
    questionsAbout: string;
    show: string;
    hide: string;
    who: string;
    year: string;
    kind: string;
    brief: string;
    week: string;
    made: string;
    tools: string;
    toolbox: string;
    since: string;
    history: string;
    elsewhere: string;
    pins: string;
    end: Two;
  };
}
