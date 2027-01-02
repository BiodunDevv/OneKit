import { Bike } from 'lucide-react';
import { layers, Showcase } from '../shared/showcase';
import { details } from './details';
import { code, wall } from './shots';
import type { FullStackContent } from './types';
import { words } from './words';

export const fullStackContent: FullStackContent = {
  name: 'Kemi Balogun',
  role: 'web, server and mobile developer',
  headline: ['I build the app, the server', 'and everything in between.'],
  intro:
    'I’m Kemi, a developer in Lagos. I write front ends, back ends and phone apps for people who have work to do and no time for software.',
  email: 'kemi@example.com',
  trip: {
    job: {
      icon: <Bike />,
      id: '1040',
      name: 'Brakes, blue tourer',
      checks: ['New pads, front and back', 'Cable, front', 'Ride it round the block'],
      before: 'fixing',
      after: 'ready',
      next: [
        ['1041', 'New chain', 'waiting'],
        ['1042', 'Puncture', 'waiting'],
      ],
    },
    steps: [
      { at: 0, text: 'The mechanic presses the button' },
      { at: 38, text: 'The server checks the job' },
      { at: 61, text: 'The row is saved' },
      { at: 94, text: 'The customer’s page changes' },
      { at: 142, text: 'The phone hears back' },
    ],
    file: 'server/jobs.ts',
    lines: [
      "app.post('/jobs/:id/ready', async (request) => {",
      '  const job = await jobs.find(request.params.id);',
      '',
      '  await db.transaction(async (save) => {',
      "    await save.jobs.update(job.id, { state: 'ready' });",
      '    await save.events.add({ job: job.id, tell: job.owner });',
      '  });',
      '',
      '  // The phone already shows a tick. This confirms it.',
      "  return { state: 'ready' };",
      '});',
    ],
    lit: [[], [0, 1], [3, 4], [5], [8, 9]],
  },
  wall,
  crafts: [
    {
      layer: 'front',
      title: 'Pages that fit the screen they are on',
      text: 'Plain HTML first, then React where it earns its place. Drag the edge and see.',
    },
    {
      layer: 'back',
      title: 'Servers that do not lose things',
      text: 'When a job fails, it goes to the back of the line and tries again. Send a few.',
    },
    {
      layer: 'mobile',
      title: 'Apps for cold hands and tired eyes',
      text: 'Swift, Kotlin or React Native. Large buttons, and text as big as you set it.',
    },
  ],
  projects: [
    {
      slug: 'truing',
      detail: details.truing,
      name: 'Truing',
      year: '2026',
      who: 'Calder Street Cycles',
      line: 'A repair book for a workshop in a basement, where there is no signal.',
      about:
        'Truing replaces the paper tickets tied to handlebars. Mechanics use it on a phone, and customers see the same job on a web page.',
      picture: <Showcase tone="quiet" pieces={layers(details.truing, code.truing)} />,
      built: [
        { layer: 'mobile', text: 'An app that works with no signal and catches up later' },
        { layer: 'back', text: 'A small API that can hear the same thing twice without harm' },
        { layer: 'front', text: 'One page for each repair, with no login' },
      ],
      code: {
        title: 'Save first, send later',
        text: 'Every press is written to the phone before anything else. Sending it is a separate job, and it can wait for the stairs.',
        file: 'app/outbox.ts',
        lines: [
          'export async function press(change: Change) {',
          '  await phone.outbox.add({ id: newId(), ...change });',
          '  show(change);',
          '  if (signal.on) await empty();',
          '}',
          '',
          'signal.back(empty);',
        ],
      },
      story: [
        {
          title: 'The stairs were the problem',
          text: [
            'The workshop had tried two apps before mine. Both showed a spinner in the basement, so the mechanics walked up the stairs to press a button, then walked down again.',
            'I spent a day down there. Nobody needed the internet to fix a bicycle. They only needed it for telling someone that the bicycle was fixed.',
          ],
        },
        {
          title: 'Pressing it twice is fine',
          text: [
            'A press gets its own number on the phone. If it reaches the server twice, the second one changes nothing. That one rule removed most of the hard parts.',
          ],
        },
      ],
      after:
        'The paper tickets are still tied to the handlebars. Now they only have a code on them.',
    },
    {
      slug: 'latch',
      detail: details.latch,
      name: 'Latch',
      year: '2025',
      who: 'Fairholm Hotel',
      line: 'A front desk that shows one thing: what happens next.',
      about:
        'Latch runs the front desk of a small hotel. It knows who is coming, which rooms are clean, and who still has a key.',
      picture: <Showcase tone="tint" pieces={layers(details.latch, code.latch)} />,
      built: [
        { layer: 'front', text: 'A desk screen that can be used with the keyboard alone' },
        { layer: 'back', text: 'Bookings from four websites, kept in one honest list' },
        { layer: 'mobile', text: 'A page for cleaners that opens from a code on the door' },
      ],
      code: {
        title: 'The database says no',
        text: 'Two websites can sell the same room in the same second. The check is a rule in the database, so no part of the code can forget it.',
        file: 'server/stays.sql',
        lines: [
          'alter table stays',
          '  add constraint one_guest_per_room',
          '  exclude using gist (',
          '    room with =,',
          '    nights with &&',
          '  );',
        ],
      },
      story: [
        {
          title: 'Eleven tabs',
          text: [
            'The owner kept eleven tabs open and a notebook beside them. The notebook was the one that was right.',
            'I asked what was written in it. It was a list of what came next: who, when, which room. So that is the screen.',
          ],
        },
        {
          title: 'The night shift tested it',
          text: [
            'The person who works nights uses only the keyboard. Each thing that needed a mouse was sent back to me, politely, with the time it happened.',
          ],
        },
      ],
      after: 'The notebook is in a drawer. It comes out when the power does not.',
    },
    {
      slug: 'halfcrate',
      detail: details.halfcrate,
      name: 'Halfcrate',
      year: '2024',
      who: 'Greenlane Veg Boxes',
      line: 'A route for the driver, a shop for everyone else, and one list of carrots.',
      about:
        'Halfcrate sells boxes from a few small farms. The shop, the packing list and the driver’s route are all made from the same orders.',
      picture: <Showcase tone="main" pieces={layers(details.halfcrate, code.halfcrate)} />,
      built: [
        { layer: 'mobile', text: 'A driver’s app with one stop on the screen at a time' },
        { layer: 'front', text: 'A shop that loads on an old phone in a field' },
        {
          layer: 'back',
          text: 'A nightly job that turns orders into boxes and boxes into a route',
        },
      ],
      code: {
        title: 'One job, at ten at night',
        text: 'Everything for tomorrow is made in one go. If it stops half way, it starts again from the beginning and ends up with the same answer.',
        file: 'server/tonight.ts',
        lines: [
          'export const tonight = job(async (day: Day) => {',
          '  const orders = await closedFor(day);',
          '  const boxes = pack(orders, await harvest(day));',
          '',
          '  await save(day, { boxes, route: shortest(boxes) });',
          '});',
        ],
      },
      story: [
        {
          title: 'The driver has one hand',
          text: [
            'The other one is holding a box. I rode along for a morning, and took out every button that needed two.',
            'The app shows the next door, where to leave the box, and one large button. Maps open in the map app that was already on the phone.',
          ],
        },
        {
          title: 'Short of carrots',
          text: [
            'Farms send what they have, not what was ordered. The packing job swaps one thing for another by rules the farmers wrote, and tells the customer before the box arrives.',
          ],
        },
      ],
      after: 'The rules for swapping are still in one file, and the farmers still change them.',
    },
    {
      slug: 'boxfile',
      detail: details.boxfile,
      name: 'Boxfile',
      year: '2023',
      who: 'Thornby Town Archive',
      line: 'A search for an archive that only one person knew how to use.',
      about:
        'Boxfile holds the list of everything in a town’s archive. It was made from card drawers, three spreadsheets and the memory of one archivist.',
      picture: <Showcase tone="ink" pieces={layers(details.boxfile, code.boxfile)} />,
      built: [
        { layer: 'back', text: 'An import that can be run again each time a mistake is found' },
        { layer: 'back', text: 'A search that forgives old spellings' },
        { layer: 'front', text: 'Results that say which shelf, and how long it takes to fetch' },
      ],
      code: {
        title: 'Run it again',
        text: 'The old lists were full of surprises. Each one became a small rule with a test, and the whole import ran again from the start.',
        file: 'import/dates.test.ts',
        lines: [
          "test('a question mark is not a year', () => {",
          "  expect(readDate('1887?')).toEqual({",
          '    year: 1887,',
          '    sure: false,',
          '  });',
          '});',
        ],
      },
      story: [
        {
          title: 'Ask the archivist',
          text: [
            'People did not search the archive. They asked the archivist, who was about to retire.',
            'I sat beside them for a week and wrote down the questions. Most began with a street, not with a name or a date. So the search begins with a street too.',
          ],
        },
        {
          title: 'Keep the doubt',
          text: [
            'Old cards say things like “about 1890, or the other one”. I kept that. A computer that sounds sure of everything would be worse than a drawer.',
          ],
        },
      ],
      after: 'The archivist has retired, and still sends me corrections.',
    },
  ],
  ship: [
    {
      id: 'watch',
      title: 'Watch someone do it',
      text: 'Half a day where the work happens. I write down what people do, not what they ask for.',
      lines: [
        '$ cat notes/day-one.md',
        'Walks upstairs to press save.',
        'Walks down again.',
        'Nobody has mentioned this.',
      ],
    },
    {
      id: 'thin',
      title: 'Build one thin slice',
      text: 'One button that goes all the way to the database and back. You can use it in the first week.',
      lines: [
        '$ git log --oneline',
        '9c41e07 One button, end to end',
        '03d2f18 Empty app on a real phone',
        'a1f00c2 Start',
      ],
    },
    {
      id: 'break',
      title: 'Try to break it',
      text: 'Tests for the parts that hold money, time or somebody’s name. Then I switch off the wifi.',
      lines: [
        '$ pnpm test',
        '✓ saves with no signal',
        '✓ hears the same press twice',
        '✓ two people, one job',
        '3 passed',
      ],
    },
    {
      id: 'quiet',
      title: 'Let it out quietly',
      text: 'One person first, then everyone. If it goes wrong there is one command to go back.',
      lines: [
        '$ release --to one',
        'Live for 1 person.',
        '$ release --to all',
        'Live for everyone.',
      ],
    },
    {
      id: 'stay',
      title: 'Stay a while',
      text: 'I answer the phone for three months. Then your own people have the code, the notes and my number.',
      lines: ['$ tail -f errors.log', '', '', 'Nothing yet.'],
    },
  ],
  timing: [
    {
      name: 'The press',
      from: 0,
      long: 16,
      text: 'The button changes at once, before anything is sent. A thumb should never wait for a server.',
    },
    {
      name: 'Saved on the phone',
      from: 16,
      long: 24,
      text: 'It is written down here first. If the signal goes now, nothing is lost.',
    },
    {
      name: 'Across the air',
      from: 40,
      long: 120,
      text: 'The slowest part, and the only one I cannot fix. So I send as little as I can.',
    },
    {
      name: 'The server',
      from: 160,
      long: 30,
      text: 'It checks who is asking, and whether it has heard this one before.',
    },
    {
      name: 'The row',
      from: 176,
      long: 8,
      text: 'One row changes, or none do. There is no half.',
    },
    {
      name: 'The customer’s page',
      from: 190,
      long: 90,
      text: 'It was already open. It changes by itself, so nobody has to press refresh.',
    },
  ],
  tools: [
    { name: 'Front end', items: ['TypeScript', 'React', 'Next.js', 'CSS', 'Playwright'] },
    { name: 'Back end', items: ['Node.js', 'Go', 'PostgreSQL', 'Redis'] },
    { name: 'Mobile', items: ['Swift', 'Kotlin', 'React Native', 'SQLite'] },
    { name: 'Keeping it up', items: ['Docker', 'GitHub Actions', 'OpenTelemetry'] },
  ],
  about: {
    headline: 'Good software is mostly a good excuse to leave the desk.',
    story: [
      'I started by fixing tills in my aunt’s three shops. When one broke, a queue of people told me exactly what was wrong with it. I have missed that kind of bug report ever since.',
      'I learned the back end first, because that is where the money was kept. Then the front end, because that is where the shouting came from. Phones came last, and I like them the most.',
      'I work with small teams who do something other than software. I write less code than people expect, and I delete some of it before I go.',
    ],
    photo: {
      src: 'photo-1789922129938-f02af2785d19',
      about: 'A laptop and a second screen full of code on a dark desk',
    },
    questions: [
      {
        id: 'alone',
        question: 'Do you work alone?',
        answer:
          'Mostly. For design I bring in someone I trust, and you meet them on the first day.',
      },
      {
        id: 'part',
        question: 'Can I hire you for only one part?',
        answer:
          'Yes. Only the page, only the server or only the app is fine. I will still ask what is on the other side of it.',
      },
      {
        id: 'old',
        question: 'Can you fix something that already exists?',
        answer:
          'Yes, and I often prefer it. I start by making it safe to change, then I change it.',
      },
      {
        id: 'owns',
        question: 'Who owns the code?',
        answer: 'You do, from the first day. It sits in your account, and I am a guest there.',
      },
      {
        id: 'price',
        question: 'What does it cost?',
        answer:
          'I give one price for the thin slice, before I start. After that we both know enough to talk about the rest.',
      },
    ],
  },
  history: [
    {
      years: '2022 to now',
      role: 'Developer',
      place: 'Self-employed',
      about: 'Apps, servers and web pages for workshops, hotels, farms and one archive.',
    },
    {
      years: '2019 to 2022',
      role: 'Senior developer',
      place: 'Parcel & Post',
      about: 'The scanner app that drivers use, and the server that believes them.',
    },
    {
      years: '2016 to 2019',
      role: 'Back end developer',
      place: 'Tillroll',
      about: 'Payments for small shops. I learned to be careful there.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Kemi and these projects are made up. Put your own here.',
  words: {
    ...words,
    layers: { front: 'Front end', back: 'Back end', mobile: 'Mobile' },
    ticket: { from: 'From', to: 'To', you: 'You' },
    ask: 'What takes too long?',
    askAbout: 'Tell me what people do today, and where they get stuck. A few lines are enough.',
    workTitle: ['Four jobs,', 'from the button to the row.'],
    workAbout: 'Each one has an app, a server and a page. I wrote all three.',
    stack: 'How it is built',
    stackTitle: ['Under the button,', 'all the way down.'],
    stackAbout: 'How I build things, what I build them with, and where the time goes.',
    timing: ['One press,', 'timed.'],
    follow: 'Follow one press of a button through everything I built for Calder Street Cycles',
    press: 'Mark as ready',
    queued: 'Saved here. Waiting for signal',
    saved: 'The customer knows',
    table: 'jobs',
    customer: 'What the customer sees',
    fixing: 'We are fixing it',
    ready: 'Ready to collect',
    readyAbout: 'We are open until six.',
    fixingAbout: 'This page changes when it is done.',
    wall: ['Software for people', 'who are busy with something else.'],
    wallAbout: 'Mechanics, night porters, drivers and one archivist.',
    crafts: ['Three kinds of work,', 'one person.'],
    send: 'Send five orders',
    sent: '{count} of 5 done',
    order: 'order',
    notice: ['14 Mill Lane', 'Leave it by the blue door. Mind the cat.', 'Delivered'],
    ship: ['How a button', 'gets into the world.'],
    shipAbout: 'The same five steps, whether it takes a week or a season.',
    tools: ['What I', 'reach for.'],
    toolsAbout:
      'Dull, well known tools. They break in ways that somebody has already written about.',
    built: 'What I built',
    history: 'Where I have worked',
    questions: 'Before you write',
    end: ['And back', 'to you.'],
  },
};
