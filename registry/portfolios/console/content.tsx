import { Inset, Scene } from '../shared/scene';
import { NextupDemo, PlainlyDemo, RelayDemo, TurnstileDemo } from './demos';
import { details } from './details';
import {
  NextupPicture,
  PlainlyPicture,
  PortraitPicture,
  RelayPicture,
  TurnstilePicture,
} from './pictures';
import type { ConsoleContent } from './types';

export const consoleContent: ConsoleContent = {
  name: 'Noor Haddad',
  role: 'Software engineer',
  headline: 'I build the parts of software you only notice when they break.',
  intro: 'Everything here runs. Type a command, or pick one.',
  email: 'noor@example.com',
  start: 'run relay',
  projects: [
    {
      slug: 'relay',
      name: 'Relay',
      year: '2026',
      language: 'TypeScript',
      line: 'A job line that survives a power cut.',
      about:
        'Relay runs small jobs one after another. If the machine stops in the middle of one, that job goes back to the front of the line.',
      picture: (
        <Scene
          photo={{
            src: 'photo-1683322499436-f4383dd59f5a',
            about: 'Blue network cables coming together in the dark',
          }}
        >
          <Inset>
            <RelayPicture />
          </Inset>
        </Scene>
      ),
      demo: <RelayDemo />,
      detail: details.relay,
      why: [
        'The first job line I wrote removed a job as soon as it started. When the machine stopped, that job was gone and nobody knew.',
        'Relay keeps hold of a job until it is finished. Starting and finishing are two separate moments, and that is the whole idea.',
      ],
      code: {
        file: 'relay.ts',
        about: 'A job only leaves once it is finished. If the power goes, it returns to the front.',
        text: `export function giveBack(queue: Queue): Queue {
  if (queue.held === null) return queue;
  return { ...queue, held: null, waiting: [queue.held, ...queue.waiting] };
}`,
      },
      choices: [
        {
          chose: 'One job at a time',
          over: 'Many at once',
          because: 'The order matters more than the speed for the work it does.',
        },
        {
          chose: 'A plain list',
          over: 'A database',
          because: 'You can open it, read it and mend it by hand.',
        },
      ],
      limits: [
        'It does not run jobs on more than one machine.',
        'A job that stops halfway runs again from its start, so it must be safe to repeat.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
    {
      slug: 'plainly',
      name: 'Plainly',
      year: '2025',
      language: 'TypeScript',
      line: 'Says what changed in a settings file, in words.',
      about:
        'Give Plainly two versions of a settings file. It tells you what was added, removed and changed, in sentences anyone can read.',
      picture: (
        <Scene
          photo={{
            src: 'photo-1763568258191-4095520e045b',
            about: 'A laptop, a notebook and a mug on a wooden desk',
          }}
        >
          <Inset>
            <PlainlyPicture />
          </Inset>
        </Scene>
      ),
      demo: <PlainlyDemo />,
      detail: details.plainly,
      why: [
        'Red and green lines are fine for people who read them all day. Everyone else has to ask what they mean.',
        'I wanted the person who approves a change to understand it without asking me.',
      ],
      code: {
        file: 'plainly.ts',
        about: 'It compares names, not lines. Moving a setting to another line is not a change.',
        text: `for (const [name, from] of old) {
  const to = now.get(name);
  if (to === undefined) changes.push({ kind: 'removed', name, from });
  else if (to !== from) changes.push({ kind: 'changed', name, from, to });
}`,
      },
      choices: [
        {
          chose: 'Names',
          over: 'Line numbers',
          because: 'People move settings around. That should not look like a change.',
        },
        {
          chose: 'Short sentences',
          over: 'Colours',
          because: 'A sentence can be pasted into a message and still make sense.',
        },
      ],
      limits: [
        'It reads simple files with one setting on each line.',
        'It does not know if a change is a good idea.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
    {
      slug: 'turnstile',
      name: 'Turnstile',
      year: '2024',
      language: 'TypeScript',
      line: 'Lets a crowd in without breaking the door.',
      about:
        'Turnstile slows down anyone who asks for too much at once. Everybody gets a few passes, and a new one arrives every moment.',
      picture: (
        <Scene
          photo={{
            src: 'photo-1785444817360-56e4b40da98d',
            about: 'A row of ticket gates in a bright station',
          }}
        >
          <Inset>
            <TurnstilePicture />
          </Inset>
        </Scene>
      ),
      demo: <TurnstileDemo />,
      detail: details.turnstile,
      why: [
        'One busy script can slow a service down for everyone. Blocking it is unfair when it only made a short burst.',
        'With passes, a short burst is fine. Only asking too much for too long has to wait.',
      ],
      code: {
        file: 'turnstile.ts',
        about: 'No timer runs in the background. The passes are counted when somebody asks.',
        text: `export function refill(bucket: Bucket, now: number, size: number, every: number): Bucket {
  const earned = Math.max(0, now - bucket.at) / every;
  return { tokens: Math.min(size, bucket.tokens + earned), at: now };
}`,
      },
      choices: [
        {
          chose: 'Passes that refill',
          over: 'A limit for each minute',
          because: 'Nobody has to wait for the clock to turn over.',
        },
        {
          chose: 'Counting when asked',
          over: 'A timer',
          because: 'A thousand quiet visitors then cost nothing.',
        },
      ],
      limits: [
        'It counts on one machine only.',
        'It slows people down. It does not know who they are.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
    {
      slug: 'nextup',
      name: 'Nextup',
      year: '2023',
      language: 'TypeScript',
      line: 'Write a schedule the way you would say it.',
      about:
        'Type “every friday at 4:30 pm” and Nextup gives you the real dates. You see them before anything is saved.',
      picture: (
        <Scene
          photo={{
            src: 'photo-1606327054476-256fc9690fe2',
            about: 'A printed calendar of the year on a white desk',
          }}
        >
          <Inset>
            <NextupPicture />
          </Inset>
        </Scene>
      ),
      demo: <NextupDemo />,
      detail: details.nextup,
      why: [
        'Schedules are often written as five numbers and stars. I have got them wrong more than once, and only found out on the day.',
        'Showing the next dates at once means a mistake is seen while you are still typing.',
      ],
      code: {
        file: 'nextup.ts',
        about: 'It walks forward a day at a time and keeps the days that match.',
        text: `for (let day = 0; found.length < count; day++) {
  const date = new Date(from);
  date.setDate(from.getDate() + day);
  date.setHours(plan.hour, plan.minute, 0, 0);
  if (plan.on.has(date.getDay()) && date > from) found.push(date);
}`,
      },
      choices: [
        {
          chose: 'A few words it knows well',
          over: 'Guessing',
          because: 'A wrong guess runs on the wrong day.',
        },
        {
          chose: 'Showing dates',
          over: 'Showing an explanation',
          because: 'You know your own week. You can see if it is wrong.',
        },
      ],
      limits: [
        'It reads English only.',
        'It knows days of the week, not “the last friday of the month”.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
  ],
  today: [
    {
      title: 'Delete the clever line.',
      text: 'If you were proud of it, the next person will be lost in it.',
    },
    {
      title: 'Name it after what it does.',
      text: 'If the name needs “and”, it is doing two things.',
    },
    {
      title: 'Write the error message first.',
      text: 'It makes you decide what can go wrong before it does.',
    },
    { title: 'Make it work twice.', text: 'Running something again should never make a mess.' },
    { title: 'Keep the boring tool.', text: 'You already know how it fails.' },
    { title: 'Read the code out loud.', text: 'The sentence you trip over is the part to change.' },
    { title: 'Stop while it works.', text: 'Save it, go for a walk, and look again after.' },
  ],
  about: {
    headline:
      'I like the quiet parts: lines, limits, clocks and the message you get when one of them fails.',
    place: 'Lisbon',
    portrait: <PortraitPicture name="Noor Haddad" />,
    story: [
      'I started by mending a booking system that lost one booking a week. It took me a month to find out why, and I have liked small causes ever since.',
      'Now I build the parts that sit under a product. I write them so the next person can read them on a bad day.',
    ],
    rules: [
      { title: 'Small enough to read', text: 'If it does not fit in one sitting, I split it.' },
      {
        title: 'Fails in the open',
        text: 'A loud mistake is mended today. A quiet one waits for a holiday.',
      },
      {
        title: 'Shown, not described',
        text: 'I would rather give you something to press than a page about it.',
      },
      {
        title: 'Nothing I cannot explain',
        text: 'If I do not know why it works, it is not finished.',
      },
    ],
    questions: [
      {
        id: 'demos',
        question: 'Are the projects here real?',
        answer:
          'They run in this page with the code you can read beside them. The full versions do more.',
      },
      {
        id: 'team',
        question: 'Do you work with a team?',
        answer:
          'Yes. I like to join one for a few months, build the part that is missing and leave it with them.',
      },
      {
        id: 'screens',
        question: 'Do you build screens too?',
        answer: 'Small ones. For a full product I work beside a designer.',
      },
      {
        id: 'start',
        question: 'How do we start?',
        answer:
          'Send me the part that breaks most often. I will tell you what I would look at first.',
      },
    ],
  },
  history: [
    {
      years: '2024 to now',
      role: 'Independent engineer',
      place: 'Lisbon',
      about: 'Job lines, limits and schedules for small teams.',
    },
    {
      years: '2021 to 2024',
      role: 'Senior engineer',
      place: 'Tern Travel',
      about: 'Kept bookings right while everything around them changed.',
    },
    {
      years: '2018 to 2021',
      role: 'Engineer',
      place: 'Quayside Post',
      about: 'Labels, pickups and the clock behind them.',
    },
    {
      years: '2016 to 2018',
      role: 'Support engineer',
      place: 'Tern Travel',
      about: 'Read every error before I wrote any.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
  note: 'Sample text. Noor and these projects are made up.',
  words: {
    pauseScreens: 'Stop the moving screens',
    playScreens: 'Let the screens move',
    skip: 'Skip to the page',
    home: 'home',
    main: 'Main',
    menu: 'Menu',
    projects: 'Projects',
    projectsAbout: 'Small parts that do one thing. Each one runs on its own page.',
    about: 'About',
    contact: 'Contact',
    command: 'Command',
    commandAbout: 'Type a command. “help” lists them all.',
    close: 'Close',
    press: 'Press / from any page',
    try: 'Try one',
    unknown: 'I do not know “{typed}”.',
    didYouMean: 'Did you mean “{near}”?',
    helpTitle: 'What you can type',
    help: [
      { command: 'run relay', about: 'Try a project here. A name on its own works too.' },
      { command: 'open relay', about: 'Read how it was made.' },
      { command: 'projects', about: 'See all of them.' },
      { command: 'today', about: 'One short lesson. It changes every day.' },
      { command: 'about', about: 'Who I am.' },
      { command: 'contact', about: 'How to write to me.' },
      { command: 'dark', about: 'Turn the lights off. “light” turns them on.' },
    ],
    allProjects: 'All projects',
    read: 'How it was made',
    moreAbout: 'More about me',
    today: 'Today',
    todayAbout: 'There is another one tomorrow.',
    light: 'The lights are on.',
    dark: 'The lights are off.',
    why: 'Why I made it',
    code: 'The part that matters',
    choices: 'What I chose',
    over: 'over {over}',
    limits: 'What it does not do',
    facts: { language: 'Written in', year: 'Made in' },
    next: 'Next project',
    rules: 'How I work',
    history: 'Where I have worked',
    elsewhere: 'Find me elsewhere',
    opens: 'Opens {site} in a new tab',
    newTab: 'opens in a new tab',
    questions: 'Before you write',
    questionsAbout: 'Short answers to what people ask first.',
    email: 'Email',
    top: 'Back to the top',
    ask: 'What breaks most often?',
    askAbout: 'Tell me about it. A few lines are enough.',
    write: 'Write the email',
    subject: 'Something keeps breaking',
    opened: 'Your email app is open',
    openedAbout: 'Your message is in it. Press send there.',
    again: 'Write another',
    missing: 'No page by that name',
    missingAbout: 'The address may have a small mistake in it. The projects are all still here.',
  },
};
