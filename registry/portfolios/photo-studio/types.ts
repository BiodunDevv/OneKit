import type { Detail } from '../shared/detail';
import type { OutsideLink } from '../shared/elsewhere';
import type { HistoryItem } from '../shared/history';
import type { PhotoInfo } from '../shared/photo';
import type { Row } from '../shared/screens';
import type { BasicWords } from '../shared/words';

export interface SheetFrame {
  photo: PhotoInfo;
  note: string;
  at?: [x: number, y: number];
}

export interface RollGallery {
  opening: string;
  facts: Detail['facts'];
  desk: Omit<Detail['desk'], 'view'>;
  phones: { title: string; text: string };
  votes: [person: string, text: string][];
  talk: [who: 'me' | 'them', text: string][];
  plan: {
    title: string;
    small: string;
    light: string;
    wet?: boolean;
    done: number;
    steps: Row[];
  };
  crew: Row[];
  ask: string;
}

export interface Roll {
  slug: string;
  name: string;
  year: string;
  kind: string;
  who: string;
  line: string;
  about: string;
  kept: number;
  frames: SheetFrame[];
  story: { title: string; text: string[] }[];
  prints: [number, number];
  gallery: RollGallery;
  after: { title: string; text: string[] };
}

export interface PhotoStudioContent {
  name: string;
  role: string;
  headline: string;
  intro: string;
  email: string;
  statement: string;
  rolls: Roll[];
  services: { id: string; name: string; text: string; time: string; photo: PhotoInfo }[];
  packages: {
    id: string;
    name: string;
    text: string;
    price: string;
    time: string;
    keeps: number;
    gets: string[];
  }[];
  days: { at: string; title: string; text: string }[];
  about: { headline: string; story: string[]; photo: PhotoInfo };
  people: { name: string; job: string; about: string; roll: string; frame: number }[];
  history: HistoryItem[];
  questions: { id: string; question: string; answer: string }[];
  links: OutsideLink[];
  note?: string;
  words: BasicWords & {
    work: string;
    workAbout: string;
    workTitle: string;
    allWork: string;
    seeWork: string;
    prices: string;
    pricesTitle: string;
    pricesAbout: string;
    keeps: string;
    choose: string;
    days: string;
    about: string;
    pick: string;
    frame: string;
    before: string;
    after: string;
    kept: string;
    dropped: string;
    seeRoll: string;
    services: string;
    servicesAbout: string;
    roll: string;
    rollAbout: string;
    kind: string;
    year: string;
    who: string;
    people: string;
    peopleAbout: string;
    favourite: string;
    history: string;
    questions: string;
    questionsAbout: string;
    end: string;
    endAbout: string;
  };
}
