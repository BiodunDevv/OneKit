import {
  BusFront,
  Clock,
  Coffee,
  History,
  MapPin,
  Moon,
  Plane,
  ShieldCheck,
  TriangleAlert,
  User,
  Users,
  Wind,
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
  Dial,
  Fields,
  Rows,
  Shot,
  Steps,
  Table,
  Talk,
  Tip,
  Words,
} from '../shared/screens';

const clinic: AppProps['tabs'] = [
  [Clock, 'Now'],
  [Users, 'Today'],
  [User, 'You'],
];
const bus: AppProps['tabs'] = [
  [BusFront, 'Buses'],
  [MapPin, 'Stops'],
  [History, 'Was I right?'],
];
const air: AppProps['tabs'] = [
  [Wind, 'Dust'],
  [Plane, 'Flights'],
  [History, 'Was I right?'],
];

export const details: Record<'how-long' | 'half-empty' | 'dust-day', Detail> = {
  'how-long': {
    opening:
      'People can wait for two hours. What they cannot do is wait for an hour that somebody promised would be ten minutes.',
    facts: [
      ['My part', 'The model and the sentence'],
      ['With', 'A clinic and its front desk'],
      ['Took', 'Four months'],
      ['Looks at', 'The queue, never the patients'],
    ],
    desk: {
      title: 'The front desk gets a range, not a number',
      text: 'The model knows that it does not know exactly. So it says “between 40 and 60 minutes”, and is right about that far more often.',
      view: (
        <Desk
          name="How Long"
          label="Waiting times at a clinic on a computer: three rooms, each with a range in minutes"
          nav={['Now', 'Today', 'Was I right?', 'Rooms']}
          small="Sunday, 10:20"
          title="40 to 60 minutes"
          action="Tell the waiting room"
        >
          <Cols sizes="1.5fr 1fr">
            <Box title="Room by room">
              <Table
                head={['', 'Waiting', 'Shortest', 'Longest']}
                on={1}
                rows={[
                  ['Children', '6', '20 min', '35 min'],
                  ['General', '14', '40 min', '60 min'],
                  ['Bones', '5', '25 min', '70 min'],
                  ['Blood tests', '9', '10 min', '15 min'],
                ]}
              />
            </Box>
            <Box title="Why it is unsure">
              <Rows
                on={0}
                items={[
                  ['Bones', 'One X-ray machine is off', 'Wide'],
                  ['General', 'A normal Sunday', 'Fine'],
                  ['Blood tests', 'Very regular', 'Narrow'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Wide on purpose',
          text: 'Bones could take 25 minutes or 70. If I hid that, someone would go for a coffee and lose their place.',
          at: [0.4, 0.6],
        },
        {
          title: 'The reason is in words',
          text: 'The nurse can tell people why. It makes waiting much easier.',
          at: [0.85, 0.42],
        },
        {
          title: 'It asks the desk',
          text: 'Nothing goes on the wall until somebody presses this. They know things that I do not.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'You can wait somewhere nicer',
      text: 'The phone tells you when to come back. It always says a little early.',
      views: [
        <App key="wait" title="40 to 60 minutes" small="General, number 31" tabs={clinic}>
          <Dial part={0.45} value="14" text="people before you" />
          <Tip icon={Coffee}>There is time for a coffee.</Tip>
        </App>,
        <App
          key="back"
          title="Come back now"
          small="Number 31"
          action="I am on my way"
          second="I need ten minutes"
        >
          <Card strong title="About 15 minutes left" text="It takes you five to walk here" />
        </App>,
        <App key="late" title="I was wrong" small="General, 11:05" tabs={clinic}>
          <Words
            large
            text={['It will take *20 minutes more*. Somebody needed the doctor for longer.']}
          />
        </App>,
        <App key="right" title="Was I right?" small="Last week" tabs={clinic} on={1}>
          <Bars
            on={[4]}
            items={[
              ['Sun', 84],
              ['Mon', 88],
              ['Tue', 91],
              ['Wed', 86],
              ['Thu', 62],
            ]}
          />
          <Tip icon={TriangleAlert}>
            On Thursday the lift was broken. I did not know about the lift.
          </Tip>
        </App>,
      ],
    },
  },
  'half-empty': {
    opening:
      'The number 12 bus was either empty or so full that it did not stop. On average, it was perfect.',
    facts: [
      ['My part', 'Counting and the plan'],
      ['With', 'Two planners, sixty drivers'],
      ['Took', 'Half a year'],
      ['New buses bought', 'None'],
    ],
    desk: {
      title: 'Where the seats are, hour by hour',
      text: 'I do not tell planners what to do. I show them what will probably happen if they move one bus, and how sure I am.',
      view: (
        <Desk
          name="Half Empty"
          label="A bus planning page: seats taken on line 12 through the day, and one suggested change"
          address="halfempty.example"
          top
          nav={['Line 12', 'All lines', 'Try a change', 'Was I right?']}
          small="Line 12, a normal Monday"
          title="Move one bus to 07:20"
          action="Try it for a week"
        >
          <Cols sizes="1.5fr 1fr">
            <Box title="Seats taken, in 100">
              <Bars
                tall
                on={[1, 2]}
                items={[
                  ['6', 20],
                  ['7', 98],
                  ['8', 96],
                  ['9', 44],
                  ['11', 22],
                  ['13', 58],
                  ['15', 74],
                  ['17', 88],
                  ['20', 18],
                ]}
              />
            </Box>
            <Box title="If you do">
              <Rows
                items={[
                  ['Left at the stop', '40 people become 6', 'Likely'],
                  ['The 11:00 bus', 'Comes every 20 minutes', 'Sure'],
                  ['Cost', 'Nothing', 'Sure'],
                ]}
              />
              <Tip icon={Moon}>I have not seen this line in Ramadan yet.</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Never the average',
          text: 'The average was 58 in 100, and nobody ever sat on that bus.',
          at: [0.35, 0.55],
        },
        {
          title: 'What it has not seen',
          text: 'The model lists the days that it knows nothing about. Planners said it was the most useful part.',
          at: [0.85, 0.75],
        },
        {
          title: 'A week, not for ever',
          text: 'The button starts a test. After seven days it asks if you want to keep it.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'The drivers checked my numbers',
      text: 'They had known all of it for years. Nobody had asked them in a way that could be counted.',
      views: [
        <App key="next" title="Seats on the next one" small="Line 12, Harbour Road" tabs={bus}>
          <Rows
            on={1}
            items={[
              ['07:10', 'Standing only', '2 min'],
              ['07:20', 'Plenty of seats', '12 min'],
              ['07:30', 'Some seats', '22 min'],
            ]}
          />
        </App>,
        <App key="driver" title="How full is it?" small="For drivers, one tap" action="Done">
          <Chips on={2} items={['Empty', 'Some seats', 'Full', 'Did not stop']} />
          <Tip icon={User}>Only when you are standing still, please.</Tip>
        </App>,
        <App key="talk" title="Khalfan" small="Driver, line 12" action="Write back">
          <Talk
            items={[
              ['them', 'It is the school. They finish early on Thursdays.'],
              ['me', 'That explains six months of Thursdays.'],
            ]}
          />
        </App>,
        <App key="week" title="Was I right?" small="After one week" tabs={bus} on={2}>
          <Fields
            items={[
              ['I said', '6 left at the stop'],
              ['It was', '9'],
              ['Before', '40'],
            ]}
          />
          <Big value="9" text="is not 6, but we kept the bus" />
        </App>,
      ],
    },
  },
  'dust-day': {
    opening:
      'Dust takes about a day to arrive. For years, the airport learned about it by looking out of the window.',
    facts: [
      ['My part', 'The forecast and its tests'],
      ['With', 'One small airport'],
      ['Took', 'Two summers'],
      ['Says', '“I do not know” one day in nine'],
    ],
    desk: {
      title: 'Tomorrow, with the doubt left in',
      text: 'The tower plans the next day at four in the afternoon. This is what they look at, for about a minute.',
      view: (
        <Desk
          name="Dust Day"
          label="A dust forecast for an airport on a computer: a photo of dunes and the chance of dust for each hour"
          nav={['Tomorrow', 'This week', 'Was I right?', 'Masts']}
          small="For Tuesday, made at 15:50"
          title="Dust is likely after noon"
          action="Send to the tower"
        >
          <Cols sizes="1.1fr 1.3fr">
            <Shot tall src="photo-1667666670938-4e89397d7c06" />
            <Box title="Chance of dust, in 100">
              <Bars
                tall
                on={[4, 5]}
                items={[
                  ['6', 8],
                  ['8', 10],
                  ['10', 24],
                  ['12', 55],
                  ['14', 82],
                  ['16', 78],
                  ['18', 46],
                  ['20', 30],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Eighty is not a promise',
          text: 'Of all the days when I say 80, about eight in ten are dusty. I check that every month.',
          at: [0.8, 0.55],
        },
        {
          title: 'Only three sources',
          text: 'Wind, last week’s rain and one mast in the desert. I tried forty others, and they did not help.',
          at: [0.3, 0.55],
        },
        {
          title: 'Made at ten to four',
          text: 'It is ready when they need it. A better forecast at five is worth nothing.',
          at: [0.3, 0.16],
        },
      ],
    },
    phones: {
      title: 'For the person outside with the planes',
      text: 'They need to know when to put the covers on. They do not need to know about my model.',
      views: [
        <App
          key="covers"
          photo="photo-1715297923840-44ed5c4c2cc6"
          title="Covers on by noon"
          small="Tuesday"
          tabs={air}
        >
          <Chips on={0} items={['Dust likely', '82 in 100']} />
        </App>,
        <App key="unsure" title="I do not know" small="Wednesday" action="Ask me again at six">
          <Words
            large
            text={[
              'The mast in the desert has been *quiet since nine*. Without it I would only be guessing.',
            ]}
          />
        </App>,
        <App key="hour" title="Hour by hour" small="Tuesday" tabs={air}>
          <Steps
            done={1}
            items={[
              ['Clear', 'Until ten', '06:00'],
              ['A little', 'You will taste it', '10:00'],
              ['Dust', 'Covers on, doors shut', '12:00'],
              ['Better', 'Sweep', '18:00'],
            ]}
          />
        </App>,
        <App key="past" title="Was I right?" small="When I said 80" tabs={air} on={2}>
          <Big value="79" text="of 100 days were dusty" />
          <Tip icon={ShieldCheck}>When I said 20, it was 23.</Tip>
        </App>,
      ],
    },
  },
};
