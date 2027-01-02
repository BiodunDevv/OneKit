import {
  Armchair,
  Check,
  Clock,
  CloudOff,
  FileText,
  Heart,
  Home,
  ListChecks,
  Palette,
  PenLine,
  Search,
  ShoppingBag,
  Sun,
  TrainFront,
  User,
  Users,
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
  Fields,
  Rows,
  Steps,
  Table,
  Tiles,
  Tip,
  Words,
} from '../shared/screens';

const shop: AppProps['tabs'] = [
  [Home, 'Shop'],
  [Search, 'Find'],
  [Heart, 'Liked'],
  [ShoppingBag, 'Basket'],
];
const letters: AppProps['tabs'] = [
  [PenLine, 'Writing'],
  [FileText, 'Sent'],
  [User, 'You'],
];
const house: AppProps['tabs'] = [
  [ListChecks, 'Today'],
  [Users, 'House'],
  [Clock, 'Later'],
];
const trains: AppProps['tabs'] = [
  [TrainFront, 'Leaving'],
  [Search, 'Find'],
  [Palette, 'Look'],
];

export const details: Record<'stretch' | 'draft' | 'rightaway' | 'swatch', Detail> = {
  stretch: {
    opening:
      'There is no phone size and no desktop size. There is only the space a thing is given, and what it does with it.',
    facts: [
      ['Made for', 'A furniture shop with two rooms'],
      ['Shapes', 'Three, from one piece of code'],
      ['Checks', 'Screen size, never'],
      ['Seen on', 'A till, a phone and a shop window'],
    ],
    desk: {
      title: 'The shop on a big screen',
      text: 'The same card sits in the wide row, in the side list and in the basket. Nobody wrote it three times.',
      view: (
        <Desk
          name="Low & Slow"
          label="A furniture shop on a computer: a wide row with a low table, and a narrow list beside it"
          address="lowandslow.example"
          top
          nav={['Tables', 'Chairs', 'Shelves', 'Our rooms']}
          small="Made to order in Bologna"
          title="A low table"
          action="Add to basket"
        >
          <Cols sizes="1.7fr 1fr">
            <Box title="Pick a wood">
              <Tiles
                columns={3}
                tall
                on={[0]}
                items={[
                  ['Walnut', 'Six weeks'],
                  ['Oak', 'Four weeks'],
                  ['Ash', 'Four weeks'],
                ]}
              />
            </Box>
            <Box title="Goes with it">
              <Rows
                icon={Armchair}
                items={[
                  ['A reading chair', 'In a stack', '€420'],
                  ['A short shelf', 'In a stack', '€180'],
                  ['A floor lamp', 'In a stack', '€95'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Wide, so side by side',
          text: 'The picture and the words share a line because there is room for both.',
          at: [0.45, 0.6],
        },
        {
          title: 'Narrow, so in a stack',
          text: 'The same card, in a third of the space. It did not ask how big the screen is.',
          at: [0.85, 0.55],
        },
        {
          title: 'One button, one place',
          text: 'It stays where the thumb or the mouse expects it, in all three shapes.',
          at: [0.88, 0.2],
        },
      ],
    },
    phones: {
      title: 'And the same shop in one hand',
      text: 'Nothing was hidden to make it fit. It only changed its shape.',
      names: ['shop', 'table', 'woods', 'basket', 'liked'],
      views: [
        <App key="shop" title="Made to order" small="Low & Slow" tabs={shop}>
          <Card strong small="New" title="A low table" text="Walnut, six weeks" />
          <Rows
            icon={Armchair}
            items={[
              ['A reading chair', 'Oak', '€420'],
              ['A short shelf', 'Ash', '€180'],
            ]}
          />
        </App>,
        <App key="table" title="A low table" small="Tables" back="Tables" action="Add, €640">
          <Chips items={['Walnut', 'Oak', 'Ash']} />
          <Fields
            items={[
              ['Wide', '120 cm'],
              ['High', '34 cm'],
              ['Ready in', 'Six weeks'],
            ]}
          />
        </App>,
        <App key="woods" title="Pick a wood" small="A low table" action="Walnut, please">
          <Tiles
            columns={1}
            on={[0]}
            items={[
              ['Walnut', 'Dark, six weeks'],
              ['Oak', 'Warm, four weeks'],
              ['Ash', 'Pale, four weeks'],
            ]}
          />
        </App>,
        <App key="basket" title="€735" small="Two things" action="Order them" tabs={shop} on={3}>
          <Rows
            items={[
              ['A low table', 'Walnut', '€640'],
              ['A floor lamp', 'Black', '€95'],
            ]}
          />
          <Tip icon={Clock}>They leave together, in six weeks.</Tip>
        </App>,
        <App key="liked" title="You liked three" small="Kept on this phone" tabs={shop} on={2}>
          <Tiles
            columns={2}
            items={[
              ['Reading chair', '€420'],
              ['Floor lamp', '€95'],
              ['Short shelf', '€180'],
            ]}
          />
        </App>,
      ],
    },
  },
  draft: {
    opening:
      'Nobody is angry at a slow page for long. They are angry for years at the one that ate their letter.',
    facts: [
      ['Made for', 'A council with long forms'],
      ['Keeps', 'Every word, on your own device'],
      ['Asks for', 'No account'],
      ['Forgets', 'When you press send'],
    ],
    desk: {
      title: 'A long form, kept as you go',
      text: 'The council has a form with forty questions. People finish it now, because they can stop.',
      view: (
        <Desk
          name="Town Hall"
          label="A council form on a computer: a letter being written, and the parts already done"
          address="townhall.example/noise"
          nav={['Write to us', 'Your letters', 'Help']}
          small="Kept a moment ago"
          title="About the music"
          action="Send it"
        >
          <Cols sizes="1.6fr 1fr">
            <Box title="What happened?">
              <Words
                large
                text={[
                  'The music on Sunday started at *eleven at night* and ended at four.',
                  'I like the song. I liked it less the ninth time.',
                ]}
              />
            </Box>
            <Box title="So far">
              <Steps
                done={3}
                items={[
                  ['Who you are', 'Kept', 'Mon'],
                  ['Where it was', 'Kept', 'Mon'],
                  ['What happened', 'You are here', 'now'],
                  ['What would help', 'Next'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'It picks up in the middle',
          text: 'The cursor is where you left it, in the sentence you left it in.',
          at: [0.4, 0.5],
        },
        {
          title: 'Three days later',
          text: 'The first two parts were written on Monday. Nobody had to write them again.',
          at: [0.85, 0.45],
        },
        {
          title: 'It says so, quietly',
          text: 'One line tells you it is kept. There is no button to remember.',
          at: [0.3, 0.16],
        },
      ],
    },
    phones: {
      title: 'Started on the bus, finished on the sofa',
      text: 'The phone runs out of power. The letter does not.',
      names: ['write', 'back', 'offline', 'sent'],
      views: [
        <App key="write" title="What happened?" small="Kept a moment ago" tabs={letters}>
          <Words
            large
            text={['The music on Sunday started at *eleven at night* and ended at four.']}
          />
        </App>,
        <App key="back" title="Welcome back" small="You left on Monday" action="Carry on">
          <Card strong icon={PenLine} small="212 words" title="About the music" />
          <Tip icon={Check}>Nothing was lost.</Tip>
        </App>,
        <App key="offline" title="No network" small="Keep writing" tabs={letters}>
          <Card icon={CloudOff} title="It is on this phone" text="We send it when you say so" />
          <Words text={['I like the song. I liked it less the ninth time.']} />
        </App>,
        <App key="sent" title="It is with us" small="Sent at 20:14" tabs={letters} on={1}>
          <Steps
            done={1}
            items={[
              ['Sent', 'We cleared it from this phone', '20:14'],
              ['Read', 'By a person, this week'],
              ['Answered', 'You get a letter back'],
            ]}
          />
        </App>,
      ],
    },
  },
  rightaway: {
    opening:
      'A tick should feel like a tick. The server can be as slow as it likes, as long as I am the one who waits.',
    facts: [
      ['Made for', 'A house with five people in it'],
      ['Answers in', 'The same moment you press'],
      ['If it fails', 'It goes back and tells you'],
      ['Never', 'Pretends'],
    ],
    desk: {
      title: 'Five people, one list',
      text: 'Everybody ticks at once. The list moves for you first, and for the others a moment later.',
      view: (
        <Desk
          name="Under One Roof"
          label="A shared list on a computer: seven jobs for five people, one still being saved"
          nav={['Today', 'This week', 'The house']}
          small="Saturday, five people"
          title="Three left"
          action="Add a job"
        >
          <Cols sizes="1.6fr 1fr">
            <Box title="The list">
              <Rows
                done={3}
                items={[
                  ['Water the plants', 'Lena', '09:10'],
                  ['Post the parcel', 'You', '09:32'],
                  ['Call the plumber', 'You, being saved', 'now'],
                  ['Mend the gate', 'Nobody yet'],
                  ['Buy a light bulb', 'Nobody yet'],
                ]}
              />
            </Box>
            <Box title="Who is here">
              <Rows
                icon={User}
                items={[
                  ['Lena', 'Upstairs'],
                  ['Paolo', 'At the shop'],
                  ['You', 'In the kitchen'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Ticked already',
          text: 'The server has not answered yet. You can go and call the plumber.',
          at: [0.45, 0.55],
        },
        {
          title: 'Nobody does it twice',
          text: 'The others see your tick a moment later, with your name on it.',
          at: [0.55, 0.38],
        },
        {
          title: 'One small word',
          text: 'It says “being saved” and nothing spins in the middle of the page.',
          at: [0.4, 0.6],
        },
      ],
    },
    phones: {
      title: 'In the shop, with one bar of signal',
      text: 'That is where a list is used. So that is where I tested it.',
      names: ['list', 'tunnel', 'undo', 'house'],
      views: [
        <App key="list" title="Three left" small="Saturday" tabs={house}>
          <Rows
            done={2}
            items={[
              ['Water the plants', 'Lena', '09:10'],
              ['Call the plumber', 'You', 'now'],
              ['Mend the gate', 'Nobody yet'],
              ['Buy a light bulb', 'Nobody yet'],
            ]}
          />
        </App>,
        <App key="tunnel" title="No signal" small="Two ticks are waiting" tabs={house}>
          <Card
            strong
            icon={CloudOff}
            title="Keep ticking"
            text="They are sent when you are back"
          />
          <Rows
            done={2}
            items={[
              ['Milk', 'Waiting'],
              ['Light bulb', 'Waiting'],
            ]}
          />
        </App>,
        <App key="undo" title="That one went back" small="Mend the gate" action="Try again">
          <Words text={['Paolo took it *a moment before you*. It is his now.']} />
        </App>,
        <App key="house" title="Five of us" small="Under one roof" tabs={house} on={1}>
          <Rows
            icon={User}
            items={[
              ['Lena', 'Three jobs done'],
              ['Paolo', 'Two jobs done'],
              ['You', 'Two jobs done'],
            ]}
          />
        </App>,
      ],
    },
  },
  swatch: {
    opening:
      'I once made a page so quiet that my own father could not read it. He told me it was lovely.',
    facts: [
      ['Made for', 'A small railway'],
      ['Looks at', 'Every pair of colours on a page'],
      ['Speaks', 'In sentences'],
      ['Tested', 'Outside, at noon'],
    ],
    desk: {
      title: 'The timetable, checked',
      text: 'Swatch reads a page and lists the pairs that are too close. The railway fixed the worst one first.',
      view: (
        <Desk
          name="Swatch"
          label="Swatch on a computer: five pairs of colours from a railway page, one of them too close"
          nav={['Pairs', 'Pages', 'The rules']}
          small="Five pairs on this page"
          title="One is too close"
          action="Fix it for me"
        >
          <Cols sizes="1.7fr 1fr">
            <Box title="Every pair">
              <Table
                on={0}
                head={['Where', 'Now', 'Needs']}
                rows={[
                  ['Platform note', '2.9', '4.5'],
                  ['Time', '12.4', '4.5'],
                  ['Destination', '9.8', '4.5'],
                  ['Small print', '4.7', '4.5'],
                  ['Button', '5.1', '4.5'],
                ]}
              />
            </Box>
            <Box title="In the sun" strong>
              <Big value="2.9" text="Nobody on platform nine could read it" />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Worst first',
          text: 'The pair that hurts the most people is at the top. You can stop after one.',
          at: [0.4, 0.42],
        },
        {
          title: 'What the number means',
          text: 'It says who cannot read it, and where. A number alone changes nothing.',
          at: [0.86, 0.5],
        },
        {
          title: 'The nearest good one',
          text: 'It moves the colour as little as it can, so the page still looks like yours.',
          at: [0.88, 0.18],
        },
      ],
    },
    phones: {
      title: 'The app it was made for',
      text: 'Held at arm’s length, at noon, by someone who is late.',
      names: ['board', 'train', 'sun', 'large'],
      views: [
        <App key="board" title="Leaving soon" small="Platform nine" tabs={trains}>
          <Rows
            on={0}
            icon={TrainFront}
            items={[
              ['Modena', 'Platform 9', '16:40'],
              ['Ferrara', 'Platform 3', '16:52'],
              ['Ravenna', 'Platform 1', '17:05'],
            ]}
          />
        </App>,
        <App key="train" title="16:40 to Modena" small="Other side today" action="Show my ticket">
          <Big value="9" text="Platform" />
          <Tip icon={TrainFront}>It leaves from the other side today.</Tip>
        </App>,
        <App key="sun" title="For bright days" small="How it looks" tabs={trains} on={2}>
          <Card strong icon={Sun} small="On" title="Darker words" text="Lighter page" />
          <Chips items={['Sun', 'Normal', 'Night']} />
        </App>,
        <App key="large" title="Larger words" small="How it looks" action="Keep this size">
          <Words large text={['The *16:40* leaves from platform nine.']} />
        </App>,
      ],
    },
  },
};
