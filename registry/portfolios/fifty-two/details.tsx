import {
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  Footprints,
  House,
  ListChecks,
  MapIcon,
  MapPin,
  Package,
  Refrigerator,
  Sunset,
  Timer,
  User,
  Waves,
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
  Route,
  Rows,
  Shot,
  Steps,
  Talk,
  Tiles,
  Tip,
  Week,
} from '../shared/screens';
import { CoastlineScreen, KilnScreen, LarderScreen, TallyScreen } from './screens';

const tallyTabs: AppProps['tabs'] = [
  [House, 'Today'],
  [ChartNoAxesColumn, 'Total'],
  [User, 'You'],
];
const larderTabs: AppProps['tabs'] = [
  [Refrigerator, 'Kitchen'],
  [BookOpen, 'Dinner'],
  [ListChecks, 'List'],
];
const coastTabs: AppProps['tabs'] = [
  [MapIcon, 'Walks'],
  [Waves, 'Tide'],
  [Footprints, 'Walked'],
];
const kilnTabs: AppProps['tabs'] = [
  [CalendarDays, 'Book'],
  [Package, 'My pots'],
  [User, 'You'],
];

const beach = 'photo-1605908082539-2fa8664357c9';
const vegetables = 'photo-1605522283494-4901a98d458e';
const clay = 'photo-1595351298020-038700609878';

export const details: Record<'tally' | 'larder' | 'coastline' | 'kiln', Detail> = {
  tally: {
    opening:
      'I stopped running because an app told me I had failed. So I made one that only knows how to add.',
    facts: [
      ['My part', 'Design and code'],
      ['Since', 'Spring 2023'],
      ['Gets better', 'About once a month'],
      ['Runs on', 'iPhone, Android and watches'],
    ],
    desk: {
      title: 'The year fits on one screen',
      text: 'Some people like to look back with a coffee. The web page shows every run, and nothing between them.',
      view: (
        <Desk
          top
          name="Tally"
          label="Tally on a computer: the kilometres of each month, and the last five runs"
          nav={['Total', 'Runs', 'Places', 'Shoes']}
          small="This year"
          title="412 kilometres"
          action="Take out my runs"
        >
          <Cols sizes="1.6fr 1fr">
            <Box title="Each month">
              <Bars
                tall
                on={[6]}
                items={[
                  ['Jan', 22],
                  ['Feb', 34],
                  ['Mar', 30],
                  ['Apr', 52],
                  ['May', 64],
                  ['Jun', 48],
                  ['Jul', 86],
                  ['Aug', 40],
                  ['Sep', 58],
                ]}
              />
            </Box>
            <Box title="Last runs">
              <Rows
                items={[
                  ['River loop', 'Today', '6.2 km'],
                  ['To the bridge', 'Sunday', '8.0 km'],
                  ['Short and wet', 'Wednesday', '3.1 km'],
                  ['River loop, backwards', 'Last week', '6.2 km'],
                  ['With Rui', 'Last week', '5.4 km'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'No empty squares',
          text: 'There is no calendar with holes in it. A quiet month is a shorter bar, and that is all.',
          at: [0.35, 0.6],
        },
        {
          title: 'Names, not numbers',
          text: 'Every run can have a name. “Short and wet” tells you more than 3.1 ever will.',
          at: [0.8, 0.5],
        },
        {
          title: 'Yours to take',
          text: 'One button gives you every run as a plain file. I would want that too.',
          at: [0.88, 0.2],
        },
      ],
    },
    phones: {
      title: 'One thumb, one glove',
      text: 'You see it before a run and after it. In between, it stays in your pocket.',
      views: [
        <TallyScreen key="run" />,
        <App key="start" title="Ready?" small="Dry until nine" action="Start running">
          <Dial part={0.72} value="412" text="km this year" />
          <Rows
            items={[
              ['Last time', 'River loop', '6.2 km'],
              ['Your shoes', 'Blue ones', '310 km'],
            ]}
          />
        </App>,
        <App
          key="going"
          title="24:10"
          small="You are running"
          label="Tally during a run: 24 minutes and 4.1 kilometres"
          action="Hold to stop"
        >
          <Big value="4.1" text="kilometres" />
          <Route way={1} pin="You" />
          <Tip>Saved on this phone, point by point.</Tip>
        </App>,
        <App key="total" title="It adds up" small="Since you began" tabs={tallyTabs} on={1}>
          <Big value="1 906" text="kilometres" />
          <Bars
            on={[2]}
            items={[
              ['2023', 46],
              ['2024', 78],
              ['2025', 92],
              ['2026', 60],
            ]}
          />
          <Tip>That is Porto to Munich, on foot.</Tip>
        </App>,
        <App
          key="share"
          back="River loop"
          title="Share the map"
          small="Your street is left out"
          action="Share"
        >
          <Route way={2} pin="Starts here" />
          <Rows
            done={2}
            items={[
              ['Hide the first 300 metres', ''],
              ['Hide the last 300 metres', ''],
              ['Show my pace', 'Off'],
            ]}
          />
        </App>,
      ],
    },
  },
  larder: {
    opening:
      'The spinach at the back of the fridge is not a small problem. It is dinner, slowly turning into something else.',
    facts: [
      ['My part', 'Design and code'],
      ['Since', 'Autumn 2023'],
      ['Gets better', 'Every second Friday'],
      ['Runs on', 'iPhone, Android and the web'],
    ],
    desk: {
      title: 'The week, on the kitchen laptop',
      text: 'Plan five dinners from what is already there. The list writes itself from whatever is missing.',
      view: (
        <Desk
          top
          name="Larder"
          label="Larder on a computer: five dinners for the week and the food to use first"
          nav={['Week', 'Kitchen', 'Recipes', 'List']}
          small="This week"
          title="Two things to buy"
          action="Send the list"
        >
          <Cols sizes="1.7fr 1fr">
            <div className="grid min-h-0 grid-cols-2 gap-5">
              <div className="flex min-h-0 flex-col gap-4">
                <Shot src={vegetables} tall />
                <Card small="Tonight" end="25 min" title="Carrot soup" text="Uses four things" />
              </div>
              <div className="flex flex-col gap-4">
                <Card
                  small="Tuesday"
                  end="15 min"
                  title="Spinach omelette"
                  text="Uses the spinach"
                />
                <Card
                  small="Wednesday"
                  end="40 min"
                  title="Roast turnip"
                  text="Uses three things"
                />
                <Card small="Thursday" end="20 min" title="Chilli noodles" text="Needs noodles" />
              </div>
            </div>
            <Box title="Use first">
              <Rows
                on={0}
                items={[
                  ['Spinach', 'Open bag', 'Today'],
                  ['Cream', 'Half left', 'Tomorrow'],
                  ['Carrots', 'Six', 'Friday'],
                  ['Turnip', 'One', 'Sunday'],
                  ['Chillies', 'A few', 'Next week'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'The fridge decides',
          text: 'The first dinner always uses what will not last. You can say no, and it offers the next.',
          at: [0.25, 0.6],
        },
        {
          title: 'Use first, not use by',
          text: 'The date on the packet is a guess. This list learns from what you throw away.',
          at: [0.85, 0.4],
        },
        {
          title: 'The list stays short',
          text: 'Only the missing things are on it. Most weeks it fits on your hand.',
          at: [0.88, 0.18],
        },
      ],
    },
    phones: {
      title: 'Small steps, wet hands',
      text: 'The phone stands against the kettle while you cook, so the words are large and the buttons are larger.',
      views: [
        <LarderScreen key="kitchen" />,
        <App
          key="recipe"
          photo={vegetables}
          title="Carrot soup"
          small="25 minutes, for two"
          action="Start cooking"
        >
          <Rows
            done={3}
            items={[
              ['Carrots', 'Six'],
              ['Chilli', 'One'],
              ['Cream', 'What is left'],
            ]}
          />
        </App>,
        <App
          key="step"
          title="Cut the carrots"
          small="Step 2 of 5"
          action="Next"
          second="Say it out loud"
        >
          <Big value="1 cm" text="Thick, so that they cook evenly" />
          <Card strong icon={Timer} small="Meanwhile" end="6:20" title="Water is heating" />
        </App>,
        <App
          key="receipt"
          title="Six things found"
          small="From your receipt"
          action="Put them away"
        >
          <Rows
            done={5}
            items={[
              ['Carrots', 'About two weeks'],
              ['Cream', 'Five days'],
              ['Spinach', 'Three days'],
              ['Eggs', 'Three weeks'],
              ['Turnip', 'Ten days'],
              ['Paper bag', 'Not food'],
            ]}
          />
          <Tip>The picture never left this phone.</Tip>
        </App>,
        <App key="list" title="The list" small="You and Tomás" tabs={larderTabs} on={2}>
          <Rows
            done={2}
            items={[
              ['Milk', 'Tomás has it'],
              ['Bread', 'You have it'],
              ['Noodles', 'For Thursday'],
              ['Lemons', 'Two'],
            ]}
          />
        </App>,
      ],
    },
  },
  coastline: {
    opening:
      'The sea closes some paths twice a day. I have stood on the wrong side of one, with wet shoes and no signal. Once was enough.',
    facts: [
      ['My part', 'Design, code and walking'],
      ['Since', 'Summer 2024'],
      ['Gets better', 'Mostly in spring'],
      ['Runs on', 'iPhone and Android'],
    ],
    desk: {
      title: 'Plan it at home, walk it offline',
      text: 'Choose a day on the big map. The walk, its tide and its light go to your phone before you leave.',
      view: (
        <Desk
          top
          name="Coastline"
          label="Coastline on a computer: a walk on a map with its tide, its light and its photo"
          nav={['Walks', 'Tide', 'Birds', 'Saved']}
          small="Saturday"
          title="Three coves"
          action="Save to my phone"
        >
          <Cols sizes="1.7fr 1fr">
            <Route way={2} tall pin="Turn back by 16:10" />
            <div className="flex min-h-0 flex-col gap-5">
              <Shot src={beach} tall />
              <Box title="Saturday’s sea">
                <Rows
                  on={1}
                  items={[
                    ['Low', 'The beach path is open', '13:25'],
                    ['Rising', 'Be past the second cove', '16:10'],
                    ['High', 'The path is under water', '19:40'],
                  ]}
                />
              </Box>
            </div>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'The last safe minute',
          text: 'One time, in large type. It already includes stopping for a sandwich.',
          at: [0.35, 0.5],
        },
        {
          title: 'The tide in three lines',
          text: 'I had a beautiful curve here. Nobody could read it, so now there are words.',
          at: [0.8, 0.8],
        },
        {
          title: 'A small map',
          text: 'Only the land along the path is saved. It is ready before the car is.',
          at: [0.88, 0.18],
        },
      ],
    },
    phones: {
      title: 'Loud enough for the wind',
      text: 'It speaks at the turns and stays quiet on the long stretches.',
      views: [
        <CoastlineScreen key="walk" />,
        <App
          key="photo"
          photo={beach}
          title="Three coves"
          small="9 km, about three hours"
          action="Start walking"
        >
          <Chips items={['Steep', 'Sandy', 'No dogs']} on={-1} />
          <Tip icon={Waves}>Be past the second cove by 16:10.</Tip>
        </App>,
        <App
          key="turn"
          title="Turn back"
          small="Half of the light is gone"
          action="Show me the way back"
        >
          <Dial part={0.5} value="1 h 20" text="until sunset" />
          <Rows icon={Sunset} items={[['Back to the car', 'The way you came', '1 h 05']]} />
        </App>,
        <App key="tide" title="The sea today" small="Second cove" tabs={coastTabs} on={1}>
          <Bars
            on={[2, 3]}
            items={[
              ['10', 74],
              ['12', 32],
              ['13', 16],
              ['14', 18],
              ['16', 46],
              ['18', 84],
              ['20', 94],
            ]}
          />
          <Rows
            items={[
              ['Open', 'You can walk on the sand', '12 to 16'],
              ['Closed', 'Take the path on the cliff', 'After 16'],
            ]}
          />
        </App>,
        <App key="walked" title="Walked" small="Since last summer" tabs={coastTabs} on={2}>
          <Shot src={beach} />
          <Rows
            icon={MapPin}
            items={[
              ['Three coves', 'In the rain', 'May'],
              ['The lighthouse', 'With Ana', 'April'],
              ['Salt path', 'Turned back', 'March'],
            ]}
          />
        </App>,
      ],
    },
  },
  kiln: {
    opening:
      'A potter cannot answer the phone. Her hands are wet, the wheel is turning, and someone wants Saturday at ten.',
    facts: [
      ['My part', 'Design, code and one bad bowl'],
      ['Since', 'Early 2025'],
      ['Gets better', 'Whenever the studio is closed'],
      ['Runs on', 'iPhone, Android and the studio laptop'],
    ],
    desk: {
      title: 'The studio sees its week',
      text: 'Wheels, classes and the oven on one page. It replaced the diary, including the coffee.',
      view: (
        <Desk
          top
          name="Kiln"
          label="Kiln on a computer: a week of classes, open wheels and two firings"
          nav={['Week', 'People', 'Oven', 'Money']}
          small="This week"
          title="Saturday is full"
          action="Add a class"
        >
          <Week
            days={['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']}
            items={[
              [0, 0, 3, 'Open wheels'],
              [0, 4, 3, 'First bowl, 6 people'],
              [1, 1, 3, 'Glazing'],
              [1, 5, 2, 'Open wheels'],
              [2, 0, 4, 'Oven is on', true],
              [2, 5, 3, 'First bowl, 4 people'],
              [3, 2, 3, 'Open wheels'],
              [4, 0, 3, 'First bowl, full', true],
              [4, 3, 3, 'Open wheels, full', true],
              [4, 6, 2, 'Oven is on', true],
            ]}
          />
        </Desk>
      ),
      notes: [
        {
          title: 'The oven is a booking too',
          text: 'Nobody can take a wheel next to a hot oven. The app knows, so the potter can forget.',
          at: [0.5, 0.45],
        },
        {
          title: 'Full means full',
          text: 'The last place is held for five minutes. After that it goes to the next person.',
          at: [0.9, 0.45],
        },
        {
          title: 'Made for a dusty laptop',
          text: 'Large blocks and few menus. It can be used with an elbow, and it has been.',
          at: [0.2, 0.5],
        },
      ],
    },
    phones: {
      title: 'Book a wheel, collect a bowl',
      text: 'The whole visit is on the phone, from the first look to the message everybody waits for.',
      views: [
        <KilnScreen key="book" />,
        <App
          key="class"
          photo={clay}
          title="Your first bowl"
          small="Saturday, 10:00"
          action="Hold my place"
        >
          <Rows
            items={[
              ['With', 'Marta', ''],
              ['How long', 'Two hours', ''],
              ['Bring', 'Old clothes', ''],
            ]}
          />
        </App>,
        <App key="held" title="It is yours for 4:32" small="Saturday, 10:00" action="Pay 38 euros">
          <Dial part={0.9} value="4:32" text="to decide" />
          <Tip>Cancel before noon on Friday and you pay nothing.</Tip>
        </App>,
        <App key="ready" title="Your bowl is ready" small="It did not crack" tabs={kilnTabs} on={1}>
          <Shot src={clay} />
          <Steps
            done={4}
            items={[
              ['Made', 'Saturday'],
              ['Dried', 'One week'],
              ['Fired', 'Thursday'],
              ['Ready', 'On the blue shelf'],
            ]}
          />
        </App>,
        <App
          key="next"
          title="That one just went"
          small="Saturday, 10:00 is taken"
          action="Take Sunday at ten"
        >
          <Tiles
            columns={2}
            on={[0]}
            items={[
              ['Sunday 10:00', 'Two places'],
              ['Sunday 14:00', 'One place'],
              ['Tuesday 18:00', 'Five places'],
              ['Thursday 18:00', 'Three places'],
            ]}
          />
          <Talk
            items={[
              ['them', 'Shall we write if Saturday opens again?'],
              ['me', 'Yes please'],
            ]}
          />
        </App>,
      ],
    },
  },
};
