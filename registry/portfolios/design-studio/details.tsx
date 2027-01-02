import {
  CalendarDays,
  Clock,
  Home,
  Lightbulb,
  MapPin,
  MoonStar,
  Package,
  QrCode,
  Settings,
  Ship,
  ShoppingBag,
  Sunrise as SunriseIcon,
  Ticket,
  User,
  Wheat,
} from 'lucide-react';
import type { Detail } from '../shared/detail';
import {
  App,
  type AppProps,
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
  Tiles,
  Tip,
} from '../shared/screens';
import { HaloScreen, PostroomScreen } from './screens';

const haloTabs: AppProps['tabs'] = [
  [SunriseIcon, 'Wake'],
  [Lightbulb, 'Lamp'],
  [Settings, 'You'],
];
const postTabs: AppProps['tabs'] = [
  [Package, 'Parcels'],
  [Home, 'Building'],
  [User, 'You'],
];
const ovenTabs: AppProps['tabs'] = [
  [Wheat, 'Bread'],
  [ShoppingBag, 'Order'],
  [CalendarDays, 'Days'],
];
const tideTabs: AppProps['tabs'] = [
  [Ship, 'Boats'],
  [Ticket, 'Tickets'],
  [MapPin, 'Quay'],
];

const lamp = 'photo-1570974802254-4b0ad1a755f5';
const loaves = 'photo-1763297014734-e2ac58a6f3c0';
const ferry = 'photo-1733336650115-65565c0adae6';

export const details: Record<'halo' | 'postroom' | 'first-oven' | 'tideline', Detail> = {
  halo: {
    opening:
      'The best alarm is the sun, but it does not know when your train leaves. Halo does, and it starts getting brighter half an hour before.',
    facts: [
      ['My part', 'The button and the app'],
      ['With', 'Two engineers'],
      ['Took', 'Eight months'],
      ['Runs on', 'iPhone, Android and the lamp'],
    ],
    desk: {
      title: 'The workshop sees how the light grows',
      text: 'The engineers needed a place to shape the morning. I drew them one page where a curve is a row of bars.',
      view: (
        <Desk
          name="Halo"
          label="Halo on a computer: how the lamp gets brighter from 06:00 to 06:30"
          nav={['Mornings', 'Lamps', 'Tests', 'Notes']}
          small="Morning 12"
          title="Thirty minutes of light"
          action="Try it on a lamp"
        >
          <Cols sizes="1.9fr 1fr">
            <Box title="How bright, minute by minute">
              <div className="flex min-h-0 flex-1 items-end gap-2">
                {[3, 4, 6, 8, 11, 15, 20, 27, 35, 46, 58, 72, 85, 94, 100].map((part, index) => (
                  <div
                    key={part}
                    className={`flex-1 rounded-[10px] ${index > 11 ? 'bg-(--primary)' : 'bg-foreground/12'}`}
                    style={{ height: `${part}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>06:00</span>
                <span>06:15</span>
                <span>06:30</span>
              </div>
            </Box>
            <Box title="People who tried it">
              <Rows
                items={[
                  ['Awake before the end', 'Ana', '06:24'],
                  ['Awake at the end', 'Jonas', '06:30'],
                  ['Needed the sound', 'Priya', '06:34'],
                  ['Pressed it, slept on', 'Me', '07:10'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Slow, then quick',
          text: 'Eyes do not notice the first ten minutes. Most of the light arrives in the last five.',
          at: [0.45, 0.6],
        },
        {
          title: 'Names beside numbers',
          text: 'Every test is a person. It is harder to ignore Priya than an average.',
          at: [0.85, 0.5],
        },
        {
          title: 'Straight to the lamp',
          text: 'One press sends the morning to the lamp on the desk, and it plays in ten seconds.',
          at: [0.88, 0.18],
        },
      ],
    },
    phones: {
      title: 'For ten seconds before sleep',
      text: 'It is dark, you are tired, and there is one thing to do. So each screen has one thing on it.',
      views: [
        <HaloScreen key="wake" />,
        <App key="good" title="Good night" small="The light starts at 06:00" tabs={haloTabs}>
          <Dial part={0.25} value="06:30" text="tomorrow" />
          <Rows icon={MoonStar} items={[['You have eight hours', 'If you put this down now']]} />
        </App>,
        <App key="days" title="Which days?" small="One lamp, one week" action="Done">
          <Rows
            done={5}
            items={[
              ['Monday', '06:30'],
              ['Tuesday', '06:30'],
              ['Wednesday', '06:30'],
              ['Thursday', '07:15'],
              ['Friday', '06:30'],
              ['Saturday', 'Sleep'],
            ]}
          />
        </App>,
        <App
          key="lamp"
          photo={lamp}
          title="Bedroom"
          small="The lamp is on your table"
          action="Dim it"
        >
          <Chips items={['Warm', 'Soft', 'Bright']} />
          <Tip>Or press the top of the lamp. It does the same.</Tip>
        </App>,
        <App
          key="off"
          title="The power went out"
          small="Just now, for four minutes"
          tabs={haloTabs}
          on={1}
        >
          <Card
            strong
            icon={Lightbulb}
            small="Bedroom"
            title="Nothing to do"
            text="The lamp kept your time"
          />
          <Rows
            items={[
              ['Next morning', 'Thursday', '07:15'],
              ['Light starts', 'Half an hour before', '06:45'],
            ]}
          />
        </App>,
      ],
    },
  },
  postroom: {
    opening:
      'Forty flats, one small room, and a pile that grows until Friday. Everyone asked the same thing: which shelf?',
    facts: [
      ['My part', 'Service, screens and big letters'],
      ['With', 'The caretaker'],
      ['Took', 'Six weeks'],
      ['Runs on', 'Phones and a tablet on the wall'],
    ],
    desk: {
      title: 'A wall that knows its shelves',
      text: 'The tablet beside the door shows the room as it is. Each square is a shelf, with the same letter on it.',
      view: (
        <Desk
          name="Postroom"
          label="Postroom on a large screen: twelve shelves, and the parcels that came today"
          nav={['Shelves', 'Today', 'Waiting', 'People']}
          small="Tuesday"
          title="Nine came today"
          action="Add a parcel"
        >
          <Cols sizes="1.5fr 1fr">
            <Tiles
              tall
              columns={4}
              on={[1]}
              items={[
                ['A', 'Two'],
                ['B', 'Three'],
                ['C', 'Empty'],
                ['D', 'One, large'],
                ['E', 'Two'],
                ['F', 'Empty'],
                ['G', 'One'],
                ['H', 'Empty'],
                ['Floor', 'A bicycle'],
                ['Fridge', 'Flowers'],
                ['Desk', 'Letters'],
                ['Back', 'Going out'],
              ]}
            />
            <Box title="Shelf B">
              <Rows
                on={1}
                items={[
                  ['Flat 4', 'First from the left', 'Monday'],
                  ['Flat 17', 'Second from the left', 'Today'],
                  ['Flat 31', 'On the right', 'Today'],
                ]}
              />
              <Tip icon={Clock}>Flat 4 has waited a day. We will write again tonight.</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'It looks like the room',
          text: 'The squares sit where the shelves do. Nobody has to translate a list into a wall.',
          at: [0.4, 0.55],
        },
        {
          title: 'The fridge counts',
          text: 'Flowers and medicine have their own place, and their message is sent at once.',
          at: [0.35, 0.8],
        },
        {
          title: 'Gentle reminders',
          text: 'One after a day, one after three. After that the caretaker knocks, as she always has.',
          at: [0.85, 0.7],
        },
      ],
    },
    phones: {
      title: 'Two sides of the same door',
      text: 'The caretaker puts it on a shelf. The neighbour takes it off. Nobody has to speak to the other.',
      views: [
        <PostroomScreen key="parcels" />,
        <App key="add" title="Who is it for?" small="A parcel, just now" action="Put it on shelf B">
          <Tiles
            columns={2}
            on={[1]}
            items={[
              ['Flat 16', 'Okafor'],
              ['Flat 17', 'Lindqvist'],
              ['Flat 18', 'Marsh'],
              ['Not sure', 'Ask the building'],
            ]}
          />
          <Tip icon={Package}>We read “17” on the label.</Tip>
        </App>,
        <App key="come" title="Shelf B" small="Your parcel is here" action="I have it">
          <Big value="2nd" text="from the left, a brown box" />
          <Rows
            items={[
              ['Came', 'Today', '11:40'],
              ['Size', 'You can carry it'],
            ]}
          />
        </App>,
        <App
          key="ask"
          title="Ask a neighbour"
          small="You are away until Sunday"
          action="Ask Mrs Marsh"
        >
          <Talk
            items={[
              ['me', 'Could you take my parcel in? Shelf B.'],
              ['them', 'Of course. I am going down at six.'],
              ['me', 'Thank you. There is chocolate in it.'],
            ]}
          />
        </App>,
        <App key="all" title="Nothing waiting" small="Your shelf is empty" tabs={postTabs}>
          <Rows
            done={3}
            items={[
              ['Brown box', 'You took it', 'Today'],
              ['Flowers', 'Mrs Marsh took them', 'Friday'],
              ['A long tube', 'You took it', '2 May'],
            ]}
          />
        </App>,
      ],
    },
  },
  'first-oven': {
    opening:
      'An oven has sixteen places. A web page has as many as you let it. The whole design is about keeping the second one honest.',
    facts: [
      ['My part', 'Name, bags and shop'],
      ['With', 'One baker, before dawn'],
      ['Took', 'Three months'],
      ['Runs on', 'The web and a paper sheet'],
    ],
    desk: {
      title: 'The baker sees a tray, not a list',
      text: 'It opens at four in the morning beside the flour. Tomorrow’s orders sit where the loaves will.',
      view: (
        <Desk
          name="First Oven"
          label="First Oven on a computer: a tray with sixteen places, fourteen of them ordered"
          address="firstoven.example/tray"
          nav={['Tray', 'Orders', 'Flour', 'Days']}
          small="Wednesday"
          title="Two places left"
          action="Print the sheet"
        >
          <Cols sizes="1.45fr 1fr">
            <Tiles
              tall
              columns={4}
              on={[14, 15]}
              items={[
                ['Dark', 'Ruth'],
                ['Dark', 'Ruth, 2'],
                ['Golden', 'Café'],
                ['Golden', 'Café, 2'],
                ['Golden', 'Café, 3'],
                ['Seeds', 'Tom'],
                ['Seeds', 'Ines'],
                ['Dark', 'Sami'],
                ['Golden', 'Mr Bell'],
                ['Golden', 'Nora'],
                ['Seeds', 'Nora, 2'],
                ['Dark', 'Leo'],
                ['Golden', 'Leo, 2'],
                ['Golden', 'Shop'],
                ['Free', 'Place 15'],
                ['Free', 'Place 16'],
              ]}
            />
            <div className="flex min-h-0 flex-col gap-5">
              <Shot src={loaves} tall />
              <Box title="To weigh tonight">
                <Rows
                  items={[
                    ['Wheat flour', '', '5.6 kg'],
                    ['Rye', '', '1.4 kg'],
                    ['Salt', '', '140 g'],
                  ]}
                />
              </Box>
            </div>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Sixteen squares',
          text: 'There is no way to sell a seventeenth loaf. The shop closes itself when the last square fills.',
          at: [0.4, 0.55],
        },
        {
          title: 'It does the sums',
          text: 'The flour is worked out from the tray, so the night before is ten minutes shorter.',
          at: [0.85, 0.8],
        },
        {
          title: 'Paper in the end',
          text: 'One button prints the tray. The screen stays clean and the sheet does not have to.',
          at: [0.88, 0.18],
        },
      ],
    },
    phones: {
      title: 'Order with one finger on a loaf',
      text: 'You point at the crust you like. The page tells you when to come.',
      views: [
        <App key="tray" title="Tomorrow’s bread" small="Order until 18:00" tabs={ovenTabs}>
          <Rows
            icon={Wheat}
            items={[
              ['Rye, two days old', '€5.20', '8 left'],
              ['White, thick crust', '€4.60', '14 left'],
              ['Seeds and honey', '€5.80', '3 left'],
              ['Plum and walnut', '€6.10', 'Full'],
            ]}
          />
        </App>,
        <App
          key="loaf"
          photo={loaves}
          title="Dark crust"
          small="Baked tomorrow at five"
          action="Take a place"
        >
          <Chips items={['Golden', 'Dark', 'Seeds']} on={1} />
          <Tip icon={Wheat}>It keeps for four days in its bag.</Tip>
        </App>,
        <App key="mine" title="Place 14 is yours" small="Wednesday" action="Add another loaf">
          <Steps
            done={2}
            items={[
              ['Ordered', 'Just now'],
              ['On the sheet', 'The baker has your name'],
              ['In the oven', 'At five'],
              ['On the shelf', 'From seven until noon'],
            ]}
          />
        </App>,
        <App key="full" title="The tray is full" small="Wednesday" action="Look at Thursday">
          <Tiles
            columns={4}
            on={[0, 1, 2, 3, 4, 5, 6, 7]}
            items={['1', '2', '3', '4', '5', '6', '7', '8'].map((place) => [place])}
          />
          <Tip>Good for us, sorry for you. Thursday opens at noon.</Tip>
        </App>,
        <App key="days" title="Your week" small="Two loaves" tabs={ovenTabs} on={2}>
          <Rows
            items={[
              ['Wednesday', 'Dark crust', 'Ordered'],
              ['Thursday', 'The oven is resting', 'Closed'],
              ['Friday', 'Seeds', 'Ordered'],
              ['Saturday', 'Opens tomorrow', 'Wait'],
            ]}
          />
        </App>,
      ],
    },
  },
  tideline: {
    opening:
      'On this island the timetable is made by the moon. I only had to find a way to say it to someone with a suitcase.',
    facts: [
      ['My part', 'Signs, words and timetable'],
      ['With', 'The skipper and the ticket office'],
      ['Took', 'One winter and a lot of coffee'],
      ['Runs on', 'A sign on the quay, phones and paper'],
    ],
    desk: {
      title: 'The office writes it once',
      text: 'The tide fills in the table. The ticket office changes what the weather changes, and the sign follows.',
      view: (
        <Desk
          name="Tideline"
          label="Tideline on a computer: the boats of today, with the last one back at 18:05"
          address="tideline.example/office"
          nav={['Today', 'Tides', 'Sign', 'Tickets']}
          small="Saturday"
          title="Last boat back, 18:05"
          action="Send to the sign"
        >
          <Cols sizes="1.6fr 1fr">
            <Table
              on={1}
              head={['Boat', 'Leaves', 'From', 'Seats']}
              rows={[
                ['First', '08:15', 'The quay', 'Gone'],
                ['Second', '10:50', 'The quay', '12'],
                ['Third', '14:20', 'The quay', '31'],
                ['Fourth', '16:10', 'The long steps', '40'],
                ['Last', '18:05', 'The quay', '22'],
              ]}
            />
            <div className="flex min-h-0 flex-col gap-5">
              <Box title="What the sign says" strong>
                <Big value="25 min" />
                <span className="text-[20px]">You have time for a coffee.</span>
              </Box>
              <Shot src={ferry} tall />
            </div>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'The last one, always',
          text: 'It is the title of the page. Everything else can go wrong, but not that.',
          at: [0.4, 0.18],
        },
        {
          title: 'Which steps',
          text: 'At low tide the boat cannot reach the quay. The table says where to stand, and so does the sign.',
          at: [0.5, 0.5],
        },
        {
          title: 'See it before you send it',
          text: 'The office reads the sign in its real words before anyone on the quay does.',
          at: [0.85, 0.4],
        },
      ],
    },
    phones: {
      title: 'The same voice in your pocket',
      text: 'It answers like the man who sells the tickets: first how long you have, then the time.',
      views: [
        <App
          key="next"
          title="You have time for a coffee"
          small="Next boat to the island"
          tabs={tideTabs}
        >
          <Big value="14:20" text="In 25 minutes, from the quay" />
          <Rows
            icon={Ship}
            items={[
              ['Then', 'The long steps', '16:10'],
              ['Last one out', 'The quay', '17:30'],
              ['Last one back', 'Do not miss it', '18:05'],
            ]}
          />
        </App>,
        <App
          key="run"
          title="Run."
          small="The 10:50 is leaving"
          label="Tideline says: run, the 10:50 leaves in two minutes"
          action="Take me to the quay"
        >
          <Big value="2 min" text="From the quay, not the steps" />
          <Route way={1} pin="Quay" />
        </App>,
        <App
          key="last"
          photo={ferry}
          title="Last boat back"
          small="Saturday, 18:05"
          action="Remind me at six"
        >
          <Rows
            items={[
              ['From', 'The quay'],
              ['If you miss it', 'There is a room above the pub'],
            ]}
          />
        </App>,
        <App key="ticket" title="Two, there and back" small="Any boat today" tabs={tideTabs} on={1}>
          <div className="grid place-items-center rounded-[24px] bg-foreground/5 py-9">
            <QrCode className="size-48" strokeWidth={1.25} />
          </div>
          <Fields items={[['Show this on board', 'It works with no signal']]} />
        </App>,
        <App key="off" title="No boats until two" small="The wind is too strong" tabs={tideTabs}>
          <Card
            strong
            icon={Ship}
            small="Next"
            end="14:10"
            title="If the wind drops"
            text="We look again at noon"
          />
          <Talk
            items={[
              ['them', 'The café is open, and the museum is warm.'],
              ['me', 'Write to me at noon'],
              ['them', 'I will.'],
            ]}
          />
        </App>,
      ],
    },
  },
};
