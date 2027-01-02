import type { ReactNode } from 'react';
import type { Detail } from '../shared/detail';
import type { OutsideLink } from '../shared/elsewhere';
import type { HistoryItem } from '../shared/history';
import type { PhotoInfo } from '../shared/photo';
import type { BasicWords } from '../shared/words';

export interface Release {
  week: number;
  app: string;
  version: string;
  text: string;
  photo?: string;
}

export interface WorkYear {
  year: number;
  about: string;
  releases: Release[];
}

export interface AppMakerApp {
  slug: string;
  name: string;
  year: string;
  kind: string;
  line: string;
  about: string;
  picture: ReactNode;
  screen: ReactNode;
  tools: string[];
  story: { title: string; text: string[] }[];
  choices: { title: string; text: string }[];
  detail: Detail;
}

export interface Offer {
  name: string;
  about: string;
  one: number;
  both: number;
  each: string;
  gets: string[];
  subject: string;
}

export interface AppMakerContent {
  name: string;
  role: string;
  title: string;
  headline: string;
  intro: string;
  email: string;
  money: { currency: string; locale: string };
  apps: AppMakerApp[];
  years: [WorkYear, ...WorkYear[]];
  week: { day: string; title: string; text: string; tool: string }[];
  offers: Offer[];
  about: {
    headline: string;
    photo: PhotoInfo;
    story: string[];
    rules: { title: string; text: string }[];
  };
  history: HistoryItem[];
  questions: { id: string; question: string; answer: string }[];
  links: OutsideLink[];
  note?: string;
  words: BasicWords & {
    apps: string;
    appsTitle: string;
    appsAbout: string;
    allApps: string;
    openApp: string;
    releases: string;
    releasesTitle: string;
    releasesAbout: string;
    allReleases: string;
    all: string;
    filter: string;
    week: string;
    pickWeek: string;
    play: string;
    pause: string;
    weekTitle: string;
    weekAbout: string;
    yearTitle: string;
    pickYear: string;
    soFar: string;
    before: string;
    after: string;
    offers: string;
    offersAbout: string;
    one: string;
    both: string;
    how: string;
    choose: string;
    about: string;
    rules: string;
    history: string;
    elsewhere: string;
    questions: string;
    questionsAbout: string;
    tools: string;
    kind: string;
    since: string;
    choices: string;
    latest: string;
  };
}
