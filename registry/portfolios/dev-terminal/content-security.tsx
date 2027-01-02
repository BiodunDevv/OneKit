import { close, front, Showcase } from '../shared/showcase';
import { DoorlistDemo, LongwayDemo, SpotDemo, TrailDemo } from './demos-security';
import { details } from './details-security';
import { PortraitPicture } from './pictures';
import type { DevTerminalContent } from './types';
import { devTerminalWords } from './words';

export const devTerminalContent: DevTerminalContent = {
  name: 'Kwabena Osei',
  role: 'Cybersecurity engineer',
  headline: 'I look for the door you forgot, and I shut it before I tell you about it.',
  intro: 'Everything here runs. Type a command, or pick one.',
  email: 'kwabena@example.com',
  start: 'run spot',
  projects: [
    {
      slug: 'spot',
      name: 'Spot',
      year: '2026',
      language: 'TypeScript',
      line: 'Reads a link, so you do not have to open it.',
      about:
        'Paste a web address and Spot tells you whose site it really is, and what looks wrong about it. It never opens anything.',
      picture: <Showcase tone="main" pieces={front(details.spot, 1)} />,
      demo: <SpotDemo />,
      detail: details.spot,
      why: [
        'A bank sent its staff on a course about bad links. The next month, the same number of people clicked.',
        'They did not need a course. They needed somebody to ask, at four in the afternoon, without feeling foolish.',
      ],
      code: {
        file: 'site.ts',
        about: 'Only the end of the name counts. Everything in front of it can say anything.',
        text: `export function siteOf(address: string) {
  const rest = address.replace(/^[a-z]+:\\/\\//, '');
  const host = rest.split(/[/?#]/)[0].split('@').at(-1);
  return host.split('.').slice(-2).join('.');
}`,
      },
      choices: [
        {
          chose: 'Reading the address',
          over: 'Opening the page',
          because: 'Opening it can already be the trap.',
        },
        {
          chose: 'Saying what is odd',
          over: 'A score',
          because: 'People learn from a reason. Nobody learns from 62 out of 100.',
        },
      ],
      limits: [
        'A clean address can still be a bad page. It says so.',
        'Some countries use two words at the end of a name. The full version knows them.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
    {
      slug: 'trail',
      name: 'Trail',
      year: '2025',
      language: 'Go',
      line: 'A log that shows when somebody changed it.',
      about:
        'Every line in Trail carries a mark made from its own words and the mark before it. Change one letter, and everything after it stops fitting.',
      picture: <Showcase tone="ink" pieces={close(details.trail)} />,
      demo: <TrailDemo />,
      detail: details.trail,
      why: [
        'After a break-in, the first thing I ask for is the log. Too often it is the first thing that was cleaned.',
        'I cannot stop a person from changing a file they own. I can make sure it shows.',
      ],
      code: {
        file: 'trail.go',
        about: 'The mark of one line goes into the next. That is all that holds it together.',
        text: `func Chain(lines []string) []string {
	marks, last := make([]string, 0, len(lines)), "start"
	for _, line := range lines {
		sum := sha256.Sum256([]byte(last + "|" + line))
		last = hex.EncodeToString(sum[:])
		marks = append(marks, last)
	}
	return marks
}`,
      },
      choices: [
        {
          chose: 'Showing a change',
          over: 'Promising to stop it',
          because: 'The first I can do. The second I can only say.',
        },
        {
          chose: 'A copy with someone else',
          over: 'A bigger lock',
          because: 'One person can rewrite one book. Two people rarely do.',
        },
      ],
      limits: [
        'The marks on this page are short, so you can see them. The real ones are long.',
        'If every copy is in one place, it proves nothing.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
    {
      slug: 'doorlist',
      name: 'Doorlist',
      year: '2025',
      language: 'TypeScript',
      line: 'Keys that belong to a job, not to a person.',
      about:
        'Doorlist gives every job its doors. People get a job in the morning and lose it when they leave, and the doors follow.',
      picture: <Showcase tone="tint" pieces={front(details.doorlist, 0)} />,
      demo: <DoorlistDemo />,
      detail: details.doorlist,
      why: [
        'In one bakery I found eleven keys for people who no longer worked there. Nobody had done anything wrong. Nobody had been asked.',
        'So the list asks. On the first of the month, one question: who still needs this?',
      ],
      code: {
        file: 'doors.ts',
        about: 'Nobody is ever given a door. They are given a job, and the job has doors.',
        text: `export const opens = (jobs: Job[]) =>
  new Set(jobs.flatMap((job) => doors[job]));

if (!opens(person.jobs).has(door)) return refuse(door);`,
      },
      choices: [
        {
          chose: 'Shut by default',
          over: 'Open by default',
          because: 'A missing key is a phone call. A spare one is a break-in.',
        },
        {
          chose: 'Keys that run out',
          over: 'Keys for ever',
          because: 'Nobody remembers to give one back.',
        },
      ],
      limits: [
        'It knows jobs, not people. A kind colleague can still hold a door.',
        'It needs somebody to read the list once a month.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
    {
      slug: 'longway',
      name: 'Longway',
      year: '2024',
      language: 'TypeScript',
      line: 'Shows why a long password beats a clever one.',
      about:
        'Type a made-up password and Longway says how long a fast computer would need to try them all. Then make it longer, and watch.',
      picture: <Showcase tone="quiet" pieces={front(details.longway, 0)} />,
      demo: <LongwayDemo />,
      detail: details.longway,
      why: [
        'A school made its teachers change their password every month. Half of them kept it on a note under the keyboard.',
        'I wanted a picture of the truth: one more word does more than any !, 1 or capital letter.',
      ],
      code: {
        file: 'longway.ts',
        about: 'Length sits at the top, as a power. Nothing else in the line comes close.',
        text: `export function secondsFor(text: string) {
  const pool = sizes.reduce(
    (sum, [kind, size]) => sum + (kind.test(text) ? size : 0), 0,
  );
  return pool ** text.length / 1e10;
}`,
      },
      choices: [
        {
          chose: 'A length of time',
          over: 'A green bar',
          because: '“Nine hours” makes people add a word. Green makes them stop.',
        },
        {
          chose: 'Staying on the page',
          over: 'Checking on a server',
          because: 'A password should never travel to be tested.',
        },
      ],
      limits: [
        'It counts every try. Real people guess common words first, and get there sooner.',
        'It is a lesson, not a lock. Use a passkey when you can.',
      ],
      source: { label: 'Read the source', href: 'https://github.com' },
    },
  ],
  today: [
    { title: 'Find one old key.', text: 'Somebody left in spring. Check what still opens.' },
    { title: 'Thank the person who told you.', text: 'They will tell you the next time too.' },
    { title: 'Try your own backup.', text: 'A backup you never opened is a hope.' },
    { title: 'Say no kindly.', text: 'Call them back on the number you already have.' },
    { title: 'Update the boring one.', text: 'The printer is a computer too.' },
    { title: 'Write down who to call.', text: 'On paper. You will need it when nothing is on.' },
    { title: 'Take a door away.', text: 'What is not there cannot be left open.' },
  ],
  about: {
    headline:
      'I like people more than locks. Nearly everything I find starts with someone trying to be helpful.',
    place: 'Accra',
    portrait: <PortraitPicture name="Kwabena Osei" look="short" />,
    story: [
      'I started at a help desk, resetting passwords for people who were embarrassed to ask. They taught me more about security than any book.',
      'Now I test systems for banks, schools and shops, with their permission and a letter in my pocket. Then I stay and help them mend it.',
    ],
    rules: [
      { title: 'Permission first', text: 'Written, signed, and with a phone number on it.' },
      { title: 'No blame', text: 'I name the door. I never name the person.' },
      { title: 'Worst one first', text: 'A list of two hundred problems protects nobody.' },
      { title: 'Shut it, then explain', text: 'You get the fix on the same page as the fright.' },
    ],
    questions: [
      {
        id: 'demos',
        question: 'Are the projects here safe to press?',
        answer: 'Yes. They run in this page, open nothing and send nothing anywhere.',
      },
      {
        id: 'legal',
        question: 'Do you need our permission?',
        answer:
          'Always, in writing, with the dates and the places I may look. Without it, I do not start.',
      },
      {
        id: 'down',
        question: 'Will you break something?',
        answer:
          'I work at quiet hours and stop at the first sign of trouble. You have my number the whole time.',
      },
      {
        id: 'start',
        question: 'How do we start?',
        answer: 'Tell me what you would hate to lose. Please do not send me a password.',
      },
    ],
  },
  race: [
    { id: 'six', name: 'guess six numbers', text: 'A million to try. Still only a moment.' },
    { id: 'five', name: 'guess five numbers', text: 'Ten times fewer, so ten times sooner.' },
    { id: 'four', name: 'guess four numbers', text: 'The code on most bikes, and some banks.' },
  ],
  services: [
    {
      file: 'test.md',
      title: 'A test, with permission',
      text: 'I try to get in the way a stranger would, for a week, on the systems you name. Then we read the list together.',
      gets: [
        'The way in, step by step',
        'Worst first, each with a fix',
        'A second try when you are done',
      ],
      tools: ['Burp Suite', 'Nmap', 'A signed letter'],
    },
    {
      file: 'watch.md',
      title: 'Alarms that mean something',
      text: 'You have nine hundred alerts and nobody reads them. I bring them down to the few that matter.',
      gets: ['Under ten alerts a day', 'A note on what to do for each', 'A quiet phone at night'],
      tools: ['Wazuh', 'Elastic', 'Sigma'],
    },
    {
      file: 'keys.md',
      title: 'Keys and sign-in',
      text: 'Passkeys for your people, one place to shut a door, and a last day that really is the last day.',
      gets: ['Sign-in without passwords', 'A list of who can open what', 'Old keys taken back'],
      tools: ['Passkeys', 'Keycloak', 'Vault'],
    },
    {
      file: 'bad-day.md',
      title: 'The bad day',
      text: 'Something happened. I help you stop it, find out how, and write the honest letter to your customers.',
      gets: [
        'A calm voice on the phone',
        'What happened, hour by hour',
        'The letter, in plain words',
      ],
      tools: ['Velociraptor', 'Wireshark', 'Paper'],
    },
    {
      file: 'people.md',
      title: 'An hour with your people',
      text: 'No dark room and no frightening slides. We look at five real messages and laugh at three.',
      gets: ['One hour, no homework', 'A poster for the wall', 'A person to ask'],
      tools: ['Spot', 'Tea', 'Good questions'],
    },
  ],
  tools: [
    { name: 'Languages', items: ['Go', 'Python', 'TypeScript', 'Bash'] },
    { name: 'Looking', items: ['Burp Suite', 'Nmap', 'Wireshark', 'Semgrep'] },
    { name: 'Watching', items: ['Wazuh', 'Elastic', 'Sigma'] },
    { name: 'Guarding', items: ['Passkeys', 'Vault', 'Keycloak', 'Backups'] },
  ],
  manual: {
    title: 'kwabena(1)',
    headline: 'A manual for working with me.',
    labels: { use: 'How to use', options: 'Options', codes: 'How it ends' },
    use: ['kwabena [--test name] [--days n]', 'kwabena --letter-first', 'kwabena --stop'],
    options: [
      {
        flag: '--letter-first',
        text: 'We write down what I may touch, when, and who to call. Nothing starts before it is signed.',
      },
      {
        flag: '--test name',
        text: 'Five days on one system. You hear about anything serious the same hour, not in the report.',
      },
      {
        flag: '--beside',
        text: 'I sit with your engineers while they mend it. They will not need me for the next one.',
      },
      {
        flag: '--days n',
        text: 'Most tests take five. I come back a month later and try the same doors, for free.',
      },
    ],
    codes: [
      { code: '0', text: 'I came back and could not get in. We have lunch.' },
      { code: '1', text: 'I found nothing worth a page. I say so, and you pay for two days.' },
      { code: '2', text: 'It is open and somebody is inside. I call you now, whatever the hour.' },
    ],
  },
  history: [
    {
      years: '2023 to now',
      role: 'Independent security engineer',
      place: 'Accra',
      about: 'Tests, alarms and sign-in for banks, schools and shops.',
    },
    {
      years: '2020 to 2023',
      role: 'Security engineer',
      place: 'Volta Mobile Money',
      about: 'Kept small payments safe on very old phones.',
    },
    {
      years: '2018 to 2020',
      role: 'Security analyst',
      place: 'Volta Mobile Money',
      about: 'Read alerts at night, and deleted most of them.',
    },
    {
      years: '2016 to 2018',
      role: 'Help desk',
      place: 'Adenta College',
      about: 'Reset passwords and learned why people need it.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
  note: 'Sample text. Kwabena and these projects are made up.',
  words: {
    ...devTerminalWords,
    race: 'See how short four numbers are.',
    raceAbout:
      'Your device tries every code until it finds the last one. It runs here, now, and the times are yours.',
    raceEnd: 'Here, two more numbers took {times} times longer. Four words would take for ever.',
    servicesAbout: 'Five ways I can help, each in its own file. Use the arrow keys if you like.',
    projectsAbout: 'Small lessons you can press. Each one runs on its own page.',
    help: devTerminalWords.help.map((item) => ({
      ...item,
      command: item.command.replace('relay', 'spot'),
    })),
    ask: 'What would you hate to lose?',
    askAbout: 'Tell me in a few lines. Please do not send passwords or secrets.',
    subject: 'A door I am worried about',
  },
};
