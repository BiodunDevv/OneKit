import { close, front, Showcase } from '../shared/showcase';
import { NextupDemo, PlainlyDemo, RelayDemo, TurnstileDemo } from './demos';
import { details } from './details';
import { PortraitPicture } from './pictures';
import type { DevTerminalContent } from './types';
import { devTerminalWords } from './words';

export const devTerminalContent: DevTerminalContent = {
  name: 'Noor Haddad',
  role: 'Back-end engineer',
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
      picture: <Showcase tone="main" pieces={close(details.relay)} />,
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
      picture: <Showcase tone="ink" pieces={front(details.plainly, 1)} />,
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
      picture: <Showcase tone="tint" pieces={close(details.turnstile)} />,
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
      picture: <Showcase tone="quiet" pieces={front(details.nextup, 1)} />,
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
  race: [
    {
      id: 'one',
      name: 'look at every name',
      text: 'Start at the top and keep going. Fine for a short list.',
    },
    {
      id: 'half',
      name: 'open it in the middle',
      text: 'Like a phone book. Each look throws half of it away.',
    },
    {
      id: 'set',
      name: 'ask the index',
      text: 'A set knows where each name is. It barely looks at all.',
    },
  ],
  services: [
    {
      file: 'backend.md',
      title: 'Back ends',
      text: 'The part that remembers. Accounts, bookings, payments and the rules that keep them right when two people press at once.',
      gets: [
        'An API with examples that run',
        'Tests for the parts that hold money',
        'One page on how it fails',
      ],
      tools: ['TypeScript', 'Go', 'PostgreSQL', 'Redis'],
    },
    {
      file: 'data.md',
      title: 'Data',
      text: 'Your numbers live in six places and do not agree. I bring them to one, every night, and say so when one is late.',
      gets: ['One table people trust', 'A check on every step', 'Reports that load at once'],
      tools: ['Python', 'SQL', 'dbt', 'Airflow'],
    },
    {
      file: 'platform.md',
      title: 'Platforms',
      text: 'Releases without a meeting. Your team presses one button, and there is another to go back.',
      gets: [
        'A release in minutes',
        'Alarms that mean something',
        'A smaller bill, most of the time',
      ],
      tools: ['Docker', 'Terraform', 'AWS', 'GitHub Actions'],
    },
    {
      file: 'apps.md',
      title: 'Apps and tools',
      text: 'Small, quick tools for the people inside a company. Often it replaces a spreadsheet that one person understands.',
      gets: ['Something to use in week one', 'Keys for everything', 'No training day'],
      tools: ['React', 'Next.js', 'Electron', 'SQLite'],
    },
    {
      file: 'review.md',
      title: 'A second pair of eyes',
      text: 'I read your code for two days and tell you what I would worry about. Sometimes the answer is nothing.',
      gets: ['A short list, worst first', 'A fix for the first one', 'An hour with your team'],
      tools: ['Your editor', 'Your tests', 'Coffee'],
    },
  ],
  tools: [
    { name: 'Languages', items: ['TypeScript', 'Go', 'Python', 'SQL', 'Bash'] },
    { name: 'Storage', items: ['PostgreSQL', 'SQLite', 'Redis', 'S3'] },
    { name: 'Running it', items: ['Linux', 'Docker', 'Terraform', 'AWS'] },
    { name: 'Watching it', items: ['OpenTelemetry', 'Grafana', 'Sentry'] },
  ],
  manual: {
    title: 'noor(1)',
    headline: 'A manual for working with me.',
    labels: { use: 'How to use', options: 'Options', codes: 'How it ends' },
    use: ['noor [--part name] [--weeks n]', 'noor --read-first', 'noor --stop'],
    options: [
      {
        flag: '--read-first',
        text: 'Two days with your code and your alerts, and a page about what I would do. You can stop there.',
      },
      {
        flag: '--part name',
        text: 'I build one missing part, such as a queue, a limit or a schedule. It comes with tests and a page that explains it.',
      },
      {
        flag: '--beside',
        text: 'I sit with your team while they build it. Slower at first, and better a year later.',
      },
      {
        flag: '--weeks n',
        text: 'Most parts take between two and six. I say so before I start, and again when I learn more.',
      },
    ],
    codes: [
      { code: '0', text: 'It runs, your team owns it, and nobody has to call me.' },
      { code: '1', text: 'It was not worth building. I say so, and you pay for two days.' },
      { code: '2', text: 'You still need me. That is a fault, and I fix it.' },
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
  words: devTerminalWords,
};
