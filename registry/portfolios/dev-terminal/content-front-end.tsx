import { close, front, Showcase } from '../shared/showcase';
import { DraftDemo, RightawayDemo, StretchDemo, SwatchDemo } from './demos-front-end';
import { details } from './details-front-end';
import { PortraitPicture } from './pictures';
import type { DevTerminalContent } from './types';
import { devTerminalWords } from './words';

export const devTerminalContent: DevTerminalContent = {
  name: 'Teo Marchetti',
  role: 'Front-end engineer',
  headline: 'I build the part you touch, and I make it answer at once.',
  intro: 'Everything here runs. Type a command, or pick one.',
  email: 'teo@example.com',
  start: 'run stretch',
  projects: [
    {
      slug: 'stretch',
      name: 'Stretch',
      year: '2026',
      language: 'React and CSS',
      line: 'One card that fits wherever you put it.',
      about:
        'A furniture shop needed the same card in a shop window, a side list and a phone. Stretch looks at the space it has, and takes one of three shapes.',
      picture: <Showcase tone="main" pieces={front(details.stretch, 1)} />,
      demo: <StretchDemo />,
      detail: details.stretch,
      why: [
        'I used to write one layout for phones and one for computers. Then somebody put the phone card in a narrow column on a big screen, and it broke.',
        'A card does not care about the screen. It cares about its own box, so that is the only thing it asks about.',
      ],
      code: {
        file: 'card.css',
        about: 'It measures its own box. The screen is never mentioned.',
        text: `.shelf {
  container-type: inline-size;
}

@container (min-width: 42rem) {
  .card {
    grid-template-columns: 1.1fr 1fr;
  }
}`,
      },
      choices: [
        {
          chose: 'The size of the box',
          over: 'The size of the screen',
          because: 'The card can move to a new place and nobody has to call me.',
        },
        {
          chose: 'Three shapes',
          over: 'A shape for everything',
          because: 'Three can be drawn, tested and remembered.',
        },
      ],
      limits: [
        'It changes shape. It does not change the words, so long names still need care.',
        'Very old browsers only ever see the stack.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
    {
      slug: 'draft',
      name: 'Draft',
      year: '2025',
      language: 'TypeScript',
      line: 'A form that never forgets what you typed.',
      about:
        'Draft writes your words down on your own device while you type. Close the page, lose the power, come back on Thursday. They are still there.',
      picture: <Showcase tone="ink" pieces={close(details.draft)} />,
      demo: <DraftDemo />,
      detail: details.draft,
      why: [
        'My neighbour wrote to the council three times. The page lost the first two letters.',
        'Keeping a few words on a device is ten lines of code. It is the kindest ten lines I have written.',
      ],
      code: {
        file: 'draft.ts',
        about: 'It waits for a small pause, so it never gets in the way of your typing.',
        text: `useEffect(() => {
  const timer = setTimeout(() => {
    localStorage.setItem(name, text);
  }, 400);
  return () => clearTimeout(timer);
}, [name, text]);`,
      },
      choices: [
        {
          chose: 'Your own device',
          over: 'Our server',
          because: 'A letter you have not sent is nobody else’s business.',
        },
        {
          chose: 'Saving by itself',
          over: 'A save button',
          because: 'The people who lose things are the ones who did not press it.',
        },
      ],
      limits: [
        'It stays on one device. You cannot start on a phone and finish on a computer.',
        'On a shared computer, press “forget this” when you leave.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
    {
      slug: 'rightaway',
      name: 'Rightaway',
      year: '2025',
      language: 'React',
      line: 'Ticks first, asks the server after.',
      about:
        'Press a tick and it is ticked. The server hears about it a moment later. If it says no, the tick goes back and tells you why.',
      picture: <Showcase tone="tint" pieces={front(details.rightaway, 0)} />,
      demo: <RightawayDemo />,
      detail: details.rightaway,
      why: [
        'We share a list at home. On the slow wifi in the kitchen, every tick took a second, so we all pressed twice.',
        'Most of the time the server says yes. I show the yes, and keep a way back for the other times.',
      ],
      code: {
        file: 'rightaway.ts',
        about: 'What the server last agreed to is kept beside what you see. That is the way back.',
        text: `export const press = (item: Tick): Tick => ({
  ...item, on: !item.on, waiting: true,
});

export const settle = (item: Tick, ok: boolean): Tick =>
  ok
    ? { ...item, saved: item.on, waiting: false }
    : { ...item, on: item.saved, waiting: false };`,
      },
      choices: [
        {
          chose: 'Going back out loud',
          over: 'Trying again in secret',
          because: 'A list that lies is worse than a slow one.',
        },
        {
          chose: 'A small word',
          over: 'A spinner over the page',
          because: 'You can keep working while it saves.',
        },
      ],
      limits: [
        'It is for small things that can be undone. I would never use it for a payment.',
        'Two people can still press at once. The first one wins.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
    {
      slug: 'swatch',
      name: 'Swatch',
      year: '2024',
      language: 'TypeScript',
      line: 'Tells you when words are too pale to read.',
      about:
        'Swatch compares the words with the page behind them, and says in plain language who can read it. It started with a railway timetable.',
      picture: <Showcase tone="quiet" pieces={front(details.swatch, 1)} />,
      demo: <SwatchDemo />,
      detail: details.swatch,
      why: [
        'Pale grey on white looks calm on a good screen in a dark office. On a platform at noon it looks like nothing.',
        'The rule has been public for years. People skip it because the number means little to them, so I wrote the sentence.',
      ],
      code: {
        file: 'contrast.ts',
        about: 'Eyes do not see brightness in even steps. The first function puts that right.',
        text: `export function contrast(one: number, two: number) {
  const [low, high] = [brightness(one), brightness(two)]
    .sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
}`,
      },
      choices: [
        {
          chose: 'A sentence',
          over: 'A red cross',
          because: 'People fix what they understand.',
        },
        {
          chose: 'The nearest good colour',
          over: 'Black',
          because: 'The page should still look like the people who made it.',
        },
      ],
      limits: [
        'It looks at plain colours. Words on a photo still need an eye.',
        'Good contrast does not make a good sentence.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
  ],
  today: [
    { title: 'Put the mouse away.', text: 'Use your page with the keys for five minutes.' },
    { title: 'Try the longest name.', text: 'Somebody has it, and they will visit.' },
    { title: 'Slow the network down.', text: 'You will find the empty page you forgot to draw.' },
    { title: 'Move less.', text: 'If everything slides, nothing tells you anything.' },
    { title: 'Use the plain button.', text: 'The browser made a good one before you were hired.' },
    { title: 'Look at it outside.', text: 'The sun is the strictest reviewer I know.' },
    { title: 'Ship the small one.', text: 'The page you did not send is the fastest page.' },
  ],
  about: {
    headline:
      'I like the moment between a press and an answer. Most of my work is making it disappear.',
    place: 'Bologna',
    portrait: <PortraitPicture name="Teo Marchetti" look="curls" />,
    story: [
      'I began as a sign painter’s helper. You learn quickly that a letter has to be read from across the road, by someone who is not trying.',
      'Now I build pages and apps. I sit close to the designer, and I keep an old phone in my pocket to check what we said.',
    ],
    rules: [
      { title: 'Keys before mouse', text: 'If it works without a mouse, the rest is easy.' },
      { title: 'The old phone decides', text: 'If it is smooth there, it is smooth.' },
      {
        title: 'Move with a reason',
        text: 'A thing moves to show where it came from, or it stays.',
      },
      { title: 'Less on the wire', text: 'Every new package has to beat deleting one.' },
    ],
    questions: [
      {
        id: 'demos',
        question: 'Are the projects here real?',
        answer: 'They run in this page, with the code you can read beside them. Press everything.',
      },
      {
        id: 'design',
        question: 'Do you design too?',
        answer:
          'I finish what a designer starts: the hover, the empty page, the very long name. I do not draw the logo.',
      },
      {
        id: 'existing',
        question: 'Can you work in our code?',
        answer: 'Yes. I would rather mend one page properly than start all of them again.',
      },
      {
        id: 'start',
        question: 'How do we start?',
        answer: 'Send me the page people complain about. I will open it on my old phone.',
      },
    ],
  },
  race: [
    { id: 'rows', name: 'draw every row', text: 'All 5,000, even the ones nobody scrolls to.' },
    { id: 'page', name: 'draw a tenth', text: 'Better. Most of it is still out of sight.' },
    { id: 'window', name: 'draw what you see', text: 'Twenty rows. The rest wait for your thumb.' },
  ],
  services: [
    {
      file: 'website.md',
      title: 'Websites',
      text: 'The one people open first. Quick on a bad connection, and your team can change the words without me.',
      gets: [
        'Pages that open at once',
        'A place to edit the words',
        'Light, dark and every screen',
      ],
      tools: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    },
    {
      file: 'app.md',
      title: 'Apps in the browser',
      text: 'Lists, forms, tables and the hundred small states in between. It feels like it is already on your device.',
      gets: [
        'Screens that answer at once',
        'Every empty and broken state',
        'Tests for the main path',
      ],
      tools: ['React', 'TanStack Query', 'Playwright'],
    },
    {
      file: 'mobile.md',
      title: 'Apps for phones',
      text: 'One app for both kinds of phone, with the same parts as your website where it makes sense.',
      gets: ['One app, two stores', 'Works without signal', 'Help with the first release'],
      tools: ['React Native', 'Expo', 'TypeScript'],
    },
    {
      file: 'parts.md',
      title: 'A set of parts',
      text: 'Your buttons, fields and menus, made once and made well. The next page is then a matter of hours.',
      gets: ['Parts with every state', 'A page that shows them all', 'A week beside your team'],
      tools: ['React', 'Storybook', 'Figma'],
    },
    {
      file: 'faster.md',
      title: 'Make it faster',
      text: 'I measure your slowest page on my oldest phone, and take things away until it is not slow.',
      gets: [
        'Numbers before and after',
        'The three changes that matter',
        'A limit that keeps it so',
      ],
      tools: ['Chrome DevTools', 'Lighthouse', 'An old phone'],
    },
  ],
  tools: [
    { name: 'Languages', items: ['TypeScript', 'CSS', 'HTML', 'JavaScript'] },
    { name: 'Building', items: ['React', 'Next.js', 'React Native', 'Tailwind CSS'] },
    { name: 'Moving', items: ['CSS', 'Motion', 'The Web Animations API'] },
    { name: 'Checking', items: ['Playwright', 'Vitest', 'axe', 'A screen reader'] },
  ],
  manual: {
    title: 'teo(1)',
    headline: 'A manual for working with me.',
    labels: { use: 'How to use', options: 'Options', codes: 'How it ends' },
    use: ['teo [--page name] [--weeks n]', 'teo --old-phone', 'teo --stop'],
    options: [
      {
        flag: '--old-phone',
        text: 'One day with your page on my slowest phone, and a list of what I would fix first. You can stop there.',
      },
      {
        flag: '--page name',
        text: 'I build one page or screen from your drawings, with every state, in your own code.',
      },
      {
        flag: '--beside',
        text: 'I sit between your designer and your engineers. The questions get shorter every week.',
      },
      {
        flag: '--weeks n',
        text: 'Most pages take one to three. You see it running on the second day.',
      },
    ],
    codes: [
      { code: '0', text: 'It is live, it is quick, and your team changes it without me.' },
      { code: '1', text: 'The old page was fine. I say so, and you pay for one day.' },
      { code: '2', text: 'It is smooth on your phone and not on mine. Then I am not finished.' },
    ],
  },
  history: [
    {
      years: '2023 to now',
      role: 'Independent engineer',
      place: 'Bologna',
      about: 'Websites and apps for shops, councils and one small railway.',
    },
    {
      years: '2020 to 2023',
      role: 'Front-end engineer',
      place: 'Portico Rail',
      about: 'The timetable, on every screen from a watch to a station wall.',
    },
    {
      years: '2018 to 2020',
      role: 'Web developer',
      place: 'Studio Lanterna',
      about: 'Eleven shops, and the parts they all shared.',
    },
    {
      years: '2016 to 2018',
      role: 'Sign painter’s helper',
      place: 'Bologna',
      about: 'Learned to leave space around a letter.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
  note: 'Sample text. Teo and these projects are made up.',
  words: {
    ...devTerminalWords,
    race: 'Draw only what people see.',
    raceAbout:
      'Build a list of 5,000 names, three ways. It runs on your device, now, and the times are yours.',
    raceEnd: 'Here, drawing only what you see was {times} times faster.',
    servicesAbout: 'Five things I build, each in its own file. Use the arrow keys if you like.',
    projectsAbout: 'Small parts you can press. Each one runs on its own page.',
    help: devTerminalWords.help.map((item) => ({
      ...item,
      command: item.command.replace('relay', 'stretch'),
    })),
    ask: 'Which page do people complain about?',
    askAbout: 'Send me the address. I will open it on my old phone.',
    subject: 'A page that needs you',
  },
};
