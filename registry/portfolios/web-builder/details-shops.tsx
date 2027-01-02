import {
  Bell,
  CalendarDays,
  Camera,
  Check,
  Flower2,
  Gift,
  Heart,
  MapPin,
  Package,
  ShoppingBag,
  Store,
  Truck,
} from 'lucide-react';
import type { Detail } from '../shared/detail';
import {
  App,
  type AppProps,
  Bars,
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

const pots: AppProps['tabs'] = [
  [Store, 'Shelf'],
  [Heart, 'Saved'],
  [ShoppingBag, 'Bag'],
];
const maker: AppProps['tabs'] = [
  [Package, 'To pack'],
  [Camera, 'New'],
  [Bell, 'Messages'],
];
const jars: AppProps['tabs'] = [
  [Store, 'Jars'],
  [CalendarDays, 'Seasons'],
  [Truck, 'On its way'],
];

export const details: Record<'two-kilns' | 'amber-row' | 'same-day', Detail> = {
  'two-kilns': {
    opening:
      'Every mug is different, and every shop on the internet wants them to be the same. So we threw out the word “quantity”.',
    facts: [
      ['My part', 'Design, code and the first photos'],
      ['For', 'Two potters and one dog'],
      ['Took', 'Seven weeks'],
      ['They can', 'Run it without me'],
    ],
    desk: {
      title: 'A shelf, not a catalogue',
      text: 'You buy this mug, the one in the picture. When it is gone there is a gap, and people love the gap.',
      view: (
        <Desk
          name="Two Kilns"
          label="A pottery shop on a computer: a shelf of mugs and three pieces that are free"
          address="twokilns.example"
          top
          nav={['The shelf', 'Opening day', 'The potters']}
          small="Fired on Saturday"
          title="Eighteen mugs, eleven left"
          action="Bag 1"
        >
          <Cols sizes="1.6fr 1fr">
            <Shot tall src="photo-1563696629964-8c3ce077cf3e" />
            <Box title="Second row">
              <Rows
                on={1}
                items={[
                  ['Number 7', 'Small crack, still good', '$18'],
                  ['Number 9', 'Holds a lot of tea', '$34'],
                  ['Number 10', 'Gone to Gondar', 'Sold'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'One photo, eighteen mugs',
          text: 'You press a mug on the shelf itself. The potters take one picture, not eighteen.',
          at: [0.35, 0.6],
        },
        {
          title: 'It says what is wrong',
          text: 'The mug with a crack costs less and sells first. I did not expect that.',
          at: [0.82, 0.48],
        },
        {
          title: 'Sold, but still there',
          text: 'You can see where each one went. It is a nicer number than “out of stock”.',
          at: [0.82, 0.68],
        },
      ],
    },
    phones: {
      title: 'Bought on the sofa, packed on the floor',
      text: 'The same shop has two sides, and the potters only ever see theirs on a phone.',
      views: [
        <App
          key="mug"
          photo="photo-1572003414077-38770ebec0a4"
          title="Number 9"
          small="Holds a lot of tea"
          action="Take it home, $34"
        >
          <Chips items={['By hand', 'One of one']} />
        </App>,
        <App key="shelf" title="The shelf" small="Eleven left" tabs={pots}>
          <Shot tall src="photo-1544443830-22675fff7986" />
          <Words text={['Press a mug to *pick it up*.']} />
        </App>,
        <App key="pack" title="Three to pack" small="Good morning, Marta" tabs={maker}>
          <Steps
            done={1}
            items={[
              ['Number 10', 'To Gondar', 'Packed'],
              ['Number 3', 'A gift, no price', 'Now'],
              ['Number 15', 'Will be collected', 'Fri'],
            ]}
          />
        </App>,
        <App key="new" title="New shelf" small="One photo is enough" action="Open on Saturday">
          <Shot tall src="photo-1780416190350-3f213c8a42da" />
          <Fields
            items={[
              ['We found', '14 mugs'],
              ['Price', 'The same as last time'],
            ]}
          />
        </App>,
      ],
    },
  },
  'amber-row': {
    opening:
      'The bees make three kinds of honey a year. The shop was showing all of them in January, when there was none.',
    facts: [
      ['My part', 'The shop and the labels'],
      ['For', 'A family with ninety hives'],
      ['Took', 'Two months'],
      ['They can', 'Change a price by text message'],
    ],
    desk: {
      title: 'The shop knows what month it is',
      text: 'It opens with what is in the jars now. You can wait for the rest, and people do.',
      view: (
        <Desk
          name="Amber Row"
          label="A honey shop on a computer: a jar in warm light and which honey comes in which month"
          nav={['Jars', 'Seasons', 'The hives', 'Letters']}
          small="January"
          title="Forest honey, and nothing else"
          action="Two jars, $22"
        >
          <Cols sizes="1.2fr 1.3fr">
            <Shot tall src="photo-1605880980331-20a711b27338" />
            <Box title="What the bees are doing">
              <Bars
                tall
                on={[0]}
                items={[
                  ['Jan', 70],
                  ['Mar', 12],
                  ['May', 48],
                  ['Jul', 96],
                  ['Sep', 64],
                  ['Nov', 30],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'One jar',
          text: 'With one thing to buy, the page could be quiet. They sold more of it, not less.',
          at: [0.3, 0.6],
        },
        {
          title: 'A year of honey',
          text: 'The bars come from their notebook. It goes back to 1988, with coffee on it.',
          at: [0.8, 0.55],
        },
        {
          title: 'The price is the price',
          text: 'Posting is already in it. Nobody gets a surprise on the last page.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'From the hive to the kitchen',
      text: 'The last screen is a photo of your jar on the kitchen table, before it leaves.',
      views: [
        <App
          key="jar"
          photo="photo-1717144698901-f41f06c7c6a2"
          title="Forest honey"
          small="Dark, a little like tea"
          action="Two jars, $22"
        >
          <Chips items={['One', 'Two', 'Six']} on={1} />
        </App>,
        <App key="year" title="Spring is coming" small="Seasons" tabs={jars} on={1}>
          <Rows
            icon={CalendarDays}
            on={0}
            items={[
              ['Forest', 'In the jars now', 'Jan'],
              ['Acacia', 'Light, for bread', 'May'],
              ['Lime tree', 'The good one', 'Jul'],
            ]}
          />
        </App>,
        <App key="wait" title="Tell me in July" small="Lime tree" action="Keep two jars for me">
          <Shot tall src="photo-1647427062468-74ff21e8934f" />
          <Words text={['We write to you *once*. Then you decide.']} />
        </App>,
        <App key="way" title="It left this morning" small="On its way" tabs={jars} on={2}>
          <Route pin="Your jars" tall />
          <Tip icon={Truck}>It fits through a letter box. We measured many.</Tip>
        </App>,
      ],
    },
  },
  'same-day': {
    opening:
      'You cannot put a flower in a warehouse. The whole shop changes every morning at five, and the website did not.',
    facts: [
      ['My part', 'The shop and the order board'],
      ['For', 'A florist on a busy corner'],
      ['Took', 'Five weeks'],
      ['They can', 'Close it when the flowers run out'],
    ],
    desk: {
      title: 'Today’s bucket is the shop',
      text: 'The florist writes what came from the market. The page builds three bunches from it, and stops when it is empty.',
      view: (
        <Desk
          name="Corner"
          label="A florist's order board on a computer: who gets flowers today and when"
          nav={['Today', 'The market', 'Cards', 'Money']}
          small="Friday, 08:15"
          title="Nine bunches before lunch"
          action="Add from the market"
        >
          <Cols sizes="1.6fr 1fr">
            <Box title="Going out">
              <Table
                head={['For', 'What', 'The card says', 'By']}
                on={1}
                rows={[
                  ['Hirut', 'Large, no lilies', '“Sorry.”', '10:00'],
                  ['The bank', 'Small, every week', 'Nothing', '10:30'],
                  ['Dawit', 'Medium', '“I said yes!”', '11:00'],
                  ['Table 4', 'Six small ones', '“Eat, please”', '12:00'],
                ]}
              />
            </Box>
            <Box title="In the buckets" strong>
              <Rows
                items={[
                  ['Roses', 'Red, and a bit tired', '40'],
                  ['Eucalyptus', 'Plenty', '60'],
                  ['Ranunculus', 'Be quick', '12'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'The card matters most',
          text: 'So it has the widest place on the board. The florist reads each one out loud.',
          at: [0.48, 0.45],
        },
        {
          title: 'Forty tired roses',
          text: 'It is fine to write that. The page then offers them for less, and they are gone by ten.',
          at: [0.85, 0.45],
        },
        {
          title: 'It can run out',
          text: 'At zero, the shop closes until tomorrow. She goes home earlier now.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'Flowers in four taps, with a shaky hand',
      text: 'People order flowers when something has happened. So it is short, and it never says “oops”.',
      views: [
        <App
          key="today"
          photo="photo-1643034527001-5ca295bb7a1d"
          title="This morning’s"
          small="Until we run out"
          action="Medium, $28"
        >
          <Chips items={['Small', 'Medium', 'Large']} on={1} />
        </App>,
        <App key="card" title="What should it say?" small="The card" action="That is right">
          <Card title="I said yes!" small="By hand, blue ink" icon={Gift} />
          <Talk
            items={[
              ['them', 'Shall we add a name?'],
              ['me', 'No. They will know.'],
            ]}
          />
        </App>,
        <App key="when" title="Before eleven" small="Today" action="Send them">
          <Tiles
            columns={2}
            on={[0]}
            items={[
              ['10 to 11', 'Three places'],
              ['11 to 12', 'Full'],
              ['12 to 2', 'Many places'],
              ['I will come', 'They wait in water'],
            ]}
          />
          <Tip icon={MapPin}>With Yonas, on the yellow bike.</Tip>
        </App>,
        <App key="there" title="They are smiling" small="11:04" action="Thank Yonas">
          <Card strong icon={Check} title="At the door" text="Dawit took them himself" />
          <Tip icon={Flower2}>Cut the ends, and change the water on Sunday.</Tip>
        </App>,
      ],
    },
  },
};
