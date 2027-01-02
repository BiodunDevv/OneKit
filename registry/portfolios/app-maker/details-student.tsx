import {
  Armchair,
  BookOpen,
  Check,
  Droplets,
  Layers,
  Leaf,
  MapIcon,
  Moon,
  Repeat,
  Sun,
  Trash2,
  User,
  Users,
  Wallet,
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
  Table,
  Tiles,
  Tip,
  Words,
} from '../shared/screens';

const seats: AppProps['tabs'] = [
  [Armchair, 'Seats'],
  [MapIcon, 'Floors'],
  [Moon, 'Exams'],
];
const cards: AppProps['tabs'] = [
  [Layers, 'Today'],
  [BookOpen, 'Packs'],
  [User, 'You'],
];
const flat: AppProps['tabs'] = [
  [Repeat, 'Turns'],
  [Wallet, 'Money'],
  [Users, 'Flat'],
];

export const details: Record<'third-floor' | 'forty-cards' | 'whose-turn', Detail> = {
  'third-floor': {
    opening:
      'In exam week I walked up to the third floor four times a day to look for a chair. So I counted the chairs.',
    facts: [
      ['My part', 'All of it'],
      ['Learned', 'Servers, and how they fail'],
      ['Since', 'Autumn 2025'],
      ['Helped by', 'Two patient librarians'],
    ],
    desk: {
      title: 'The librarian has a page too',
      text: 'I built the app for students. Then I found out that the person who needed it most was at the desk.',
      view: (
        <Desk
          name="Third Floor"
          label="The library's desk on a computer: how full each floor is through the day"
          nav={['Now', 'Floors', 'Closed tables', 'Exam week']}
          small="Monday, 14:10"
          title="38 seats are free"
          action="Close a table"
        >
          <Cols sizes="1.5fr 1fr">
            <Box title="People in the building">
              <Bars
                tall
                on={[6]}
                items={[
                  ['8', 14],
                  ['9', 32],
                  ['10', 58],
                  ['11', 74],
                  ['12', 52],
                  ['13', 66],
                  ['14', 88],
                  ['15', 94],
                  ['16', 80],
                  ['17', 48],
                ]}
              />
            </Box>
            <Box title="Floors">
              <Table
                head={['Floor', 'Free']}
                on={2}
                rows={[
                  ['First', '4'],
                  ['Second, groups', '9'],
                  ['Third, quiet', '25'],
                  ['Cellar', '0'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Real chairs',
          text: 'People scan a small code on the table. If they forget, the seat is free again after twenty minutes.',
          at: [0.82, 0.55],
        },
        {
          title: 'Three o’clock',
          text: 'The busiest hour, every day. They moved the cleaning because of this picture.',
          at: [0.55, 0.45],
        },
        {
          title: 'Nobody’s name',
          text: 'It knows that a seat is taken. It does not know by whom, and I am happy about that.',
          at: [0.4, 0.2],
        },
      ],
    },
    phones: {
      title: 'Opened on the stairs',
      text: 'With a bag, a coffee and eleven minutes until the next lecture.',
      views: [
        <App
          key="now"
          photo="photo-1696395050055-eb7a315bb1cb"
          title="38 free seats"
          small="Most are on the third floor"
          tabs={seats}
        >
          <Chips items={['Quiet', 'Window', 'Socket']} />
        </App>,
        <App key="pick" title="Third floor" small="Quiet" tabs={seats} on={1}>
          <Tiles
            columns={3}
            on={[1, 4, 8]}
            items={[
              ['A1', 'Taken'],
              ['A2', 'Free'],
              ['A3', 'Taken'],
              ['B1', 'Taken'],
              ['B2', 'Free'],
              ['B3', 'Lunch'],
              ['C1', 'Taken'],
              ['C2', 'Taken'],
              ['C3', 'Window'],
            ]}
          />
          <Tip icon={Sun}>C3 has sun until four.</Tip>
        </App>,
        <App key="mine" title="C3 is yours" small="Until you leave" action="I am leaving">
          <Dial part={0.34} value="42" text="minutes so far" />
          <Tip icon={Check}>Go and eat something. We will keep it for 20 minutes.</Tip>
        </App>,
        <App key="exam" title="Open all night" small="Exam week" tabs={seats} on={2}>
          <Bars
            on={[3]}
            items={[
              ['20', 90],
              ['22', 82],
              ['0', 60],
              ['2', 28],
              ['4', 12],
              ['6', 30],
            ]}
          />
          <Words text={['At two there are *many* seats. There is a reason.']} />
        </App>,
      ],
    },
  },
  'forty-cards': {
    opening:
      'I failed my first maths test with four hundred study cards in a drawer. The problem was not the cards.',
    facts: [
      ['My part', 'All of it, twice'],
      ['Learned', 'Storage, and humility'],
      ['Since', 'Spring 2025'],
      ['Helped by', 'Everybody in row six'],
    ],
    desk: {
      title: 'Write on a laptop, learn on a phone',
      text: 'Nobody types formulas with their thumbs. Packs are made here, and are on your phone before you stand up.',
      view: (
        <Desk
          name="Forty Cards"
          label="A page for making study cards on a computer: a pack and a card with its answer"
          address="fortycards.example"
          top
          nav={['Packs', 'Make', 'Shared with me']}
          small="Linear algebra"
          title="Card 12 of 31"
          action="Save the pack"
        >
          <Cols sizes="1fr 1.3fr">
            <Box title="In this pack">
              <Rows
                on={2}
                items={[
                  ['What is a basis?', 'Easy now'],
                  ['Rank and nullity', 'Comes back on Friday'],
                  ['When does an inverse exist?', 'Hard'],
                  ['Eigenvectors, in words', 'New'],
                ]}
              />
            </Box>
            <Box strong title="When does an inverse exist?">
              <Words
                large
                text={['When the *determinant* is not zero.', 'Nothing got squashed flat.']}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'In your own words',
          text: 'The best cards are a bit silly. “Nothing got squashed flat” got me through an exam.',
          at: [0.75, 0.6],
        },
        {
          title: 'Hard ones come back',
          text: 'Three days, then a week, then a month. I read two papers about it, and understood one.',
          at: [0.3, 0.55],
        },
        {
          title: 'A copy every night',
          text: 'I once broke everybody’s packs for six minutes. There are copies now.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'Forty a day, and then it stops',
      text: 'It ends on purpose. The next day you want to open it.',
      views: [
        <App key="card" title="Rank of a matrix?" small="Card 12 of 40" action="Turn it over">
          <Shot tall src="photo-1712762056200-50d8f803ba10" />
          <Chips items={['I know', 'Almost', 'No']} on={1} />
        </App>,
        <App key="today" title="28 to go" small="Today" tabs={cards}>
          <Dial part={0.3} value="12" text="of 40" />
          <Rows
            items={[
              ['Linear algebra', 'Hard ones first', '14'],
              ['Networks', 'Nearly done', '9'],
              ['English', 'For fun', '5'],
            ]}
          />
        </App>,
        <App key="done" title="That was forty" small="See you tomorrow" action="Close the app">
          <Big value="40" text="There is no button for more." />
        </App>,
        <App key="packs" title="Six packs" small="Packs" tabs={cards} on={1}>
          <Tiles
            columns={2}
            on={[0]}
            items={[
              ['Algebra', '31 cards'],
              ['Networks', '44 cards'],
              ['English', '120 cards'],
              ['From Huy', 'Mostly jokes'],
              ['Chemistry', 'Finished'],
              ['Capitals', '195 cards'],
            ]}
          />
        </App>,
      ],
    },
  },
  'whose-turn': {
    opening:
      'Four students, one sink. We had a paper list on the fridge, and someone kept moving their name.',
    facts: [
      ['My part', 'Code. We all did the dishes'],
      ['Learned', 'Time zones, and people'],
      ['Since', 'Spring 2025'],
      ['Helped by', 'Huy, An and Thảo'],
    ],
    desk: {
      title: 'The whole flat on the fridge',
      text: 'An old tablet sits where the paper list was. It shows today and nothing else, so that nobody can argue about March.',
      view: (
        <Desk
          name="Flat 7B"
          label="A shared flat's list on a large screen: who does what today, and shared costs"
          nav={['Today', 'This week', 'Money', 'Plants']}
          small="Sunday"
          title="Linh has the kitchen"
          action="I did it"
        >
          <Cols sizes="1fr 1fr 1fr">
            <Box title="Kitchen" strong>
              <Big value="Linh" text="Sink, table and floor" />
            </Box>
            <Box title="Bins">
              <Big value="Huy" text="Before seven tomorrow" />
            </Box>
            <Box title="Money">
              <Rows
                items={[
                  ['Rice', 'An paid', '$6'],
                  ['Soap', 'Thảo paid', '$3'],
                  ['You are even', 'Nearly', '$1'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Only today',
          text: 'My first version had a chart of who did the most. We voted, and I deleted it that evening.',
          at: [0.35, 0.5],
        },
        {
          title: 'One person is asked',
          text: 'A reminder for everyone is a reminder for no one. I learned that from a very full bin.',
          at: [0.6, 0.5],
        },
        {
          title: 'I did it',
          text: 'The button is as big as a hand. It makes a small sound, and the others can hear it.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'For when you are not in the kitchen',
      text: 'Which is exactly when you need a reminder.',
      views: [
        <App
          key="you"
          title="It is you"
          small="Kitchen, Sunday"
          action="I did it"
          second="Ask for a swap"
        >
          <Shot tall src="photo-1709891733205-094e35e1fd23" />
          <Tip icon={Droplets}>The pan with the egg is not yours. Huy knows.</Tip>
        </App>,
        <App key="swap" title="Swap with An?" small="She is free on Tuesday" action="Ask An">
          <Fields
            items={[
              ['You do', 'Her bins, Tuesday'],
              ['She does', 'The kitchen, today'],
            ]}
          />
          <Words text={['She has to *say yes*. I learned that one the hard way.']} />
        </App>,
        <App key="money" title="You owe $1" small="Money" tabs={flat} on={1}>
          <Rows
            items={[
              ['Rice', 'An', '$6'],
              ['Soap', 'Thảo', '$3'],
              ['Noodles, 3 am', 'You', '$4'],
            ]}
          />
          <Tip icon={Wallet}>Under two dollars we let it go.</Tip>
        </App>,
        <App key="flat" title="All quiet" small="Flat 7B" tabs={flat} on={2}>
          <Card strong icon={Leaf} title="The plant is alive" text="Watered by Thảo, again" />
          <Card icon={Trash2} title="Bins are out" text="Huy, before seven" />
        </App>,
      ],
    },
  },
};
