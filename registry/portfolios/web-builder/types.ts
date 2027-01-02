import type { ReactNode } from 'react';
import type { Detail } from '../shared/detail';
import type { OutsideLink } from '../shared/elsewhere';
import type { HistoryItem } from '../shared/history';
import type { PhotoInfo } from '../shared/photo';
import type { BasicWords } from '../shared/words';

export interface YardProject {
  slug: string;
  name: string;
  year: string;
  kind: string;
  line: string;
  about: string;
  picture: ReactNode;
  tools: string[];
  story: { title: string; text: string[] }[];
  code: { file: string; text: string; why: string };
  lessons: { title: string; text: string }[];
  detail: Detail;
}

export interface YardPerson {
  id: string;
  name: string;
  job: string;
  city: string;
  lat: number;
  lon: number;
  zone: string;
  picture: string[];
  about: string;
}

export interface WebBuilderContent {
  name: string;
  role: string;
  headline: string;
  intro: string;
  email: string;
  picture: ReactNode;
  desk: PhotoInfo;
  projects: YardProject[];
  people: YardPerson[];
  steps: { id: string; title: string; text: string; picture: ReactNode }[];
  about: { headline: string; story: string[] };
  history: HistoryItem[];
  questions: { id: string; question: string; answer: string }[];
  links: OutsideLink[];
  note?: string;
  words: BasicWords & {
    projects: string;
    projectsAbout: string;
    allProjects: string;
    seeProjects: string;
    about: string;
    steps: string;
    stepsAbout: string;
    globe: string;
    globeAbout: string;
    globeLabel: string;
    globeHint: string;
    meet: string;
    crew: string;
    pick: string;
    people: string;
    peopleAbout: string;
    history: string;
    questions: string;
    questionsAbout: string;
    tools: string;
    kind: string;
    year: string;
    code: string;
    lessons: string;
  };
}
