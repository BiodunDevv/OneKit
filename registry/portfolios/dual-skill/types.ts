import type { ReactNode } from 'react';
import type { OutsideLink } from '../shared/elsewhere';
import type { BasicWords } from '../shared/words';

export type Craft = 'design' | 'code' | 'plan';
export type Thing = 'phone' | 'screen' | 'server' | 'store' | 'queue';

export interface Station {
  thing: Thing;
  name: string;
  text: string;
}

export interface Task {
  name: string;
  from: number;
  weeks: number;
}

export interface Side {
  id: string;
  craft: Craft;
  name: string;
  job: string;
  intro: string;
  enter: string;
  headline: string[];
  text: string;
  bands: [Band, Band, Band];
  belief: string;
  playTitle: string[];
  playText: string;
  tasks?: Task[];
  workTitle: string[];
  servicesTitle: string[];
  services: { name: string; text: string; price: string; gets: string[] }[];
  meet: string[];
}

export interface Band {
  word: string;
  by: string;
}

export interface DualProject {
  slug: string;
  side: string;
  name: string;
  who: string;
  year: string;
  line: string;
  web?: ReactNode;
  app?: [ReactNode, ReactNode, ReactNode];
  parts: [Station, Station, Station, Station];
  facts: [name: string, value: string][];
  story: { title: string; text: string }[];
  other: string;
}

export interface DualHome {
  lead: string;
  facts: [name: string, value: string][];
  week: {
    title: string[];
    text: string;
    days: { name: string; share: number; does: [string, string] }[];
  };
  skills: { title: string[]; text: string; own: [string[], string[]]; shared: string[] };
  work: { title: string[]; text: string };
  ask: { title: string[]; text: string; items: { question: string; answers: [string, string] }[] };
  way: { title: string[]; text: string; steps: { title: string; text: string; by: 0 | 1 | 2 }[] };
  hire: {
    title: string[];
    text: string;
    both: { name: string; text: string; price: string; gets: string[] };
  };
  questions: { title: string[]; items: { question: string; answer: string }[] };
}

export interface Look {
  skin: string;
  shade: string;
  lips: string;
  hair: string;
}

export interface DualContent {
  name: string;
  role: string;
  intro: string;
  email: string;
  look: Look;
  sides: [Side, Side];
  home: DualHome;
  projects: DualProject[];
  about: {
    headline: string[];
    story: string[];
    history: { years: string; role: string; place: string; about: string }[];
  };
  links: OutsideLink[];
  note?: string;
  words: BasicWords & {
    split: [string[], string[]];
    peek: string;
    tag: string;
    work: string;
    services: string;
    about: string;
    switch: string;
    open: string;
    down: string;
    shared: string;
    days: string;
    gets: string;
    who: string;
    year: string;
    other: string;
    shows: string;
    elsewhere: string;
    helloTitle: string[];
    to: string;
    stamp: string;
    subjects: [string, string];
    tune: {
      corner: string;
      space: string;
      size: string;
      title: string;
      text: string;
      action: string;
      back: string;
    };
    plan: {
      week: string;
      more: string;
      less: string;
      launch: string;
      onTime: string;
      late: string;
      back: string;
    };
    shell: { at: string; label: string; help: string; unknown: string };
  };
}
