import { Showcase, trio } from '../shared/showcase';
import { details } from './details-mobile';
import { years } from './releases-mobile';
import type { AppMakerContent } from './types';
import { words } from './words';

export const appMakerContent: AppMakerContent = {
  name: 'Hamza Idrissi',
  role: 'freelance mobile developer',
  title: 'Every Friday',
  headline: 'Your app, on your own phone, every Friday.',
  intro:
    'I’m Hamza, a freelance mobile developer in Casablanca. I build iPhone and Android apps for small businesses, and you hold a new version at the end of each week.',
  email: 'hamza@example.com',
  money: { currency: 'EUR', locale: 'en-IE' },
  apps: [
    {
      slug: 'lane-four',
      name: 'Lane Four',
      year: '2024',
      kind: 'Swimming pool',
      line: 'Know which lane is empty before you leave the house.',
      about:
        'Lane Four is the app of a town swimming pool. It shows how busy each lane is, holds your card and books lessons.',
      picture: <Showcase tone="main" pieces={trio(details['lane-four'], 0, 1, 2)} />,
      screen: details['lane-four'].phones.views[0],
      detail: details['lane-four'],
      tools: ['Kotlin', 'Swift', 'Room', 'Firebase'],
      story: [
        {
          title: 'Nobody asked for an app',
          text: [
            'The pool wanted a better website. I stood at the door for two evenings and asked everybody why they were late. They had been looking for a lane.',
            'The website had a picture of the pool. It should have had a picture of the queue.',
          ],
        },
        {
          title: 'A card that works under water',
          text: [
            'The changing rooms are under the pool, and there is no signal. The old card needed the internet to open.',
            'Now the phone keeps its own copy and the desk checks it later. In two years, it has disagreed twice.',
          ],
        },
      ],
      choices: [
        {
          title: 'Wet screens',
          text: 'A wet screen thinks that you pressed four things. So there is only one thing to press.',
        },
        {
          title: 'The lifeguard decides',
          text: 'A person counts, not a camera. It was faster to build and nobody had to be filmed.',
        },
        {
          title: 'Quiet hour',
          text: 'The first page says when it will be calm, not only how it is now.',
        },
      ],
    },
    {
      slug: 'good-boy',
      name: 'Good Boy',
      year: '2024',
      kind: 'Dog walks',
      line: 'A photo, a map and a clean dog by noon.',
      about:
        'Good Boy connects five dog walkers with sixty dogs. Owners see the walk, and walkers see which key opens the blue door.',
      picture: <Showcase tone="tint" pieces={trio(details['good-boy'], 0, 2, 1)} />,
      screen: details['good-boy'].phones.views[1],
      detail: details['good-boy'],
      tools: ['React Native', 'TypeScript', 'Maps', 'Stripe'],
      story: [
        {
          title: 'I walked four dogs',
          text: [
            'With four leads you have half a hand for a phone. My first design needed two hands and a place to sit down.',
            'Everything a walker needs is now one large button, and it changes as the walk goes on.',
          ],
        },
        {
          title: 'The map knew too much',
          text: [
            'A map of a daily walk says where you live and when you are out. We had sent sixty of those a day.',
            'The line now begins a few streets away. Only the owner sees the rest.',
          ],
        },
      ],
      choices: [
        {
          title: 'The photo is the receipt',
          text: 'No photo, no payment. Walkers like it even more than the owners do.',
        },
        { title: 'Keys have names', text: '“Blue, sticky” is better than key 14 when it rains.' },
        {
          title: 'No stars',
          text: 'Nobody rates a dog walker with three stars. You talk to them.',
        },
      ],
    },
    {
      slug: 'open-bench',
      name: 'Open Bench',
      year: '2025',
      kind: 'Bike repairs',
      line: 'It tells you when your bike is ready, so nobody has to ask.',
      about:
        'Open Bench keeps the list in seven bike workshops. Mechanics talk to it, and customers say yes to a price from wherever they are.',
      picture: <Showcase tone="ink" pieces={trio(details['open-bench'], 0, 1, 3)} />,
      screen: details['open-bench'].phones.views[1],
      detail: details['open-bench'],
      tools: ['Flutter', 'Dart', 'SQLite', 'Speech on the phone'],
      story: [
        {
          title: 'The phone rang 40 times',
          text: [
            'I counted, on a Tuesday. Thirty-one people asked if their bike was ready. It was ready for twenty of them.',
            'The app has one clever idea: it says so first.',
          ],
        },
        {
          title: 'Nobody types with oil on their hands',
          text: [
            'The mechanics had been given a tablet before. It was under a box.',
            'So you can talk to this one. It repeats what it heard and asks about the part it did not understand.',
          ],
        },
      ],
      choices: [
        {
          title: 'A price before the work',
          text: 'You say yes first. The arguments at the counter have stopped.',
        },
        {
          title: 'Saved on the spot',
          text: 'It works in a cellar. When you go upstairs, it catches up.',
        },
        {
          title: 'The bell',
          text: 'A real bell rings when a bike is finished. It was the mechanics’ idea and it is the best one.',
        },
      ],
    },
  ],
  years,
  week: [
    {
      day: 'Monday',
      title: 'We talk for 20 minutes',
      text: 'You held the last version all weekend. Tell me where your thumb got stuck.',
      tool: 'Phone call',
    },
    {
      day: 'Tuesday',
      title: 'I draw and ask',
      text: 'Two screens, not twelve. You answer with a voice message, if you like.',
      tool: 'Pencil',
    },
    {
      day: 'Wednesday',
      title: 'Android',
      text: 'I start with the cheapest phone your customers have. It never lies.',
      tool: 'Kotlin',
    },
    {
      day: 'Thursday',
      title: 'iPhone',
      text: 'The same thing, made properly for the other half. It should not look copied.',
      tool: 'Swift',
    },
    {
      day: 'Friday',
      title: 'It is on your phone',
      text: 'Before lunch, with three lines about what changed. Then you take it home.',
      tool: 'Test version',
    },
  ],
  offers: [
    {
      name: 'A rescue',
      about: 'For an app that crashes, or a developer who stopped answering.',
      one: 1200,
      both: 1900,
      each: 'for one week',
      gets: [
        'It runs on my machine, and yours',
        'The worst crash, fixed',
        'A list of the rest, in order',
      ],
      subject: 'Please rescue our app',
    },
    {
      name: 'A helping hand',
      about: 'For a team that has no one for phones.',
      one: 3600,
      both: 5400,
      each: 'a month',
      gets: [
        'A version every Friday',
        'I come to your meetings, briefly',
        'Your developers can read my code',
      ],
      subject: 'A helping hand',
    },
    {
      name: 'From zero',
      about: 'For a business that needs its first app.',
      one: 14000,
      both: 21000,
      each: 'in ten weeks',
      gets: [
        'On your phone in the first week',
        'Both stores, and their questions',
        'Three months of fixing for free',
      ],
      subject: 'An app from zero',
    },
  ],
  about: {
    headline: 'I learned more from a wet swimming pool than from any office.',
    photo: {
      src: 'photo-1767936925324-3f8883d74b26',
      about: 'An old stone arch in Casablanca opens onto a quiet white courtyard',
    },
    story: [
      'I worked for a large agency that showed clients beautiful films of their app. They held it for the first time in month seven. Then we all started again.',
      'So I do the opposite. It is on your phone in the first week, and it is ugly, and we both learn something.',
      'I live near the old port with one patient cat and fourteen phones.',
    ],
    rules: [
      {
        title: 'You hold it',
        text: 'A picture of an app always works. Only the app itself can disappoint you early enough.',
      },
      { title: 'I go there', text: 'One day in your shop, pool or cellar before I write a line.' },
      { title: 'The cheapest phone', text: 'If it is quick on that one, I go home.' },
      {
        title: 'I can leave',
        text: 'Your accounts, your code, your names on it. You could replace me by Monday.',
      },
    ],
  },
  history: [
    {
      years: '2024 to now',
      role: 'Mobile developer',
      place: 'Self-employed',
      about: 'Three clients at a time. All three have my phone number.',
    },
    {
      years: '2020 to 2024',
      role: 'Android lead',
      place: 'Atlas Digital',
      about: 'A taxi app and a bank. I fixed the taxi app in a taxi.',
    },
    {
      years: '2017 to 2020',
      role: 'Junior developer',
      place: 'Studio Médina',
      about: 'Museum guides, and a radio for a city bus.',
    },
  ],
  questions: [
    {
      id: 'both',
      question: 'Do we need both iPhone and Android?',
      answer: 'Ask ten of your customers to hold up their phones. We will do what you see.',
    },
    {
      id: 'one',
      question: 'One code for both, or two?',
      answer:
        'Often one. If the app lives on the camera, the map or the lock screen, two is better. I tell you before we start.',
    },
    {
      id: 'store',
      question: 'Who deals with the stores?',
      answer: 'I do, in your account. They will ask odd questions, and I have heard most of them.',
    },
    {
      id: 'late',
      question: 'What if Friday comes and it is not done?',
      answer: 'You get what works, and one honest line about what does not.',
    },
    {
      id: 'after',
      question: 'And when the app is finished?',
      answer:
        'Phones change every autumn. A few days a year keep it healthy. I can do that, or teach someone.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Hamza, the clients and the prices are made up. Put your own here.',
  words: {
    ...words,
    appsTitle: 'Three apps, three wet coats.',
    appsAbout: 'A pool, a park and a cellar. I spent a day in each one before I opened my laptop.',
    releases: 'Fridays',
    releasesTitle: 'Every Friday so far.',
    releasesAbout: 'What my clients had on their phones at the end of each week.',
    allReleases: 'See every Friday',
    weekTitle: 'Your week with me.',
    weekAbout:
      'Twenty minutes on Monday, and a new version on Friday. The days in between are mine.',
    yearTitle: 'What landed when.',
    offers: 'Hire me',
    offersAbout: 'Three ways to work, each with a price. One phone or both.',
    rules: 'How I like to work',
    history: 'Before this',
    questions: 'Asked on Mondays',
    questionsAbout: 'If yours is not here, call me.',
    choices: 'Decisions from the field',
    ask: 'What should your phone do?',
    askAbout: 'Tell me who will hold it and where they will stand. A few lines are enough.',
    subject: 'Hello, Hamza',
  },
};
