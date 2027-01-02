import type { ReactNode } from 'react';
import type { Detail } from '../shared/detail';

export interface CaseStudyLink {
  label: string;
  href: string;
}

export interface CaseStudyAttempt {
  idea: string;
  why: string;
  kept: boolean;
  sketch?: ReactNode;
}

export interface CaseStudyStep {
  text: string;
  removed?: boolean;
}

export interface CaseStudyCase {
  slug: string;
  title: string;
  client: string;
  year: string;
  summary: string;
  cover: ReactNode;
  facts: { label: string; value: string }[];
  detail: Detail;
  problem: string[];
  attempts: CaseStudyAttempt[];
  steps: CaseStudyStep[];
  built: string[];
  change?: { before: ReactNode; after: ReactNode; caption: string };
  result: string[];
  link?: CaseStudyLink;
}

export interface CaseStudyContent {
  name: string;
  role: string;
  headline: string;
  intro: string;
  email: string;
  cases: CaseStudyCase[];
  about: {
    headline: string;
    portrait?: ReactNode;
    place: string;
    story: string[];
    ways: { title: string; text: string }[];
    questions: { id: string; question: string; usual: string; answer: string }[];
  };
  changes: { who: string; before: string; after: string }[];
  board: { kind: string; text: string }[];
  services: { title: string; text: string; gets: string[] }[];
  tools: { name: string; items: string[] }[];
  method: {
    headline: string;
    intro: string;
    draft: { text: string; cut?: number }[];
    labels: string[];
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
  links: CaseStudyLink[];
  note?: string;
  words: {
    changes: string;
    changesAbout: string;
    board: string;
    boardAbout: string;
    services: string;
    servicesAbout: string;
    gets: string;
    tools: string;
    beforeScreen: string;
    afterScreen: string;
    screen: string;
    skip: string;
    home: string;
    menu: string;
    cases: string;
    method: string;
    usual: string;
    fixAnswer: string;
    undoAnswer: string;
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
    letter: [name: string, message: string, email: string, end: string];
    ask: string;
    askAbout: string;
    missing: string;
    missingAbout: string;
  };
}
