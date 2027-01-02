import type { ReactNode } from 'react';
import type { Detail } from '../shared/detail';
import type { OutsideLink } from '../shared/elsewhere';
import type { HistoryItem } from '../shared/history';
import type { PhotoInfo } from '../shared/photo';
import type { BasicWords } from '../shared/words';

export interface DesignStudioProject {
  slug: string;
  name: string;
  year: string;
  role: string;
  line: string;
  about: string;
  picture: ReactNode;
  story: { title: string; text: string[] }[];
  details: { title: string; text: string }[];
  detail: Detail;
}

export interface DesignStudioContent {
  name: string;
  role: string;
  headline: string;
  intro: string;
  email: string;
  greetings: { from: number; text: string }[];
  hours: { from: number; photo: PhotoInfo }[];
  projects: DesignStudioProject[];
  about: {
    headline: string;
    story: string[];
    photo: PhotoInfo;
    day: { hour: number; title: string; text: string; photo: PhotoInfo }[];
    questions: { id: string; question: string; answer: string }[];
  };
  plan: { day: string; title: string; text: string }[];
  offers: { name: string; text: string; time: string; gets: string[] }[];
  end: { title: string; text: string; photo: PhotoInfo };
  history: HistoryItem[];
  links: OutsideLink[];
  note?: string;
  words: BasicWords & {
    work: string;
    workAbout: string;
    ways: string;
    weekTitle: string;
    weekAbout: string;
    plan: string;
    planAbout: string;
    about: string;
    allWork: string;
    seeWork: string;
    hour: string;
    now: string;
    role: string;
    year: string;
    details: string;
    day: string;
    dayAbout: string;
    offers: string;
    offersAbout: string;
    choose: string;
    history: string;
    elsewhere: string;
    questions: string;
    questionsAbout: string;
    moreAbout: string;
  };
}
