import { BusFront, Flower2, Heart, MapPin, NotebookPen, Search, Ship, User } from 'lucide-react';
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

const shop = [
  [Flower2, 'Today'],
  [Search, 'Find'],
  [Heart, 'Kept'],
  [User, 'You'],
] as [typeof Flower2, string][];
const pocket = [
  [BusFront, 'Shift'],
  [NotebookPen, 'Notes'],
  [MapPin, 'Map'],
] as [typeof BusFront, string][];

export const dualSkillContent: DualContent = {
  name: 'Amara Nwosu',
  role: 'designer and developer',
  intro: 'Amara is a designer and a developer in Lagos. She draws the product, then she builds it.',
  email: 'amara@example.com',
  look: tones.deep,
  sides: [
    {
      id: 'design',
      craft: 'design',
      name: 'Design',
      job: 'Designer',
      intro: 'Screens, type and small decisions that make a product feel easy.',
      enter: 'See the design',
      headline: ['I draw', 'the easy', 'way out.'],
      text: 'I’m Amara, a product designer in Lagos. I take the thing people avoid at work and turn it into something they finish before their tea is cold.',
      bands: [
        { word: 'Listen', by: 'before I open a file' },
        { word: 'Draw', by: 'ten bad ones, then a good one' },
        { word: 'Repeat', by: 'until nobody asks how' },
      ],
      belief:
        'A good screen is mostly things I took away. What stays has one job, says it in plain words, and is big enough for a thumb on a moving bus.',
      playTitle: ['Small', 'numbers,', 'big mood.'],
      playText:
        'Corners, space and type decide how a card feels long before anyone reads it. Move them and see.',
      workTitle: ['Drawn', 'here.'],
      servicesTitle: ['Hire the', 'designer.'],
      services: [
        {
          name: 'A new product',
          text: 'From a page of notes to screens that are ready to build.',
          price: 'Six to ten weeks',
          gets: [
            'Talks with the people who will use it',
            'Every screen and every state',
            'A file your team can build from',
          ],
        },
        {
          name: 'A second look',
          text: 'You have an app. Something about it is hard. I find out what, and fix it.',
          price: 'Two weeks',
          gets: [
            'A day of watching people use it',
            'A short list, worst first',
            'New drawings for the top five',
          ],
        },
        {
          name: 'A design system',
          text: 'Buttons, type and colour that agree with each other, in design and in code.',
          price: 'Four weeks',
          gets: ['One set of parts', 'Light and dark', 'Notes in plain words'],
        },
      ],
      meet: ['Now meet', 'the', 'designer.'],
    },
    {
      id: 'code',
      craft: 'code',
      name: 'Code',
      job: 'Developer',
      intro: 'The same products, from the inside: front end, server and the parts between.',
      enter: 'Open the code',
      headline: ['I build', 'what I', 'promised.'],
      text: 'I’m Amara, a full-stack developer. I write React, TypeScript and Postgres, and I like software that still works when the signal does not.',
      bands: [
        { word: 'Plan', by: 'the data first' },
        { word: 'Build', by: 'in small, boring steps' },
        { word: 'Ship', by: 'on a Tuesday, never a Friday' },
      ],
      belief:
        'I trust code that a tired person can read. Short files, clear names, a test for the part that broke last time, and nothing clever left behind.',
      playTitle: ['Open', 'the lid.'],
      playText: 'Scroll through two products and watch how the parts talk to each other.',
      workTitle: ['Built', 'here.'],
      servicesTitle: ['Hire the', 'developer.'],
      services: [
        {
          name: 'A web app',
          text: 'Front end, server and database, built by the person who answers your email.',
          price: 'Two to four months',
          gets: [
            'A working version in week two',
            'Tests for the parts that matter',
            'Your code, in your account',
          ],
        },
        {
          name: 'A rescue',
          text: 'The last developer left and the app is slow. I read it, calm it down and write it up.',
          price: 'Three weeks',
          gets: [
            'A map of what you have',
            'The three slowest pages, fixed',
            'A plan you can afford',
          ],
        },
        {
          name: 'A helping hand',
          text: 'I join your team for a while and take the tickets nobody wants.',
          price: 'By the week',
          gets: ['Reviews that teach', 'Small pull requests', 'No drama'],
        },
      ],
      meet: ['Now meet', 'the', 'developer.'],
    },
  ],
  home: {
    lead: 'I design products and I build them. You explain the idea once, to one person, and that person is still there when it is live.',
    facts: [
      ['Lives in', 'Lagos, Nigeria'],
      ['Works', 'Anywhere with a good call'],
      ['Speaks', 'English, Igbo, some French'],
      ['Draws in', 'Figma, and on paper'],
      ['Writes', 'React, TypeScript, Postgres'],
      ['Best at', 'The first version of a thing'],
    ],
    week: {
      title: ['One week,', 'two jobs.'],
      text: 'The line moves every day. By Friday both halves have had their say.',
      days: [
        {
          name: 'Monday',
          share: 0.68,
          does: [
            'Sit with someone who uses it. Draw until lunch.',
            'Read what broke at the weekend.',
          ],
        },
        {
          name: 'Tuesday',
          share: 0.58,
          does: ['Turn six sketches into two screens.', 'Build a rough page, so we can click it.'],
        },
        {
          name: 'Wednesday',
          share: 0.42,
          does: [
            'Fix the one button nobody found.',
            'Connect the real data. It never fits at first.',
          ],
        },
        {
          name: 'Thursday',
          share: 0.32,
          does: [
            'Check every empty and broken state.',
            'Write tests. Make it fast on an old phone.',
          ],
        },
        {
          name: 'Friday',
          share: 0.5,
          does: ['Show you the work, out loud.', 'Put it live, then watch it for an hour.'],
        },
      ],
    },
    skills: {
      title: ['Where they', 'overlap.'],
      text: 'Plenty of people do one side well. The middle is why you call me.',
      own: [
        ['Talking to users', 'Type and colour', 'Icons and pictures', 'Words on buttons'],
        ['Servers and data', 'Payments', 'Tests', 'Speed'],
      ],
      shared: ['Design systems', 'Working demos', 'Motion', 'Access for all'],
    },
    work: {
      title: ['Four things', 'I finished.'],
      text: 'Two started as drawings and two as code. All of them needed both.',
    },
    ask: {
      title: ['Ask both', 'of me.'],
      text: 'Pick a question. You get two honest answers.',
      items: [
        {
          question: 'Can we add one more button?',
          answers: ['Only if another one leaves.', 'Yes. Ten minutes. But listen to her.'],
        },
        {
          question: 'Is it finished?',
          answers: ['The corners are still one pixel out.', 'It works, so it can go out today.'],
        },
        {
          question: 'Should it have a dark mode?',
          answers: ['Yes, with its own colours.', 'It already has one. I was bored on Tuesday.'],
        },
        {
          question: 'What scares you?',
          answers: ['A page with five fonts.', 'A folder called “new final two”.'],
        },
      ],
    },
    way: {
      title: ['How it', 'goes.'],
      text: 'Five steps. The two lines cross at every one, and that is the point.',
      steps: [
        {
          title: 'We talk',
          text: 'One hour on a call. You tell me what hurts, and I ask who it hurts most.',
          by: 2,
        },
        {
          title: 'I draw',
          text: 'Rough screens in the first week. Ugly on purpose, so that you can say no.',
          by: 0,
        },
        {
          title: 'You click',
          text: 'A page that works, with fake data. We put it in front of three real people.',
          by: 1,
        },
        {
          title: 'I build',
          text: 'Small pieces, live on a private address. You see a new one every Friday.',
          by: 1,
        },
        {
          title: 'It opens',
          text: 'I stay for thirty days and fix what we missed. Then it is yours, with notes.',
          by: 2,
        },
      ],
    },
    hire: {
      title: ['Take half,', 'or all.'],
      text: 'Each side works alone. Together there is no handover, so there is less to pay for.',
      both: {
        name: 'The whole head',
        text: 'From the first talk to the live product, with one person to call.',
        price: 'Two to four months',
        gets: ['Design and code', 'Something new every Friday', 'Thirty days of care after'],
      },
    },
    questions: {
      title: ['Before', 'you ask.'],
      items: [
        {
          question: 'Is one person enough?',
          answer:
            'For a first version, yes. When it grows I help you find the next people, and hand over work they can read.',
        },
        {
          question: 'Which half will I get on a Tuesday?',
          answer: 'The one the work needs. You have one number, one inbox and one bill.',
        },
        {
          question: 'We already have a designer. Is that awkward?',
          answer: 'No, it is lovely. I build what they draw, and ask before I move anything.',
        },
        {
          question: 'Who owns the files and the code?',
          answer: 'You do, from the first day. They live in your accounts and not in mine.',
        },
        {
          question: 'What do you not do?',
          answer: 'Logos for free, work without a contract, and anything that tricks people.',
        },
      ],
    },
  },
  projects: [
    {
      slug: 'petal',
      side: 'design',
      name: 'Petal',
      who: 'Three flower stalls',
      year: '2026',
      line: 'Send flowers from the stall on your corner, in four taps.',
      app: [
        <App key="today" title="What is fresh" small="Balogun Market" tabs={shop}>
          <Tiles
            tall
            columns={2}
            on={[0]}
            items={[
              ['Lilies', '₦6,500'],
              ['Roses', '₦8,000'],
              ['Sunflowers', '₦5,000'],
              ['Mixed', '₦7,200'],
            ]}
          />
        </App>,
        <App key="card" back="Lilies" title="Say it nicely" small="Step 3 of 4" action="Looks good">
          <Fields
            items={[
              ['To', 'Mama Tobi'],
              ['Card', 'For last Sunday. Thank you.'],
            ]}
          />
          <Chips items={['Thank you', 'Sorry', 'Just because']} />
          <Tip icon={Flower2}>Iya Ronke will write it by hand.</Tip>
        </App>,
        <App key="way" title="On its way" small="With Sola, on a bicycle" tabs={shop} on={3}>
          <Route pin="Mama Tobi" way={1} tall />
          <Steps
            done={2}
            items={[
              ['Tied', 'At the stall', '9:10'],
              ['Picked up', 'By Sola', '9:25'],
              ['At the door', 'Soon'],
            ]}
          />
        </App>,
      ],
      parts: [
        { thing: 'phone', name: 'Order', text: 'Four taps' },
        { thing: 'server', name: 'Petal', text: 'Finds the nearest stall' },
        { thing: 'screen', name: 'Stall', text: 'Hears a bell' },
        { thing: 'store', name: 'Stock', text: 'One bunch less' },
      ],
      facts: [
        ['Work', 'Research, app, brand'],
        ['Screens', 'iPhone and Android'],
        ['With', 'Three stall owners'],
      ],
      story: [
        {
          title: 'The stall had no screen',
          text: 'The owners had wet hands and a phone in a plastic bag. So the seller’s side is one large card at a time and a bell, and the whole design started there.',
        },
        {
          title: 'Four taps, counted',
          text: 'What, who, words, pay. Every idea that added a fifth tap had to push another one out. Most of them could not.',
        },
        {
          title: 'A card in real ink',
          text: 'Buyers worried that an app would feel cold. Now the seller writes the card by hand, and the app shows a photo of it before it leaves.',
        },
      ],
      other:
        'I built the order flow as a working page in the first week, so the owners tried a real thing and not a picture of one.',
    },
    {
      slug: 'crossing',
      side: 'design',
      name: 'Crossing',
      who: 'A ferry company',
      year: '2025',
      line: 'A timetable that answers one question: can I still catch it?',
      web: (
        <Desk
          name="Crossing"
          label="Crossing on a computer: the next ferry leaves in eleven minutes"
          nav={['Next', 'Timetable', 'Tickets', 'Help']}
          small="From Marina"
          title="You can make the 8:40"
          action="Buy a ticket"
        >
          <Cols sizes="1.15fr 1fr">
            <Box strong>
              <Big value="11 min" text="until it leaves, and a seven minute walk" />
            </Box>
            <Box title="After that">
              <Rows
                icon={Ship}
                items={[
                  ['9:10', 'Ikorodu, calm water', 'On time'],
                  ['9:40', 'Ikorodu', 'On time'],
                  ['10:20', 'Badore', 'A little late'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      parts: [
        { thing: 'screen', name: 'Traveller', text: 'Asks once' },
        { thing: 'server', name: 'Clock', text: 'Knows the tide' },
        { thing: 'phone', name: 'Captain', text: 'Presses leave' },
        { thing: 'store', name: 'Timetable', text: 'Every crossing' },
      ],
      facts: [
        ['Work', 'Website, signs'],
        ['Screens', 'Web, and a board on the pier'],
        ['With', 'Two captains'],
      ],
      story: [
        {
          title: 'Nobody reads a table',
          text: 'People held a phone at arm’s length, in the sun, and ran a finger along a grid. They wanted yes or no. So the page opens with yes or no.',
        },
        {
          title: 'One size bigger',
          text: 'I tested it on the pier at noon. Everything went up one size, twice, and the grey text went away.',
        },
        {
          title: 'The same words on the sign',
          text: 'The board at the gate uses the sentence from the page. You see it at home, and again when you arrive.',
        },
      ],
      other:
        'I wrote the page so it opens from the last saved times when there is no signal. Then I designed the small line that says so.',
    },
    {
      slug: 'tillroll',
      side: 'code',
      name: 'Tillroll',
      who: 'A chain of corner shops',
      year: '2026',
      line: 'The day’s takings, added up before the shutter is down.',
      web: (
        <Desk
          name="Tillroll"
          label="Tillroll on a computer: four shops, with the takings of the day"
          nav={['Today', 'Shops', 'Receipts', 'People']}
          small="Wednesday, closing time"
          title="Three shops agree. One does not."
          action="Close the day"
        >
          <Table
            on={2}
            head={['Shop', 'Till', 'Counted', 'Apart']}
            rows={[
              ['Allen Avenue', '₦184,200', '₦184,200', '0'],
              ['Opebi', '₦96,750', '₦96,750', '0'],
              ['Ogba', '₦121,400', '₦119,400', '₦2,000'],
              ['Agege', '₦88,900', '₦88,900', '0'],
            ]}
          />
        </Desk>
      ),
      parts: [
        { thing: 'screen', name: 'Till', text: 'Sends each sale' },
        { thing: 'queue', name: 'Queue', text: 'Keeps the order' },
        { thing: 'server', name: 'Counter', text: 'Adds it once' },
        { thing: 'store', name: 'Postgres', text: 'Never edits a row' },
      ],
      facts: [
        ['Work', 'Front end, API, database'],
        ['Built with', 'React, TypeScript, Postgres'],
        ['Runs on', 'One small server'],
      ],
      story: [
        {
          title: 'A sale is never edited',
          text: 'A mistake gets a second row that corrects the first. The sum is always the sum, and anyone can read what happened.',
        },
        {
          title: 'Twice is fine',
          text: 'Tills lose signal and send again. Each sale has its own number, so the server smiles and counts it once.',
        },
        {
          title: 'The last ten minutes',
          text: 'Everyone closes at nine. The page does its heavy work all day, in small pieces, so closing time is quick.',
        },
      ],
      other:
        'The title is a sentence. “Three shops agree. One does not.” I drew nine dashboards before I noticed that it only had to say that.',
    },
    {
      slug: 'backpocket',
      side: 'code',
      name: 'Backpocket',
      who: 'Bus inspectors',
      year: '2025',
      line: 'A notebook for the bus, which has no signal and does not care.',
      app: [
        <App key="shift" title="Good morning, Bisi" small="Route 12" tabs={pocket}>
          <Card strong icon={BusFront} small="Now" title="Bus 418" text="Leaves in six minutes" />
          <Rows
            items={[
              ['421', 'Brake light', 'Look'],
              ['430', 'All good', 'Done'],
            ]}
          />
        </App>,
        <App
          key="note"
          back="Bus 418"
          title="What did you see?"
          small="Saved as you type"
          action="Keep the note"
        >
          <Chips items={['Seat', 'Light', 'Door', 'Other']} on={2} />
          <Fields
            items={[
              ['Where', 'Back door'],
              ['What', 'Closes slowly on hills'],
            ]}
          />
          <Tip icon={NotebookPen}>No signal. It is safe on this phone.</Tip>
        </App>,
        <App key="map" title="Your next three" small="All before lunch" tabs={pocket} on={2}>
          <Route way={2} pin="Depot" tall />
          <Steps
            done={1}
            items={[
              ['Oshodi', 'Bus 418', '8:10'],
              ['Mile 2', 'Bus 421', '9:30'],
              ['Depot', 'Bus 430', '11:00'],
            ]}
          />
        </App>,
      ],
      parts: [
        { thing: 'phone', name: 'Phone', text: 'Writes here first' },
        { thing: 'queue', name: 'Outbox', text: 'Waits for signal' },
        { thing: 'server', name: 'Depot', text: 'Settles doubles' },
        { thing: 'store', name: 'Notes', text: 'One list' },
      ],
      facts: [
        ['Work', 'App, sync, server'],
        ['Built with', 'React Native, SQLite'],
        ['Runs on', 'Phones from 2019'],
      ],
      story: [
        {
          title: 'The phone is the truth',
          text: 'Every note is written to the phone before anything else happens. The server is a copy that catches up when it can.',
        },
        {
          title: 'Two people, one door',
          text: 'When two inspectors write about the same door, both notes stay. People are better than code at deciding who was right.',
        },
        {
          title: 'Old phones only',
          text: 'I built it on a five year old Android with a cracked screen. If it was smooth there, it was smooth.',
        },
      ],
      other:
        'The buttons are as tall as a bus ticket, because that is what an inspector can hit while standing up.',
    },
  ],
  about: {
    headline: ['I never', 'picked', 'one.'],
    story: [
      'I studied graphic design and paid the rent by fixing websites. After a while I could not tell which of the two I was doing.',
      'It turns out that is useful. I do not draw things that cannot be built, and I do not build things that nobody wanted.',
    ],
    history: [
      {
        years: '2022 to now',
        role: 'On my own',
        place: 'Lagos, and your time zone',
        about: 'Small products, from the first drawing to the first bug report.',
      },
      {
        years: '2019 to 2022',
        role: 'Front-end developer',
        place: 'Harmattan Labs',
        about: 'Payments for market traders. I learned to fear decimals.',
      },
      {
        years: '2016 to 2019',
        role: 'Junior designer',
        place: 'Studio Adire',
        about: 'Posters, menus and one very large bus.',
      },
    ],
  },
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Amara is a sample person. Put yourself here.',
  words: { ...dualWords, subjects: ['A design question', 'A code question'] },
};
