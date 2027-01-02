import {
  CalendarDays,
  Camera,
  Check,
  CreditCard,
  Home,
  KeyRound,
  MapPin,
  MessageSquare,
  PawPrint,
  Star,
  Waves,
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
  Dial,
  Fields,
  Route,
  Rows,
  Shot,
  Steps,
  Table,
  Talk,
  Tip,
  Week,
} from '../shared/screens';

const pool: AppProps['tabs'] = [
  [Waves, 'Pool'],
  [CalendarDays, 'Lessons'],
  [CreditCard, 'Card'],
];
const dogs: AppProps['tabs'] = [
  [PawPrint, 'Today'],
  [CalendarDays, 'Walks'],
  [MessageSquare, 'Messages'],
];
const bench: AppProps['tabs'] = [
  [Wrench, 'Bench'],
  [Camera, 'New job'],
  [Star, 'Ready'],
];

export const details: Record<'lane-four' | 'good-boy' | 'open-bench', Detail> = {
  'lane-four': {
    opening:
      'People drove to the pool, saw six heads in every lane and drove home. The pool knew. The phone did not.',
    facts: [
      ['My part', 'Both apps and the desk'],
      ['For', 'A town with one pool'],
      ['Since', 'Spring 2024'],
      ['Runs on', 'iPhone and Android'],
    ],
    desk: {
      title: 'The person at the desk runs the app',
      text: 'There is one computer at the entrance, and it is always a little damp. So the page has big buttons and nothing to type.',
      view: (
        <Desk
          name="Town Pool"
          label="The pool's desk on a computer: how full each lane is, and today's lessons"
          nav={['Now', 'Lessons', 'Cards', 'Opening hours']}
          small="Tuesday, 17:20"
          title="Lane four is free"
          action="Close a lane"
        >
          <Cols sizes="1fr 1.4fr">
            <Box title="People in each lane">
              <Bars
                tall
                on={[3]}
                items={[
                  ['1', 90],
                  ['2', 72],
                  ['3', 58],
                  ['4', 10],
                  ['5', 64],
                  ['6', 40],
                ]}
              />
            </Box>
            <Week
              days={['Tue', 'Wed', 'Thu', 'Fri']}
              items={[
                [0, 1, 2, 'Beginners', true],
                [0, 4, 2, 'Club, lanes 1 to 3'],
                [1, 0, 2, 'Over 60s'],
                [1, 3, 2, 'Beginners'],
                [2, 2, 3, 'School'],
                [3, 1, 2, 'Aqua fitness'],
                [3, 4, 2, 'Quiet hour'],
              ]}
            />
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Counted by eye',
          text: 'The lifeguard taps a lane when it fills. We tried a camera, and nobody wanted one in a pool.',
          at: [0.35, 0.6],
        },
        {
          title: 'Closed in one tap',
          text: 'A plaster in lane two is a real event. Everybody’s phone knows within a second.',
          at: [0.88, 0.16],
        },
        {
          title: 'The quiet hour',
          text: 'It came from a message in the app. It is now the fullest hour of the week, and still quiet.',
          at: [0.88, 0.75],
        },
      ],
    },
    phones: {
      title: 'Used with one dry finger',
      text: 'At home, at the door and in a changing room with no signal.',
      views: [
        <App
          key="now"
          photo="photo-1730244548329-4ae2f4fcaa7c"
          title="Lane four is yours"
          small="Quiet until six"
          tabs={pool}
        >
          <Chips items={['27.5 degrees', 'Sauna is warm']} />
        </App>,
        <App key="card" title="Adult, 7 swims" small="Your card" tabs={pool} on={2}>
          <Dial part={0.7} value="7" text="of ten left" />
          <Tip icon={Check}>It opens without a signal. Wet screens are fine too.</Tip>
        </App>,
        <App key="lesson" title="Beginners" small="For Salma, 6 years" action="Book Tuesdays">
          <Fields
            items={[
              ['Teacher', 'Karim, who sings'],
              ['Places', 'Two left'],
              ['Bring', 'Goggles and a towel'],
            ]}
          />
        </App>,
        <App key="lost" title="Is this yours?" small="Lost property" action="Keep it for me">
          <Shot tall src="photo-1797343106742-ec2dcd873b17" />
          <Rows
            items={[
              ['Blue goggles', 'Found in lane 2', 'Mon'],
              ['One sock', 'Nobody knows', 'May'],
            ]}
          />
        </App>,
      ],
    },
  },
  'good-boy': {
    opening:
      'You give a stranger your keys and your dog. Nobody reads a privacy page at that moment. They want a photo.',
    facts: [
      ['My part', 'Design, code and testing it with dogs'],
      ['For', 'Five walkers'],
      ['Since', 'Summer 2024'],
      ['Runs on', 'iPhone and Android'],
    ],
    desk: {
      title: 'Five walkers, sixty dogs, one wall',
      text: 'The office is a kitchen with a laptop. This is the wall with the notes on it, but it cannot fall off the fridge.',
      view: (
        <Desk
          name="Good Boy"
          label="A planning page for dog walkers on a computer: which dogs walk together and who has the keys"
          nav={['Today', 'Dogs', 'Walkers', 'Keys']}
          small="Wednesday"
          title="Fourteen dogs, four walks"
          action="Plan tomorrow"
        >
          <Cols sizes="1.6fr 1fr">
            <Box title="Eleven o’clock">
              <Table
                head={['Dog', 'Walker', 'Good to know', 'Home by']}
                on={1}
                rows={[
                  ['Biscuit', 'Nadia', 'Pulls at pigeons', '12:00'],
                  ['Mango', 'Nadia', 'Not with Rex', '12:10'],
                  ['Rex', 'Youssef', 'Not with Mango', '12:00'],
                  ['Olive', 'Nadia', 'Old, go slowly', '11:40'],
                  ['Couscous', 'Youssef', 'Eats everything', '12:15'],
                ]}
              />
            </Box>
            <Box title="Keys out">
              <Rows
                icon={KeyRound}
                items={[
                  ['Blue door', 'Nadia', '10:40'],
                  ['Third floor', 'Youssef', '10:55'],
                  ['Under the pot', 'Please stop', ''],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Who does not like whom',
          text: 'The planner will not put them together, even if you ask nicely.',
          at: [0.45, 0.5],
        },
        {
          title: 'Every key has a person',
          text: 'A key that is out for more than three hours turns the line red, and then calls me.',
          at: [0.85, 0.45],
        },
        {
          title: 'Plan tomorrow',
          text: 'It copies today and asks about the changes. That saves an hour every evening.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'Two people, one dog',
      text: 'One of them is in a park with four leads in one hand. The other is in a meeting, worrying.',
      views: [
        <App
          key="photo"
          photo="photo-1707754880500-44d39c38faa0"
          title="Biscuit is out"
          small="Nadia, 11:20"
          tabs={dogs}
        >
          <Tip icon={PawPrint}>Three pigeons so far. None caught.</Tip>
        </App>,
        <App key="map" title="2.4 km" small="On the way home" tabs={dogs}>
          <Route way={2} pin="Biscuit" tall />
          <Tip icon={Home}>Your street is not on the map. Only you can see it.</Tip>
        </App>,
        <App key="walker" title="Next: blue door" small="For Nadia" action="I have the dog">
          <Fields
            items={[
              ['Key', 'Blue, a bit sticky'],
              ['Dog', 'Biscuit, hides the lead'],
              ['Lead', 'Behind the sofa'],
            ]}
          />
        </App>,
        <App key="done" title="Home, and asleep" small="12:02" action="Send a biscuit">
          <Talk
            items={[
              ['them', 'He rolled in something.'],
              ['me', 'Something?'],
              ['them', 'We washed him. Mostly.'],
            ]}
          />
        </App>,
      ],
    },
  },
  'open-bench': {
    opening:
      'The workshop had a phone that rang all day. Every call was the same question: is my bike ready?',
    facts: [
      ['My part', 'Everything, in a cellar'],
      ['For', 'Seven bike workshops'],
      ['Since', 'Spring 2025'],
      ['Runs on', 'iPhone and Android'],
    ],
    desk: {
      title: 'The bench on the wall',
      text: 'An old monitor hangs above the tools. Mechanics read it from three metres away, with both hands full.',
      view: (
        <Desk
          name="Open Bench"
          label="A bike workshop's list on a computer: bikes on the bench and a photo of the workshop"
          address="openbench.example/wall"
          top
          nav={['Bench', 'Waiting', 'Parts', 'Ready']}
          small="Thursday"
          title="Five on the bench"
          action="Call the next one"
        >
          <Cols sizes="1.4fr 1fr">
            <Box title="Now">
              <Rows
                done={1}
                items={[
                  ['Green city bike', 'Needs it for work', 'Anas'],
                  ['Cargo bike', 'Brakes, two children', 'Anas'],
                  ['Red racer', 'Waits for a chain', 'Fri'],
                  ['No name, blue', 'Third puncture', 'Leïla'],
                ]}
              />
            </Box>
            <Shot tall src="photo-1760310936486-4dd450aab2a8" />
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Work bikes first',
          text: 'We ask one question when you leave the bike: do you need it for work? It sorts the day.',
          at: [0.35, 0.45],
        },
        {
          title: 'Names, not numbers',
          text: '“No name, blue” is how they talk, so it is what the screen says.',
          at: [0.35, 0.75],
        },
        {
          title: 'It works in the cellar',
          text: 'Everything is saved here first. The signal is upstairs, next to the coffee.',
          at: [0.8, 0.55],
        },
      ],
    },
    phones: {
      title: 'For black hands and busy people',
      text: 'The mechanic talks to it. The owner says yes from a train.',
      views: [
        <App
          key="job"
          photo="photo-1675798227523-58dac8b904ad"
          title="Green city bike"
          small="Anas is working on it"
          tabs={bench}
        >
          <Chips items={['Brakes', 'Chain']} />
        </App>,
        <App
          key="price"
          title="Say yes?"
          small="Before we start"
          action="Yes, do it"
          second="Only the brakes"
        >
          <Rows
            items={[
              ['New brake pads', 'They are metal now', '€18'],
              ['Chain', 'It can wait', '€24'],
              ['Work', 'Half an hour', '€20'],
            ]}
          />
        </App>,
        <App key="talk" title="Just say it" small="Hands full" action="Stop listening">
          <Card strong title="“Front wheel, two spokes, ready tomorrow”" />
          <Steps
            done={2}
            items={[
              ['Front wheel', 'Found'],
              ['Two spokes', 'Found'],
              ['Tomorrow', 'Is that Friday?'],
            ]}
          />
        </App>,
        <App key="ready" title="Ready" small="Open until seven" action="I am coming">
          <Big value="17:40" text="finished, and it rang the bell" />
          <Tip icon={MapPin}>Down the steps, past the cat.</Tip>
        </App>,
      ],
    },
  },
};
