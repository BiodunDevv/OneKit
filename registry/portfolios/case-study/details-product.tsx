import {
  Bike,
  CalendarDays,
  Check,
  Clock,
  CreditCard,
  Home,
  Leaf,
  Map as MapIcon,
  MapPin,
  Phone,
  Ticket,
  Truck,
  User,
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
  Cols,
  Desk,
  Dial,
  Fields,
  Route,
  Rows,
  Steps,
  Table,
  Tiles,
  Tip,
  Words,
} from '../shared/screens';

const bikes: AppProps['tabs'] = [
  [MapIcon, 'Map'],
  [Bike, 'My ride'],
  [Wrench, 'Broken?'],
  [User, 'You'],
];
const farm: AppProps['tabs'] = [
  [Leaf, 'Order'],
  [Truck, 'On the way'],
  [Phone, 'Call'],
];
const seats: AppProps['tabs'] = [
  [CalendarDays, 'Tonight'],
  [Ticket, 'Tickets'],
  [Home, 'The house'],
];

export const details: Record<'two-apps' | 'long-list' | 'one-evening', Detail> = {
  'two-apps': {
    opening:
      'One app to ride and one app to pay. Everybody had an opinion about the second one. Nobody could say why it existed.',
    facts: [
      ['The question', 'Why are there two?'],
      ['The first yes', 'From the repair shop'],
      ['Left out', 'Points, badges, a news page'],
      ['Decided by', 'A map with pins in it'],
    ],
    desk: {
      title: 'The room where bikes get found',
      text: 'The repair shop had its own list. Once riders and mechanics used the same map, the second app had nothing left to do.',
      view: (
        <Desk
          name="Rueda"
          label="The bike company's map on a computer, with the stations that need bikes this morning"
          nav={['The city', 'Bikes', 'Repairs', 'Riders']}
          small="Tuesday, 07:10"
          title="Three places need bikes"
          action="Send the van"
        >
          <Cols sizes="1.6fr 1fr">
            <Route way={1} pin="The van" tall />
            <Box title="Empty soon">
              <Rows
                icon={MapPin}
                on={0}
                items={[
                  ['Parque 93', '2 bikes left', '07:25'],
                  ['Calle 26', '4 bikes left', '07:40'],
                  ['La Candelaria', '5 bikes left', '08:00'],
                ]}
              />
              <Tip icon={Wrench}>Nine bikes came back from repair last night.</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'One map for everyone',
          text: 'The rider, the mechanic and the van look at the same pins. That was the whole idea.',
          at: [0.45, 0.55],
        },
        {
          title: 'Empty soon, not empty',
          text: 'The old list told them when a place was empty. By then the riders had walked away.',
          at: [0.85, 0.5],
        },
        {
          title: 'The van decides',
          text: 'We did not build a planner. The driver has done this for years and is faster.',
          at: [0.88, 0.2],
        },
      ],
    },
    phones: {
      title: 'One app, and less of it',
      text: 'We put the two side by side and crossed out every screen that was in both. These stayed.',
      views: [
        <App key="map" title="6 bikes here" small="Parque 93" tabs={bikes} action="Take one">
          <Route way={0} pin="You" />
          <Rows
            icon={Bike}
            items={[
              ['Bike 2041', 'Front row'],
              ['Bike 1187', 'Front row'],
            ]}
          />
        </App>,
        <App key="ride" title="11 minutes" small="Riding" tabs={bikes} on={1}>
          <Dial part={0.37} value="19" text="minutes left for free" />
          <Tip icon={MapPin}>Calle 72 has room for your bike.</Tip>
        </App>,
        <App key="broken" title="What is wrong?" small="Bike 1187" tabs={bikes} on={2}>
          <Tiles
            columns={2}
            on={[1]}
            items={[
              ['The brakes'],
              ['A tyre'],
              ['The chain'],
              ['The seat'],
              ['The lock'],
              ['Something else'],
            ]}
          />
        </App>,
        <App key="pay" title="$4,200" small="This week" tabs={bikes} on={3}>
          <Rows
            icon={CreditCard}
            items={[
              ['Tuesday', '34 minutes', '$2,100'],
              ['Thursday', '41 minutes', '$2,100'],
              ['Saturday', '22 minutes', 'Free'],
            ]}
          />
        </App>,
      ],
    },
  },
  'long-list': {
    opening:
      'The list had everything anyone had ever asked for. That is why nobody could find the thing everyone needed.',
    facts: [
      ['The question', 'What if we delete it?'],
      ['The first yes', 'From the newest developer'],
      ['Left out', 'Almost everything'],
      ['Decided by', 'Who still asked'],
    ],
    desk: {
      title: 'Ordering seed without a phone call',
      text: 'The one thing that came back every single week: farmers wanted to order what they ordered last year.',
      view: (
        <Desk
          name="Campo"
          label="A farm shop on a computer: last year's order, ready to be sent again"
          address="campo.example"
          top
          nav={['Order', 'On the way', 'Past years']}
          small="Finca El Roble, 12 hectares"
          title="The same as last March?"
          action="Order it again"
        >
          <Cols sizes="1.6fr 1fr">
            <Box title="Last March">
              <Table
                head={['What', 'Sacks', 'Then', 'Now']}
                on={1}
                rows={[
                  ['Maize seed', '14', '$92', '$95'],
                  ['Bean seed', '6', '$71', '$88'],
                  ['Lime', '20', '$18', '$18'],
                  ['Compost', '30', '$11', '$12'],
                ]}
              />
            </Box>
            <Box title="Comes on">
              <Big value="Thu" text="14 March, before noon" />
              <Tip icon={Truck}>Same driver as last time, Don Hernán.</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Start from last year',
          text: 'Nobody on a farm starts with an empty basket. The land did not move.',
          at: [0.3, 0.2],
        },
        {
          title: 'Say what changed',
          text: 'Beans cost more. We show it before they ask, in the row where it matters.',
          at: [0.4, 0.52],
        },
        {
          title: 'The driver has a name',
          text: 'The most common phone call was “is it Hernán?”. Now it says so.',
          at: [0.85, 0.75],
        },
      ],
    },
    phones: {
      title: 'Ordered from the tractor',
      text: 'Big letters, few screens, and it works with one bar of signal.',
      views: [
        <App
          key="again"
          title="Same as last March?"
          small="Finca El Roble"
          action="Yes, order it"
          second="Change something"
        >
          <Rows
            icon={Leaf}
            items={[
              ['Maize seed', '14 sacks', '$95'],
              ['Bean seed', '6 sacks', '$88'],
              ['Lime', '20 sacks', '$18'],
            ]}
          />
        </App>,
        <App key="change" title="Bean seed" small="It was 6 sacks" back="Order" action="Keep 4">
          <Tiles columns={3} on={[1]} items={[['2'], ['4'], ['6'], ['8'], ['10'], ['12']]} />
          <Words text={['Beans cost more this year, *$88* a sack.']} />
        </App>,
        <App key="way" title="On the way" small="Thursday, before noon" tabs={farm} on={1}>
          <Route way={2} pin="Don Hernán" />
          <Steps
            done={2}
            items={[
              ['Packed', 'In Tunja', '05:40'],
              ['On the road', 'Two farms before you', '08:15'],
              ['At your gate', 'About 11:00'],
            ]}
          />
        </App>,
        <App key="call" title="Rather talk?" small="Until six" tabs={farm} on={2}>
          <Card strong icon={Phone} title="Call Nubia" text="She has your order open" />
          <Tip icon={Clock}>Most people are on the phone for two minutes.</Tip>
        </App>,
      ],
    },
  },
  'one-evening': {
    opening:
      'The plan was to launch everything in May. We launched one play, on one Tuesday, with a person standing at the door.',
    facts: [
      ['The question', 'What is the smallest true launch?'],
      ['The first yes', 'From the box office'],
      ['Left out', 'The season, the members, the map'],
      ['Decided by', 'One rainy Tuesday'],
    ],
    desk: {
      title: 'What the box office sees at seven',
      text: 'We built the evening first and the season later. If the door works, the rest is only more of it.',
      view: (
        <Desk
          name="Teatro Ocaso"
          label="The box office on a computer: who has arrived, hour by hour, and two things to sort out"
          nav={['Tonight', 'Seats', 'Money', 'Help']}
          small="Tuesday, 19:10"
          title="Doors are open"
          action="Let them in"
        >
          <Cols sizes="1.4fr 1fr">
            <Box title="Coming in">
              <Bars
                tall
                on={[3]}
                items={[
                  ['18:45', 12],
                  ['18:55', 26],
                  ['19:05', 58],
                  ['19:10', 92],
                  ['19:20', 40],
                  ['19:30', 10],
                ]}
              />
            </Box>
            <Box title="Needs a person">
              <Rows
                icon={User}
                on={0}
                items={[
                  ['Seat C12', 'Sold twice, give C14', 'now'],
                  ['Two wheelchairs', 'Use the side door', '19:20'],
                ]}
              />
              <Tip icon={Check}>Everyone else got in by themselves.</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'The busy ten minutes',
          text: 'Everybody comes at ten past seven. We built for that bar, and the others were easy.',
          at: [0.45, 0.55],
        },
        {
          title: 'It will go wrong',
          text: 'We planned who stands where when a seat is sold twice. It was, and Gloria had C14 in her hand.',
          at: [0.85, 0.42],
        },
        {
          title: 'One play on the menu',
          text: 'The season came three weeks later, when we knew the door.',
          at: [0.1, 0.3],
        },
      ],
    },
    phones: {
      title: 'From the poster to the seat',
      text: 'The first launch had four screens. It still has five.',
      views: [
        <App
          key="play"
          title="The Last Lighthouse"
          small="Tonight, 19:30"
          tabs={seats}
          action="Two seats, $60"
        >
          <Words large text={['A keeper, a storm and a radio that answers back.']} />
          <Fields
            items={[
              ['How long', '80 minutes, no break'],
              ['Good for', 'Anyone over ten'],
            ]}
          />
        </App>,
        <App key="seat" title="Where?" small="Tap two together" action="C14 and C15">
          <Tiles
            columns={4}
            on={[9, 10]}
            items={[
              ['A12'],
              ['A13'],
              ['A14'],
              ['A15'],
              ['B12'],
              ['B13'],
              ['B14'],
              ['B15'],
              ['C13'],
              ['C14'],
              ['C15'],
              ['C16'],
            ]}
          />
        </App>,
        <App key="ticket" title="C14 and C15" small="Show this at the door" tabs={seats} on={1}>
          <Card
            strong
            icon={Ticket}
            small="19:30"
            title="The Last Lighthouse"
            text="Main door, left stairs"
          />
          <Tip icon={Check}>Works without signal. The lobby has none.</Tip>
        </App>,
        <App key="after" title="Did you like it?" small="21:05" action="Yes" second="Not for me">
          <Words
            text={[
              'That is the only question. If you want to say more, *Gloria reads everything*.',
            ]}
          />
        </App>,
      ],
    },
  },
};
