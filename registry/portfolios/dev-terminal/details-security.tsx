import {
  Bell,
  BookLock,
  DoorOpen,
  Fingerprint,
  KeyRound,
  Link2,
  List,
  MessageSquareWarning,
  ScrollText,
  ShieldCheck,
  TriangleAlert,
  User,
  Users,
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
  Steps,
  Table,
  Talk,
  Term,
  Tiles,
  Tip,
} from '../shared/screens';

const post: AppProps['tabs'] = [
  [MessageSquareWarning, 'Sent in'],
  [Link2, 'Check'],
  [User, 'You'],
];
const book: AppProps['tabs'] = [
  [ScrollText, 'Today'],
  [BookLock, 'Sealed'],
  [Bell, 'Told'],
];
const rooms: AppProps['tabs'] = [
  [DoorOpen, 'Doors'],
  [Users, 'People'],
  [List, 'Log'],
];
const keys: AppProps['tabs'] = [
  [KeyRound, 'Keys'],
  [ShieldCheck, 'Check'],
  [User, 'You'],
];

export const details: Record<'spot' | 'trail' | 'doorlist' | 'longway', Detail> = {
  spot: {
    opening:
      'Nobody clicks a bad link because they are foolish. They click because it is four in the afternoon and the parcel is late.',
    facts: [
      ['Made for', 'A bank with a busy front desk'],
      ['Reads', 'The address, and nothing else'],
      ['Opens', 'Nothing, ever'],
      ['Answers in', 'One sentence'],
    ],
    desk: {
      title: 'The desk that gets the odd ones',
      text: 'Anyone in the bank can send in a message that feels wrong. They get an answer, and a thank you.',
      view: (
        <Desk
          name="Spot"
          label="Spot on a computer: four messages sent in by staff, one of them a fake sign-in page"
          address="spot.harbourbank.example"
          nav={['Sent in', 'Answered', 'Seen before']}
          small="Four since this morning"
          title="One is a fake"
          action="Warn everybody"
        >
          <Cols sizes="1.2fr 1fr">
            <Box title="Sent in today">
              <Rows
                on={0}
                items={[
                  ['“Sign in again”', 'Efua, front desk', '15:58'],
                  ['“Your parcel”', 'Yaw, post room', '14:20'],
                  ['“Lunch on Friday”', 'Abena, loans', '11:02'],
                  ['“New printer”', 'Yaw, post room', '09:45'],
                ]}
              />
            </Box>
            <Box title="What gives it away">
              <Rows
                icon={TriangleAlert}
                items={[
                  ['The name is in the wrong place', 'It ends in sign-in-now.top'],
                  ['It is in a hurry', '“Within the next hour”'],
                  ['It asks for a password', 'We never do'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Sent in by a person',
          text: 'The best alarm in the building is Efua, who thought it looked a little off.',
          at: [0.38, 0.4],
        },
        {
          title: 'The reason, in words',
          text: 'It shows what gave it away, so the next one is easier to see.',
          at: [0.82, 0.45],
        },
        {
          title: 'One press to warn',
          text: 'Everybody gets the same short note. It does not say who clicked.',
          at: [0.88, 0.18],
        },
      ],
    },
    phones: {
      title: 'In the pocket of everyone at the bank',
      text: 'Share a message with it, the way you would show it to a friend.',
      names: ['check', 'fake', 'fine', 'thanks'],
      views: [
        <App
          key="check"
          title="Does this feel wrong?"
          small="Nothing is opened"
          action="Look at it"
        >
          <Fields
            items={[
              ['From', 'Harbour Bank Team'],
              ['Link', 'harbourbank.sign-in-now.top'],
            ]}
          />
          <Tip icon={Link2}>We read the address. We never open it.</Tip>
        </App>,
        <App key="fake" title="That is a fake" small="Sent in at 15:58" action="Delete it">
          <Card
            strong
            icon={TriangleAlert}
            small="You would be visiting"
            title="sign-in-now.top"
            text="Not the bank"
          />
          <Rows items={[['The name is in the wrong place', 'Only the end counts']]} />
        </App>,
        <App key="fine" title="This one is fine" small="Lunch on Friday" tabs={post}>
          <Card icon={ShieldCheck} title="Abena really sent it" text="And she is bringing cake" />
        </App>,
        <App key="thanks" title="You were right" small="Front desk, 16:10" tabs={post}>
          <Talk
            items={[
              ['me', 'I clicked it. Sorry.'],
              ['them', 'Thank you for telling us so fast. We changed your key. All is well.'],
            ]}
          />
        </App>,
      ],
    },
  },
  trail: {
    opening:
      'A record that can be changed in secret is only a story. Trail makes sure that a change can be seen.',
    facts: [
      ['Made for', 'The safe of a market hall'],
      ['Each line', 'Holds on to the one before'],
      ['To hide a change', 'You would have to change them all'],
      ['Size', 'Forty lines of code'],
    ],
    desk: {
      title: 'The book of the safe',
      text: 'The market keeps one book for one safe. Nobody can tear a page out of this one.',
      view: (
        <Desk
          name="Trail"
          label="Trail on a computer: the log of a safe, with one changed line found"
          nav={['The book', 'Checks', 'Who can write']}
          small="Checked at 18:00"
          title="Line three was changed"
          action="Show what it said"
        >
          <Cols sizes="1.25fr 1fr">
            <Term
              on={4}
              lines={[
                '$ trail check safe.book',
                '',
                '08:02  Ama opened the safe     ok',
                '08:10  Ama counted 400         ok',
                '12:31  Kofi took 20            changed',
                '17:45  Ama counted 350         after it',
                '',
                'first line that does not fit: 3',
                'the copy from noon says: took 50',
              ]}
            />
            <Box title="Checks">
              <Rows
                on={0}
                items={[
                  ['Today', 'One line changed', '18:00'],
                  ['Friday', 'All fit', '18:00'],
                  ['Thursday', 'All fit', '18:00'],
                  ['Wednesday', 'All fit', '18:00'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'The exact line',
          text: 'It does not say that something is wrong somewhere. It says line three.',
          at: [0.42, 0.5],
        },
        {
          title: 'What it said before',
          text: 'A copy from noon is kept in another place, by another person.',
          at: [0.4, 0.72],
        },
        {
          title: 'Checked every evening',
          text: 'A lock nobody tries is a decoration.',
          at: [0.86, 0.45],
        },
      ],
    },
    phones: {
      title: 'A check you can carry',
      text: 'The manager of the market opens it once a day, at six, with a cup of tea.',
      names: ['today', 'changed', 'seal', 'told'],
      views: [
        <App key="today" title="All four fit" small="Checked at 18:00" tabs={book}>
          <Rows
            done={4}
            items={[
              ['Opened the safe', 'Ama', '08:02'],
              ['Counted 400', 'Ama', '08:10'],
              ['Took 50', 'Kofi', '12:31'],
              ['Counted 350', 'Ama', '17:45'],
            ]}
          />
        </App>,
        <App key="changed" title="Line three" small="Does not fit" action="Ask Kofi">
          <Card strong icon={TriangleAlert} small="It says now" title="Took 20" />
          <Card small="It said at noon" title="Took 50" />
        </App>,
        <App key="seal" title="Seal the day" small="Saturday" action="Seal it">
          <Steps
            done={2}
            items={[
              ['Four lines', 'All fit'],
              ['Two people looked', 'Ama and Esi'],
              ['Copy sent away', 'Next'],
            ]}
          />
        </App>,
        <App key="told" title="Who is told" small="If a line changes" tabs={book} on={2}>
          <Tiles
            columns={1}
            on={[0, 1]}
            items={[['The manager'], ['The other key holder'], ['The bank']]}
          />
        </App>,
      ],
    },
  },
  doorlist: {
    opening:
      'People change jobs. Their keys do not. Most of what I find in an old system is somebody who left in spring.',
    facts: [
      ['Made for', 'A bakery with four shops'],
      ['Keys belong to', 'Jobs, never to people'],
      ['On the last day', 'Every door shuts by itself'],
      ['Asks', 'Once a month, who still needs this?'],
    ],
    desk: {
      title: 'Who can open what',
      text: 'One table for the owner. She reads it on the first of the month and crosses somebody off.',
      view: (
        <Desk
          name="Doorlist"
          label="Doorlist on a computer: five people, their jobs, and a key nobody has used"
          nav={['People', 'Doors', 'First of the month']}
          small="Four shops, thirty people"
          title="One key too many"
          action="Take it back"
        >
          <Cols sizes="1.7fr 1fr">
            <Box title="This shop">
              <Table
                on={2}
                head={['Who', 'Job', 'Doors']}
                rows={[
                  ['Ama', 'Books', '3'],
                  ['Esi', 'Baker', '2'],
                  ['Kofi', 'Till, books', '5'],
                  ['Yaw', 'Baker', '2'],
                  ['Abena', 'Till', '2'],
                ]}
              />
            </Box>
            <Box title="Kofi">
              <Rows
                items={[
                  ['Shop', 'Every day'],
                  ['Till', 'Every day'],
                  ['Office', 'Not since March'],
                  ['Wages', 'Not since March'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Two jobs, five doors',
          text: 'Kofi helped with the books in March. Nobody took that job off his name.',
          at: [0.4, 0.55],
        },
        {
          title: 'The doors he does not use',
          text: 'It shows what was not opened. That is how you find the key too many.',
          at: [0.86, 0.5],
        },
        {
          title: 'Taken back, not argued',
          text: 'He can ask for it again, and somebody says yes the same day.',
          at: [0.88, 0.18],
        },
      ],
    },
    phones: {
      title: 'A key for one afternoon',
      text: 'Sometimes you need the office for an hour. Ask, get a yes, and it shuts again at five.',
      names: ['doors', 'ask', 'yes', 'leave'],
      views: [
        <App key="doors" title="Two doors" small="Kofi, till" tabs={rooms}>
          <Tiles
            on={[0, 1]}
            columns={2}
            items={[
              ['Shop', 'Open to you'],
              ['Till', 'Open to you'],
              ['Office', 'Ask'],
              ['Wages', 'Ask'],
            ]}
          />
        </App>,
        <App key="ask" title="The office?" small="You do not have this one" action="Ask Ama">
          <Chips items={['One hour', 'Until five', 'Always']} on={1} />
          <Fields items={[['What for', 'The flour order']]} />
        </App>,
        <App key="yes" title="Yes, until five" small="From Ama, just now" tabs={rooms}>
          <Dial part={0.6} value="1h 40" text="then it shuts" />
        </App>,
        <App key="leave" title="Yaw’s last day" small="Friday" action="Say goodbye">
          <Steps
            done={2}
            items={[
              ['Shop and kitchen', 'Shut at 18:00'],
              ['Old phone', 'Signed out'],
              ['Cake', 'In the cold store'],
            ]}
          />
        </App>,
      ],
    },
  },
  longway: {
    opening:
      'We taught people to write passwords that are hard to remember and easy to guess. I would like to say sorry for that.',
    facts: [
      ['Made for', 'A school with six hundred teachers'],
      ['Likes', 'Length'],
      ['Does not care about', 'The ! at the end'],
      ['Best answer', 'No password at all'],
    ],
    desk: {
      title: 'The day they changed the rule',
      text: 'The school dropped four old rules and kept one: make it long. Then it offered a passkey instead.',
      view: (
        <Desk
          name="Longway"
          label="Longway on a computer: how teachers sign in now, and how many calls the help desk gets"
          nav={['This term', 'The rule', 'Calls for help']}
          small="Since the new rule"
          title="Fewer people locked out"
          action="Print the poster"
        >
          <Cols sizes="1.4fr 1fr">
            <Box title="Calls for help, each month">
              <Bars
                tall
                on={[4, 5]}
                items={[
                  ['Sep', 92],
                  ['Oct', 84],
                  ['Nov', 88],
                  ['Dec', 61],
                  ['Jan', 24],
                  ['Feb', 17],
                ]}
              />
            </Box>
            <Box title="The rules we dropped">
              <Rows
                items={[
                  ['A capital letter', 'Everybody put it first'],
                  ['A number', 'Everybody put it last'],
                  ['A new one each month', 'Summer25, Summer26'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Where it changed',
          text: 'In December the poster went up. The phone at the help desk went quiet after the holiday.',
          at: [0.5, 0.55],
        },
        {
          title: 'Rules people had learned to beat',
          text: 'Every one of them made passwords more alike. That is a gift to somebody who guesses.',
          at: [0.86, 0.45],
        },
        {
          title: 'A poster, not a course',
          text: 'One sentence on a wall did more than an hour in a dark room.',
          at: [0.88, 0.18],
        },
      ],
    },
    phones: {
      title: 'And then no password at all',
      text: 'A finger or a face, on a phone they already have.',
      names: ['sign-in', 'longer', 'check', 'lost'],
      views: [
        <App key="sign-in" title="Good morning" small="Staff room" action="Use my finger">
          <Card strong icon={Fingerprint} small="This phone" title="No password needed" />
        </App>,
        <App key="longer" title="Four plain words" small="If you still want one" action="Keep it">
          <Fields items={[['Yours, for example', 'boat seven lamp river']]} />
          <Tip icon={KeyRound}>Long beats clever. Spaces are fine.</Tip>
        </App>,
        <App key="check" title="Seen before" small="In an old leak" action="Pick another">
          <Big value="1" text="Of your keys was in a list that other people have" />
        </App>,
        <App key="lost" title="Lost your phone?" small="It happens" tabs={keys}>
          <Steps
            done={1}
            items={[
              ['Tell us', 'We shut the old phone out', 'now'],
              ['Come by', 'With your staff card'],
              ['New key', 'It takes a minute'],
            ]}
          />
        </App>,
      ],
    },
  },
};
