import { Anchor, Droplets, Leaf, Sprout, Tractor, User, Waves } from 'lucide-react';
import {
  App,
  Bars,
  Big,
  Box,
  Card,
  Chips,
  Cols,
  Desk,
  Fields,
  Rows,
  Steps,
  Talk,
  Tip,
  Week,
} from '../shared/screens';
import type { DualContent } from './types';
import { dualWords, tones } from './words';

const farm = [
  [Sprout, 'Today'],
  [Tractor, 'Trucks'],
  [User, 'You'],
] as [typeof Sprout, string][];
const sea = [
  [Waves, 'Tide'],
  [Anchor, 'Boats'],
  [User, 'You'],
] as [typeof Waves, string][];

export const dualSkillContent: DualContent = {
  name: 'Meera Menon',
  role: 'project manager and developer',
  intro:
    'Meera is a project manager and a developer in Kochi. She plans the work, and she can do it too.',
  email: 'meera@example.com',
  look: tones.warm,
  sides: [
    {
      id: 'plan',
      craft: 'plan',
      name: 'Plan',
      job: 'Project manager',
      intro: 'Software projects with fewer surprises, run by someone who reads the code.',
      enter: 'See the plan',
      headline: ['No more', 'nearly', 'done.'],
      text: 'I’m Meera, a technical project manager in Kochi. When a developer says two days, I know which two days they mean.',
      bands: [
        { word: 'Split', by: 'the big scary thing into six small ones' },
        { word: 'Order', by: 'them so nobody waits' },
        { word: 'Show', by: 'something real every Friday' },
      ],
      belief:
        'Most late projects were late in the first week, and nobody said so. I like to hear bad news while it is still small enough to fix before lunch.',
      playTitle: ['Move one.', 'Watch the', 'rest.'],
      playText:
        'This is a real kind of month: four jobs that lean on each other. Give one an extra week.',
      tasks: [
        { name: 'Map it', from: 0, weeks: 3 },
        { name: 'Move data', from: 3, weeks: 4 },
        { name: 'Run both', from: 5, weeks: 4 },
        { name: 'Switch', from: 9, weeks: 3 },
      ],
      workTitle: ['Done means', 'done.'],
      servicesTitle: ['Hire the', 'manager.'],
      services: [
        {
          name: 'Lead a build',
          text: 'I run the team, the board and the talks with your boss, from first ticket to release.',
          price: 'By the quarter',
          gets: ['A plan engineers agree with', 'A demo each Friday', 'Risks, written down early'],
        },
        {
          name: 'A big move',
          text: 'Old system to new system, with the shop open the whole time.',
          price: 'Three to five months',
          gets: ['A rehearsal before the day', 'A way back, tested', 'A quiet Monday after'],
        },
        {
          name: 'A second opinion',
          text: 'You have a quote and a date. I tell you which one is wrong.',
          price: 'Three days',
          gets: ['A read of the code', 'A talk with the team', 'Two pages, no jargon'],
        },
      ],
      meet: ['Now meet', 'the', 'manager.'],
    },
    {
      id: 'code',
      craft: 'code',
      name: 'Code',
      job: 'Developer',
      intro: 'Back ends, data and the quiet jobs that run at three in the morning.',
      enter: 'Open the code',
      headline: ['I still', 'write', 'the code.'],
      text: 'I’m Meera, a back-end developer. Go, Postgres and the patience to read a log file to the end.',
      bands: [
        { word: 'Read', by: 'the old code before the new ticket' },
        { word: 'Write', by: 'the test that would have caught it' },
        { word: 'Watch', by: 'it run for a week' },
      ],
      belief:
        'Good systems are boring to look after. Nobody phones, nothing blinks, and when a part fails the rest keeps going and tells you politely.',
      playTitle: ['Follow', 'the dot.'],
      playText: 'It is one reading, on its way from a pipe or a pier to somebody’s screen.',
      workTitle: ['Built', 'here.'],
      servicesTitle: ['Hire the', 'developer.'],
      services: [
        {
          name: 'A back end',
          text: 'An API, a database and the jobs around them, ready for a front end you already have.',
          price: 'Six to twelve weeks',
          gets: [
            'Docs that match the code',
            'Tests, and a way to run them',
            'Backups you can restore',
          ],
        },
        {
          name: 'A faster one',
          text: 'I find the slow part, which is usually one query, and make it quick.',
          price: 'One to two weeks',
          gets: ['Numbers before and after', 'The fix, explained', 'An alarm for next time'],
        },
        {
          name: 'A bridge',
          text: 'Two systems that refuse to talk. I write the polite thing in the middle.',
          price: 'Two to four weeks',
          gets: ['A queue that forgets nothing', 'A page that shows its health', 'A short manual'],
        },
      ],
      meet: ['Now meet', 'the', 'developer.'],
    },
  ],
  home: {
    lead: 'I lead software projects and I write part of the code. So when I give you a date, it comes from someone who has opened the files.',
    facts: [
      ['Lives in', 'Kochi, India'],
      ['Works', 'With teams of two to eight'],
      ['Speaks', 'Malayalam, English, Hindi'],
      ['Plans in', 'A board with few columns'],
      ['Writes', 'Go, SQL and short emails'],
      ['Best at', 'Old systems with new plans'],
    ],
    week: {
      title: ['Board by day,', 'code by rain.'],
      text: 'Some days belong to people and some to the editor. Scroll to see who wins.',
      days: [
        {
          name: 'Monday',
          share: 0.66,
          does: ['Ask each person for one worry.', 'Read the weekend’s logs.'],
        },
        {
          name: 'Tuesday',
          share: 0.36,
          does: ['Keep the morning free of calls.', 'Take the ticket that nobody picked.'],
        },
        {
          name: 'Wednesday',
          share: 0.55,
          does: ['Tell your boss the truth, with a chart.', 'Review code and ask small questions.'],
        },
        {
          name: 'Thursday',
          share: 0.32,
          does: ['Move the risky part to the front.', 'Practise the switch on a copy.'],
        },
        {
          name: 'Friday',
          share: 0.52,
          does: ['Close the board. Cut what did not fit.', 'Release before lunch, never after.'],
        },
      ],
    },
    skills: {
      title: ['Both sides', 'of the board.'],
      text: 'I can read the plan and the pull request, and I notice when they disagree.',
      own: [
        ['Estimates', 'Talks with your boss', 'Hiring', 'Saying no kindly'],
        ['Go and Postgres', 'Queues and jobs', 'Old code', 'Reading logs'],
      ],
      shared: ['Safe moves', 'Code review', 'Release days', 'Plain reports'],
    },
    work: {
      title: ['Moved, fixed,', 'released.'],
      text: 'Two I led and two I wrote. In each of them the other half did the worrying.',
    },
    ask: {
      title: ['Hear both', 'halves.'],
      text: 'One question for the manager and for the developer. They share a coffee cup.',
      items: [
        {
          question: 'How long will it take?',
          answers: [
            'Three weeks, and I will show you why.',
            'Two, plus the thing we have not found.',
          ],
        },
        {
          question: 'Can we rewrite it?',
          answers: ['Which month would you like to lose?', 'I want to. Please do not let me.'],
        },
        {
          question: 'Can we release on a Friday?',
          answers: ['Before lunch.', 'Before lunch. We agree on this one.'],
        },
        {
          question: 'Do we need AI in it?',
          answers: ['What should it do on Monday?', 'A good query would do it. Let me check.'],
        },
      ],
    },
    way: {
      title: ['No big', 'surprise.'],
      text: 'The plan and the code travel together. Where they cross, you get something to look at.',
      steps: [
        {
          title: 'I read',
          text: 'Three days with your code and your people. I write down what I find in two pages.',
          by: 1,
        },
        {
          title: 'We choose',
          text: 'What goes first, what can wait, and what we stop doing. It all fits on one board.',
          by: 0,
        },
        {
          title: 'A thin slice',
          text: 'One small feature, all the way to live. It finds the holes in the plan early.',
          by: 2,
        },
        {
          title: 'The steady part',
          text: 'The same rhythm every week. I lead, take tickets, and keep the noise away.',
          by: 0,
        },
        {
          title: 'The switch',
          text: 'We have practised it twice. On the day it is quiet, and a bit boring.',
          by: 2,
        },
      ],
    },
    hire: {
      title: ['Lead, build,', 'or both.'],
      text: 'Small teams often need half a manager and half a developer. I come in that size.',
      both: {
        name: 'Player and coach',
        text: 'I lead your team in the morning and write code with them after lunch.',
        price: 'By the quarter',
        gets: ['A plan your team believes', 'Two or three tickets a week', 'A page for your boss'],
      },
    },
    questions: {
      title: ['Fair', 'questions.'],
      items: [
        {
          question: 'Is it not strange to manage and code?',
          answer:
            'It is, a little. So I never take the ticket that everyone is waiting for. That one goes to the team.',
        },
        {
          question: 'Which time zone do you keep?',
          answer: 'India, with my afternoons open for Europe and early calls for the east.',
        },
        {
          question: 'Our code is old and ugly. Is that fine?',
          answer: 'It is my favourite kind. It has been working for years, which is a good sign.',
        },
        {
          question: 'What do you need from us?',
          answer: 'One person who can decide, and who answers within a day.',
        },
        {
          question: 'Can you take over from me later?',
          answer: 'I would rather train someone on your team. I will tell you who I have in mind.',
        },
      ],
    },
  },
  projects: [
    {
      slug: 'clinic-move',
      side: 'plan',
      name: 'Clinic Move',
      who: 'Four village clinics',
      year: '2026',
      line: 'New records for four clinics, with no day closed.',
      web: (
        <Desk
          name="Clinic Move"
          label="Clinic Move on a computer: the week of the change, clinic by clinic"
          nav={['The week', 'Clinics', 'Risks', 'People']}
          small="Week 11"
          title="Two moved. Two to go."
          action="Write Friday’s note"
        >
          <Week
            days={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
            items={[
              [0, 0, 3, 'Aluva, last copy'],
              [1, 1, 3, 'Aluva opens', true],
              [2, 0, 3, 'Calls and fixes'],
              [3, 2, 3, 'Munnar rehearsal', true],
              [4, 1, 2, 'Show and tell'],
              [0, 4, 3, 'Train the front desk'],
              [4, 4, 3, 'Go or wait?', true],
            ]}
          />
        </Desk>
      ),
      parts: [
        { thing: 'store', name: 'Old', text: 'Stays on for a month' },
        { thing: 'queue', name: 'Copy', text: 'Every night' },
        { thing: 'store', name: 'New', text: 'Checked each morning' },
        { thing: 'screen', name: 'Nurse', text: 'Same words as before' },
      ],
      facts: [
        ['Work', 'Plan, rehearsals, training'],
        ['Team', 'Seven people'],
        ['Time', 'Fourteen weeks'],
      ],
      story: [
        {
          title: 'We practised the worst day',
          text: 'Twice we switched over on a Sunday, broke something on purpose, and went back. On the real day nobody had to be brave.',
        },
        {
          title: 'The smallest clinic first',
          text: 'It had one nurse and a good temper. Everything she found was fixed before the next clinic heard about it.',
        },
        {
          title: 'The words stayed the same',
          text: 'Nurses had their own names for things. We kept the names and changed what was underneath.',
        },
      ],
      other:
        'I wrote the nightly copy myself. When it was slow, I did not need a meeting to know why.',
    },
    {
      slug: 'harvest-line',
      side: 'plan',
      name: 'Harvest Line',
      who: 'A growers’ group',
      year: '2025',
      line: 'Which truck, which field, which morning. Settled by seven.',
      app: [
        <App key="today" title="Your truck comes at 6:30" small="Field 4, pepper" tabs={farm}>
          <Card strong icon={Tractor} small="Truck 2" title="With Jose" text="Room for 40 crates" />
          <Rows
            items={[
              ['Field 7', 'Cardamom', '8:00'],
              ['Field 2', 'Pepper', '9:30'],
            ]}
          />
        </App>,
        <App key="ask" title="Jose" small="Truck 2" tabs={farm} on={1}>
          <Talk
            items={[
              ['them', 'Road is wet by the bridge.'],
              ['me', 'Come from the school side.'],
              ['them', 'Ten minutes more then.'],
              ['me', 'Good. Crates are ready.'],
            ]}
          />
        </App>,
        <App key="crates" back="Field 4" title="How many crates?" action="Tell the truck">
          <Big value="36" text="You said 40 last night" />
          <Chips items={['Pepper', 'Mixed']} />
          <Tip icon={Leaf}>Four places go to Field 7.</Tip>
        </App>,
      ],
      parts: [
        { thing: 'phone', name: 'Grower', text: 'Counts the crates' },
        { thing: 'server', name: 'Planner', text: 'Fills the trucks' },
        { thing: 'phone', name: 'Driver', text: 'Gets a list' },
        { thing: 'store', name: 'Market', text: 'Knows what comes' },
      ],
      facts: [
        ['Work', 'Plan, field tests, launch'],
        ['Team', 'Five people, two trucks'],
        ['Time', 'One season'],
      ],
      story: [
        {
          title: 'The season is the deadline',
          text: 'Pepper does not wait for a release. We planned around the rain and had a rough version on two phones before the first harvest.',
        },
        {
          title: 'We kept the phone calls',
          text: 'The old way was calls at five in the morning. People liked the voices, so the app handles the list and leaves the talking alone.',
        },
        {
          title: 'One truck, then two',
          text: 'For three weeks only Jose used it. He asked for larger numbers and got them the same day.',
        },
      ],
      other:
        'The first planner was sixty lines of code I wrote on the veranda. It was wrong in useful ways.',
    },
    {
      slug: 'drip',
      side: 'code',
      name: 'Drip',
      who: 'A water board',
      year: '2026',
      line: 'It finds a leak by listening to the quiet hours.',
      web: (
        <Desk
          name="Drip"
          label="Drip on a computer: water use by street, and one that looks wrong"
          nav={['Tonight', 'Streets', 'Visits', 'Meters']}
          small="3 in the morning"
          title="Canal Road never goes quiet"
          action="Send someone"
        >
          <Cols sizes="1.4fr 1fr">
            <Box title="Water used at night">
              <Bars
                tall
                on={[3]}
                items={[
                  ['Hill', 18],
                  ['Church', 24],
                  ['Market', 31],
                  ['Canal', 92],
                  ['School', 12],
                  ['Ferry', 27],
                ]}
              />
            </Box>
            <Box title="Canal Road">
              <Rows
                icon={Droplets}
                items={[
                  ['Since', 'Tuesday night'],
                  ['Meters', 'All reading'],
                  ['Likely', 'By the bridge'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      parts: [
        { thing: 'phone', name: 'Meter', text: 'Speaks each hour' },
        { thing: 'queue', name: 'Inbox', text: 'Holds a bad night' },
        { thing: 'server', name: 'Listener', text: 'Compares streets' },
        { thing: 'store', name: 'Readings', text: 'By week' },
      ],
      facts: [
        ['Work', 'Back end, alerts'],
        ['Built with', 'Go, Postgres'],
        ['Runs on', 'Two small servers'],
      ],
      story: [
        {
          title: 'Three in the morning',
          text: 'Nobody waters a garden at three. If a street still uses water then, something is open that should be closed. The whole idea is one comparison.',
        },
        {
          title: 'Meters lie a little',
          text: 'Some send the same hour twice and some forget. The inbox keeps everything, and the listener decides what to believe.',
        },
        {
          title: 'One alert, not forty',
          text: 'The first version woke an engineer for every meter on the street. Now it waits, groups them, and says the name of the road.',
        },
      ],
      other:
        'I planned it so that the alerts came last. For a month it only listened, and we learned what normal looks like.',
    },
    {
      slug: 'tidebook',
      side: 'code',
      name: 'Tidebook',
      who: 'A fishing harbour',
      year: '2025',
      line: 'Who is out, who is back, and how high the water is.',
      app: [
        <App key="tide" title="High at 14:20" small="Fort Kochi" tabs={sea}>
          <Big value="1.1 m" text="and still rising" />
          <Bars
            on={[3]}
            items={[
              ['6', 30],
              ['9', 48],
              ['12', 80],
              ['14', 96],
              ['17', 60],
            ]}
          />
        </App>,
        <App key="boats" title="Three boats out" small="All heard from" tabs={sea} on={1}>
          <Steps
            done={2}
            items={[
              ['Sagara', 'Back at the pier', '11:05'],
              ['Little Anju', 'Passed the light', '12:40'],
              ['Blue Heron', 'Out until four', '8:10'],
            ]}
          />
          <Tip icon={Anchor}>We call the harbour if a boat is an hour late.</Tip>
        </App>,
        <App
          key="out"
          back="Boats"
          title="Going out?"
          small="It takes ten seconds"
          action="We are off"
        >
          <Fields
            items={[
              ['Boat', 'Blue Heron'],
              ['People', 'Four'],
              ['Back by', '16:00'],
            ]}
          />
        </App>,
      ],
      parts: [
        { thing: 'phone', name: 'Boat', text: 'Says “we are off”' },
        { thing: 'server', name: 'Harbour', text: 'Starts a clock' },
        { thing: 'screen', name: 'Office', text: 'Sees who is late' },
        { thing: 'store', name: 'Logbook', text: 'Every trip' },
      ],
      facts: [
        ['Work', 'App, server, text messages'],
        ['Built with', 'React Native, Go'],
        ['Runs on', 'One server and a spare'],
      ],
      story: [
        {
          title: 'A clock, not a tracker',
          text: 'Crews did not want to be followed. They were happy to say when they would be back. So the app keeps a promise and not a position.',
        },
        {
          title: 'It works by text',
          text: 'Past the lighthouse there is no data. The same message goes by SMS, and the server cannot tell the difference.',
        },
        {
          title: 'Fails loudly',
          text: 'If the server stops, the office screen turns into a large sentence that says so, with a phone number. Silence is the one thing it must not do.',
        },
      ],
      other:
        'The manager in me wrote the page about what happens when it breaks. The harbour master keeps it on the wall.',
    },
  ],
  about: {
    headline: ['Half the', 'board is', 'mine.'],
    story: [
      'I was a developer who kept rewriting the plan. One day somebody gave me the plan and asked me to keep it.',
      'I still write code every week. It keeps my estimates honest and my meetings short.',
    ],
    history: [
      {
        years: '2022 to now',
        role: 'On my own',
        place: 'Kochi',
        about: 'I lead small teams, and take a few tickets myself.',
      },
      {
        years: '2018 to 2022',
        role: 'Engineering lead',
        place: 'Monsoon Works',
        about: 'Logistics for people who carry heavy things.',
      },
      {
        years: '2014 to 2018',
        role: 'Back-end developer',
        place: 'Lightship',
        about: 'I learned Postgres by breaking it.',
      },
    ],
  },
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Mastodon', href: 'https://mastodon.social' },
  ],
  note: 'Meera is a sample person. Put yourself here.',
  words: { ...dualWords, subjects: ['A project question', 'A code question'] },
};
