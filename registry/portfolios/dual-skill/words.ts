import { basicWords } from '../shared/words';
import type { DualContent } from './types';

export const dualWords: DualContent['words'] = {
  ...basicWords,
  split: [
    ['One', 'head,'],
    ['Two', 'jobs.'],
  ],
  peek: 'Look at the {side}',
  tag: 'Sample person',
  work: 'Work',
  services: 'Services',
  about: 'About',
  switch: 'Switch to {side}',
  open: 'Open {name}',
  down: 'Keep going',
  shared: 'Both of me',
  days: 'The days',
  gets: 'What you get',
  who: 'For',
  year: 'Year',
  other: 'What the {job} in me added',
  shows: 'How it fits together',
  elsewhere: 'Elsewhere',
  helloTitle: ['Drop me', 'a card.'],
  askAbout: 'Pick the side you need, write a few lines, and your email app will post it.',
  to: 'Who is it for?',
  stamp: 'Stamp',
  subjects: ['Hello from your website', 'Hello from your website'],
  tune: {
    corner: 'Corners',
    space: 'Space',
    size: 'Title',
    title: 'Sunrise swim, Saturday',
    text: 'Meet at the steps at half past five. Bring a towel and a warm hat.',
    action: 'Count me in',
    back: 'Put it back',
  },
  plan: {
    week: 'Week {at}',
    more: 'Make {task} one week longer',
    less: 'Make {task} one week shorter',
    launch: 'We open in',
    onTime: 'Right on the line.',
    late: 'Late by {weeks}. Time to cut something.',
    back: 'Back to the plan',
  },
  shell: {
    at: 'you@desk:~$',
    label: 'Type help, then press Enter',
    help: 'work, services, hello, switch',
    unknown: 'Not a command here. Try help.',
  },
};

const mix = (one: string, part: number, two: string) =>
  `color-mix(in oklab, ${one} ${part}%, ${two})`;
const clay = mix('var(--destructive)', 42, 'var(--warning)');

export const tones = {
  deep: {
    skin: mix(clay, 66, 'black'),
    shade: mix(clay, 50, 'black'),
    lips: mix('var(--destructive)', 60, 'black'),
    hair: mix('white', 9, 'black'),
  },
  warm: {
    skin: mix(mix(clay, 62, 'var(--warning)'), 62, mix('white', 60, 'black')),
    shade: mix(clay, 62, mix('white', 30, 'black')),
    lips: mix('var(--destructive)', 62, 'black'),
    hair: mix(clay, 22, 'black'),
  },
  light: {
    skin: mix(clay, 30, 'white'),
    shade: mix(clay, 54, 'white'),
    lips: mix('var(--destructive)', 74, 'black'),
    hair: mix(clay, 48, 'black'),
  },
} satisfies Record<string, DualContent['look']>;
