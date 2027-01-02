import type { ReactNode } from 'react';
import type { Detail } from '../shared/detail';
import type { OutsideLink } from '../shared/elsewhere';
import type { HistoryItem } from '../shared/history';
import type { PhotoInfo } from '../shared/photo';
import type { BasicWords } from '../shared/words';

export type AppIcon =
  'book' | 'mic' | 'waves' | 'letter' | 'clock' | 'bus' | 'wind' | 'ear' | 'bird' | 'scale';

export interface Talk {
  ask: string;
  answer: string;
  from: string;
}

export interface AiLabProject {
  slug: string;
  name: string;
  icon: AppIcon;
  year: string;
  who: string;
  line: string;
  about: string;
  picture: ReactNode;
  talk: Talk;
  limits: string[];
  story: { title: string; text: string[] }[];
  after: string;
  detail: Detail;
}

export interface AiLabContent {
  name: string;
  role: string;
  headline: [quiet: string, loud: string];
  intro: string;
  email: string;
  wallpaper: PhotoInfo;
  projects: AiLabProject[];
  layers: { id: 'words' | 'sources' | 'doubt'; title: string; text: string }[];
  answer: { text: string; sources: string[]; sure: number };
  promises: { id: 'unsure' | 'undo' | 'source' | 'quiet'; title: string; text: string }[];
  tests: { ask: string; why: string; does: 'answers' | 'asks' | 'refuses' }[];
  doubt: { ask: string; says: string; sure: number }[];
  offers: { name: string; about: string; time: string; items: string[] }[];
  questions: { id: string; question: string; answer: string }[];
  about: { headline: string; story: string[]; photo: PhotoInfo };
  history: HistoryItem[];
  links: OutsideLink[];
  note?: string;
  words: BasicWords & {
    chat: {
      name: string;
      message: string;
      email: string;
      ready: string;
      next: string;
      change: string;
    };
    work: string;
    allWork: string;
    workTitle: [string, string];
    workAbout: string;
    seeWork: string;
    readMore: string;
    tests: string;
    testsTitle: [string, string];
    testsAbout: string;
    does: Record<'answers' | 'asks' | 'refuses', string>;
    doubt: [string, string];
    doubtAbout: string;
    need: string;
    says: string;
    sureOf: string;
    pass: string;
    about: string;
    laptop: string;
    apps: string;
    from: string;
    layers: [string, string];
    sure: string;
    sources: string;
    hub: [string, string];
    hubAbout: string;
    hears: string[];
    answers: string[];
    assistant: string;
    promises: [string, string];
    unsure: string;
    look: string;
    moved: string;
    undo: string;
    redo: string;
    page: string;
    quiet: string;
    offers: [string, string];
    offersAbout: string;
    choose: string;
    questions: [string, string];
    questionsAbout: string;
    thinking: string;
    who: string;
    year: string;
    talk: string;
    limits: string;
    after: string;
    history: string;
    elsewhere: string;
    end: [string, string];
    time: string;
  };
}
