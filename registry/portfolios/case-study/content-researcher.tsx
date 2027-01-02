import { Box, Desk, Table, Words } from '../shared/screens';
import { front, pair, Showcase, trio } from '../shared/showcase';
import { details } from './details-researcher';
import { Sketch, soft, solid } from './sketches';
import type { CaseStudyContent } from './types';
import { words } from './words';

const Portrait = () => (
  <svg
    role="img"
    aria-label="A simple portrait of a person with curly hair and a beard"
    viewBox="0 0 400 480"
    preserveAspectRatio="xMidYMid slice"
    className="block size-full select-none"
  >
    <rect width="400" height="480" className="fill-muted" />
    <path
      d="M44 480c0-98 50-136 120-142 4 46 68 46 72 0 70 6 120 44 120 142z"
      className="fill-foreground"
    />
    <g className="fill-primary">
      <path d="M164 284h72v70c-12 20-60 20-72 0z" opacity="0.55" />
      <ellipse cx="200" cy="212" rx="76" ry="92" opacity="0.4" />
      <path d="M126 222c0 70 34 98 74 98s74-28 74-98c-12 34-34 40-74 40s-62-6-74-40z" />
      {[
        [134, 176],
        [146, 136],
        [180, 112],
        [220, 112],
        [254, 136],
        [266, 176],
        [200, 138],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="34" />
      ))}
    </g>
  </svg>
);

export const caseStudy: CaseStudyContent = {
  name: 'Tomasz Wilk',
  role: 'User researcher',
  headline: 'I sit with people until I know what the question should have been.',
  intro:
    'Night shifts, kitchen tables and town hall queues. I go where the product is used, and come back with something your team can build.',
  email: 'tomasz@example.com',
  note: 'Sample text. Tomasz and these projects are made up.',
  cases: [
    {
      slug: 'night-shift',
      title: 'The notes on their hands',
      client: 'Harbour Hospital',
      year: '2026',
      summary:
        'Nurses had an app for the handover, and wrote on their hands anyway. I spent a week of nights finding out why.',
      cover: <Showcase tone="tint" pieces={front(details['night-shift'], 1)} />,
      facts: [
        { label: 'My part', value: 'Research, then testing' },
        { label: 'With', value: 'The night team, two designers' },
        { label: 'Length', value: 'Seven nights, five weeks' },
        { label: 'How', value: 'Following people around' },
      ],
      detail: details['night-shift'],
      problem: [
        'The hospital had paid for a handover app. Hardly anyone opened it at night, and the plan was to train people again.',
        'In the meeting everyone agreed the nurses were used to paper. Nobody in the meeting had been there at three in the morning.',
      ],
      attempts: [
        {
          idea: 'Ask them in a room',
          kept: false,
          why: 'They were kind about the app. People are, in meeting rooms, in the daytime.',
          sketch: (
            <Sketch label="Sketch of a table with empty chairs around it">
              <path d="M60 58h120v44H60z" />
              <path
                className={soft}
                d="M76 40h22M110 40h22M144 40h22M76 120h22M110 120h22M144 120h22"
              />
            </Sketch>
          ),
        },
        {
          idea: 'Look at the numbers',
          kept: false,
          why: 'They showed when people stopped using it. They could not show the glove.',
          sketch: (
            <Sketch label="Sketch of a chart that falls to nothing">
              <path d="M44 24v112h156" />
              <path d="M58 44l34 8 30 40 34 30 36 4" className="stroke-primary" strokeWidth="5" />
            </Sketch>
          ),
        },
        {
          idea: 'Walk the shift with them',
          kept: true,
          why: 'By the second night I had seen four hands with the same four beds on them.',
          sketch: (
            <Sketch label="Sketch of an open hand with a few lines written on it">
              <path d="M84 146c-4-30-26-44-34-66 8-8 20 0 28 14V38c0-12 16-12 16 0v36-48c0-12 16-12 16 0v46-42c0-12 16-12 16 0v46-30c0-12 16-12 16 0v60c0 22-8 26-10 40z" />
              <path className="stroke-primary" strokeWidth="5" d="M92 98h34M92 112h24" />
            </Sketch>
          ),
        },
      ],
      steps: [
        { text: 'Hear the handover' },
        { text: 'Take off the gloves', removed: true },
        { text: 'Find the phone', removed: true },
        { text: 'Sign in', removed: true },
        { text: 'Look at the wall' },
      ],
      built: [
        'We tried it with a sheet of paper on the wall first. By the end of the night people had started to write on it, so we knew.',
        'Then the designers made the screen. I stayed for three more nights to watch what went wrong.',
      ],
      change: {
        before: (
          <Desk
            name="Handover"
            label="The old handover form: twenty beds and eight columns"
            nav={['Beds', 'Forms', 'Reports', 'Settings']}
            title="Handover form 7B"
          >
            <Table
              head={['Bed', 'Code', 'Status', 'Risk', 'Form']}
              rows={[
                ['1', 'A2', 'Stable', '2', '7B'],
                ['2', 'A2', 'Stable', '1', '7B'],
                ['3', 'C1', 'Stable', '2', '7B'],
                ['4', 'A2', 'Stable', '3', '7B'],
                ['5', 'B4', 'Stable', '1', '7B'],
                ['6', 'A2', 'Stable', '1', '7B'],
              ]}
            />
          </Desk>
        ),
        after: details['night-shift'].desk.view,
        caption: 'The form they were trained to fill in, and the wall they read now.',
      },
      result: [
        'The training was cancelled. On my last night I looked at everyone’s hands, and they were clean.',
      ],
    },
    {
      slug: 'full-basket',
      title: 'The basket nobody paid for',
      client: 'Zielony Market',
      year: '2025',
      summary:
        'People filled a basket, looked at it and left. The shop wanted to win them back. It turned out they had what they came for.',
      cover: <Showcase tone="main" pieces={trio(details['full-basket'])} />,
      facts: [
        { label: 'My part', value: 'Interviews and a diary' },
        { label: 'With', value: 'One product team' },
        { label: 'Length', value: 'Four weeks' },
        { label: 'How', value: 'At kitchen tables' },
      ],
      detail: details['full-basket'],
      problem: [
        'Most baskets were left behind. The team had planned three emails and a discount to bring people back.',
        'Nobody had asked what the basket was for.',
      ],
      attempts: [
        {
          idea: 'A question on the way out',
          kept: false,
          why: 'Most people chose “other”. That is an answer, but not one you can build.',
          sketch: (
            <Sketch label="Sketch of a small window with one circle filled in">
              <path d="M50 26h140v108H50z" />
              <circle cx="76" cy="62" r="8" />
              <circle cx="76" cy="86" r="8" />
              <circle cx="76" cy="110" r="8" className={solid} />
              <path className={soft} d="M94 62h66M94 86h50M94 110h34" />
            </Sketch>
          ),
        },
        {
          idea: 'Nine kitchen tables',
          kept: true,
          why: '“Show me how you did the last one.” They opened the shop, added everything and read me the total.',
          sketch: (
            <Sketch label="Sketch of a kitchen table with two cups and a phone">
              <path d="M30 84h180M52 84v56M188 84v56" />
              <path d="M70 62h24v22H70zM94 66c12 0 12 12 0 12M146 62h24v22h-24z" />
              <path className={solid} d="M112 54h18v30h-18z" />
            </Sketch>
          ),
        },
        {
          idea: 'A diary for a week',
          kept: true,
          why: 'They sent a photo each time they thought about food. The list was never written in one go.',
          sketch: (
            <Sketch label="Sketch of seven small squares in a row, some filled">
              <path d="M22 60h24v34H22zM52 60h24v34H52zM142 60h24v34h-24zM202 60h16v34h-16z" />
              <path className={solid} d="M82 60h24v34H82zM112 60h24v34h-24zM172 60h24v34h-24z" />
            </Sketch>
          ),
        },
      ],
      steps: [
        { text: 'Write a list' },
        { text: 'Fill a basket to see the sum', removed: true },
        { text: 'Get three emails', removed: true },
        { text: 'Order on Saturday' },
      ],
      built: [
        'I brought the team to the last two tables. After that I did not have to explain anything.',
        'They dropped the emails and made the basket into a list that keeps its total in view.',
      ],
      result: [
        'People still leave without paying, often for days. Then they come back on Friday, because the list is theirs.',
      ],
    },
    {
      slug: 'borrowed-words',
      title: 'The letter read by a child',
      client: 'Town Hall, second floor',
      year: '2024',
      summary:
        'Important letters went to families in a language they were still learning. Their children translated. We gave the children the evening off.',
      cover: <Showcase tone="quiet" pieces={pair(details['borrowed-words'], 1, 3)} />,
      facts: [
        { label: 'My part', value: 'Research and plain words' },
        { label: 'With', value: 'Four clerks, one interpreter' },
        { label: 'Length', value: 'Three months' },
        { label: 'How', value: 'In the queue, with cake' },
      ],
      detail: details['borrowed-words'],
      problem: [
        'The town hall had asked families whether the letters were clear. They asked in a letter.',
        'In the queue I met an eleven-year-old who knew the word for “eviction” in two languages.',
      ],
      attempts: [
        {
          idea: 'Translate every letter',
          kept: false,
          why: 'A bad letter in four languages is four bad letters.',
          sketch: (
            <Sketch label="Sketch of four pages in a stack, all full of lines">
              <path d="M50 20h80v100H50zM70 32h80v100H70zM90 44h80v100H90z" />
              <path className={soft} d="M102 62h56M102 76h56M102 90h56M102 104h56M102 118h40" />
            </Sketch>
          ),
        },
        {
          idea: 'Shorten the first one',
          kept: true,
          why: 'We cut until each sentence did one thing. Only then did it go to the interpreter.',
          sketch: (
            <Sketch label="Sketch of a page with only three lines left">
              <path d="M76 16h88v128H76z" />
              <path className="stroke-primary" strokeWidth="6" d="M92 52h56M92 78h40M92 104h50" />
            </Sketch>
          ),
        },
      ],
      steps: [
        { text: 'Get a letter' },
        { text: 'Wait for school to end', removed: true },
        { text: 'Ask a child to read it', removed: true },
        { text: 'Queue to be sure', removed: true },
        { text: 'Read it' },
      ],
      built: [
        'The clerks have a page of short sentences that are known to work. They add to it themselves.',
        'I tested each one by asking a person to tell me what the letter wanted from them. If they paused, we wrote it again.',
      ],
      change: {
        before: (
          <Desk
            name="Town Hall"
            label="The old letter, in long sentences"
            nav={['Write', 'Sent', 'Forms']}
            title="Re: allocation ref. 2209/E"
          >
            <Box>
              <Words
                text={[
                  'Further to your application pursuant to section 14, we hereby inform you that the allocation procedure in respect of the minor has been concluded.',
                  'The decision enters into force in the absence of an objection submitted within the statutory period.',
                  'In the event that no action is required, no action shall be taken by the recipient.',
                ]}
              />
            </Box>
          </Desk>
        ),
        after: details['borrowed-words'].desk.view,
        caption: 'One letter, before and after. It was always good news.',
      },
      result: ['The Tuesday queue got shorter. The eleven-year-old came by once more, for cake.'],
    },
  ],
  about: {
    portrait: <Portrait />,
    place: 'Gdańsk',
    headline: 'I used to drive a tram. You learn a lot about people from the front of one.',
    story: [
      'For six years I watched the same people get on at the same stops. I knew who was late, who was lost and who only wanted to sit somewhere warm.',
      'Then I studied how to do that on purpose. Now I do it for hospitals, shops and towns, and I bring the team along, because a report cannot sit at a kitchen table.',
    ],
    ways: [
      {
        title: 'Go there',
        text: 'If it is used at night, I come at night. If it is used in the rain, I bring a coat.',
      },
      {
        title: 'Ask for the last time',
        text: 'Not what people usually do. What they did last Tuesday, and what was on the table.',
      },
      {
        title: 'Bring someone from the team',
        text: 'One developer who has seen it is worth more than forty pages from me.',
      },
      {
        title: 'Say what I do not know',
        text: 'Nine people can show you a problem. They cannot tell you how many others have it. I say which is which.',
      },
    ],
    questions: [
      {
        id: 'many',
        question: 'How many people do you talk to?',
        usual: 'We ensure a statistically robust sample.',
        answer: 'Six to ten. We stop when the new ones tell us nothing new.',
      },
      {
        id: 'late',
        question: 'We have already built it. Too late?',
        usual: 'Research is ideally conducted in the discovery phase.',
        answer: 'No. Now there is something to watch. That is often quicker.',
      },
      {
        id: 'report',
        question: 'Do we get a report?',
        usual: 'Deliverables include a comprehensive insights deck.',
        answer: 'You get one page, short films and me at your table. Nobody reads the other forty.',
      },
      {
        id: 'start',
        question: 'How do we start?',
        usual: 'Kindly complete our research intake form.',
        answer: 'Tell me what you keep arguing about. That is usually the question.',
      },
    ],
  },
  changes: [
    {
      who: 'Harbour Hospital',
      before: '“They need more training.”',
      after: 'They needed a free hand',
    },
    { who: 'The market', before: '“They forgot to pay.”', after: 'They were adding it up' },
    {
      who: 'The town hall',
      before: '“They do not answer.”',
      after: 'The letter did not ask anything',
    },
    { who: 'A bank app', before: '“Nobody wants this.”', after: 'Nobody knew it was a button' },
  ],
  board: [
    { kind: 'I was told', text: '“They just like paper. They always have.”' },
    {
      kind: 'I saw',
      text: 'Four beds, in pen, on the back of a hand. Then on another hand. The same four.',
    },
    { kind: 'I asked', text: '“When did you last look at the app?” She held up both gloves.' },
    {
      kind: 'I got it wrong',
      text: 'I thought the phone was too small. It was in a pocket, under an apron.',
    },
    { kind: 'So we knew', text: 'It has to be on the wall, and it has to be four.' },
  ],
  services: [
    {
      title: 'Find the question',
      text: 'Your team does not agree on what is wrong. I read what you have, and talk to everyone once.',
      gets: ['One question, on one line', 'What you know already', 'What nobody has checked'],
    },
    {
      title: 'Go and look',
      text: 'I find the people, go to where they are, and take one of you with me each time.',
      gets: ['Six to ten visits', 'Short films, with permission', 'A talk at your table'],
    },
    {
      title: 'Try it on people',
      text: 'You have a screen, a letter or a paper model. I put it in front of someone and stay quiet.',
      gets: [
        'Five people in two days',
        'What to fix, worst first',
        'A second round, after the fix',
      ],
    },
    {
      title: 'Teach your team',
      text: 'You should not need me every time. I show your people how to ask, and how to wait.',
      gets: ['Two days together', 'Your first visits, with me', 'A kit you can keep'],
    },
  ],
  tools: [
    { name: 'To listen', items: ['Visits', 'Interviews', 'Diaries', 'A good coat'] },
    { name: 'To make sense', items: ['Paper notes', 'A long wall', 'Transcripts'] },
    { name: 'To try', items: ['Paper models', 'Five people', 'Screen readers'] },
    { name: 'To share', items: ['One page', 'Two-minute films', 'A seat in the back'] },
  ],
  method: {
    headline: 'I take words out until they talk.',
    intro:
      'This is how most interview questions arrive on my desk. Scroll, and watch what is left.',
    labels: ['As it arrived', 'Without the sales talk', 'Without the answer in it', 'What I asked'],
    draft: [
      { text: 'As a valued customer of our award-winning app,', cut: 1 },
      { text: 'would you agree that', cut: 2 },
      { text: 'ordering is easy and enjoyable,', cut: 2 },
      { text: 'and if so, on a scale of one to ten, how much?', cut: 3 },
      { text: 'Tell me about' },
      { text: 'your overall experience of', cut: 3 },
      { text: 'the last time you ordered.' },
      { text: 'Your feedback helps us to keep delighting you.', cut: 1 },
      { text: 'What happened first?' },
    ],
  },
  history: [
    {
      years: '2022 to now',
      role: 'Independent researcher',
      place: 'Gdańsk',
      about: 'Hospitals, shops and towns. Mostly the places where people are tired.',
    },
    {
      years: '2018 to 2022',
      role: 'User researcher',
      place: 'Zielony Market',
      about: 'The first one they had. I left them a team of four.',
    },
    {
      years: '2016 to 2018',
      role: 'Interviewer',
      place: 'Statistics office',
      about: 'Doorsteps. You learn to ask something before the door closes.',
    },
    {
      years: '2010 to 2016',
      role: 'Tram driver',
      place: 'Line 8',
      about: 'Six years of watching people get somewhere.',
    },
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Writing', href: 'https://medium.com' },
  ],
  weekly: {
    messages: [
      {
        where: 'After a phone call',
        bad: 'How satisfied are you with our service?',
        good: 'What did you still have to do after we hung up?',
        why: 'Nobody has ever been “satisfied” with a phone call. They either got it done or they did not.',
      },
      {
        where: 'In an app',
        bad: 'Would you use this feature?',
        good: 'How do you do this today?',
        why: 'Everyone would use everything. What they do now is a fact.',
      },
      {
        where: 'At a clinic',
        bad: 'Was the waiting time acceptable?',
        good: 'What did you do while you waited?',
        why: 'You learn how long it felt, and that there was no chair.',
      },
      {
        where: 'In a shop',
        bad: 'Do you care about quality?',
        good: 'What did you last take back?',
        why: 'Only one of these can be answered with a story.',
      },
      {
        where: 'At school',
        bad: 'Do you read our newsletter?',
        good: 'How did you hear about the trip?',
        why: 'People say yes to the first one, to be nice.',
      },
      {
        where: 'On a website',
        bad: 'Is the menu easy to use?',
        good: 'Where would you click to change your address?',
        why: 'Then look at the hand, not at the face.',
      },
    ],
    words: {
      title: 'One bad question a week',
      text: 'A new one every Monday. Read it, then ask it better.',
      action: 'Ask it better',
      undo: 'Show the bad one',
      before: 'before',
      after: 'after',
      previous: 'Previous question',
      next: 'Next question',
    },
  },
  words: {
    ...words,
    cases: 'Studies',
    allCases: 'All studies',
    open: 'Read the study',
    see: 'See the studies',
    contents: 'In this study',
    nextCase: 'Next study',
    changes: 'What they said. What it was.',
    changesAbout:
      'On the left, what everyone in the meeting knew. On the right, what I came back with.',
    board: 'Every study ends up on a wall.',
    boardAbout:
      'These five notes are from the hospital. Follow the thread from what I was told to what we knew.',
    problem: 'What everyone thought',
    attempts: 'How I looked',
    steps: 'What people stopped doing',
    built: 'What came of it',
    casesAbout:
      'Each one starts with something everybody was sure about, and ends with what I saw.',
    subject: 'We keep arguing about something',
    letter: [
      'Hello Tomasz, I am',
      ', and we keep arguing about this:',
      '. Write back to me at',
      '.',
    ],
    ask: 'What do you keep arguing about?',
    askAbout: 'That is usually the question worth asking. A few lines are enough.',
    missing: 'Nobody has seen this page',
    missingAbout: 'And I have asked around. The studies are all still here.',
  },
};
