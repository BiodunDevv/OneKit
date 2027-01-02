import { collage, front, note, pair, Showcase, Snippet, Stairs } from '../shared/showcase';
import { basicWords } from '../shared/words';
import { details } from './details';
import { face } from './faces';
import type { WebBuilderContent } from './types';

export const webBuilderContent: WebBuilderContent = {
  name: 'Tobi Arinze',
  role: 'web designer and developer',
  headline: 'I build web apps that work on a bad connection.',
  intro:
    'I’m Tobi. I design and build websites, shops and web apps in Lagos. Buses, shops, clinics and farms use what I make, often on an old phone with one bar of signal.',
  email: 'tobi@example.com',
  picture: (
    <Showcase
      tone="main"
      pieces={collage([
        details['next-stop'].phones.views[0],
        details['clinic-line'].phones.views[0],
        details['first-rain'].phones.views[0],
        details.stockroom.phones.views[0],
      ])}
    />
  ),
  desk: {
    src: 'photo-1484417894907-623942c8ee29',
    about: 'A laptop with code on its screen, on a dark desk in morning light',
  },
  projects: [
    {
      slug: 'next-stop',
      name: 'Next Stop',
      year: '2026',
      kind: 'Bus times',
      line: 'When the bus is really coming, even with no signal.',
      about:
        'Next Stop shows when the next bus will reach you. It opens in a blink and keeps working when the phone goes offline.',
      picture: <Showcase behind={<Stairs />} pieces={front(details['next-stop'])} />,
      detail: details['next-stop'],
      tools: ['TypeScript', 'React', 'Service worker', 'PostgreSQL'],
      story: [
        {
          title: 'People check it while running',
          text: [
            'The old app took eleven taps and a login. By then the bus had gone.',
            'So the first screen is the answer. It knows the stop you used last, and it shows one large number.',
          ],
        },
        {
          title: 'The signal drops at the worst stop',
          text: [
            'The timetable is saved on the phone. When there is a connection, live times replace it. When there is not, the app says how old the times are.',
          ],
        },
      ],
      code: {
        file: 'times.ts',
        text: `export async function timesFor(stop: string) {
  const saved = await cache.get(stop);
  try {
    const live = await fetchTimes(stop, { timeout: 1500 });
    await cache.set(stop, live);
    return { times: live, from: 'now' };
  } catch {
    return { times: saved?.times ?? [], from: saved?.at };
  }
}`,
        why: 'Live times get a second and a half. After that you see the saved ones, with the time they were saved.',
      },
      lessons: [
        {
          title: 'Say how old it is',
          text: 'People forgive an old time. They do not forgive a wrong one that looks new.',
        },
        {
          title: 'No login',
          text: 'Nobody needs an account to ask when a bus is coming.',
        },
        {
          title: 'One big number',
          text: 'It can be read at arm’s length, in the sun, by someone in a hurry.',
        },
      ],
    },
    {
      slug: 'stockroom',
      name: 'Stockroom',
      year: '2025',
      kind: 'Shop tool',
      line: 'What is on the shelf, and what runs out next.',
      about:
        'Stockroom counts the goods in a small shop. Two people can change the same shelf at once, and neither loses their work.',
      picture: <Showcase behind={<Stairs />} pieces={front(details.stockroom, 1)} />,
      detail: details.stockroom,
      tools: ['TypeScript', 'Next.js', 'PostgreSQL', 'WebSockets'],
      story: [
        {
          title: 'The notebook was better',
          text: [
            'The shop had paid for software before. They went back to a notebook, because the notebook never asked them to refresh.',
            'I sat behind the counter for three days and wrote down every time someone picked up the pen.',
          ],
        },
        {
          title: 'Count changes, not totals',
          text: [
            'Two people sell the last oil and the last oil at the same moment. If both save a total, one sale is gone.',
            'So the app saves “one less”, never “now there are two”. The total is worked out from the changes.',
          ],
        },
      ],
      code: {
        file: 'shelf.ts',
        text: `type Change = { id: string; item: string; by: number };

export function countOf(item: string, changes: Change[]) {
  const seen = new Set<string>();
  return changes.reduce((count, change) => {
    if (change.item !== item || seen.has(change.id)) return count;
    seen.add(change.id);
    return count + change.by;
  }, 0);
}`,
        why: 'A change that arrives twice is counted once. That is what makes a bad connection safe.',
      },
      lessons: [
        {
          title: 'Plus and minus',
          text: 'Most of the day is one tap. Typing a number is there, but it is second.',
        },
        {
          title: 'Warn early',
          text: '“Order soon” looks at how fast something sells, so it comes before the shelf is empty.',
        },
        {
          title: 'Print it',
          text: 'The list prints on one page. Some days, paper is still the right screen.',
        },
      ],
    },
    {
      slug: 'clinic-line',
      name: 'Clinic Line',
      year: '2024',
      kind: 'Waiting line',
      line: 'Wait at home, and get a text when it is nearly your turn.',
      about:
        'Clinic Line holds your place at a walk-in clinic. It works as a web page, and by text message for phones that have no web.',
      picture: <Showcase behind={<Stairs />} pieces={pair(details['clinic-line'])} />,
      detail: details['clinic-line'],
      tools: ['TypeScript', 'Node.js', 'SMS', 'Redis'],
      story: [
        {
          title: 'The line began at five in the morning',
          text: [
            'People slept outside to be seen before noon. The clinic was not slow. Nobody knew when to come.',
          ],
        },
        {
          title: 'The text message is the product',
          text: [
            'Half of the people had a phone that cannot open a page. So I built the messages first, and the page second.',
            'Both say the same thing: your place, the time, and when to leave home.',
          ],
        },
      ],
      code: {
        file: 'turn.ts',
        text: `export function minutesUntil(place: number, visits: number[]) {
  const recent = visits.slice(-12).sort((a, b) => a - b);
  const usual = recent[Math.floor(recent.length / 2)] ?? 10;
  return Math.ceil((place - 1) * usual);
}`,
        why: 'It uses the middle of the last twelve visits. One very long visit does not frighten everyone else.',
      },
      lessons: [
        {
          title: 'Round up',
          text: 'Being called early feels lucky. Being called late feels like a broken promise.',
        },
        {
          title: 'The desk can undo',
          text: 'Someone arrives in pain and goes first. One button, and the line moves for everybody.',
        },
        {
          title: 'Keep less',
          text: 'It holds a first name and a number, and forgets both at midnight.',
        },
      ],
    },
    {
      slug: 'first-rain',
      name: 'First Rain',
      year: '2023',
      kind: 'Weather for farms',
      line: 'One answer for farmers: plant now, or wait.',
      about:
        'First Rain reads the forecast for one field and says when to plant. A whole season of it is smaller than one photo.',
      picture: <Showcase behind={<Stairs />} pieces={front(details['first-rain'])} />,
      detail: details['first-rain'],
      tools: ['TypeScript', 'SvelteKit', 'Python', 'SQLite'],
      story: [
        {
          title: 'A forecast is not an answer',
          text: [
            'Every weather app showed a cloud and a number. The farmers I met wanted to know one thing: do I plant this week?',
          ],
        },
        {
          title: 'The false start',
          text: [
            'The dangerous week has one good rain and then two dry weeks. The seeds wake up and die.',
            'The app looks for three wet days that stay, and it says “wait” far more often than “plant”.',
          ],
        },
      ],
      code: {
        file: 'plant.py',
        text: `def first_good_day(rain: list[float], need: float = 20.0) -> int | None:
    for day in range(len(rain) - 9):
        wet = sum(rain[day : day + 3])
        dry = sum(1 for mm in rain[day + 3 : day + 10] if mm < 1)
        if wet >= need and dry < 5:
            return day
    return None`,
        why: 'Enough rain in three days, and not too many dry days after them. If no day passes, the answer is “wait”.',
      },
      lessons: [
        {
          title: 'Wait is an answer',
          text: 'It took courage to show one word. It is the screen people thank me for.',
        },
        {
          title: 'Show the reason',
          text: 'The bars are there so that you can disagree. Some farmers do, and some are right.',
        },
        {
          title: 'Small on purpose',
          text: 'No map tiles and no fonts. It loads where a map would not.',
        },
      ],
    },
  ],
  people: [
    {
      id: 'tobi',
      name: 'Tobi Arinze',
      job: 'Code',
      city: 'Lagos',
      lat: 6.5,
      lon: 3.4,
      zone: 'Africa/Lagos',
      picture: face({ skin: 't', hair: 'k', shirt: 'y', cut: 'short', beard: true }, 'i'),
      about: 'That is me. I write the code, and I answer the phone.',
    },
    {
      id: 'hana',
      name: 'Hana Sato',
      job: 'Design',
      city: 'Osaka',
      lat: 34.7,
      lon: 135.5,
      zone: 'Asia/Tokyo',
      picture: face({ skin: 's', hair: 'k', shirt: 'e', cut: 'bun' }, 'c'),
      about: 'Hana draws the screens. She tests them outside, in the sun.',
    },
    {
      id: 'luis',
      name: 'Luis Prado',
      job: 'Servers',
      city: 'São Paulo',
      lat: -23.5,
      lon: -46.6,
      zone: 'America/Sao_Paulo',
      picture: face({ skin: 'o', hair: 'd', shirt: 'b', cut: 'round', glasses: true }, 'l'),
      about: 'Luis keeps it running, and is calm when it is not.',
    },
    {
      id: 'freya',
      name: 'Freya Holm',
      job: 'Words and testing',
      city: 'Bergen',
      lat: 60.4,
      lon: 5.3,
      zone: 'Europe/Oslo',
      picture: face({ skin: 's', hair: 'e', shirt: 'g', cut: 'long' }, 's'),
      about: 'Freya writes every message, then tries to break the app that sends it.',
    },
  ],
  steps: [
    {
      id: 'watch',
      title: 'I watch first',
      text: 'A few days next to the people who will use it. I do not open my laptop.',
      picture: (
        <Showcase
          tone="main"
          pieces={note(
            <Snippet
              size={2.3}
              file="notes/day-one.md"
              on={[2]}
              lines={[
                'Market Square, half past seven.',
                'Everyone holds the phone in one hand.',
                'Nobody waits for the map to load.',
                'Ask the driver about line 42.',
              ]}
            />,
          )}
        />
      ),
    },
    {
      id: 'rough',
      title: 'A rough one in a week',
      text: 'It is ugly and it works. You can click it, show it to people and be wrong cheaply.',
      picture: <Showcase tone="tint" pieces={pair(details['clinic-line'], 1, 2)} />,
    },
    {
      id: 'real',
      title: 'Then the real one',
      text: 'Small releases, every Friday. You can use each one, so you never wait for the end.',
      picture: <Showcase tone="quiet" pieces={front(details.stockroom)} />,
    },
    {
      id: 'hand',
      title: 'I hand you the keys',
      text: 'Your code, your servers, and notes that a new developer can follow without calling me.',
      picture: (
        <Showcase
          tone="ink"
          pieces={note(
            <Snippet
              size={2.3}
              file="README.md"
              on={[1]}
              lines={[
                '# Start here',
                'pnpm install && pnpm dev',
                '',
                '# When something breaks',
                '1. Read logs/today',
                '2. Go back one release',
              ]}
            />,
          )}
        />
      ),
    },
  ],
  about: {
    headline: 'I learned to code on a connection that kept dropping.',
    story: [
      'I grew up in Surulere, two streets from a print shop that had the only computer I knew. I was allowed on it when the power was out everywhere else.',
      'That is still how I work. I start from the slowest phone and the weakest signal. If it is good there, it is good anywhere.',
      'I work alone most of the time. For bigger projects I bring in three people I trust.',
    ],
  },
  history: [
    {
      years: '2022 to now',
      role: 'Developer',
      place: 'Self-employed',
      about: 'Two or three projects a year, from the first visit to the day I hand it over.',
    },
    {
      years: '2019 to 2022',
      role: 'Senior developer',
      place: 'Parcel & Post',
      about: 'The app that drivers use at the door, in the rain, with one hand.',
    },
    {
      years: '2016 to 2019',
      role: 'Web developer',
      place: 'Yaba Web',
      about: 'Shops, schools and one very busy bakery.',
    },
  ],
  questions: [
    {
      id: 'start',
      question: 'When can you start?',
      answer: 'Write to me and I will tell you the next free week. A first look takes two days.',
    },
    {
      id: 'kinds',
      question: 'Do you make ordinary websites too?',
      answer:
        'Yes. A site for a shop, a school or a person gets the same care as an app. It is usually finished in three weeks.',
    },
    {
      id: 'old',
      question: 'Can you work on an app we already have?',
      answer:
        'Yes. I read it first and send you one page: what is fine, what is not, and what I would do on Monday.',
    },
    {
      id: 'tools',
      question: 'Do we have to use your tools?',
      answer:
        'No. If your team knows something well, that is usually the right choice. They will look after it, not me.',
    },
    {
      id: 'after',
      question: 'What happens when it is finished?',
      answer: 'It is yours. I stay close for a month in case something breaks.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Tobi, his projects and the people here are made up. Put your own here.',
  words: {
    ...basicWords,
    projects: 'Projects',
    projectsAbout: 'Four apps, and the people who made me change my mind about them.',
    allProjects: 'View all projects',
    seeProjects: 'See projects',
    about: 'About',
    steps: 'How a project goes',
    stepsAbout: 'It starts close to the people and slowly opens up.',
    globe: 'Someone is always awake',
    globeAbout:
      'I bring in three people for bigger projects. When Luis goes to bed, Hana has just had breakfast.',
    globeLabel: 'A globe showing where each of us works, and where it is day now',
    globeHint: 'Press a name for the time there, or drag the globe.',
    meet: 'Meet the crew',
    crew: 'Crew',
    pick: 'Pick someone',
    people: 'The people I call',
    peopleAbout: 'You talk to me. They make me look good.',
    history: 'Where I have worked',
    questions: 'Before you write',
    questionsAbout: 'Short answers to what people ask most.',
    tools: 'Made with',
    kind: 'What it is',
    year: 'Year',
    code: 'A piece of the code',
    lessons: 'What I would do again',
    ask: 'What should work better?',
    askAbout: 'Tell me who uses it and where they are when they do. A few lines are enough.',
    subject: 'Hello, Tobi',
  },
};
