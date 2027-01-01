import type { ReactNode } from 'react';
import type { Detail } from '../shared/detail';

export interface CasebookLink {
  label: string;
  href: string;
}

export interface CasebookAttempt {
  idea: string;
  why: string;
  kept: boolean;
  sketch?: ReactNode;
}

export interface CasebookStep {
  text: string;
  removed?: boolean;
}

export interface CasebookCase {
  slug: string;
  title: string;
  client: string;
  year: string;
  summary: string;
  cover: ReactNode;
  facts: { label: string; value: string }[];
  detail: Detail;
  problem: string[];
  attempts: CasebookAttempt[];
  steps: CasebookStep[];
  built: string[];
  change?: { before: ReactNode; after: ReactNode; caption: string };
  result: string[];
  link?: CasebookLink;
}

export interface CasebookContent {
  name: string;
  role: string;
  headline: string;
  intro: string;
  email: string;
  cases: CasebookCase[];
  about: {
    headline: string;
    portrait?: ReactNode;
    place: string;
    story: string[];
    ways: { title: string; text: string }[];
    questions: { id: string; question: string; answer: string }[];
  };
  history: { years: string; role: string; place: string; about: string }[];
  weekly: {
    messages: { where: string; bad: string; good: string; why: string }[];
    words: {
      title: string;
      text: string;
      action: string;
      undo: string;
      before: string;
      after: string;
      previous: string;
      next: string;
    };
  };
  links: CasebookLink[];
  note?: string;
  words: {
    pauseScreens: string;
    playScreens: string;
    skip: string;
    home: string;
    menu: string;
    cases: string;
    about: string;
    contact: string;
    history: string;
    open: string;
    allCases: string;
    contents: string;
    problem: string;
    attempts: string;
    kept: string;
    dropped: string;
    steps: string;
    removed: string;
    built: string;
    result: string;
    nextCase: string;
    see: string;
    casesAbout: string;
    stepGone: string;
    stepsGone: string;
    moreAbout: string;
    ways: string;
    elsewhere: string;
    opens: string;
    newTab: string;
    questions: string;
    questionsAbout: string;
    email: string;
    top: string;
    before: string;
    after: string;
    write: string;
    subject: string;
    opened: string;
    openedAbout: string;
    again: string;
    ask: string;
    askAbout: string;
    missing: string;
    missingAbout: string;
  };
}
