import { basicWords } from '../shared/words';
import { details } from './details';
import { years } from './releases';
import { CoastlineScreen, KilnScreen, LarderScreen, TallyScreen } from './screens';
import type { FiftyTwoContent } from './types';

export const fiftyTwoContent: FiftyTwoContent = {
  name: 'Inês Duarte',
  role: 'app developer',
  title: 'Fifty-two',
  headline: 'One small release, every week.',
  intro:
    'I’m Inês, an app developer in Porto. I look after four apps, and one of them gets better every Friday.',
  email: 'ines@example.com',
  money: { currency: 'EUR', locale: 'en-IE' },
  apps: [
    {
      slug: 'tally',
      name: 'Tally',
      year: '2023',
      kind: 'Running',
      line: 'A running app that never makes you feel bad.',
      about:
        'Tally counts your runs and says nothing about the days between them. It starts with one tap and works without signal.',
      photo: {
        src: 'photo-1713445258115-27032e1038e9',
        about: 'Someone running on a path under blossoming trees',
      },
      screen: <TallyScreen />,
      detail: details.tally,
      tools: ['Swift', 'Kotlin', 'Core Location', 'SQLite'],
      story: [
        {
          title: 'The row of days was the problem',
          text: [
            'Most running apps count days in a row. Miss one, and the number goes back to zero. People told me they stopped running on that day.',
            'So Tally adds up. A missed day is an empty space, and the total is still there.',
          ],
        },
        {
          title: 'It has to survive a pocket',
          text: [
            'A run is an hour in which nobody looks at the screen. The phone locks, the signal goes and the battery drops.',
            'I write each point to the phone first, and only then draw it. If the app is closed halfway, the run is not lost.',
          ],
        },
      ],
      choices: [
        { title: 'No zero', text: 'There is no screen that tells you what you did not do.' },
        {
          title: 'Your street is private',
          text: 'A shared map leaves out the first and last 300 metres.',
        },
        { title: 'Gloves count', text: 'The start button fills the bottom of the screen.' },
      ],
    },
    {
      slug: 'larder',
      name: 'Larder',
      year: '2023',
      kind: 'Food at home',
      line: 'Cook what you have before it goes off.',
      about:
        'Larder knows what is in your kitchen and what to use first. Then it finds a dinner that needs no shopping.',
      photo: {
        src: 'photo-1605522283494-4901a98d458e',
        about: 'Carrots, chillies and a turnip on a kitchen counter in the sun',
      },
      screen: <LarderScreen />,
      detail: details.larder,
      tools: ['React Native', 'TypeScript', 'PostgreSQL', 'On-device text reading'],
      story: [
        {
          title: 'Nobody types in their fridge',
          text: [
            'My first version had a lovely form. Three people used it, and one of them was me.',
            'Now you take a picture of the receipt. The phone reads it, and the picture never leaves the phone.',
          ],
        },
        {
          title: 'Start from Tuesday’s spinach',
          text: [
            'Recipe apps ask what you want to eat. Larder asks what will not last until tomorrow, and works backwards from there.',
          ],
        },
      ],
      choices: [
        {
          title: 'Good enough',
          text: 'It guesses how long food keeps. You can correct it with a swipe.',
        },
        {
          title: 'Two people, one list',
          text: 'If both tick the milk, it is bought once.',
        },
        { title: 'Wet hands', text: 'Every button in a recipe is as tall as a thumb.' },
      ],
    },
    {
      slug: 'coastline',
      name: 'Coastline',
      year: '2024',
      kind: 'Walking',
      line: 'Walks by the sea, and when to turn back.',
      about:
        'Coastline shows paths along the coast with the tide and the light. The maps are saved, because cliffs have no signal.',
      photo: {
        src: 'photo-1605908082539-2fa8664357c9',
        about: 'Blue waves and cliffs at a small beach in Portugal',
      },
      screen: <CoastlineScreen />,
      detail: details.coastline,
      tools: ['Swift', 'Kotlin', 'MapLibre', 'Tide tables'],
      story: [
        {
          title: 'The path that is not there at four',
          text: [
            'Some beach paths are under water twice a day. The sign that says so is usually at the other end.',
            'Each walk knows its tide. If you would arrive too late, it says so before you leave the car.',
          ],
        },
        {
          title: 'A map for one afternoon',
          text: [
            'Saving a whole region took minutes, so people skipped it. I cut the map along the path, and now it takes a few seconds.',
          ],
        },
      ],
      choices: [
        {
          title: 'Turn back',
          text: 'It counts from sunset and tells you when half of the light is gone.',
        },
        {
          title: 'Birds first',
          text: 'Nesting paths disappear in spring. I do not argue with it.',
        },
        {
          title: 'Look up',
          text: 'Voice directions, so the phone can stay in your pocket.',
        },
      ],
    },
    {
      slug: 'kiln',
      name: 'Kiln',
      year: '2025',
      kind: 'Bookings',
      line: 'A pottery studio that runs itself on Saturdays.',
      about:
        'Kiln books wheels, classes and space in the oven for small pottery studios. It replaced a paper diary and a lot of phone calls.',
      photo: {
        src: 'photo-1595351298020-038700609878',
        about: 'Clay tools beside a turning pottery wheel',
      },
      screen: <KilnScreen />,
      detail: details.kiln,
      tools: ['React Native', 'TypeScript', 'Node.js', 'Stripe'],
      story: [
        {
          title: 'The diary had coffee on it',
          text: [
            'The studio booked everything in one paper diary. Two people could own the same wheel, and the phone rang through every class.',
          ],
        },
        {
          title: 'Two people, one wheel',
          text: [
            'The last place on Saturday is always taken by two people in the same second.',
            'The place is held for five minutes when you open it. The other person is told at once, and is offered the next one.',
          ],
        },
      ],
      choices: [
        {
          title: 'The pot is ready',
          text: 'The best message in the app. People come back for it.',
        },
        { title: 'Fair to both', text: 'Cancel before noon and you pay nothing.' },
        {
          title: 'Leave any time',
          text: 'A studio can take out all of its bookings as one file.',
        },
      ],
    },
  ],
  years,
  week: [
    {
      day: 'Monday',
      title: 'Read the messages',
      text: 'Every note from the week before, in one sitting. The same problem twice goes to the top.',
      tool: 'Inbox',
    },
    {
      day: 'Tuesday',
      title: 'Choose one thing',
      text: 'One, and small enough to finish. Everything else waits for its own week.',
      tool: 'Pencil',
    },
    {
      day: 'Wednesday',
      title: 'Build it',
      text: 'The phone stays off. This is the only day with no calls.',
      tool: 'Editor',
    },
    {
      day: 'Thursday',
      title: 'Try to break it',
      text: 'On a six-year-old phone, with large text, no signal and the screen reader on.',
      tool: 'Old phones',
    },
    {
      day: 'Friday',
      title: 'Release it',
      text: 'Ten people in a hundred get it first. If it is quiet by four, everyone does.',
      tool: 'Store',
    },
  ],
  offers: [
    {
      name: 'A look',
      about: 'For an app that feels slow or keeps crashing.',
      one: 900,
      both: 1400,
      each: 'for three days',
      gets: ['The five things worth fixing', 'The worst one, fixed', 'A call to go through it'],
      subject: 'A look at our app',
    },
    {
      name: 'A season',
      about: 'For an app that should get better every week.',
      one: 4800,
      both: 7200,
      each: 'a month',
      gets: ['A release every Friday', 'Notes people can read', 'Your code, in your account'],
      subject: 'A season',
    },
    {
      name: 'A first app',
      about: 'For an idea that belongs on a phone.',
      one: 18000,
      both: 26000,
      each: 'in twelve weeks',
      gets: [
        'On your phone in week two',
        'In the store by week ten',
        'Two weeks of looking after it',
      ],
      subject: 'A first app',
    },
  ],
  about: {
    headline: 'I used to disappear for a year, then release everything at once.',
    photo: {
      src: 'photo-1591264135623-4a9e876ba1b7',
      about: 'The iron bridge in Porto above the river and its old houses',
    },
    story: [
      'The last big one had forty new things in it. Three of them broke, and nobody could say which three.',
      'So I made a rule: one thing a week, every week, for a year. It made me calmer, and the apps got better faster than they ever had.',
      'I live near the river in Porto with two old phones in every drawer.',
    ],
    rules: [
      { title: 'It ends on Friday', text: 'If it is not ready, it gets smaller, not later.' },
      {
        title: 'One thing at a time',
        text: 'If something breaks, we both know what it was.',
      },
      { title: 'Old phones first', text: 'If it is smooth there, it is smooth everywhere.' },
      {
        title: 'Write it for people',
        text: '“Bug fixes” tells you nothing. My notes say what changed.',
      },
    ],
  },
  history: [
    {
      years: '2022 to now',
      role: 'App developer',
      place: 'on my own',
      about: 'Four apps of my own, and a few for people I like.',
    },
    {
      years: '2018 to 2022',
      role: 'iPhone developer',
      place: 'Banco Ribeira',
      about: 'The app that people open on the day they get paid.',
    },
    {
      years: '2015 to 2018',
      role: 'Junior developer',
      place: 'Estúdio Cais',
      about: 'Museum guides, tram tickets and one game about sardines.',
    },
  ],
  questions: [
    {
      id: 'friday',
      question: 'Is it really every Friday?',
      answer: 'Yes. Some weeks it is large and some weeks it is one word. The list is all there.',
    },
    {
      id: 'both',
      question: 'Do we need iPhone and Android?',
      answer:
        'Look at what your people carry. Starting with one is often right, and it is cheaper.',
    },
    {
      id: 'team',
      question: 'Can you work with our developers?',
      answer: 'I like it better that way. They will still be there when I am not.',
    },
    {
      id: 'own',
      question: 'Who owns the code?',
      answer: 'You do, from the first day. It lives in your account.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Inês, her apps and her prices are made up. Put your own here.',
  words: {
    ...basicWords,
    apps: 'Apps',
    appsTitle: 'Four apps I look after.',
    appsAbout: 'I made them, I answer the messages, and I still use each one every week.',
    allApps: 'View all apps',
    openApp: 'How {app} was made',
    releases: 'Releases',
    releasesTitle: 'Every release.',
    releasesAbout: 'Everything since the first app, in order. Some weeks were small.',
    allReleases: 'See every release',
    all: 'All',
    filter: 'Show one app',
    week: 'Week {week}',
    pickWeek: 'Pick a week',
    play: 'Play the year',
    pause: 'Pause the year',
    weekTitle: 'How a week goes.',
    weekAbout: 'The same five days each time. It sounds dull, and that is why it works.',
    yearTitle: 'Year by year.',
    pickYear: 'Pick a year',
    soFar: '{total} so far',
    before: 'Earlier months',
    after: 'Later months',
    offers: 'Work with me',
    offersAbout: 'Three ways, and a price for each. No forms first.',
    one: 'One phone',
    both: 'iPhone and Android',
    how: 'Which phones',
    choose: 'Ask for this',
    about: 'About',
    rules: 'The rules I keep',
    history: 'Before this',
    elsewhere: 'Find me elsewhere',
    questions: 'Asked every Friday',
    questionsAbout: 'If yours is not here, write to me.',
    tools: 'Made with',
    kind: 'What it is',
    since: 'Since',
    choices: 'Small decisions',
    latest: 'What changed',
    ask: 'What should Friday bring?',
    askAbout: 'Tell me about the app and who uses it. A few lines are enough.',
    subject: 'Hello, Inês',
  },
};
