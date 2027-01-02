import {
  Armchair,
  BellRing,
  BusFront,
  Croissant,
  MapPin,
  ShoppingBag,
  Ticket,
  User,
} from 'lucide-react';
import {
  App,
  Big,
  Box,
  Card,
  Chips,
  Cols,
  Desk,
  Fields,
  Route,
  Rows,
  Steps,
  Table,
  Tiles,
  Tip,
} from '../shared/screens';
import type { DualContent } from './types';
import { dualWords, tones } from './words';

const ride = [
  [BusFront, 'Tonight'],
  [MapPin, 'Stops'],
  [User, 'You'],
] as [typeof BusFront, string][];
const bread = [
  [Croissant, 'Oven'],
  [ShoppingBag, 'Basket'],
  [User, 'You'],
] as [typeof Croissant, string][];

export const dualSkillContent: DualContent = {
  name: 'Inês Duarte',
  role: 'project manager and designer',
  intro:
    'Inês is a project manager and a designer in Porto. She gets teams to the finish, and the finish looks good.',
  email: 'ines@example.com',
  look: tones.light,
  sides: [
    {
      id: 'plan',
      craft: 'plan',
      name: 'Plan',
      job: 'Project manager',
      intro: 'Clear weeks, short meetings and a date that people believe.',
      enter: 'See the plan',
      headline: ['I get', 'it over', 'the line.'],
      text: 'I’m Inês, a project manager in Porto. I look after the date, the money and the mood, mostly by asking small questions early.',
      bands: [
        { word: 'Ask', by: 'the awkward question on day one' },
        { word: 'Cut', by: 'what can wait until spring' },
        { word: 'Land', by: 'on the day we said' },
      ],
      belief:
        'A plan is a promise that other people have to keep. So I write it with them, keep it on one page, and change it out loud when the week changes.',
      playTitle: ['One late', 'week moves', 'them all.'],
      playText: 'This is a small launch. Make one job longer and see who has to wait.',
      tasks: [
        { name: 'Talk', from: 0, weeks: 3 },
        { name: 'Draw', from: 2, weeks: 4 },
        { name: 'Build', from: 6, weeks: 5 },
        { name: 'Test', from: 9, weeks: 3 },
        { name: 'Open', from: 12, weeks: 2 },
      ],
      workTitle: ['Landed', 'on time.'],
      servicesTitle: ['Hire the', 'manager.'],
      services: [
        {
          name: 'Run a launch',
          text: 'I take a project from a loose idea to an opening day, with your team or mine.',
          price: 'Three to six months',
          gets: [
            'A plan on one page',
            'One short note every Friday',
            'Someone who phones the supplier',
          ],
        },
        {
          name: 'Unstick a project',
          text: 'It is late and nobody says why. I talk to everyone once and come back with the reason.',
          price: 'Two weeks',
          gets: ['Ten honest talks', 'What to drop, keep and start', 'A date you can repeat'],
        },
        {
          name: 'A calmer team',
          text: 'Fewer meetings, clearer jobs, and a board that people really open.',
          price: 'One month',
          gets: ['A week of watching', 'New habits, tried together', 'A check after thirty days'],
        },
      ],
      meet: ['Now meet', 'the', 'manager.'],
    },
    {
      id: 'design',
      craft: 'design',
      name: 'Design',
      job: 'Designer',
      intro: 'Warm, clear screens for places with a door and a bell.',
      enter: 'See the design',
      headline: ['I make', 'the plan', 'pretty.'],
      text: 'I’m Inês, a designer for bakeries, museums and other places you can walk into. I like big type, short words and one strong colour.',
      bands: [
        { word: 'Walk', by: 'through the real place first' },
        { word: 'Sketch', by: 'on paper, with coffee rings' },
        { word: 'Polish', by: 'the part people touch most' },
      ],
      belief:
        'I design the busy minute. Anyone can use a screen in a quiet room. I want it to work with a queue behind you and a child pulling your sleeve.',
      playTitle: ['Turn it', 'until it', 'feels right.'],
      playText: 'The same card can whisper or shout. Three numbers are enough to change its voice.',
      workTitle: ['Made to', 'be used.'],
      servicesTitle: ['Hire the', 'designer.'],
      services: [
        {
          name: 'A website',
          text: 'For a place with opening hours. It says what you do, when, and where the door is.',
          price: 'Four to six weeks',
          gets: ['Words and pictures, sorted', 'Every page on every screen', 'A file you can edit'],
        },
        {
          name: 'An app',
          text: 'One that earns its place on a phone, because people open it every week.',
          price: 'Two to three months',
          gets: [
            'A paper version in week one',
            'Screens for every state',
            'Help while it is built',
          ],
        },
        {
          name: 'A fresh coat',
          text: 'Your product works and looks tired. I change the look and leave the habits alone.',
          price: 'Three weeks',
          gets: ['New type and colour', 'The ten most used screens', 'A short guide'],
        },
      ],
      meet: ['Now meet', 'the', 'designer.'],
    },
  ],
  home: {
    lead: 'I run the project and I draw what it makes. The plan knows how long good work takes, and the design knows what day it is.',
    facts: [
      ['Lives in', 'Porto, Portugal'],
      ['Works', 'On site, or on a call'],
      ['Speaks', 'Portuguese, English, Spanish'],
      ['Plans on', 'One page, and a wall'],
      ['Draws with', 'Figma, ink and tape'],
      ['Best at', 'Dates that cannot move'],
    ],
    week: {
      title: ['Lists first,', 'then ink.'],
      text: 'Scroll through a normal week. The line shows which half is at the desk.',
      days: [
        {
          name: 'Monday',
          share: 0.68,
          does: [
            'Ten minutes with everyone. What is stuck?',
            'Pin last week’s drawings on the wall.',
          ],
        },
        {
          name: 'Tuesday',
          share: 0.4,
          does: [
            'Phone the printer before the printer phones me.',
            'Draw all morning with the door shut.',
          ],
        },
        {
          name: 'Wednesday',
          share: 0.52,
          does: ['Walk the place with the client.', 'Sketch what we saw there.'],
        },
        {
          name: 'Thursday',
          share: 0.32,
          does: ['Move one date, and say so.', 'Finish the screens, down to the small print.'],
        },
        {
          name: 'Friday',
          share: 0.6,
          does: ['Write the note: done, next, worried.', 'Show the work with the lights on.'],
        },
      ],
    },
    skills: {
      title: ['The useful', 'middle.'],
      text: 'A manager can ask for a drawing. I can also tell you if it will take until Thursday.',
      own: [
        ['Budgets', 'Suppliers', 'Meetings that end', 'Risk lists'],
        ['Type and layout', 'Drawing', 'Signs and print', 'App screens'],
      ],
      shared: ['Workshops', 'Honest dates', 'Clear words', 'Opening days'],
    },
    work: {
      title: ['Doors that', 'opened.'],
      text: 'A bus line, a town hall, a bakery and a museum. Each had a day when people walked in.',
    },
    ask: {
      title: ['Two sides,', 'one chair.'],
      text: 'Ask me something. We do not always agree.',
      items: [
        {
          question: 'Can we open a week early?',
          answers: ['Yes, if we drop two things today.', 'Not the sign. The sign stays.'],
        },
        {
          question: 'Do we need another meeting?',
          answers: ['Fifteen minutes, standing up.', 'Send a drawing. It answers faster.'],
        },
        {
          question: 'Can it be a bit more blue?',
          answers: ['That is half a day. Is it worth it?', 'It can. It will not fix the headline.'],
        },
        {
          question: 'What makes a good Friday?',
          answers: ['An empty list.', 'A full wall.'],
        },
      ],
    },
    way: {
      title: ['From list', 'to door.'],
      text: 'Two lines, one for the plan and one for the drawing. They never get far apart.',
      steps: [
        {
          title: 'I visit',
          text: 'I stand in your place for a morning and watch where people slow down.',
          by: 2,
        },
        {
          title: 'One page',
          text: 'The plan, the money and the date on a single sheet. We both sign it.',
          by: 0,
        },
        {
          title: 'The wall',
          text: 'Drawings go up where your team can write on them. They always do.',
          by: 1,
        },
        {
          title: 'The long middle',
          text: 'I chase the builders, the printers and the small print, so that you can work.',
          by: 0,
        },
        {
          title: 'Opening day',
          text: 'I come early with tape and a spare cable. I leave when the queue moves.',
          by: 2,
        },
      ],
    },
    hire: {
      title: ['Plan, ink,', 'or both.'],
      text: 'Take the side you are missing. If you are missing two, that is one person less to find.',
      both: {
        name: 'The full set',
        text: 'I plan it, draw it and stand at the door when it opens.',
        price: 'Three to six months',
        gets: ['One plan with the drawings in it', 'A note every Friday', 'Me, on opening day'],
      },
    },
    questions: {
      title: ['Small', 'print.'],
      items: [
        {
          question: 'Can you work with our own designer?',
          answer: 'Gladly. Then I keep the plan, and keep my pens in the drawer unless they ask.',
        },
        {
          question: 'What happens when a date slips?',
          answer: 'You hear it the same day, with two ways out and what each one costs.',
        },
        {
          question: 'Do you only work in Porto?',
          answer: 'Mostly in the north, by train. For the rest I come for the start and the end.',
        },
        {
          question: 'Do you build the website too?',
          answer: 'No. I draw it and manage the person who builds it. I know a few good ones.',
        },
        {
          question: 'How many projects do you take?',
          answer: 'Two at a time. With three, somebody gets the tired version of me.',
        },
      ],
    },
  },
  projects: [
    {
      slug: 'night-line',
      side: 'plan',
      name: 'Night Line',
      who: 'A city bus company',
      year: '2026',
      line: 'Five night buses, one app and an opening date that could not move.',
      app: [
        <App key="tonight" title="Your bus is close" small="Line 5N, Ribeira" tabs={ride}>
          <Card
            strong
            icon={BusFront}
            small="Next"
            end="4 min"
            title="5N to Foz"
            text="Plenty of seats"
          />
          <Rows
            items={[
              ['5N', 'Foz', '24 min'],
              ['7N', 'Campanhã', '31 min'],
            ]}
          />
        </App>,
        <App key="stops" title="Walk this way" small="Three minutes" tabs={ride} on={1}>
          <Route pin="Ribeira" tall />
          <Tip icon={BellRing}>We will buzz you one stop before yours.</Tip>
        </App>,
        <App
          key="pass"
          back="You"
          title="Night pass"
          small="Good until six"
          action="Show to the driver"
        >
          <Card icon={Ticket} small="Adult" title="Tonight" text="All five lines" />
          <Fields
            items={[
              ['Name', 'Rui Costa'],
              ['Paid', '€2.40'],
            ]}
          />
        </App>,
      ],
      parts: [
        { thing: 'queue', name: 'Plan', text: 'Five lines, one list' },
        { thing: 'server', name: 'Depot', text: 'Knows each bus' },
        { thing: 'phone', name: 'Rider', text: 'Sees four minutes' },
        { thing: 'store', name: 'Tickets', text: 'One pass a night' },
      ],
      facts: [
        ['Work', 'Plan, team, launch'],
        ['Team', 'Nine people'],
        ['Time', 'Five months'],
      ],
      story: [
        {
          title: 'The date was a concert',
          text: 'The first night bus had to run after the summer festival. So we planned backwards from two in the morning, and everything else found its place.',
        },
        {
          title: 'We cut the map',
          text: 'In month three the live map was late. We shipped minutes instead of a moving dot. Riders told us minutes were what they wanted.',
        },
        {
          title: 'Drivers went first',
          text: 'Two drivers used it for a month before anyone else. They found the stop that was on the wrong side of the road.',
        },
      ],
      other:
        'I drew the pass myself on a Sunday, large and plain, so a driver can check it without stopping the queue.',
    },
    {
      slug: 'one-counter',
      side: 'plan',
      name: 'One Counter',
      who: 'A town hall',
      year: '2025',
      line: 'Eleven paper forms became one page with a friendly first question.',
      web: (
        <Desk
          name="One Counter"
          label="One Counter on a computer: what has happened to each request"
          nav={['Requests', 'People', 'Letters', 'Opening hours']}
          small="Monday morning"
          title="Four need an answer today"
          action="Answer the first"
        >
          <Table
            on={0}
            head={['Request', 'From', 'Waiting', 'Next']}
            rows={[
              ['A street party', 'Marta Reis', '2 days', 'Say yes'],
              ['A parking space', 'Hugo Pinto', '2 days', 'Call'],
              ['A new bin', 'Café Lua', '1 day', 'Send'],
              ['A tree to cut', 'Ana Luz', 'Today', 'Visit'],
            ]}
          />
        </Desk>
      ),
      parts: [
        { thing: 'screen', name: 'Resident', text: 'Answers one question' },
        { thing: 'queue', name: 'Sorting', text: 'Finds the right desk' },
        { thing: 'server', name: 'Desk', text: 'Says yes or calls' },
        { thing: 'store', name: 'Archive', text: 'Keeps the letter' },
      ],
      facts: [
        ['Work', 'Plan, workshops, rollout'],
        ['Team', 'Six people, four desks'],
        ['Time', 'Seven months'],
      ],
      story: [
        {
          title: 'Everyone had a favourite form',
          text: 'Each desk loved its own paper. I put all eleven on one wall and we crossed out the questions that repeated. Forty became nine.',
        },
        {
          title: 'One desk a month',
          text: 'We moved one desk at a time. The first one complained, then told the second one it was fine.',
        },
        {
          title: 'Paper stayed',
          text: 'You can still walk in with a pen. Someone types it for you, and it joins the same list.',
        },
      ],
      other:
        'The first question is “What do you need?” in very large type. It took one afternoon and did more than the whole timetable.',
    },
    {
      slug: 'warm-loaf',
      side: 'design',
      name: 'Warm Loaf',
      who: 'A street bakery',
      year: '2026',
      line: 'It tells you when the bread leaves the oven, and keeps one for you.',
      app: [
        <App
          key="oven"
          title="Out in six minutes"
          small="Rua do Almada"
          tabs={bread}
          action="Keep one for me"
        >
          <Big value="6:40" text="Sourdough, twelve left" />
          <Chips items={['Bread', 'Sweet', 'Salty']} />
        </App>,
        <App key="shelf" title="On the shelf" small="Still warm" tabs={bread}>
          <Tiles
            tall
            columns={2}
            on={[1]}
            items={[
              ['Rye', '€3.20'],
              ['Sourdough', '€4.10'],
              ['Corn bread', '€2.80'],
              ['Rolls', '€0.45'],
            ]}
          />
        </App>,
        <App key="mine" title="It has your name on it" small="Until ten" tabs={bread} on={1}>
          <Card
            strong
            icon={Croissant}
            small="Shelf 2"
            title="One sourdough"
            text="Pay at the counter"
          />
          <Steps
            done={2}
            items={[
              ['Baked', 'By Joana', '6:40'],
              ['Wrapped', 'With your name', '6:52'],
              ['Yours', 'Come by'],
            ]}
          />
        </App>,
      ],
      parts: [
        { thing: 'server', name: 'Oven', text: 'Rings once' },
        { thing: 'queue', name: 'Shelf', text: 'Counts the loaves' },
        { thing: 'phone', name: 'You', text: 'Keep one' },
        { thing: 'store', name: 'Names', text: 'Gone by evening' },
      ],
      facts: [
        ['Work', 'App, name, paper bags'],
        ['Screens', 'iPhone and Android'],
        ['Time', 'Nine weeks'],
      ],
      story: [
        {
          title: 'The smell was the message',
          text: 'People came when the street smelled of bread. The app had to do that job for the next street, so it speaks up once, at the right minute.',
        },
        {
          title: 'No basket, no payment',
          text: 'You keep a loaf and pay at the counter. The baker wanted to see faces, and the app became half the size.',
        },
        {
          title: 'The bag is the receipt',
          text: 'Your name goes on the bag by hand. I designed the space for it before I designed the icon.',
        },
      ],
      other:
        'I wrote the launch plan on a flour sack. Nine weeks, three jobs, one opening Saturday.',
    },
    {
      slug: 'side-rooms',
      side: 'design',
      name: 'Side Rooms',
      who: 'A small museum',
      year: '2025',
      line: 'A museum site that starts with how much time you have.',
      web: (
        <Desk
          name="Side Rooms"
          label="Side Rooms on a computer: a visit for one hour, with four rooms"
          nav={['Visit', 'Rooms', 'Stories', 'Shop']}
          small="Open until six"
          title="You have an hour. See these."
          action="Save this visit"
        >
          <Cols sizes="1fr 1.2fr">
            <Box strong title="Room 3">
              <Big value="20 min" text="The tile makers, and a chair by the window" />
            </Box>
            <Box title="Then">
              <Rows
                icon={Armchair}
                items={[
                  ['Room 5', 'Maps of a river', '15 min'],
                  ['Room 9', 'One very old boat', '15 min'],
                  ['Café', 'You have earned it', '10 min'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      parts: [
        { thing: 'screen', name: 'Visitor', text: 'Has one hour' },
        { thing: 'server', name: 'Guide', text: 'Picks four rooms' },
        { thing: 'phone', name: 'Pocket', text: 'The same list' },
        { thing: 'store', name: 'Rooms', text: 'What is open' },
      ],
      facts: [
        ['Work', 'Website, room signs'],
        ['Screens', 'Web and door signs'],
        ['Time', 'Six weeks'],
      ],
      story: [
        {
          title: 'Time, not topics',
          text: 'The old site asked visitors to choose a century. Most of them only knew when their train left.',
        },
        {
          title: 'A chair counts',
          text: 'Each room says if there is a seat. It is the most read line on the site, and it cost nothing.',
        },
        {
          title: 'Quiet pictures',
          text: 'One photograph for each room, taken with no people and the lights as they are. You recognise the door when you get there.',
        },
      ],
      other:
        'The manager in me asked who would update it on a Monday. So a guard can close a room from a phone.',
    },
  ],
  about: {
    headline: ['Lists in', 'one hand,', 'ink in two.'],
    story: [
      'I trained as an illustrator and kept being asked to run the meeting. It went well, so I kept both.',
      'The designer in me knows what good takes. The manager in me knows what Thursday allows.',
    ],
    history: [
      {
        years: '2023 to now',
        role: 'On my own',
        place: 'Porto',
        about: 'Places with a door, a counter and a deadline.',
      },
      {
        years: '2019 to 2023',
        role: 'Project lead',
        place: 'Atelier Norte',
        about: 'Exhibitions. The paint is always wet on opening night.',
      },
      {
        years: '2015 to 2019',
        role: 'Illustrator',
        place: 'For anyone who asked',
        about: 'Menus, maps and two children’s books.',
      },
    ],
  },
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Behance', href: 'https://www.behance.net' },
    { label: 'Instagram', href: 'https://www.instagram.com' },
  ],
  note: 'Inês is a sample person. Put yourself here.',
  words: { ...dualWords, subjects: ['A project question', 'A design question'] },
};
