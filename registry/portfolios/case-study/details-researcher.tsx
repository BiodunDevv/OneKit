import {
  Ear,
  FileText,
  Hand,
  Home,
  ListChecks,
  MessageSquare,
  Moon,
  ScanLine,
  ShoppingBasket,
  Sun,
  User,
  Users,
  Volume2,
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
  Talk,
  Tiles,
  Tip,
  Words,
} from '../shared/screens';

const ward: AppProps['tabs'] = [
  [Moon, 'Tonight'],
  [Users, 'Beds'],
  [Hand, 'Handed over'],
];
const market: AppProps['tabs'] = [
  [ListChecks, 'My list'],
  [ShoppingBasket, 'Market'],
  [User, 'You'],
];
const post: AppProps['tabs'] = [
  [FileText, 'Letters'],
  [MessageSquare, 'Ask'],
  [Home, 'Address'],
];

export const details: Record<'night-shift' | 'full-basket' | 'borrowed-words', Detail> = {
  'night-shift': {
    opening:
      'I asked how the handover went. They said fine. Then I saw what was written on the backs of their hands.',
    facts: [
      ['Where I stood', 'By the sink, out of the way'],
      ['When', 'Ten in the evening until six'],
      ['Who I followed', 'Nine nurses and a porter'],
      ['What I asked', 'Almost nothing'],
    ],
    desk: {
      title: 'The wall everyone walks past',
      text: 'Nobody had a free hand, so the handover moved to a screen on the wall. It can be read from the door.',
      view: (
        <Desk
          name="Ward 6"
          label="A ward screen: four beds that need something tonight, and who has each one"
          nav={['Tonight', 'All beds', 'Handed over']}
          small="Wednesday, 22:10"
          title="Four beds need you"
          action="Start the shift"
        >
          <Cols sizes="1.7fr 1fr">
            <Box title="Tonight">
              <Table
                head={['Bed', 'Needs', 'When', 'Who']}
                on={0}
                rows={[
                  ['Bed 4', 'Drip', '23:00', 'Ola'],
                  ['Bed 9', 'Turn over', '23:30', 'Ola'],
                  ['Bed 2', 'Call family', '06:30', 'Piotr'],
                  ['Bed 11', 'Water only', 'All night', 'Piotr'],
                ]}
              />
            </Box>
            <Box title="Said out loud" strong>
              <Words large text={['Bed 4 is scared of the dark. Leave the small light on.']} />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Four beds, not twenty',
          text: 'The old sheet listed everyone. The nurses only ever wrote four on their hands, so the wall shows four.',
          at: [0.45, 0.5],
        },
        {
          title: 'Room for a sentence',
          text: 'The most useful thing anyone said that night had no box on the form. Now it has the biggest one.',
          at: [0.85, 0.5],
        },
        {
          title: 'Read from the door',
          text: 'I stood where they stand, and made the letters bigger until I could read them too.',
          at: [0.4, 0.2],
        },
      ],
    },
    phones: {
      title: 'The same night, in a pocket',
      text: 'For the corridor, the lift and the stairs. Each screen does one thing, for a thumb in a glove.',
      views: [
        <App key="tonight" title="Four beds" small="Wednesday night" tabs={ward}>
          <Rows
            icon={Moon}
            on={0}
            items={[
              ['Bed 4', 'Drip', '23:00'],
              ['Bed 9', 'Turn over', '23:30'],
              ['Bed 2', 'Call family', '06:30'],
              ['Bed 11', 'Water only', 'All night'],
            ]}
          />
        </App>,
        <App
          key="bed"
          title="Bed 4"
          small="Drip at 23:00"
          back="Tonight"
          action="Done"
          second="Not yet"
        >
          <Card strong title="Scared of the dark" text="Leave the small light on" />
          <Fields
            items={[
              ['Last drip', '19:00, by Ewa'],
              ['Next one', '23:00, by you'],
            ]}
          />
        </App>,
        <App key="say" title="Say it" small="Bed 9" action="Keep it">
          <Words large text={['She asks for her sister at night. *The sister is called Hania.*']} />
          <Tip icon={Ear}>Hold the phone down and talk. It writes.</Tip>
        </App>,
        <App key="over" title="Hand it over" small="05:50" action="Good morning" tabs={ward} on={2}>
          <Steps
            done={3}
            items={[
              ['Bed 4', 'Slept from two', '23:04'],
              ['Bed 9', 'Turned twice', '03:30'],
              ['Bed 11', 'Water only', '05:00'],
              ['Bed 2', 'Day shift will call', '06:30'],
            ]}
          />
        </App>,
      ],
    },
  },
  'full-basket': {
    opening:
      'The report called them lost customers. I phoned some of them. They were not lost, they were counting.',
    facts: [
      ['Where I sat', 'At nine kitchen tables'],
      ['When', 'Thursday evenings'],
      ['Who I met', 'People who shop for a family'],
      ['What I asked', 'Show me how you do it'],
    ],
    desk: {
      title: 'A list that does the sum',
      text: 'People used the basket to see what the week would cost. So the market gave them a list that says it.',
      view: (
        <Desk
          name="Zielony"
          label="A shopping list on a computer, with the cost of the week and three things that could wait"
          address="zielony.example/list"
          top
          nav={['My list', 'The market', 'Past weeks']}
          small="For Saturday"
          title="This week, 212 zł"
          action="Order it"
        >
          <Cols sizes="1.5fr 1fr">
            <Box title="On the list">
              <Rows
                done={2}
                items={[
                  ['Potatoes, 3 kg', 'From Kaszuby', '9 zł'],
                  ['Eggs, ten', 'From Kaszuby', '14 zł'],
                  ['Apples, 2 kg', 'Two kinds', '11 zł'],
                  ['Coffee', 'Still have some?', '38 zł'],
                ]}
              />
            </Box>
            <Box title="You wanted to stay under">
              <Big value="200" text="zł for the week" />
              <Tip icon={ShoppingBasket}>Without the coffee you are there.</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'The total comes first',
          text: 'Everyone I sat with looked for it first. It used to be four pages away.',
          at: [0.3, 0.2],
        },
        {
          title: 'It is fine not to buy',
          text: 'The list stays until Saturday. Nobody gets a message about something they left behind.',
          at: [0.4, 0.6],
        },
        {
          title: 'One thing that could wait',
          text: 'People always took one thing out. Now the list suggests which.',
          at: [0.85, 0.7],
        },
      ],
    },
    phones: {
      title: 'Built up over a week',
      text: 'A list is written in the kitchen, on the tram and in bed. The order takes a minute.',
      views: [
        <App key="list" title="212 zł" small="This week so far" tabs={market}>
          <Rows
            done={2}
            items={[
              ['Potatoes', '3 kg', '9 zł'],
              ['Eggs', 'Ten', '14 zł'],
              ['Apples', '2 kg', '11 zł'],
              ['Coffee', 'Still have some?', '38 zł'],
            ]}
          />
        </App>,
        <App
          key="wait"
          title="12 zł over"
          small="You said 200"
          action="Leave out the coffee"
          second="Keep it all"
        >
          <Tiles
            columns={1}
            on={[0]}
            items={[
              ['Coffee', '38 zł'],
              ['Flowers', '24 zł'],
              ['Good cheese', '31 zł'],
            ]}
          />
        </App>,
        <App key="scan" title="Empty? Scan it" small="Add to the list" action="Add milk">
          <Card icon={ScanLine} title="Milk, one litre" text="You buy two most weeks" end="4 zł" />
          <Chips items={['One', 'Two', 'Three']} on={1} />
        </App>,
        <App key="ordered" title="See you Saturday" small="Ordered" tabs={market} on={1}>
          <Big value="196 zł" text="You pay at the door" />
          <Tip icon={Sun}>Change it until Friday at noon.</Tip>
        </App>,
      ],
    },
  },
  'borrowed-words': {
    opening: 'The letter was for a mother. The person who read it out to me was eleven years old.',
    facts: [
      ['Where I sat', 'In the town hall queue'],
      ['When', 'Every Tuesday for a month'],
      ['Who I met', 'Families with two languages'],
      ['What I brought', 'An interpreter and cake'],
    ],
    desk: {
      title: 'One letter, written once',
      text: 'The clerk writes a few short sentences. They go out in the language the family picked, with the clerk’s words beside them.',
      view: (
        <Desk
          name="Town Hall"
          label="A clerk writing a short letter, with a check that a child is not needed to read it"
          nav={['Write', 'Sent', 'Phrases']}
          small="To the Hossain family"
          title="Your school place"
          action="Send in Bangla"
        >
          <Cols sizes="1.6fr 1fr">
            <Box title="What you write">
              <Words
                large
                text={[
                  'Rafi has a place at the school on *Long Street*.',
                  'School starts on Monday 2 September at eight.',
                  'You do not need to do anything.',
                ]}
              />
            </Box>
            <Box title="Before it goes">
              <Steps
                done={3}
                items={[
                  ['One thing per sentence', 'Yes'],
                  ['Says what to do', 'Nothing, and it says so'],
                  ['Has a date', 'Monday 2 September'],
                  ['Read by a person', 'Farida, this afternoon'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Nothing to do? Say so',
          text: 'The families kept every letter in a drawer, in case. Most of them needed no answer.',
          at: [0.4, 0.65],
        },
        {
          title: 'A person reads it',
          text: 'The machine writes the first version. Farida from the second floor reads it before it goes.',
          at: [0.85, 0.7],
        },
        {
          title: 'Short enough to translate',
          text: 'When a sentence did not survive the trip, we changed the first language, not the second.',
          at: [0.4, 0.42],
        },
      ],
    },
    phones: {
      title: 'Read by the person it was for',
      text: 'The same letter on a phone, without an account and without a child in the middle.',
      views: [
        <App key="pick" title="Which language?" small="From the town hall" action="Read it">
          <Tiles
            columns={2}
            on={[2]}
            items={[
              ['Polski', 'Polish'],
              ['Українська', 'Ukrainian'],
              ['বাংলা', 'Bangla'],
              ['English', 'English'],
            ]}
          />
        </App>,
        <App key="letter" title="Rafi has a place" small="School, Long Street" tabs={post}>
          <Words
            large
            text={[
              'School starts on *Monday 2 September* at eight.',
              'You do not need to do anything.',
            ]}
          />
        </App>,
        <App key="hear" title="Hear it" small="Read by Farida" tabs={post}>
          <Card strong icon={Volume2} title="40 seconds" text="In Bangla" />
          <Words text={['For people who would rather listen. Most of the grandparents did.']} />
        </App>,
        <App key="ask" title="Ask back" small="Farida, second floor" tabs={post} on={1}>
          <Talk
            items={[
              ['me', 'Does he need a uniform?'],
              ['them', 'No uniform. Trainers for Wednesday.'],
              ['me', 'Thank you. He was worried.'],
            ]}
          />
        </App>,
      ],
    },
  },
};
