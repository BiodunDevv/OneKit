import {
  BookOpen,
  ChartNoAxesColumn,
  Check,
  Croissant,
  Database,
  Search,
  ShieldCheck,
  TriangleAlert,
  User,
  Users,
  Wind,
  Wrench,
} from 'lucide-react';
import type { Detail } from '../shared/detail';
import {
  App,
  type AppProps,
  Bars,
  Big,
  Box,
  Card,
  Chips,
  Cols,
  Desk,
  Fields,
  Rows,
  Shot,
  Steps,
  Table,
  Talk,
  Tip,
  Words,
} from '../shared/screens';

const shop: AppProps['tabs'] = [
  [Croissant, 'Yesterday'],
  [ChartNoAxesColumn, 'Week'],
  [Check, 'Checks'],
];
const wind: AppProps['tabs'] = [
  [Wind, 'Now'],
  [Wrench, 'Look at'],
  [Database, 'History'],
];
const reader: AppProps['tabs'] = [
  [Search, 'Find'],
  [Users, 'Same person?'],
  [BookOpen, 'Loans'],
];

export const details: Record<'six-oclock' | 'wind-table' | 'one-reader', Detail> = {
  'six-oclock': {
    opening:
      'Twelve bakeries sent their numbers every night. At nine in the morning, two people were still arguing about which ones were right.',
    facts: [
      ['My part', 'Everything between the till and the page'],
      ['With', 'Twelve tills, three brands'],
      ['Took', 'Ten weeks'],
      ['Ready by', 'Six, before the first bread'],
    ],
    desk: {
      title: 'Yesterday, before the coffee is ready',
      text: 'One page for one question: how did it go? If something is missing, it says so, and does not guess.',
      view: (
        <Desk
          name="Six O’Clock"
          label="Sales of twelve bakeries on a computer: each day of the week, and which shops sent their numbers"
          nav={['Yesterday', 'Week', 'Shops', 'Checks']}
          small="Tuesday, ready at 05:52"
          title="A good Tuesday"
          action="Send to everyone"
        >
          <Cols sizes="1.5fr 1fr">
            <Box title="This week, all shops">
              <Bars
                tall
                on={[1]}
                items={[
                  ['Mon', 58],
                  ['Tue', 82],
                  ['Wed', 64],
                  ['Thu', 66],
                  ['Fri', 78],
                  ['Sat', 96],
                  ['Sun', 40],
                ]}
              />
            </Box>
            <Box title="Did everyone send theirs?">
              <Rows
                done={2}
                items={[
                  ['Station Road', '1,204 receipts', '23:10'],
                  ['Old Market', '986 receipts', '23:14'],
                  ['Hill Street', 'The till was off', 'Late'],
                  ['Nine more', 'All here', '23:40'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Late is not zero',
          text: 'Hill Street sold plenty of bread. The page shows a gap there, not a bad day.',
          at: [0.85, 0.6],
        },
        {
          title: 'The time it was ready',
          text: 'People trust a number more when they know how old it is.',
          at: [0.35, 0.16],
        },
        {
          title: 'One button for all',
          text: 'Nobody exports anything. That was where the arguments came from.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'Read on the way to the oven',
      text: 'The owner looks at one number, and sometimes at the reason for it.',
      views: [
        <App key="day" title="A good Tuesday" small="Ready at 05:52" tabs={shop}>
          <Big value="+8%" text="more than most Tuesdays" />
          <Tip icon={Croissant}>It was the almond ones. Again.</Tip>
        </App>,
        <App
          key="late"
          title="Hill Street is late"
          small="Eleven of twelve"
          action="Call Hill Street"
        >
          <Words large text={['We do *not know* yet. The total will change.']} />
          <Fields
            items={[
              ['Last heard', 'Yesterday, 17:20'],
              ['Most likely', 'The till was unplugged'],
            ]}
          />
        </App>,
        <App key="checks" title="Nine checks" small="All fine" tabs={shop} on={2}>
          <Steps
            done={4}
            items={[
              ['Every shop is here', 'Or marked as late', '23:40'],
              ['No receipt twice', '14 thrown out', '23:41'],
              ['Money adds up', 'To the cent', '23:42'],
              ['Nothing from tomorrow', 'It has happened', '23:42'],
            ]}
          />
        </App>,
        <App key="why" title="Why so many?" small="Old Market" action="Add a note">
          <Talk
            items={[
              ['them', 'Was there a market?'],
              ['me', 'A school trip. 41 cheese rolls.'],
              ['them', 'Keep that in the notes.'],
            ]}
          />
        </App>,
      ],
    },
  },
  'wind-table': {
    opening:
      'Every turbine sends four hundred numbers a second. The engineers wanted to know which one to drive to.',
    facts: [
      ['My part', 'Storage, checks and the list'],
      ['With', 'Three engineers and one van'],
      ['Took', 'Six months'],
      ['Turbines', 'Twenty-eight'],
    ],
    desk: {
      title: 'Twenty-eight turbines, and one to visit',
      text: 'Everything is kept. Almost none of it is shown. The page puts one turbine at the top and explains why.',
      view: (
        <Desk
          name="Wind Table"
          label="Wind turbines on a computer: number 17 should be looked at, with a photo of the hill"
          address="windtable.example"
          top
          nav={['Now', 'Look at', 'History', 'Weather']}
          small="Thursday, 9 metres a second"
          title="Go and see number 17"
          action="Add to the van"
        >
          <Cols sizes="1.2fr 1.2fr">
            <Shot tall src="photo-1508791290064-c27cc1ef7a9a" />
            <Box title="Why 17?">
              <Table
                head={['', '17', 'Its neighbours']}
                on={1}
                rows={[
                  ['Power', '1.9 MW', '2.0 MW'],
                  ['Warmth', '81 degrees', '64 degrees'],
                  ['Sound', 'A bit rough', 'Smooth'],
                  ['Last visit', 'May', 'June'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Ask the neighbours',
          text: 'A turbine is only odd if the ones beside it are not. It was the engineers’ idea, and it beat my model.',
          at: [0.8, 0.5],
        },
        {
          title: 'One at the top',
          text: 'They have one van. A list of nine warnings is a list of none.',
          at: [0.3, 0.2],
        },
        {
          title: 'Add to the van',
          text: 'It prints the parts they might need. It is a small thing, and saves the drive back.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'At the bottom of a very tall ladder',
      text: 'There is wind, there are gloves, and there is usually no signal. It was all saved before they left.',
      views: [
        <App
          key="seventeen"
          photo="photo-1562519990-50eb51e282b2"
          title="Number 17"
          small="It runs warm"
          tabs={wind}
          on={1}
        >
          <Chips items={['81 degrees', 'Since Monday']} />
        </App>,
        <App key="week" title="Warmer each day" small="Number 17" tabs={wind} on={2}>
          <Bars
            on={[4, 5, 6]}
            items={[
              ['F', 40],
              ['S', 42],
              ['S', 41],
              ['M', 56],
              ['T', 68],
              ['W', 80],
              ['T', 94],
            ]}
          />
          <Tip icon={TriangleAlert}>In March, number 4 looked the same. It was a bearing.</Tip>
        </App>,
        <App key="found" title="What was it?" small="You are at number 17" action="Write it down">
          <Rows
            on={1}
            items={[
              ['Nothing', 'Tell us that too'],
              ['The bearing', 'Like number 4'],
              ['A bird’s nest', 'Third one this year'],
            ]}
          />
        </App>,
        <App key="calm" title="27 are fine" small="Now" tabs={wind}>
          <Big value="51" text="megawatts, and a good breeze" />
          <Tip icon={ShieldCheck}>Every sensor has sent something in the last minute.</Tip>
        </App>,
      ],
    },
  },
  'one-reader': {
    opening:
      'Five libraries became one, and Mrs Kulkarni became four people. One of them owed a book that she had never seen.',
    facts: [
      ['My part', 'Matching, and asking'],
      ['With', 'Five libraries, one town'],
      ['Took', 'A spring and a summer'],
      ['Never done', 'Joined two people without a person looking'],
    ],
    desk: {
      title: 'The computer suggests, and a librarian decides',
      text: 'Most cards were easy. For the last few hundred, I built a page where two cards lie side by side.',
      view: (
        <Desk
          name="One Reader"
          label="Two library cards side by side on a computer, and the question if they are the same person"
          nav={['Same person?', 'Done', 'Not sure', 'Undo']}
          small="212 to go"
          title="Is this one person?"
          action="Yes, join them"
        >
          <Cols sizes="1fr 1fr">
            <Box title="River library">
              <Fields
                items={[
                  ['Name', 'S. Kulkarni'],
                  ['Born', '4 May 1951'],
                  ['Street', 'Temple Road 8'],
                  ['Reads', 'Detective stories'],
                ]}
              />
            </Box>
            <Box strong title="Hill library">
              <Fields
                items={[
                  ['Name', 'Kulkarni, Sunita'],
                  ['Born', '5 April 1951'],
                  ['Street', '8, Temple Rd'],
                  ['Reads', 'Detective stories'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'The fourth of May',
          text: 'Or the fifth of April. One library wrote dates backwards for eleven years.',
          at: [0.4, 0.45],
        },
        {
          title: 'Undo is a whole page',
          text: 'Joining two people is easy. Taking them apart again had to be just as easy.',
          at: [0.1, 0.45],
        },
        {
          title: 'They knew',
          text: 'The librarian looked for a second and said: of course, that is Sunita.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'One card that works in five doors',
      text: 'For readers, nothing happened. That was the whole plan.',
      views: [
        <App key="card" title="Sunita Kulkarni" small="Good in all five libraries" tabs={reader}>
          <Card strong icon={User} title="Reader 20418" text="Since 1974" />
          <Rows
            items={[
              ['River library', 'Two books', '12 May'],
              ['Hill library', 'One film', '14 May'],
            ]}
          />
        </App>,
        <App key="ask" title="Same person?" small="212 to go" tabs={reader} on={1}>
          <Fields
            items={[
              ['Name', 'A. Rao and Arun Rao'],
              ['Street', 'The same'],
              ['Born', '40 years apart'],
            ]}
          />
          <Words text={['Father and son. *Keep them apart*.']} />
        </App>,
        <App
          key="sorry"
          title="You owe nothing"
          small="A letter from the library"
          action="Thank you"
        >
          <Words large text={['A book from 1998 was on your card by mistake. *We are sorry.*']} />
        </App>,
        <App key="undo" title="Take them apart" small="Joined on Monday" action="Make it two again">
          <Rows
            items={[
              ['Priya Shah', 'Was two people', 'Mon'],
              ['Joined by', 'Leela, Hill library', '11:20'],
            ]}
          />
          <Tip icon={Check}>Both cards come back exactly as they were.</Tip>
        </App>,
      ],
    },
  },
};
