import {
  Armchair,
  CalendarDays,
  Check,
  Clock,
  Coffee,
  Home,
  Lamp,
  MessageSquare,
  Sofa,
  Sun,
  Truck,
  Users,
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
  Rows,
  Shot,
  Steps,
  Table,
  Talk,
  Tiles,
  Tip,
  Week,
  Words,
} from '../shared/screens';

const flat: AppProps['tabs'] = [
  [Home, 'Rooms'],
  [Sun, 'Light'],
  [Truck, 'Coming'],
];
const cafe: AppProps['tabs'] = [
  [Armchair, 'Tonight'],
  [CalendarDays, 'Week'],
  [Coffee, 'Kitchen'],
];
const wait: AppProps['tabs'] = [
  [Clock, 'My turn'],
  [Sofa, 'Where to sit'],
  [MessageSquare, 'Ask'],
];

export const details: Record<'north-flat' | 'twelve-chairs' | 'soft-corner', Detail> = {
  'north-flat': {
    opening:
      'The flat gets forty minutes of sun a day. So we found out which forty, and put the breakfast table there.',
    facts: [
      ['My part', 'Everything inside the walls'],
      ['With', 'A joiner and a painter'],
      ['Took', 'Five months'],
      ['Kept', 'The old doors, all nine'],
    ],
    desk: {
      title: 'The whole flat on one page',
      text: 'Each client gets a page for their home. It shows what is decided, what is on a van and where the sun is.',
      view: (
        <Desk
          name="North Flat"
          label="A page about a flat on a computer: a sunlit dining room, and how much sun each room gets"
          address="rooms.example/north-flat"
          top
          nav={['Rooms', 'Light', 'Coming', 'Costs']}
          small="Week 14 of 20"
          title="The sun is in the kitchen"
          action="Ask Noé"
        >
          <Cols sizes="1.5fr 1fr">
            <Shot tall src="photo-1771596378772-858323ca698f" />
            <Box title="Sun today, in minutes">
              <Bars
                tall
                on={[1]}
                items={[
                  ['Hall', 4],
                  ['Kitchen', 96],
                  ['Living', 54],
                  ['Bed', 30],
                  ['Bath', 4],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'A photo from that morning',
          text: 'I take one each time I visit, from the same spot. By the end it is a small film of a room.',
          at: [0.35, 0.6],
        },
        {
          title: 'Minutes, not opinions',
          text: 'I left five cheap sensors on the floor for a week. They settled the argument about the table.',
          at: [0.85, 0.55],
        },
        {
          title: 'One question, one button',
          text: 'It goes to my phone. Clients used to save up their worries for the meeting.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'Your home, while you wait for it',
      text: 'Most of a renovation is waiting. These screens say what for.',
      views: [
        <App
          key="rooms"
          photo="photo-1796225442402-f05ba4970834"
          title="The living room"
          small="Painted on Tuesday"
          tabs={flat}
        >
          <Tip icon={Lamp}>The lamp comes on Friday. Do not judge it before then.</Tip>
        </App>,
        <App key="light" title="40 minutes" small="Sun in the kitchen" tabs={flat} on={1}>
          <Bars
            on={[2, 3]}
            items={[
              ['7', 6],
              ['8', 40],
              ['9', 96],
              ['10', 70],
              ['11', 12],
              ['12', 4],
            ]}
          />
          <Words text={['Breakfast is at *nine* in this flat. We built it that way.']} />
        </App>,
        <App key="coming" title="Two things" small="On a van" tabs={flat} on={2}>
          <Steps
            done={2}
            items={[
              ['The oak table', 'Made by Hugo', 'Mon'],
              ['Nine old doors', 'Sanded, not painted', 'Tue'],
              ['The long lamp', 'From Lyon', 'Fri'],
              ['You', 'With your boxes', '2 June'],
            ]}
          />
        </App>,
        <App key="pick" title="Which one?" small="Kitchen wall" action="The second one">
          <Shot tall src="photo-1717078279029-42eb0a3e8dd7" />
          <Chips items={['Chalk', 'Straw', 'Clay']} on={1} />
        </App>,
      ],
    },
  },
  'twelve-chairs': {
    opening:
      'The owner wanted thirty seats. I asked who would carry thirty plates. We drew twelve.',
    facts: [
      ['My part', 'Room, lights and the menu board'],
      ['With', 'One cook, one carpenter'],
      ['Took', 'Ten weeks'],
      ['Kept', 'The smell of the old bakery'],
    ],
    desk: {
      title: 'A plan the cook can move',
      text: 'The room changes every night. So the plan is not a drawing on my computer, it is a page on theirs.',
      view: (
        <Desk
          name="Douze"
          label="Tonight's room on a computer: twelve chairs, and who sits where"
          nav={['Tonight', 'The week', 'The room', 'Kitchen']}
          small="Thursday"
          title="Eleven of twelve"
          action="Open at seven"
        >
          <Cols sizes="1.5fr 1fr">
            <Box title="The long table">
              <Tiles
                tall
                columns={4}
                on={[0, 1, 4, 5, 6, 7]}
                items={[
                  ['1', 'Léa'],
                  ['2', 'Léa'],
                  ['3', 'Sam'],
                  ['4', 'Free'],
                  ['5', 'Birthday'],
                  ['6', 'Birthday'],
                  ['7', 'Birthday'],
                  ['8', 'Birthday'],
                  ['9', 'Omar'],
                  ['10', 'Omar'],
                  ['11', 'Window'],
                  ['12', 'Window'],
                ]}
              />
            </Box>
            <Box title="The lights">
              <Rows
                icon={Lamp}
                on={1}
                items={[
                  ['People arrive', 'Bright by the door', '19:00'],
                  ['People eat', 'Low, over the table', '19:30'],
                  ['People stay', 'Only the candles', '22:00'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Chairs, not covers',
          text: 'The cook knows every chair by number. I painted the numbers underneath, where only children find them.',
          at: [0.35, 0.55],
        },
        {
          title: 'Three kinds of evening',
          text: 'The lights change twice. Nobody notices, but everyone stays for coffee.',
          at: [0.85, 0.5],
        },
        {
          title: 'It opens when it is ready',
          text: 'The sign outside turns on with this button, and not before.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'For a guest, and for a cook with wet hands',
      text: 'Both use the same twelve chairs.',
      views: [
        <App key="table" title="Two chairs left" small="Thursday at Douze" action="Take the window">
          <Tiles
            columns={2}
            on={[0]}
            items={[
              ['11 and 12', 'By the window'],
              ['4', 'Beside Sam'],
            ]}
          />
          <Words text={['It is one long table. You will meet *somebody*.']} />
        </App>,
        <App key="menu" title="Tonight" small="One menu, four plates" tabs={cafe}>
          <Rows
            items={[
              ['Leeks', 'Burnt, then sweet'],
              ['Trout', 'From the next valley'],
              ['Cheese', 'Ask the cook'],
              ['Plum tart', 'Until it is gone'],
            ]}
          />
        </App>,
        <App key="lights" title="Low" small="The lights" tabs={cafe} on={2}>
          <Tiles
            columns={1}
            on={[1]}
            items={[
              ['Bright', 'People arrive'],
              ['Low', 'People eat'],
              ['Candles', 'People stay'],
            ]}
          />
        </App>,
        <App key="week" title="Four nights" small="This week" tabs={cafe} on={1}>
          <Rows
            done={2}
            items={[
              ['Wednesday', 'Full', '12'],
              ['Thursday', 'One chair', '11'],
              ['Friday', 'Full', '12'],
              ['Saturday', 'Three chairs', '9'],
            ]}
          />
        </App>,
      ],
    },
  },
  'soft-corner': {
    opening:
      'Nobody reads the posters in a waiting room. They look at the door. So I started with the door.',
    facts: [
      ['My part', 'The room and its signs'],
      ['With', 'A clinic for children'],
      ['Took', 'One summer'],
      ['Kept', 'The fish tank, after a vote'],
    ],
    desk: {
      title: 'The desk can see who has waited',
      text: 'The room got four kinds of corner. This page tells the desk which corner is full and who could use a kind word.',
      view: (
        <Desk
          name="Little Harbour"
          label="The clinic's desk on a computer: four corners of the waiting room and how full they are"
          nav={['The room', 'Today', 'Messages']}
          small="Monday, 09:35"
          title="It is calm"
          action="Call Mina in"
        >
          <Cols sizes="1.2fr 1.5fr">
            <Box title="Four corners">
              <Table
                head={['Corner', 'People', 'Free']}
                on={1}
                rows={[
                  ['By the fish', '3', '1'],
                  ['The cave', '2', '0'],
                  ['Window seats', '1', '4'],
                  ['Standing', '0', '2'],
                ]}
              />
            </Box>
            <Week
              days={['Mon', 'Tue', 'Wed', 'Thu']}
              items={[
                [0, 0, 2, 'Mina, 09:40', true],
                [0, 3, 2, 'Joris, 10:20'],
                [1, 1, 3, 'Jabs, all morning'],
                [2, 0, 2, 'Nour'],
                [2, 4, 2, 'Twins'],
                [3, 2, 3, 'Eye tests'],
              ]}
            />
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'The cave is always full',
          text: 'A low roof, a cushion and no view of the door. It cost the least, and we should have built two.',
          at: [0.3, 0.5],
        },
        {
          title: 'Names, never numbers',
          text: 'A screen that says “Mina” is much less frightening than one that says 47.',
          at: [0.55, 0.42],
        },
        {
          title: 'Nothing beeps',
          text: 'We took out four machines that made noise. The desk walks over and says it.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'For parents with one free hand',
      text: 'You can wait outside now. Many people do.',
      views: [
        <App key="turn" title="Ten minutes" small="Mina is next but one" tabs={wait}>
          <Tip icon={Sun}>There is a bench outside. We will write when it is time.</Tip>
          <Fields
            items={[
              ['You see', 'Dr Faure, the blue door'],
              ['She has', 'A rabbit called Ten'],
            ]}
          />
        </App>,
        <App key="seat" title="Where to sit" small="Right now" tabs={wait} on={1}>
          <Tiles
            columns={1}
            on={[2]}
            items={[
              ['By the fish', 'One place'],
              ['The cave', 'Full of cousins'],
              ['Window seats', 'Four places'],
              ['Outside', 'Always'],
            ]}
          />
        </App>,
        <App key="ask" title="Ask the desk" small="Hélène is there until one" tabs={wait} on={2}>
          <Talk
            items={[
              ['me', 'She is scared of the scales.'],
              ['them', 'We have a wooden one. It looks like a boat.'],
              ['me', 'Perfect.'],
            ]}
          />
        </App>,
        <App
          key="done"
          title="Well done, Mina"
          small="See you in six months"
          action="Put it in the calendar"
        >
          <Card strong icon={Check} title="All fine" text="And 4 cm taller" />
          <Tip icon={Users}>Ten the rabbit says goodbye.</Tip>
        </App>,
      ],
    },
  },
};
