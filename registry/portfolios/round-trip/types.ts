import type { ReactNode } from 'react';
import type { Detail } from '../shared/detail';
import type { OutsideLink } from '../shared/elsewhere';
import type { HistoryItem } from '../shared/history';
import type { PhotoInfo } from '../shared/photo';
import type { BasicWords } from '../shared/words';

export type Layer = 'front' | 'back' | 'mobile';

export interface RoundTripProject {
  slug: string;
  name: string;
  year: string;
  who: string;
  line: string;
  about: string;
  picture: ReactNode;
  built: { layer: Layer; text: string }[];
  code: { title: string; text: string; file: string; lines: string[] };
  story: { title: string; text: string[] }[];
  after: string;
  detail: Detail;
}

export interface RoundTripContent {
  name: string;
  role: string;
  headline: [quiet: string, loud: string];
  intro: string;
  email: string;
  trip: {
    steps: { at: number; text: string }[];
    file: string;
    lines: string[];
    lit: number[][];
  };
  wall: PhotoInfo[];
  crafts: { layer: Layer; title: string; text: string }[];
  projects: RoundTripProject[];
  ship: { id: string; title: string; text: string; lines: string[] }[];
  tools: { name: string; items: string[] }[];
  about: {
    headline: string;
    story: string[];
    photo: PhotoInfo;
    questions: { id: string; question: string; answer: string }[];
  };
  history: HistoryItem[];
  links: OutsideLink[];
  note?: string;
  words: BasicWords & {
    layers: Record<Layer, string>;
    work: string;
    workTitle: [string, string];
    workAbout: string;
    allWork: string;
    seeWork: string;
    about: string;
    follow: string;
    press: string;
    queued: string;
    saved: string;
    redo: string;
    signal: string;
    slow: string;
    table: string;
    customer: string;
    fixing: string;
    ready: string;
    readyAbout: string;
    fixingAbout: string;
    wall: [string, string];
    wallAbout: string;
    crafts: [string, string];
    width: string;
    send: string;
    sent: string;
    retry: string;
    bigger: string;
    ship: [string, string];
    shipAbout: string;
    tools: [string, string];
    toolsAbout: string;
    who: string;
    year: string;
    built: string;
    after: string;
    history: string;
    elsewhere: string;
    questions: string;
    questionsAbout: string;
    end: [string, string];
    came: string;
    stayed: string;
  };
}
