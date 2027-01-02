import {
  Check,
  Clock,
  Heart,
  MessageSquare,
  Package,
  Recycle,
  Ruler,
  Scissors,
  Shirt,
  Truck,
  User,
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
  Shot,
  Shots,
  Steps,
  Table,
  Talk,
  Tiles,
  Tip,
  Words,
} from '../shared/screens';

const coat: AppProps['tabs'] = [
  [Shirt, 'The coat'],
  [Ruler, 'My size'],
  [Clock, 'Being made'],
];
const stall: AppProps['tabs'] = [
  [User, 'People'],
  [Shirt, 'Jackets'],
  [Package, 'Stock'],
];
const mend: AppProps['tabs'] = [
  [Scissors, 'Mending'],
  [Recycle, 'Past repairs'],
  [MessageSquare, 'Ask'],
];

export const details: Record<'one-coat' | 'market-blue' | 'second-life', Detail> = {
  'one-coat': {
    opening:
      'The world has enough coats. So we make one, and only after somebody has asked for it.',
    facts: [
      ['My part', 'The coat, the label and the shop'],
      ['With', 'Six tailors in Gamarra'],
      ['Took', 'Two winters'],
      ['Made so far', 'As many as were ordered'],
    ],
    desk: {
      title: 'A shop with one thing in it',
      text: 'The page shows who is sewing your coat and what is left to do. There is nothing else to click on.',
      view: (
        <Desk
          name="Uno"
          label="A coat shop on a computer: rolls of wool and how far this coat is"
          address="uno.example/coat"
          top
          nav={['The coat', 'Your size', 'The people']}
          small="Coat 214, for Inti"
          title="Rosa is on the left sleeve"
          action="Write to Rosa"
        >
          <Cols sizes="1.3fr 1fr">
            <Shot tall src="photo-1705250466297-90035b3a2b26" />
            <Box title="Your coat so far">
              <Steps
                done={3}
                items={[
                  ['Wool cut', 'Blue, from Arequipa', 'Mon'],
                  ['Body sewn', 'By Rosa', 'Wed'],
                  ['Right sleeve', 'By Rosa', 'Thu'],
                  ['Left sleeve', 'She is on it now'],
                  ['Buttons', 'You can still change them'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'The wool on the shelf',
          text: 'Four colours. When a colour is gone we wait for the sheep.',
          at: [0.3, 0.6],
        },
        {
          title: 'Her name is on it',
          text: 'The label inside says who made it. People write to Rosa more than they write to me.',
          at: [0.55, 0.16],
        },
        {
          title: 'Change your mind',
          text: 'Buttons go on last, so you can choose them last.',
          at: [0.85, 0.8],
        },
      ],
    },
    phones: {
      title: 'Three weeks, told honestly',
      text: 'People do not mind waiting. They mind not knowing.',
      views: [
        <App
          key="coat"
          photo="photo-1705248382836-3618e25706d0"
          title="One coat"
          small="Four colours, made for you"
          tabs={coat}
        >
          <Chips items={['Sea', 'Mint', 'Salt']} />
        </App>,
        <App
          key="size"
          title="Three numbers"
          small="Your size"
          tabs={coat}
          on={1}
          action="That is me"
        >
          <Fields
            items={[
              ['Shoulders', '44 cm'],
              ['Arm', '61 cm'],
              ['How you like it', 'Room for a jumper'],
            ]}
          />
          <Tip icon={Ruler}>Measure a coat that you already like.</Tip>
        </App>,
        <App key="made" title="Left sleeve" small="Day 9 of 21" tabs={coat} on={2}>
          <Shot tall src="photo-1773511237767-0e324389922a" />
          <Words text={['Rosa says the wool is *behaving* today.']} />
        </App>,
        <App key="way" title="It is finished" small="Coat 214" action="Bring it on Saturday">
          <Card strong icon={Truck} title="On a bicycle" text="With Luis, before noon" />
          <Tip icon={Heart}>It comes with two spare buttons and a card.</Tip>
        </App>,
      ],
    },
  },
  'market-blue': {
    opening:
      'Three hundred people work at the market, and each had their own apron. They wanted to look like one place, not like one person.',
    facts: [
      ['My part', 'Jacket, apron and the order page'],
      ['With', 'The stall holders'],
      ['Took', 'Nine months'],
      ['Washed', 'Sixty times before we said yes'],
    ],
    desk: {
      title: 'Jackets for three hundred people',
      text: 'No two jobs need the same pockets. The office orders by job, and the page knows the rest.',
      view: (
        <Desk
          name="Surquillo"
          label="An order page for work jackets on a computer, sorted by what people do"
          nav={['People', 'Jackets', 'Stock', 'Washing']}
          small="New this week: 4 people"
          title="Jackets by job"
          action="Order four"
        >
          <Cols sizes="1.7fr 1fr">
            <Box title="Who needs what">
              <Table
                head={['Job', 'Pockets', 'Cloth', 'People']}
                on={0}
                rows={[
                  ['Fish', 'None', 'Waxed', '42'],
                  ['Fruit', 'Two, low', 'Cotton', '96'],
                  ['Flowers', 'One, for scissors', 'Canvas', '31'],
                  ['Carrying', 'None, and no belt', 'Canvas', '58'],
                  ['The office', 'One, for a pen', 'Cotton', '9'],
                ]}
              />
            </Box>
            <Box title="The same blue" strong>
              <Words
                large
                text={['It is the blue of the market’s old doors. We took a door to the dyer.']}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Pockets by job',
          text: 'Fish sellers asked for none, because pockets fill up with scales. Nobody had ever asked them.',
          at: [0.4, 0.42],
        },
        {
          title: 'One colour',
          text: 'Five jackets in one blue. From far away they are a team.',
          at: [0.85, 0.5],
        },
        {
          title: 'Ordered in fours',
          text: 'New people start every week. They get their jacket on the first day, with their name in it.',
          at: [0.88, 0.16],
        },
      ],
    },
    phones: {
      title: 'Handed out at five in the morning',
      text: 'The storeroom has one lamp and one phone, so the screens are simple.',
      views: [
        <App key="people" title="Four new people" small="Monday" tabs={stall}>
          <Rows
            icon={User}
            on={0}
            items={[
              ['Yesenia', 'Flowers', 'M'],
              ['Don Pepe', 'Carrying', 'L'],
              ['Ruth', 'Fruit', 'S'],
              ['Abel', 'Fish', 'XL'],
            ]}
          />
        </App>,
        <App
          key="jacket"
          title="For flowers"
          small="Jacket 3"
          tabs={stall}
          on={1}
          action="Give it to Yesenia"
        >
          <Fields
            items={[
              ['Pocket', 'One, for scissors'],
              ['Cloth', 'Canvas, soft by June'],
              ['Inside', 'Her name, by hand'],
            ]}
          />
        </App>,
        <App key="stock" title="Two left" small="Fish, XL" tabs={stall} on={2}>
          <Tiles
            columns={2}
            on={[3]}
            items={[
              ['S', '11'],
              ['M', '9'],
              ['L', '14'],
              ['XL', '2'],
            ]}
          />
          <Tip icon={Check}>More come on Thursday.</Tip>
        </App>,
        <App key="fix" title="Torn?" small="Bring it back" action="Mend it by Friday">
          <Shot tall src="photo-1606501126768-b78d4569d3f9" />
          <Words text={['We would rather *mend it* than give you a new one.']} />
        </App>,
      ],
    },
  },
  'second-life': {
    opening:
      'I asked people to bring me something they had stopped wearing. Almost always it was missing one button.',
    facts: [
      ['My part', 'The idea, the stitches and the page'],
      ['With', 'Two retired tailors'],
      ['Took', 'One year, still going'],
      ['Turned away', 'Two zips and a tent'],
    ],
    desk: {
      title: 'A table for broken things',
      text: 'Every Saturday two tailors sit in a shop window and mend what people bring. This is their list.',
      view: (
        <Desk
          name="Segunda"
          label="A mending table on a computer: today's clothes and what each one needs"
          nav={['Today', 'Waiting', 'Finished', 'Threads']}
          small="Saturday"
          title="Nine things on the table"
          action="Next, please"
        >
          <Cols sizes="1.5fr 1fr">
            <Box title="Today">
              <Rows
                done={2}
                items={[
                  ['Grandfather’s jacket', 'New lining, old pocket', 'Carlos'],
                  ['School trousers', 'Both knees', 'Nelly'],
                  ['A blue dress', 'Show the mend in red', 'Nelly'],
                  ['One sock', 'It matters to him', 'Carlos'],
                ]}
              />
            </Box>
            <Box title="Thread">
              <Shots
                columns={1}
                items={['photo-1568288796918-03e7d93306bd', 'photo-1507434745378-235a6297156b']}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Show the mend',
          text: 'You can ask for a repair that people will see. Most do, in red.',
          at: [0.4, 0.6],
        },
        {
          title: 'It says who',
          text: 'Carlos does jackets, Nelly does everything else. They do not agree about this.',
          at: [0.6, 0.45],
        },
        {
          title: 'The sock',
          text: 'We do not ask why. It went home on the same day.',
          at: [0.35, 0.75],
        },
      ],
    },
    phones: {
      title: 'Bring it, leave it, wear it',
      text: 'Three steps, and you never need to know the word for a stitch.',
      views: [
        <App key="bring" title="What is wrong?" small="A dress" action="Bring it on Saturday">
          <Tiles
            columns={2}
            on={[1]}
            items={[
              ['A hole'],
              ['A button'],
              ['Too long'],
              ['Too tight'],
              ['The zip'],
              ['I am bored of it'],
            ]}
          />
        </App>,
        <App key="see" title="Show it or hide it?" small="The mend" action="Show it, in red">
          <Shot tall src="photo-1568288796918-03e7d93306bd" />
          <Chips items={['Hide it', 'Show it']} on={1} />
        </App>,
        <App key="price" title="18 soles" small="A button and a hem" tabs={mend}>
          <Rows
            items={[
              ['One button', 'From Nelly’s tin', '3'],
              ['The hem', 'By hand', '15'],
            ]}
          />
          <Tip icon={Clock}>Ready at four.</Tip>
        </App>,
        <App key="past" title="Still alive" small="Your repairs" tabs={mend} on={1}>
          <Big value="7" text="things you did not buy again" />
          <Talk
            items={[
              ['them', 'How is the jacket?'],
              ['me', 'My son has taken it.'],
            ]}
          />
        </App>,
      ],
    },
  },
};
