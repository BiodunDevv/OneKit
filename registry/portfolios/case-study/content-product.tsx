import { Box, Desk, Rows, Table, Tiles } from '../shared/screens';
import { close, pair, Showcase, sheet, trio } from '../shared/showcase';
import { details } from './details-product';
import { Sketch, soft, solid } from './sketches';
import type { CaseStudyContent } from './types';
import { words } from './words';

const Portrait = () => (
  <svg
    role="img"
    aria-label="A simple portrait of a person with glasses and a high collar"
    viewBox="0 0 400 480"
    preserveAspectRatio="xMidYMid slice"
    className="block size-full select-none"
  >
    <rect width="400" height="480" className="fill-primary" />
    <path
      d="M40 480c4-92 48-128 112-140l48 34 48-34c64 12 108 48 112 140z"
      className="fill-background"
    />
    <path d="M152 340l48 44 48-44-8-44h-80z" className="fill-foreground" />
    <path
      d="M200 110c48 0 80 40 80 96s-34 100-80 100-80-44-80-100 32-96 80-96z"
      className="fill-background"
    />
    <path
      d="M114 196c-8-76 36-116 92-116 52 0 86 34 80 92-30 6-62-8-78-30-20 30-58 48-94 54z"
      className="fill-foreground"
    />
    <g className="fill-none stroke-foreground" strokeWidth="7">
      <circle cx="166" cy="214" r="26" />
      <circle cx="234" cy="214" r="26" />
      <path d="M192 212h16M176 268c16 10 32 10 48 0" strokeLinecap="round" />
    </g>
  </svg>
);

const Pin = ({ children }: { children: string }) => (
  <div className="grid size-full place-items-center bg-(--primary) p-[6%] text-center font-semibold text-(--primary-foreground) leading-[1.05] tracking-tight [font-size:calc(var(--u)*5.4)]">
    {children}
  </div>
);

export const caseStudy: CaseStudyContent = {
  name: 'Santiago Ruiz',
  role: 'Product manager',
  headline: 'I help teams finish the one thing that matters, and drop the rest kindly.',
  intro:
    'Bikes, farms and a theatre. I work out what to build, say no to most of it, and stay until people use it.',
  email: 'santiago@example.com',
  note: 'Sample text. Santiago and these projects are made up.',
  cases: [
    {
      slug: 'two-apps',
      title: 'The app we switched off',
      client: 'Rueda Bikes',
      year: '2026',
      summary:
        'Riders needed one app to take a bike and another one to pay for it. The plan was to improve both. We finished with one.',
      cover: <Showcase tone="main" pieces={trio(details['two-apps'], 1, 0, 2)} />,
      facts: [
        { label: 'My part', value: 'Product lead' },
        { label: 'With', value: 'Seven people and a van' },
        { label: 'Length', value: 'Five months' },
        { label: 'Dropped', value: 'One whole app' },
      ],
      detail: details['two-apps'],
      problem: [
        'There were two apps because there had been two companies. Each had its own team, its own plan and its own word for a bike.',
        'Riders did not know any of this. They only knew that they had to sign in twice, in the rain.',
      ],
      attempts: [
        {
          idea: 'Make the two look the same',
          kept: false,
          why: 'Two matching doors are still two doors.',
          sketch: (
            <Sketch label="Sketch of two identical phones side by side">
              <path d="M52 20h52v120H52zM136 20h52v120h-52z" />
              <path className={soft} d="M62 42h32M62 58h32M146 42h32M146 58h32" />
            </Sketch>
          ),
        },
        {
          idea: 'Move paying into the bike app',
          kept: true,
          why: 'We printed every screen and crossed out the doubles. Nineteen were left, then eleven.',
          sketch: (
            <Sketch label="Sketch of two stacks of paper moving into one">
              <path d="M30 34h48v62H30zM162 34h48v62h-48z" strokeDasharray="6 7" />
              <path className={solid} d="M94 70h52v68H94z" />
              <path d="M82 64l12 10M158 64l-12 10" />
            </Sketch>
          ),
        },
        {
          idea: 'Give the mechanics the same map',
          kept: true,
          why: 'They were the last people who needed the old one. We asked them first.',
          sketch: (
            <Sketch label="Sketch of a map with three pins">
              <path d="M24 34l60-12 72 14 60-14v104l-60 14-72-14-60 12z" />
              <path className={soft} d="M84 22v104M156 36v104" />
              <path
                className="stroke-primary"
                strokeWidth="6"
                d="M54 76v1M120 66v1M186 92v1M120 104v1"
              />
            </Sketch>
          ),
        },
      ],
      steps: [
        { text: 'Open the map' },
        { text: 'Open the other app', removed: true },
        { text: 'Sign in again', removed: true },
        { text: 'Buy minutes', removed: true },
        { text: 'Ride' },
      ],
      built: [
        'We set a date for switching off the old app before we had built the new screens. It helped everyone say no.',
        'On the last day, one person stayed on the phones for the riders who had missed it. Eleven people called.',
      ],
      change: {
        before: (
          <Desk
            name="Rueda Pay"
            label="The old payment app, full of offers and points"
            nav={['Wallet', 'Points', 'Badges', 'News', 'Offers', 'Settings']}
            title="You have 340 points"
          >
            <Tiles
              columns={3}
              tall
              items={[
                ['Top up', 'Min. $10,000'],
                ['Gold badge', '2 rides to go'],
                ['Invite a friend', 'Get 50 points'],
                ['News', '12 unread'],
                ['Offers', '4 near you'],
                ['Link a bike app', 'Not linked'],
              ]}
            />
          </Desk>
        ),
        after: (
          <Desk
            name="Rueda"
            label="The one app that is left: minutes used this week, and a total"
            nav={['Map', 'My ride', 'Broken?', 'You']}
            on={3}
            title="$4,200 this week"
          >
            <Box>
              <Rows
                items={[
                  ['Tuesday', '34 minutes', '$2,100'],
                  ['Thursday', '41 minutes', '$2,100'],
                  ['Saturday', '22 minutes', 'Free'],
                ]}
              />
            </Box>
          </Desk>
        ),
        caption: 'Paying for a bike, before and after.',
      },
      result: [
        'One app, one team and one word for a bike. Two developers got to work on brakes instead.',
      ],
    },
    {
      slug: 'long-list',
      title: 'The list we threw away',
      client: 'Campo Co-op',
      year: '2025',
      summary:
        'Six years of requests, sorted by colour. We deleted the list and waited to see what people would ask for again.',
      cover: (
        <Showcase
          tone="tint"
          pieces={sheet(
            details['long-list'],
            <Pin>What if we delete it?</Pin>,
            close(details['long-list']),
          )}
        />
      ),
      facts: [
        { label: 'My part', value: 'Product manager' },
        { label: 'With', value: 'Four developers, one Nubia' },
        { label: 'Length', value: 'One growing season' },
        { label: 'Dropped', value: 'The whole list' },
      ],
      detail: details['long-list'],
      problem: [
        'The team kept everything farmers had ever asked for in one long list. Every Monday they moved it about for two hours.',
        'Nobody had finished anything since the spring. Nobody had noticed, because the list looked so busy.',
      ],
      attempts: [
        {
          idea: 'Give every item a score',
          kept: false,
          why: 'We spent a week on it. The winner was a dark mode for a shop used in the sun.',
          sketch: (
            <Sketch label="Sketch of a list with a number beside each line">
              <path className={soft} d="M44 34h104M44 58h88M44 82h110M44 106h72M44 130h96" />
              <path d="M176 28h28v12h-28zM176 52h28v12h-28zM176 76h28v12h-28zM176 100h28v12h-28zM176 124h28v12h-28z" />
            </Sketch>
          ),
        },
        {
          idea: 'Delete it',
          kept: true,
          why: 'I kept a copy for two weeks in case. Nobody asked for it.',
          sketch: (
            <Sketch label="Sketch of a waste bin with paper in it">
              <path d="M84 60h72l-8 84H92zM74 60h92" />
              <path className="stroke-primary" strokeWidth="5" d="M100 58l-8-34 26 8 14-14 12 40" />
            </Sketch>
          ),
        },
        {
          idea: 'Write down what comes back',
          kept: true,
          why: 'Nubia answers the phone. She put a line on a card each time. One card filled up.',
          sketch: (
            <Sketch label="Sketch of three cards, one of them full of marks">
              <path d="M26 44h54v76H26zM160 44h54v76h-54z" />
              <path d="M93 34h54v96H93z" />
              <path
                className="stroke-primary"
                strokeWidth="5"
                d="M104 52v16M112 52v16M120 52v16M128 52v16M136 52v16M104 84v16M112 84v16M120 84v16M128 84v16"
              />
            </Sketch>
          ),
        },
      ],
      steps: [
        { text: 'Want seed' },
        { text: 'Find last year’s paper', removed: true },
        { text: 'Call Nubia', removed: true },
        { text: 'Read it out', removed: true },
        { text: 'Press “again”' },
      ],
      built: [
        'A button that orders what you ordered last year. It took three weeks, because there was nothing else to talk about.',
        'Mondays are now half an hour. We ask what came back, and pick one.',
      ],
      result: [
        'Nubia still answers the phone, mostly to talk about the weather. The list has not grown back.',
      ],
    },
    {
      slug: 'one-evening',
      title: 'The launch for one evening',
      client: 'Teatro Ocaso',
      year: '2024',
      summary:
        'A theatre wanted to change everything about its tickets on the first of May. We changed one play, on one Tuesday.',
      cover: <Showcase tone="quiet" pieces={pair(details['one-evening'], 0, 2)} />,
      facts: [
        { label: 'My part', value: 'Product and launch' },
        { label: 'With', value: 'The box office' },
        { label: 'Length', value: 'Nine weeks' },
        { label: 'Dropped', value: 'The first of May' },
      ],
      detail: details['one-evening'],
      problem: [
        'The old tickets were paper and the box office knew every one by hand. The new ones had to replace a season of two hundred evenings in one night.',
        'Everyone was sure it would work. Nobody wanted to be the one standing at the door.',
      ],
      attempts: [
        {
          idea: 'Test it with the staff',
          kept: false,
          why: 'The staff know where the seats are. They are the worst people to test it.',
          sketch: (
            <Sketch label="Sketch of a row of theatre seats, all taken">
              <path d="M34 70c0-16 28-16 28 0v36H34zM76 70c0-16 28-16 28 0v36H76zM118 70c0-16 28-16 28 0v36h-28zM160 70c0-16 28-16 28 0v36h-28z" />
              <path d="M48 44v1M90 44v1M132 44v1M174 44v1" strokeWidth="12" />
            </Sketch>
          ),
        },
        {
          idea: 'Launch one rainy Tuesday',
          kept: true,
          why: 'A small play, sixty people and Gloria at the door with four spare seats.',
          sketch: (
            <Sketch label="Sketch of a calendar with one day filled in">
              <path d="M50 30h140v108H50zM50 54h140" />
              <path className={solid} d="M88 68h22v18H88z" />
              <path
                className={soft}
                d="M62 76h12M126 76h12M154 76h12M62 102h12M94 102h12M126 102h12M154 102h12M62 124h12M94 124h12"
              />
            </Sketch>
          ),
        },
      ],
      steps: [
        { text: 'See the poster' },
        { text: 'Call before five', removed: true },
        { text: 'Queue for the paper', removed: true },
        { text: 'Find your seat' },
      ],
      built: [
        'We sold one play the new way and left the rest alone. A seat was sold twice. We found it with sixty people in the room, not six hundred.',
        'The next week we did three evenings. Then I stopped coming, and it went on without me.',
      ],
      change: {
        before: (
          <Desk
            name="Box office"
            label="The old plan: everything on the first of May"
            nav={['Plan', 'Risks', 'People']}
            title="1 May, all of it"
          >
            <Table
              head={['What', 'When', 'Ready']}
              rows={[
                ['All 214 evenings', '1 May', 'Almost'],
                ['Members', '1 May', 'Almost'],
                ['Group bookings', '1 May', 'Almost'],
                ['The café', '1 May', 'Almost'],
                ['Refunds', '1 May', 'Not yet'],
              ]}
            />
          </Desk>
        ),
        after: (
          <Desk
            name="Box office"
            label="The new plan: one play first, then three evenings, then the rest"
            nav={['Plan', 'Risks', 'People']}
            title="One play, one Tuesday"
            action="Go"
          >
            <Table
              on={0}
              head={['What', 'When', 'Ready']}
              rows={[
                ['The Last Lighthouse', '11 March', 'Yes'],
                ['Three evenings', '18 March', 'If Tuesday works'],
                ['The season', '1 April', 'If those work'],
              ]}
            />
          </Desk>
        ),
        caption: 'The plan they had, and the plan we used.',
      },
      result: [
        'By the first of May there was nothing left to launch. Gloria still keeps C14 free, just in case.',
      ],
    },
  ],
  about: {
    portrait: <Portrait />,
    place: 'Bogotá',
    headline:
      'I ran a kitchen before I ran a product. Both go cold if you wait for everything to be ready.',
    story: [
      'In a kitchen you learn to send the first plate. You learn that the menu should be short, and that you ask the person who washes up, because they see what comes back.',
      'I have worked on products for nine years since then. I write little, decide early and say out loud when I got it wrong. It happens about once a month.',
    ],
    ways: [
      {
        title: 'Ask who it is for',
        text: 'By name. If nobody in the room has met them, we go and meet them first.',
      },
      {
        title: 'Say no with a reason',
        text: 'People can live with a no. They cannot live with “we will look into it”.',
      },
      {
        title: 'Send the first plate',
        text: 'Something real, for a few people, this month. We learn more from it than from the plan.',
      },
      {
        title: 'Stay for the washing up',
        text: 'I read the messages after the launch. That is where the next thing is.',
      },
    ],
    questions: [
      {
        id: 'plan',
        question: 'Will you make us a roadmap?',
        usual: 'Our roadmap aligns stakeholders around key initiatives.',
        answer: 'Yes, on one page. What we do now, what comes next, and what we will not do.',
      },
      {
        id: 'dates',
        question: 'Can you promise a date?',
        usual: 'Timelines are subject to change.',
        answer: 'I promise the date and not the size. On that day, something good is live.',
      },
      {
        id: 'team',
        question: 'Do you work with our developers?',
        usual: 'I liaise with technical resources.',
        answer: 'I sit with them. They usually know a shorter way, and nobody asked.',
      },
      {
        id: 'start',
        question: 'How do we start?',
        usual: 'Let us schedule a discovery workshop.',
        answer: 'Send me the thing you have been about to finish for the longest time.',
      },
    ],
  },
  changes: [
    { who: 'Rueda Bikes', before: 'Improve both apps', after: 'Switch one off' },
    { who: 'Campo', before: 'A list of 412 ideas', after: 'One button that says “again”' },
    {
      who: 'The theatre',
      before: 'Everything, on the first of May',
      after: 'One play, on a Tuesday',
    },
    {
      who: 'A pharmacy',
      before: 'An app with a chat in it',
      after: 'A phone number, in large type',
    },
  ],
  board: [
    { kind: 'We planned', text: 'Everything, for everyone, on the first of May.' },
    { kind: 'Gloria asked', text: '“And who is standing at the door when it does not work?”' },
    { kind: 'I counted', text: 'Two hundred evenings. Sixty people on the quietest one.' },
    { kind: 'We got it wrong', text: 'Seat C12, sold twice. Better now than in May.' },
    { kind: 'So we launched', text: 'One play, one Tuesday, and Gloria with four spare seats.' },
  ],
  services: [
    {
      title: 'Choose',
      text: 'Too many ideas, and every one is urgent. I help you pick the one that makes the others easier.',
      gets: ['One page, one aim', 'A list of what we will not do', 'Everyone having heard why'],
    },
    {
      title: 'Start',
      text: 'I work out the smallest version that is true, and who gets it first.',
      gets: ['Ten real people, by name', 'A date you can keep', 'Something live this month'],
    },
    {
      title: 'Unstick',
      text: 'It has been almost finished since spring. I find out what it is waiting for.',
      gets: ['A week of listening', 'What to drop, and who to tell', 'A finish'],
    },
    {
      title: 'Hand over',
      text: 'I leave. That is the plan from the first day, so I teach someone while I am there.',
      gets: ['Your own person, ready', 'Short notes, not a folder', 'A call when you need one'],
    },
  ],
  tools: [
    { name: 'To choose', items: ['One page', 'A thick pen', 'Customer calls'] },
    { name: 'To plan', items: ['Linear', 'A wall', 'Half-hour Mondays'] },
    { name: 'To check', items: ['Ten real people', 'SQL', 'The support inbox'] },
    { name: 'To say it', items: ['Short emails', 'Films of it working', 'A no with a reason'] },
  ],
  method: {
    headline: 'I take things out until we can start.',
    intro:
      'This is what a request looks like when it reaches me. Scroll, and watch it become something we can build.',
    labels: ['As it arrived', 'Without the big words', 'Without the nice extras', 'What we built'],
    draft: [
      { text: 'To unlock growth across all segments,', cut: 1 },
      { text: 'farmers' },
      { text: 'and other key stakeholders', cut: 1 },
      { text: 'can' },
      { text: 'chat, earn points, follow the weather and', cut: 2 },
      { text: 'order seed' },
      { text: 'from a fully personalised, AI-powered catalogue,', cut: 2 },
      { text: 'in any of nine ways,', cut: 3 },
      { text: 'the same as last year.' },
      { text: 'Target: all of Q3 and Q4.', cut: 3 },
    ],
  },
  history: [
    {
      years: '2023 to now',
      role: 'Independent product manager',
      place: 'Bogotá',
      about: 'Three to six months with one team at a time. Then I go.',
    },
    {
      years: '2019 to 2023',
      role: 'Product lead',
      place: 'Rueda Bikes',
      about: 'Came for the payments, stayed for the brakes.',
    },
    {
      years: '2016 to 2019',
      role: 'Product manager',
      place: 'A parcel start-up',
      about: 'We built everything and sold nothing. I still use what I learned.',
    },
    {
      years: '2011 to 2016',
      role: 'Head cook',
      place: 'Fonda Marta',
      about: 'Forty covers, six dishes and one rule: the first plate goes out.',
    },
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Writing', href: 'https://medium.com' },
  ],
  weekly: {
    messages: [
      {
        where: 'On a plan',
        bad: 'Leverage AI to boost engagement.',
        good: 'Show farmers last year’s order, so they can send it again.',
        why: 'One of these can be built by Friday.',
      },
      {
        where: 'In a ticket',
        bad: 'Improve the search.',
        good: 'Typing “bean” should find beans. Today it finds coffee.',
        why: 'Now everyone knows when it is done.',
      },
      {
        where: 'In a meeting',
        bad: 'Let us circle back on this.',
        good: 'No, not this year. Here is why.',
        why: 'It is kinder. They can stop waiting.',
      },
      {
        where: 'At the top of a page',
        bad: 'Goal: become number one.',
        good: 'Goal: nobody has to call us to change a seat.',
        why: 'You can hear it when the phone stops.',
      },
      {
        where: 'In an update',
        bad: 'We are 80% done.',
        good: 'Ten people used it today. Two got stuck at the door.',
        why: 'The last fifth is always the long one. People are a better measure.',
      },
      {
        where: 'After a launch',
        bad: 'Big success! Great team effort!',
        good: 'It works. We sold one seat twice, and fixed it at 21:00.',
        why: 'The team already knows what happened. Say it, and they will trust the good part too.',
      },
    ],
    words: {
      title: 'One bad plan a week',
      text: 'A new one every Monday. Read it, then make it something you can build.',
      action: 'Make it real',
      undo: 'Show the bad one',
      before: 'before',
      after: 'after',
      previous: 'Previous plan',
      next: 'Next plan',
    },
  },
  words: {
    ...words,
    cases: 'Products',
    allCases: 'All products',
    open: 'Read how it went',
    see: 'See the products',
    contents: 'On this page',
    nextCase: 'Next product',
    changes: 'The plan. What we did.',
    changesAbout: 'What the team was about to do when I came, and what they did instead.',
    board: 'Every launch is a few notes.',
    boardAbout:
      'These are from the theatre. Follow the thread from the big plan to the small one that worked.',
    problem: 'What was stuck',
    attempts: 'What we tried',
    steps: 'What we took away',
    built: 'How it went out',
    result: 'What happened after',
    casesAbout:
      'Each one starts with a team that was stuck, and shows what we dropped to get it out.',
    subject: 'Something is almost finished',
    letter: [
      'Hello Santiago, I am',
      ', and this has been almost finished for a while:',
      '. Write back to me at',
      '.',
    ],
    ask: 'What is almost finished?',
    askAbout: 'Tell me how long it has been, and what it is waiting for. A few lines are enough.',
    missing: 'We decided not to build this page',
    missingAbout: 'There was a good reason. The products are all still here.',
  },
};
