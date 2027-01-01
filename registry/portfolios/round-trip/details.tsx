import {
  Bike,
  ClipboardList,
  CloudOff,
  KeyRound,
  Map as MapIcon,
  PackageOpen,
  Search,
  ShoppingBasket,
  User,
} from 'lucide-react';
import type { Detail } from '../shared/detail';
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
  Shot,
  Steps,
  Table,
  Talk,
  Tiles,
  Tip,
  Words,
} from '../shared/screens';
import { CrateScreen, TruingScreen } from './screens';

const truingTabs: [typeof Bike, string][] = [
  [ClipboardList, 'Today'],
  [Search, 'Find'],
  [User, 'You'],
];
const crateTabs: [typeof Bike, string][] = [
  [ShoppingBasket, 'Shop'],
  [PackageOpen, 'Boxes'],
  [User, 'You'],
];

export const details: Record<'truing' | 'latch' | 'halfcrate' | 'boxfile', Detail> = {
  truing: {
    opening:
      'A mechanic in a basement presses one button. Upstairs, a customer learns that the bicycle is ready. Everything I built sits between those two moments.',
    facts: [
      ['My part', 'App, server and web page'],
      ['With', 'Two mechanics'],
      ['Took', 'One spring'],
      ['Runs on', 'Phones and the web'],
    ],
    desk: {
      title: 'The front desk sees the whole day',
      text: 'The same repairs, on the old computer beside the till. Nobody has to shout down the stairs.',
      view: (
        <Desk
          name="Truing"
          label="Truing on a computer: a board with repairs that are waiting, on the stand and ready"
          address="truing.example/today"
          nav={['Today', 'Customers', 'Parts', 'Finished']}
          small="Thursday"
          title="Six to fix"
          action="New repair"
        >
          <Cols sizes="1fr 1fr 1fr">
            <Box title="Waiting">
              <Card small="1042" end="Today" title="Puncture, back" text="Left with a note" />
              <Card small="1043" end="Monday" title="Wheel is not round" text="Hit a kerb" />
              <Card small="1044" end="Saturday" title="It makes a noise" text="Only on hills" />
            </Box>
            <Box title="On the stand">
              <Card
                strong
                small="1040"
                end="By four"
                title="Brakes, blue tourer"
                text="New pads fitted"
              />
              <Card small="1041" end="Friday" title="New chain" text="Waiting for a part" />
            </Box>
            <Box title="Ready">
              <Card small="1038" end="Told" title="Gears, red racer" text="Collects at five" />
              <Card small="1036" end="Told" title="New bell" text="Here since Tuesday" />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Three columns, no more',
          text: 'A repair waits, sits on the stand or is ready. The workshop had no other words for it.',
          at: [0.3, 0.5],
        },
        {
          title: 'It fills itself in',
          text: 'A press in the basement moves the card upstairs, as soon as the phone finds a signal.',
          at: [0.58, 0.45],
        },
        {
          title: 'Nothing to refresh',
          text: 'The page listens. If the connection drops, a small line says how old the board is.',
          at: [0.86, 0.4],
        },
      ],
    },
    phones: {
      title: 'Made for black hands and no signal',
      text: 'Large buttons, few words, and a phone that never makes you wait for the stairs.',
      views: [
        <TruingScreen key="today" />,
        <App
          key="job"
          back="Today"
          title="Brakes, blue tourer"
          small="1040, wanted by four"
          action="Ready to collect"
        >
          <Rows
            done={2}
            items={[
              ['Take off the old pads', ''],
              ['Clean the rim', ''],
              ['Fit new pads', ''],
              ['Test on the ramp', ''],
            ]}
          />
          <Tip>Customer says it squeaks in the rain.</Tip>
        </App>,
        <App
          key="off"
          title="Saved on this phone"
          small="No signal in the basement"
          tabs={truingTabs}
        >
          <Card
            strong
            icon={CloudOff}
            small="Waiting to send"
            title="Two changes"
            text="They go out by themselves"
          />
          <Rows
            items={[
              ['1040 is ready', 'Pressed at 15:20', 'Waiting'],
              ['1041 needs a part', 'Pressed at 15:34', 'Waiting'],
              ['1038 was collected', 'Pressed at 14:02', 'Sent'],
            ]}
          />
        </App>,
        <App
          key="customer"
          title="Your bicycle is ready"
          small="Repair 1040"
          label="The customer’s page: your bicycle is ready"
          action="Show me the way"
        >
          <Route pin="Workshop" />
          <Steps
            done={3}
            items={[
              ['Left with us', 'Tuesday'],
              ['On the stand', 'This morning'],
              ['Ready', 'We are open until six'],
            ]}
          />
        </App>,
        <App key="find" title="Find a repair" tabs={truingTabs} on={1}>
          <Fields items={[['Name, colour or number', 'blue']]} />
          <Rows
            icon={Bike}
            items={[
              ['Blue tourer', 'Brakes', 'Today'],
              ['Blue folding bike', 'New tyre', 'March'],
              ['Child’s bike, blue', 'Stabilisers off', 'June'],
            ]}
          />
        </App>,
      ],
    },
  },
  latch: {
    opening:
      'A small hotel does not need a control room. It needs to know who comes through the door next, and whether their bed is made.',
    facts: [
      ['My part', 'Design, screens and server'],
      ['With', 'The owner and the night shift'],
      ['Took', 'One winter'],
      ['Runs on', 'The desk computer and phones'],
    ],
    desk: {
      title: 'One screen behind the desk',
      text: 'The next arrival is always the largest thing on it. Everything else can be reached with the keyboard.',
      view: (
        <Desk
          name="Latch"
          label="Latch on a computer: two guests arrive at 15:10 and room 12 is clean"
          address="latch.example"
          nav={['Next', 'Rooms', 'Guests', 'Keys']}
          small="Next"
          title="15:10, two guests"
          action="Give key 12"
        >
          <Cols sizes="1.5fr 1fr">
            <Box title="Rooms">
              <Tiles
                tall
                columns={5}
                on={[1]}
                items={[
                  ['11', 'Guest'],
                  ['12', 'Clean'],
                  ['13', 'Clean'],
                  ['14', 'Guest'],
                  ['15', 'Cleaning'],
                  ['21', 'Clean'],
                  ['22', 'Guest'],
                  ['23', 'Guest'],
                  ['24', 'Cleaning'],
                  ['25', 'Clean'],
                  ['31', 'Guest'],
                  ['32', 'Clean'],
                  ['33', 'Closed'],
                  ['34', 'Guest'],
                  ['35', 'Clean'],
                ]}
              />
            </Box>
            <Box title="Later today">
              <Rows
                items={[
                  ['16:00', 'One guest, late lunch', 'Room 21'],
                  ['18:30', 'Four guests, two keys', '25, 32'],
                  ['21:15', 'Comes by the last train', 'Room 35'],
                ]}
              />
              <Tip icon={KeyRound}>Key 14 has not come back.</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'What is next comes first',
          text: 'The time, the people and the one button that is needed when they walk in.',
          at: [0.45, 0.2],
        },
        {
          title: 'Rooms have four words',
          text: 'Guest, cleaning, clean or closed. Cleaners change them from the corridor.',
          at: [0.45, 0.65],
        },
        {
          title: 'Keys are people too',
          text: 'A key that leaves the building is a small alarm. It shows up before anyone asks.',
          at: [0.85, 0.75],
        },
      ],
    },
    phones: {
      title: 'The corridor has a phone, not a desk',
      text: 'Cleaners and guests open a page from a code on the door. There is nothing to install.',
      views: [
        <App key="rooms" title="Four rooms left" small="Second floor" action="Start room 24">
          <Tiles
            columns={2}
            on={[3]}
            items={[
              ['21', 'Clean'],
              ['22', 'Guest stays'],
              ['23', 'Guest stays'],
              ['24', 'Needed by 16:00'],
              ['25', 'Clean'],
              ['26', 'Closed'],
            ]}
          />
        </App>,
        <App
          key="room"
          back="Rooms"
          title="Room 24"
          small="Two guests at 16:00"
          action="Room is clean"
          second="Something is broken"
        >
          <Rows
            done={3}
            items={[
              ['Beds', 'One double, one cot'],
              ['Bathroom', ''],
              ['Towels', 'Four'],
              ['Window', 'Leave it open a little'],
            ]}
          />
        </App>,
        <App
          key="key"
          title="Good afternoon"
          small="Your room is ready"
          label="A guest’s page: your room is ready, ask for key 12"
          action="Show this at the desk"
        >
          <Card
            strong
            icon={KeyRound}
            small="Key"
            title="12"
            text="First floor, on the quiet side"
          />
          <Rows
            items={[
              ['Breakfast', 'Seven to ten'],
              ['Door code after eleven', 'On your key'],
              ['Leaving', 'Sunday, before eleven'],
            ]}
          />
        </App>,
        <App key="late" title="We are late" small="Tell the desk" action="Send">
          <Chips items={['After 20:00', 'After 22:00', 'After midnight']} on={1} />
          <Talk
            items={[
              ['me', 'Our train is slow. We will be there after ten.'],
              ['them', 'No problem. The night desk knows, and the soup is still on.'],
            ]}
          />
        </App>,
        <App key="keys" title="Keys that are out" small="Checked at noon">
          <Rows
            icon={KeyRound}
            items={[
              ['Key 11', 'Guest until Friday', 'Fine'],
              ['Key 14', 'Left this morning', 'Call'],
              ['Key 22', 'Guest until Sunday', 'Fine'],
              ['Key 31', 'Guest until Monday', 'Fine'],
            ]}
          />
          <Tip>A spare for 14 is in the second drawer.</Tip>
        </App>,
      ],
    },
  },
  halfcrate: {
    opening:
      'Carrots do not read orders. Halfcrate starts with what the farms really picked, and works towards a box that is fair to everyone.',
    facts: [
      ['My part', 'Shop, app and packing job'],
      ['With', 'Four farms and one driver'],
      ['Took', 'Two seasons'],
      ['Runs on', 'Phones and the web'],
    ],
    desk: {
      title: 'The packing shed at five in the morning',
      text: 'One list for everyone. What came in, what goes out, and what has to be swapped.',
      view: (
        <Desk
          top
          name="Halfcrate"
          label="Halfcrate on a computer: the packing list, with carrots swapped for beetroot"
          address="halfcrate.example/packing"
          nav={['Packing', 'Farms', 'Route', 'Customers']}
          small="Wednesday, before the van"
          title="Short of carrots"
          action="Print the list"
        >
          <Cols sizes="1.7fr 1fr">
            <Table
              on={1}
              head={['Vegetable', 'Ordered', 'Came in', 'We do']}
              rows={[
                ['Potatoes', '23 bags', '23 bags', 'Pack'],
                ['Carrots', '23 bunches', '14 bunches', 'Swap 9'],
                ['Kale', '23 heads', '30 heads', 'Pack'],
                ['Leeks', '12 bags', '12 bags', 'Pack'],
                ['Apples', '23 bags', '26 bags', 'Pack'],
              ]}
            />
            <Box title="The swap">
              <Shot tall src="photo-1605522283494-4901a98d458e" />
              <Words
                text={[
                  'Nine boxes get *beetroot* instead. People who said no beetroot keep their carrots.',
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Ordered is not the truth',
          text: 'The column that counts is the one in the middle: what came off the lorry.',
          at: [0.4, 0.5],
        },
        {
          title: 'Farmers wrote the rules',
          text: 'Beetroot for carrots is fair. Turnip for apples is not. They argued for an evening.',
          at: [0.55, 0.45],
        },
        {
          title: 'Paper still wins',
          text: 'Wet hands and cold rooms. The list prints on one page, in large type.',
          at: [0.9, 0.15],
        },
      ],
    },
    phones: {
      title: 'One app for the van, one for the kitchen',
      text: 'The driver sees the next door. Everyone else sees what is for dinner.',
      views: [
        <CrateScreen key="stop" />,
        <App
          key="box"
          title="Your box this week"
          small="Comes on Wednesday"
          tabs={crateTabs}
          on={1}
        >
          <Shot src="photo-1605522283494-4901a98d458e" />
          <Rows
            items={[
              ['Potatoes', 'Hill Farm', '1 bag'],
              ['Beetroot', 'Instead of carrots', '1 bunch'],
              ['Kale', 'Low Field', '1 head'],
              ['Apples', 'Hill Farm', '1 bag'],
            ]}
          />
        </App>,
        <App
          key="swap"
          title="No carrots this week"
          small="A change to your box"
          action="Beetroot is fine"
          second="I would rather have leeks"
        >
          <Card
            title="It was too wet to dig"
            text="The farm sent fourteen bunches. Yours is not one of them, sorry."
          />
          <Tip>You told us: no celery. We remember.</Tip>
        </App>,
        <App key="way" title="Sixteen to go" small="The driver’s morning" action="Next door">
          <Route way={1} pin="Stop 7" />
          <Rows
            items={[
              ['14 Mill Lane', 'By the blue door', 'Now'],
              ['2 Station Road', 'Give it to the baker', 'Next'],
              ['9 Station Road', 'Ring twice', 'Then'],
            ]}
          />
        </App>,
        <App key="shop" title="What is in season" tabs={crateTabs}>
          <Chips items={['All', 'Roots', 'Leaves', 'Fruit']} />
          <Tiles
            columns={2}
            on={[1]}
            items={[
              ['Small box', 'For one or two'],
              ['Half crate', 'For three or four'],
              ['Whole crate', 'For a full table'],
              ['Only fruit', 'Until the apples end'],
            ]}
          />
          <Tip>Skip a week until Monday noon.</Tip>
        </App>,
      ],
    },
  },
  boxfile: {
    opening:
      'For forty years the search engine of this town was one person with a good memory. I had a year to learn how she found things.',
    facts: [
      ['My part', 'Import, search and screens'],
      ['With', 'The archivist'],
      ['Took', 'One year'],
      ['Runs on', 'The reading room and the web'],
    ],
    desk: {
      title: 'Type it the way you would say it',
      text: 'Old spellings, half a name or only a street. The result always says where to walk.',
      view: (
        <Desk
          top
          name="Boxfile"
          label="Boxfile on a computer: three results for Tanner Street with a picture of the first one"
          address="boxfile.example"
          nav={['Search', 'Streets', 'Shelves', 'Corrections']}
          small="Also looking for Tannerstrete and Tan. St."
          title="Tanner Street"
          action="Ask for box 3"
        >
          <Cols sizes="1.5fr 1fr">
            <Table
              on={0}
              head={['What', 'When', 'Where']}
              rows={[
                ['Drawing of a tannery', 'About 1887', 'Shelf 14, box 3'],
                ['Rent book, 2 to 30', '1891 to 1904', 'Shelf 9, box 11'],
                ['Photograph of a flood', '1902, or the other', 'Shelf 22, box 1'],
                ['Letter about a smell', 'No date', 'Shelf 14, box 8'],
                ['Map with a mistake', '1911', 'Drawer 2'],
              ]}
            />
            <Box title="What the card says">
              <Words
                large
                text={[
                  '“Front and yard. *About 1887*, or a copy made later. The name on the back is not the owner.”',
                ]}
              />
              <Fields items={[['Takes', 'Ten minutes to fetch']]} />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Old names count',
          text: 'The search knows that a street was spelled four ways, and says which ones it tried.',
          at: [0.3, 0.2],
        },
        {
          title: 'Doubt is shown',
          text: '“About” and “or the other one” stay on the screen, as they were written on the card.',
          at: [0.4, 0.5],
        },
        {
          title: 'Ends at a shelf',
          text: 'Every result says where it is and how long the walk takes.',
          at: [0.85, 0.7],
        },
      ],
    },
    phones: {
      title: 'In the cellar, with one hand on the ladder',
      text: 'The same archive, for the person who walks along the shelves.',
      views: [
        <App key="search" title="What are you looking for?" action="Search">
          <Fields items={[['A street, a name or a thing', 'Tanner Street']]} />
          <Chips items={['Streets', 'People', 'Floods', 'Maps']} />
          <Tip>Most people begin with a street. So did we.</Tip>
        </App>,
        <App key="list" back="Search" title="Three boxes" small="Tanner Street">
          <Rows
            icon={Search}
            items={[
              ['Drawing of a tannery', 'About 1887', '14'],
              ['Rent book', '1891 to 1904', '9'],
              ['Photograph of a flood', '1902', '22'],
            ]}
          />
          <Tip>Numbers on the right are shelves.</Tip>
        </App>,
        <App
          key="walk"
          title="Shelf 14, box 3"
          small="Second cellar, on the left"
          action="I have it"
          second="It is not here"
        >
          <Route way={2} pin="Shelf 14" />
          <Rows
            items={[
              ['Next on your way', 'Shelf 22, box 1'],
              ['Then', 'Shelf 9, box 11'],
            ]}
          />
        </App>,
        <App
          key="fix"
          title="Something is wrong"
          small="Drawing of a tannery"
          action="Send a correction"
        >
          <Fields
            items={[
              ['The card says', 'About 1887'],
              ['It should say', 'Before the fire of 1884'],
              ['How do you know?', 'The chimney is still there'],
            ]}
          />
        </App>,
        <App
          key="asked"
          title="Asked for today"
          small="Reading room"
          tabs={[
            [Search, 'Search'],
            [MapIcon, 'Shelves'],
            [User, 'Readers'],
          ]}
          on={2}
        >
          <Big value="5" text="boxes to bring up before two" />
          <Rows
            done={2}
            items={[
              ['Shelf 14, box 3', 'Table 2'],
              ['Shelf 9, box 11', 'Table 2'],
              ['Drawer 2', 'Table 5, clean hands'],
            ]}
          />
        </App>,
      ],
    },
  },
};
