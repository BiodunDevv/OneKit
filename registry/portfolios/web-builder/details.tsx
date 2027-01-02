import {
  Bell,
  Bus,
  CalendarDays,
  Clock,
  CloudRain,
  House,
  MapPin,
  MessageSquare,
  Package,
  Printer,
  Settings,
  ShoppingCart,
  Sprout,
  Star,
  Users,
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
  Route,
  Rows,
  Steps,
  Table,
  Talk,
  Tiles,
  Tip,
} from '../shared/screens';
import { ClinicLineScreen, NextStopScreen } from './screens';

const stopTabs: AppProps['tabs'] = [
  [Bus, 'Stops'],
  [MapPin, 'Map'],
  [Star, 'Saved'],
];
const stockTabs: AppProps['tabs'] = [
  [Package, 'Shelves'],
  [ShoppingCart, 'Orders'],
  [Users, 'People'],
];
const lineTabs: AppProps['tabs'] = [
  [Clock, 'Today'],
  [House, 'Clinic'],
  [Settings, 'You'],
];
const rainTabs: AppProps['tabs'] = [
  [Sprout, 'Field'],
  [CalendarDays, 'Season'],
  [Bell, 'Messages'],
];

export const details: Record<'next-stop' | 'stockroom' | 'clinic-line' | 'first-rain', Detail> = {
  'next-stop': {
    opening:
      'You are running, it is raining, and you have one hand. Is the bus coming or not? The whole app is an answer to that.',
    facts: [
      ['My part', 'Design and code'],
      ['With', 'Hana, for the screens'],
      ['Took', 'Ten weeks'],
      ['Runs on', 'Any phone with a browser'],
    ],
    desk: {
      title: 'The depot sees the same times',
      text: 'Drivers asked for it. The screen in the depot shows every line, with the late ones first.',
      view: (
        <Desk
          name="Next Stop"
          label="Next Stop on a computer: a map of line 42 with its buses, and the lines that are late"
          address="nextstop.example/depot"
          nav={['Lines', 'Stops', 'Messages', 'Timetable']}
          small="Line 42, Harbour"
          title="Two buses are late"
          action="Tell the stops"
        >
          <Cols sizes="1.55fr 1fr">
            <Route tall pin="42, on Market Square" />
            <Box title="On the road now">
              <Rows
                on={0}
                items={[
                  ['42 Harbour', 'Market Square', '4 late'],
                  ['15 Hospital', 'Station Road', '4 late'],
                  ['7 Old Town', 'Bridge Street', 'On time'],
                  ['42 Harbour', 'Park Gate', 'On time'],
                  ['9 Airport', 'Ring Road', 'On time'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Late comes first',
          text: 'The list sorts itself by trouble. A quiet line sinks to the bottom and stays there.',
          at: [0.8, 0.4],
        },
        {
          title: 'One button for bad news',
          text: 'It writes the message for every stop on the line, in the words people use.',
          at: [0.88, 0.18],
        },
        {
          title: 'The same numbers',
          text: 'The depot and the passenger read one source, so nobody can argue about the time.',
          at: [0.4, 0.6],
        },
      ],
    },
    phones: {
      title: 'Read it at arm’s length',
      text: 'Five screens, and most people only ever need the first one.',
      views: [
        <NextStopScreen key="stop" />,
        <App
          key="bus"
          back="Stops"
          title="42 to Harbour"
          small="From Market Square"
          action="Tell me two minutes before"
        >
          <Big value="3 min" text="It left Park Gate just now" />
          <Steps
            done={2}
            items={[
              ['Park Gate', 'Left on time', '07:26'],
              ['Station Road', 'Here now', '07:29'],
              ['Market Square', 'Your stop', '07:32'],
              ['Harbour', 'Last stop', '07:45'],
            ]}
          />
        </App>,
        <App key="old" title="No signal" small="Times saved at 07:14" tabs={stopTabs}>
          <Tip>These are the planned times. They were true fifteen minutes ago.</Tip>
          <Rows
            icon={Bus}
            items={[
              ['42 Harbour', 'Planned', '07:32'],
              ['7 Old Town', 'Planned', '07:37'],
              ['42 Harbour', 'The one after', '07:44'],
              ['15 Hospital', 'Planned', '07:49'],
            ]}
          />
        </App>,
        <App key="trip" title="Home" small="From where you are" tabs={stopTabs} on={1}>
          <Route way={1} pin="Get off here" />
          <Steps
            done={1}
            items={[
              ['Walk', 'Two minutes to Market Square'],
              ['42 Harbour', 'Six stops', '07:32'],
              ['Home', 'Along the water', '07:50'],
            ]}
          />
        </App>,
        <App key="saved" title="Your stops" small="They work with no signal" tabs={stopTabs} on={2}>
          <Card strong icon={Star} small="Most mornings" title="Market Square" text="42 and 7" />
          <Card icon={Star} small="Most evenings" title="Hospital Road" text="15 and 42" />
          <Card icon={Star} small="Sundays" title="Old Town" text="7" />
        </App>,
      ],
    },
  },
  stockroom: {
    opening:
      'A shop is two people, one counter and a shelf that is never quite what the book says. I wanted the count to be right without anyone counting.',
    facts: [
      ['My part', 'Everything but the shelves'],
      ['With', 'A family shop'],
      ['Took', 'One summer'],
      ['Runs on', 'The counter and two phones'],
    ],
    desk: {
      title: 'The counter has the long view',
      text: 'What sells, what is running out and what to order. It is open all day, next to the till.',
      view: (
        <Desk
          name="Stockroom"
          label="Stockroom on a computer: a table of goods with how many are left and when to order"
          address="stockroom.example"
          nav={['Shelves', 'Orders', 'People', 'Print']}
          small="Tuesday, 14:20"
          title="Three things run out soon"
          action="Order all three"
        >
          <Cols sizes="1.7fr 1fr">
            <Table
              head={['Item', 'Shelf', 'Left', 'Lasts until']}
              on={1}
              rows={[
                ['Rice, 5 kg', '2', '24', 'Next month'],
                ['Cooking oil', '2', '3', 'Thursday'],
                ['Soap', '1', '5', 'Friday'],
                ['Matches', 'Counter', '61', 'Next month'],
                ['Tinned fish', '4', '18', 'Two weeks'],
                ['Tea bags', '4', '32', 'Next month'],
              ]}
            />
            <Box title="Oil sold this week">
              <Bars
                tall
                on={[5]}
                items={[
                  ['Wed', 30],
                  ['Thu', 42],
                  ['Fri', 64],
                  ['Sat', 88],
                  ['Sun', 20],
                  ['Mon', 55],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'A day, not a number',
          text: '“Three left” means nothing on its own. “Until Thursday” tells you what to do.',
          at: [0.6, 0.45],
        },
        {
          title: 'Two tills, one count',
          text: 'Each sale is sent as “one less”. Both screens agree a moment later.',
          at: [0.5, 0.35],
        },
        {
          title: 'Still works on paper',
          text: 'Print gives one clean page, with a box to tick beside each item.',
          at: [0.1, 0.4],
        },
      ],
    },
    phones: {
      title: 'The stockroom has no desk',
      text: 'So the phone does the small things: one more, one less, where is it.',
      views: [
        <App key="shelf" title="Shelf 2" small="Counted this morning" tabs={stockTabs}>
          <Rows
            on={1}
            icon={Package}
            items={[
              ['Rice, 5 kg', 'Top', '24'],
              ['Cooking oil', 'Order soon', '3'],
              ['Flour', 'Middle', '12'],
              ['Sugar', 'Middle', '15'],
              ['Salt', 'Bottom', '40'],
            ]}
          />
        </App>,
        <App
          key="item"
          back="Shelf 2"
          title="Cooking oil"
          small="Middle shelf"
          action="One less"
          second="One more"
        >
          <Big value="3" text="Lasts until Thursday" />
          <Rows
            items={[
              ['One sold', 'At the counter', '14:18'],
              ['One sold', 'On the phone', '13:02'],
              ['Six came in', 'From the van', '09:40'],
            ]}
          />
        </App>,
        <App key="order" title="Your order" small="For Thursday morning" action="Send the order">
          <Rows
            done={3}
            items={[
              ['Cooking oil', 'You sell about two a day', '12'],
              ['Soap', 'One box', '24'],
              ['Tea bags', 'One box', '20'],
              ['Batteries', 'Not now', '0'],
            ]}
          />
          <Tip icon={ShoppingCart}>Last time it came one day late.</Tip>
        </App>,
        <App
          key="both"
          title="Two sales at once"
          small="Both of them count"
          tabs={stockTabs}
          on={2}
        >
          <Card small="Counter" end="14:18:02" title="One less" text="Cooking oil" />
          <Card small="Phone in the back" end="14:18:02" title="One less" text="Cooking oil" />
          <Card
            strong
            small="Everywhere"
            end="14:18:03"
            title="Three left"
            text="Nothing was lost"
          />
        </App>,
        <App key="print" title="Count by hand" small="Shelf 4" action="Print this page">
          <Rows
            icon={Printer}
            items={[
              ['Tinned fish', 'Should be 18', ''],
              ['Tea bags', 'Should be 32', ''],
              ['Coffee', 'Should be 9', ''],
              ['Biscuits', 'Should be 14', ''],
            ]}
          />
        </App>,
      ],
    },
  },
  'clinic-line': {
    opening:
      'Nobody should sleep on a pavement to see a doctor. The clinic had enough hours in the day. It only needed a way to say when.',
    facts: [
      ['My part', 'Design, code and messages'],
      ['With', 'Freya, for the words'],
      ['Took', 'Four months'],
      ['Runs on', 'Text messages and the web'],
    ],
    desk: {
      title: 'The desk can move the line',
      text: 'One screen for the nurse at the front. Who is next, who is on the way, and who needs help first.',
      view: (
        <Desk
          name="Clinic Line"
          label="Clinic Line on a computer: the people who wait today, with Amina as the next one"
          address="clinicline.example/desk"
          nav={['Line', 'Rooms', 'Messages', 'Hours']}
          small="Hill Road Clinic"
          title="Amina is next"
          action="Call her in"
        >
          <Cols sizes="1.6fr 1fr">
            <Table
              on={0}
              head={['Name', 'Ticket', 'Where', 'Time']}
              rows={[
                ['Amina', 'B 24', 'In the room', '10:20'],
                ['Joseph', 'B 25', 'In the room', '10:30'],
                ['Mrs Cole', 'B 26', 'On the way', '10:35'],
                ['Sadiq', 'B 27', 'At home', '10:40'],
                ['Ruth', 'B 28', 'At home', '10:55'],
                ['Tunde', 'B 29', 'No answer yet', '11:05'],
              ]}
            />
            <Box title="Rooms">
              <Tiles
                tall
                columns={2}
                on={[2]}
                items={[
                  ['1', 'Dr. Okoro'],
                  ['2', 'Blood tests'],
                  ['3', 'Free now'],
                  ['4', 'Dr. Mensah'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Where, not only who',
          text: 'At home, on the way or in the room. The nurse can see a gap before it happens.',
          at: [0.55, 0.45],
        },
        {
          title: 'First for a reason',
          text: 'Someone in pain can be moved up. Everybody behind gets a new time at once.',
          at: [0.35, 0.3],
        },
        {
          title: 'First names only',
          text: 'The screen faces a room full of people, so it says very little.',
          at: [0.3, 0.6],
        },
      ],
    },
    phones: {
      title: 'The same answer on any phone',
      text: 'A page for those who have the web, and three short messages for those who do not.',
      views: [
        <ClinicLineScreen key="visit" />,
        <App
          key="text"
          title="Hill Road Clinic"
          small="Text message"
          label="The clinic’s text messages with a place in the line and a time"
        >
          <Talk
            items={[
              ['me', 'DOCTOR'],
              [
                'them',
                'You have place 9. Come at about 10:40. We will write when it is time to leave.',
              ],
              ['them', 'Please leave home now. You are fourth.'],
              ['me', 'LATE'],
              ['them', 'That is fine. You keep your day, and move back two places.'],
            ]}
          />
        </App>,
        <App
          key="join"
          title="What do you need?"
          small="You do not need an account"
          action="Get a place"
        >
          <Tiles
            columns={2}
            on={[0]}
            items={[
              ['A doctor', 'About two hours'],
              ['Blood test', 'About an hour'],
              ['A child', 'Goes first'],
              ['Medicine', 'No waiting'],
            ]}
          />
          <Fields
            items={[
              ['First name', 'Sadiq'],
              ['Phone', 'For the messages'],
            ]}
          />
        </App>,
        <App key="leave" title="Time to leave" small="You are fourth" action="I am on my way">
          <Route way={2} pin="Clinic" />
          <Rows
            icon={MapPin}
            items={[
              ['Twelve minutes on foot', 'Use the side door'],
              ['Room 3', 'Dr. Okoro'],
            ]}
          />
        </App>,
        <App
          key="done"
          title="See you, Sadiq"
          small="We forget your number tonight"
          tabs={lineTabs}
        >
          <Card
            strong
            icon={MessageSquare}
            small="Next time"
            title="In two weeks"
            text="We will write the day before"
          />
          <Rows
            items={[
              ['Tablets', 'Twice a day, with food'],
              ['Questions', 'Write back to this number'],
            ]}
          />
        </App>,
      ],
    },
  },
  'first-rain': {
    opening:
      'Plant too early and the seeds die. Plant too late and the season is short. Somewhere between them is one good day.',
    facts: [
      ['My part', 'Design, code and field trips'],
      ['With', 'Luis, for the forecast'],
      ['Took', 'Two rainy seasons'],
      ['Runs on', 'Old phones and a slow network'],
    ],
    desk: {
      title: 'Every field, for the adviser',
      text: 'One person looks after forty farms. The computer shows which of them need a call today.',
      view: (
        <Desk
          name="First Rain"
          label="First Rain on a computer: rain for ten days, and the fields that can be planted"
          address="firstrain.example/fields"
          nav={['Fields', 'Season', 'Messages', 'Seeds']}
          small="Ten days from today"
          title="Plant on Thursday"
          action="Tell everyone"
        >
          <Cols sizes="1.6fr 1fr">
            <Box title="Rain each day">
              <Bars
                tall
                on={[3, 4, 5]}
                items={[
                  ['Mon', 8],
                  ['Tue', 5],
                  ['Wed', 14],
                  ['Thu', 62],
                  ['Fri', 90],
                  ['Sat', 76],
                  ['Sun', 40],
                  ['Mon ', 24],
                  ['Tue ', 12],
                  ['Wed ', 18],
                ]}
              />
            </Box>
            <Box title="Fields">
              <Rows
                items={[
                  ['By the river', 'Maize', 'Plant'],
                  ['Upper field', 'Beans', 'Plant'],
                  ['Behind the school', 'Maize', 'Wait'],
                  ['Long field', 'Sorghum', 'Wait'],
                  ['East corner', 'Beans', 'Planted'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Three days, not one',
          text: 'The marked bars are the reason for the answer. One wet day alone is never marked.',
          at: [0.45, 0.5],
        },
        {
          title: 'Each field is different',
          text: 'Sand dries faster than clay, so two neighbours can get two answers.',
          at: [0.85, 0.5],
        },
        {
          title: 'One press, every phone',
          text: 'The message goes out by text, in the language the farmer chose.',
          at: [0.88, 0.18],
        },
      ],
    },
    phones: {
      title: 'One word, then the reason',
      text: 'It loads on a slow network, and it can be read in the middle of a bright field.',
      views: [
        <App key="plant" title="Plant on Thursday" small="By the river" tabs={rainTabs}>
          <Bars
            on={[3, 4, 5]}
            items={[
              ['M', 8],
              ['T', 6],
              ['W', 14],
              ['T ', 62],
              ['F', 92],
              ['S', 76],
              ['S ', 40],
            ]}
          />
          <Tip icon={CloudRain}>
            Three wet days follow each other. The soil will stay damp for a week.
          </Tip>
          <Rows
            items={[
              ['Seeds', 'Maize, the early kind'],
              ['How deep', 'Two fingers'],
            ]}
          />
        </App>,
        <App key="wait" title="Wait" small="Long field" action="Ask again tomorrow">
          <Big value="1 day" text="There is rain, but it does not stay" />
          <Bars
            on={[2]}
            items={[
              ['M', 6],
              ['T', 10],
              ['W', 80],
              ['T ', 12],
              ['F', 4],
              ['S', 4],
              ['S ', 6],
            ]}
          />
        </App>,
        <App key="text" title="First Rain" small="Text message" tabs={rainTabs} on={2}>
          <Talk
            items={[
              ['them', 'By the river: plant on Thursday. Three wet days are coming.'],
              ['me', 'And the long field?'],
              ['them', 'Long field: wait. One wet day, then a dry week.'],
              ['me', 'Planted'],
              ['them', 'Good. We will write if it gets too dry.'],
            ]}
          />
        </App>,
        <App key="season" title="This season" small="Since the first rain" tabs={rainTabs} on={1}>
          <Steps
            done={2}
            items={[
              ['First rain', 'It did not stay'],
              ['Wait', 'Two dry weeks'],
              ['Plant', 'Thursday'],
              ['Weeds', 'About two weeks later'],
              ['Harvest', 'When the leaves turn'],
            ]}
          />
        </App>,
        <App
          key="soil"
          back="Field"
          title="Is it damp?"
          small="Push a finger into the soil"
          action="Save"
        >
          <Chips items={['Dry', 'Damp', 'Wet']} on={1} />
          <Card
            small="You said"
            end="Damp"
            title="That helps"
            text="The forecast for your field gets better with every answer"
          />
          <Tip icon={Sprout}>Do this in the morning, before the sun.</Tip>
        </App>,
      ],
    },
  },
};
