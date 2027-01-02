import {
  Bell,
  Clock,
  Coffee,
  History,
  House,
  Moon,
  Server,
  ShieldCheck,
  Ticket,
  TrendingDown,
  User,
  Users,
  Wallet,
} from 'lucide-react';
import type { Detail } from '../shared/detail';
import {
  App,
  type AppProps,
  Bars,
  Big,
  Box,
  Card,
  Cols,
  Desk,
  Dial,
  Fields,
  Rows,
  Steps,
  Table,
  Talk,
  Tiles,
  Tip,
  Words,
} from '../shared/screens';

const night: AppProps['tabs'] = [
  [Moon, 'Tonight'],
  [Server, 'Machines'],
  [User, 'Who'],
];
const door: AppProps['tabs'] = [
  [Ticket, 'Releases'],
  [History, 'Past'],
  [Users, 'Team'],
];
const bill: AppProps['tabs'] = [
  [Wallet, 'This month'],
  [Server, 'Machines'],
  [Bell, 'Alerts'],
];

export const details: Record<'quiet-night' | 'green-door' | 'small-bill', Detail> = {
  'quiet-night': {
    opening:
      'The phone rang eleven times a night. Ten of those calls were a machine saying that it was fine.',
    facts: [
      ['My part', 'Alerts, servers and the phone'],
      ['With', 'Four tired people'],
      ['Took', 'One winter'],
      ['Calls now', 'Most nights, none'],
    ],
    desk: {
      title: 'One page, and it is mostly empty',
      text: 'The old wall had sixty graphs, and nobody looked at it. This one says if the clinics can work. If they can, it says good night.',
      view: (
        <Desk
          name="Quiet Night"
          label="A page that shows if clinic bookings work: all four parts are fine, and who is awake"
          nav={['Now', 'Machines', 'Who is awake', 'Past nights']}
          small="Sunday, 02:14"
          title="Everyone can book"
          action="I am awake"
        >
          <Cols sizes="1.5fr 1fr">
            <Box title="What people need">
              <Table
                head={['Can they', 'Now', 'Slowest', 'Since']}
                rows={[
                  ['Find a doctor', 'Yes', '0.4 s', '41 days'],
                  ['Book a time', 'Yes', '0.9 s', '12 days'],
                  ['Get the text', 'Yes', '3.1 s', '19 days'],
                  ['Cancel', 'Yes', '0.5 s', '41 days'],
                ]}
              />
            </Box>
            <Box title="Tonight">
              <Rows
                icon={Moon}
                on={0}
                items={[
                  ['Stellan', 'Until seven', 'Asleep'],
                  ['Oona', 'If Stellan sleeps well', ''],
                  ['Nobody else', 'Go to bed', ''],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Questions, not machines',
          text: 'Nobody in a clinic cares about memory. They care if a patient can book.',
          at: [0.4, 0.5],
        },
        {
          title: 'The first one is asleep',
          text: 'That is the goal. The page is proud of it.',
          at: [0.85, 0.42],
        },
        {
          title: 'I am awake',
          text: 'Press it, and the others stay in bed. It used to wake all four of us.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'Written for someone with one eye open',
      text: 'At three in the morning you can read about nine words. So there are nine words.',
      views: [
        <App
          key="wake"
          title="Texts are not going out"
          small="03:08, for 4 minutes"
          action="I am awake"
          second="Wake Oona"
        >
          <Card strong title="Restart the sender" text="It worked in June and in August" />
          <Tip icon={Clock}>Nobody is waiting for a text until six.</Tip>
        </App>,
        <App key="calm" title="Nothing to do" small="Tonight" tabs={night}>
          <Big value="0" text="calls since Tuesday" />
          <Tip icon={Moon}>Put this down and sleep.</Tip>
        </App>,
        <App key="steps" title="Three steps" small="Restart the sender" action="Do step two">
          <Steps
            done={1}
            items={[
              ['Stop it', 'Done for you', '03:10'],
              ['Start it again', 'Takes a minute', 'Now'],
              ['Send one text', 'To your own phone'],
            ]}
          />
        </App>,
        <App key="past" title="What woke us" small="This winter" tabs={night} on={2}>
          <Bars
            on={[4]}
            items={[
              ['Nov', 96],
              ['Dec', 62],
              ['Jan', 30],
              ['Feb', 12],
              ['Mar', 4],
            ]}
          />
          <Tip icon={Coffee}>Oona slept through all of March.</Tip>
        </App>,
      ],
    },
  },
  'green-door': {
    opening:
      'They released new software once a month, on a Thursday, with pizza. The pizza was there because nobody would get home.',
    facts: [
      ['My part', 'How code gets out'],
      ['With', 'Nine developers'],
      ['Took', 'Three months'],
      ['Releases now', 'About six a day'],
    ],
    desk: {
      title: 'A release that opens like a door',
      text: 'One visitor in a hundred goes through first. If they can still buy a ticket, the door opens a bit more.',
      view: (
        <Desk
          name="Green Door"
          label="A release on a computer: version 214 is open to a quarter of visitors, and sales are normal"
          address="door.example/214"
          top
          nav={['Releases', 'Past', 'Way back', 'Team']}
          small="Version 214, by Milla"
          title="Open to 25 in 100"
          action="Close the door"
        >
          <Cols sizes="1.3fr 1fr">
            <Box title="Tickets sold, each minute">
              <Bars
                tall
                on={[5, 6, 7]}
                items={[
                  ['10:00', 62],
                  ['05', 70],
                  ['10', 66],
                  ['15', 74],
                  ['20', 69],
                  ['25', 72],
                  ['30', 78],
                  ['35', 75],
                ]}
              />
            </Box>
            <Box title="How far">
              <Steps
                done={3}
                items={[
                  ['Our own phones', 'Fine', '10:20'],
                  ['1 in 100', 'Fine', '10:24'],
                  ['10 in 100', 'Fine', '10:29'],
                  ['25 in 100', 'Watching', '10:34'],
                  ['Everyone', 'In nine minutes'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'It watches money',
          text: 'Not processors. If people stop buying tickets, the door shuts by itself.',
          at: [0.3, 0.55],
        },
        {
          title: 'One way back',
          text: 'The button to go back is always in the same place. We press it on purpose, once a week.',
          at: [0.88, 0.16],
        },
        {
          title: 'It has a name on it',
          text: 'Milla wrote it and Milla lets it out. There is no other team to throw it over to.',
          at: [0.3, 0.2],
        },
      ],
    },
    phones: {
      title: 'Released from the bus',
      text: 'If it is only safe at a desk with five people around it, it is not safe.',
      views: [
        <App key="open" title="25 in 100" small="Version 214" action="Close the door">
          <Dial part={0.25} value="25" text="in 100 visitors" />
          <Tip icon={ShieldCheck}>Ticket sales are normal.</Tip>
        </App>,
        <App
          key="shut"
          title="It closed itself"
          small="Version 211, yesterday"
          action="Show me why"
        >
          <Rows
            items={[
              ['Who saw it', '90 people'],
              ['For how long', '40 seconds'],
              ['What broke', 'Paying with a gift card'],
            ]}
          />
          <Words text={['Nobody had to be *brave* about it.']} />
        </App>,
        <App key="list" title="Six today" small="Releases" tabs={door}>
          <Rows
            done={4}
            items={[
              ['214', 'Faster seats, Milla', '10:20'],
              ['213', 'A spelling mistake', '09:55'],
              ['212', 'Gift cards, again', '09:10'],
              ['215', 'Waiting for 214', ''],
            ]}
          />
        </App>,
        <App
          key="test"
          title="Shall we practise?"
          small="Every Wednesday"
          action="Go back one version"
        >
          <Talk
            items={[
              ['them', 'On purpose?'],
              ['me', 'Yes. So that it is boring when we need it.'],
            ]}
          />
        </App>,
      ],
    },
  },
  'small-bill': {
    opening:
      'The school software cost as much at midnight as at ten in the morning. There are not many pupils at midnight.',
    facts: [
      ['My part', 'Servers and the invoice'],
      ['With', 'One worried founder'],
      ['Took', 'Four weeks'],
      ['They pay', 'For the hours that they use'],
    ],
    desk: {
      title: 'The bill, in school hours',
      text: 'Cloud bills list four hundred products. I made a page with one question on it: what does an hour of school cost?',
      view: (
        <Desk
          name="Small Bill"
          label="A page about server costs: what runs in each hour, and what could be turned off"
          nav={['This month', 'Machines', 'Turn off', 'Alerts']}
          small="March"
          title="€412 so far"
          action="Turn off two"
        >
          <Cols sizes="1.5fr 1fr">
            <Box title="Machines, hour by hour">
              <Bars
                tall
                on={[3, 4, 5]}
                items={[
                  ['0', 8],
                  ['4', 8],
                  ['7', 40],
                  ['9', 96],
                  ['11', 90],
                  ['13', 78],
                  ['16', 34],
                  ['20', 20],
                  ['23', 8],
                ]}
              />
            </Box>
            <Box title="Does anyone need this?">
              <Rows
                items={[
                  ['test-old-2', 'Nobody since 2023', '€38'],
                  ['A big database', 'Used at 4 per cent', '€90'],
                  ['“do-not-delete”', 'Ask Petri', '€12'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'It breathes',
          text: 'Machines wake up ten minutes before the first bell and go home after the last one.',
          at: [0.35, 0.55],
        },
        {
          title: 'Ask Petri',
          text: 'I never turn something off because it looks useless. I find the person first.',
          at: [0.85, 0.65],
        },
        {
          title: 'One number',
          text: 'The founder looks at it on Mondays. It used to be a surprise at the end of the month.',
          at: [0.35, 0.2],
        },
      ],
    },
    phones: {
      title: 'For the person who pays',
      text: 'The founder does not write code. They do know what 90 euros is.',
      views: [
        <App key="now" title="€412" small="March, so far" tabs={bill}>
          <Bars
            on={[3]}
            items={[
              ['Dec', 98],
              ['Jan', 74],
              ['Feb', 52],
              ['Mar', 44],
            ]}
          />
          <Tip icon={TrendingDown}>At this speed, March ends at €460.</Tip>
        </App>,
        <App
          key="off"
          title="Turn this off?"
          small="test-old-2"
          action="Turn it off"
          second="Ask someone first"
        >
          <Fields
            items={[
              ['Costs', '€38 a month'],
              ['Last used', 'A Tuesday in 2023'],
              ['If we are wrong', 'It is back in two minutes'],
            ]}
          />
        </App>,
        <App key="hour" title="€1.90" small="One hour of school" tabs={bill} on={1}>
          <Tiles
            columns={2}
            on={[0]}
            items={[
              ['7 to 16', 'Six machines'],
              ['16 to 20', 'Two machines'],
              ['Night', 'One, asleep'],
              ['Summer', 'Almost nothing'],
            ]}
          />
        </App>,
        <App key="alert" title="That is odd" small="Saturday, 11:20" action="Have a look">
          <Words large text={['Six machines are awake, and there is *no school* today.']} />
          <Tip icon={House}>It was an open day. All is well.</Tip>
        </App>,
      ],
    },
  },
};
