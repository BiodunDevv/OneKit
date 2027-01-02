import {
  Bell,
  CalendarDays,
  Check,
  Clock,
  FileText,
  Gauge,
  ListOrdered,
  Pause,
  Power,
  Settings,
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
  Talk,
  Term,
  Tiles,
  Tip,
  Week,
  Words,
} from '../shared/screens';

const relay: AppProps['tabs'] = [
  [ListOrdered, 'Line'],
  [Bell, 'Told'],
  [Settings, 'Setup'],
];
const plainly: AppProps['tabs'] = [
  [FileText, 'Changes'],
  [Check, 'Said yes'],
  [Users, 'People'],
];
const gate: AppProps['tabs'] = [
  [Gauge, 'Now'],
  [Users, 'Who'],
  [Settings, 'Passes'],
];
const plan: AppProps['tabs'] = [
  [CalendarDays, 'Next'],
  [Clock, 'Plans'],
  [Bell, 'Told'],
];

export const details: Record<'relay' | 'plainly' | 'turnstile' | 'nextup', Detail> = {
  relay: {
    opening:
      'A job you started is not a job you finished. Most lost work lives in the gap between those two words.',
    facts: [
      ['Size', 'One file you can read at lunch'],
      ['Needs', 'A disk, and nothing else'],
      ['Used for', 'Emails, labels, small exports'],
      ['Runs on', 'One machine at a time'],
    ],
    desk: {
      title: 'The line, as it really is',
      text: 'I kept a screen open beside the terminal, because a list you can see is a list you can trust.',
      view: (
        <Desk
          name="relay"
          label="Relay on a computer: one job held, four waiting, and the log of a power cut"
          nav={['Line', 'Done', 'Came back', 'Setup']}
          small="One held, four waiting"
          title="Printing label 41"
          action="Hold the line"
        >
          <Cols sizes="1fr 1.25fr">
            <Box title="Next in line">
              <Rows
                on={0}
                items={[
                  ['label 41', 'Held, second try', 'now'],
                  ['label 42', 'Waiting', '1st'],
                  ['receipt 12', 'Waiting', '2nd'],
                  ['tidy photos', 'Waiting', '3rd'],
                  ['weekly list', 'Waiting', '4th'],
                ]}
              />
            </Box>
            <Term
              on={4}
              lines={[
                '$ relay watch',
                '',
                '14:02:10  hold    label 41',
                '14:02:11  power   gone',
                '14:06:40  back    label 41 goes first',
                '14:06:40  hold    label 41',
                '14:06:42  done    label 41',
                '14:06:42  hold    label 42',
                '',
                'nothing lost, one done twice',
              ]}
            />
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Held, not gone',
          text: 'The job on top is in somebody’s hands. It is still on the list until they say it is finished.',
          at: [0.32, 0.38],
        },
        {
          title: 'The cut is in the log',
          text: 'It does not hide what happened. You can see the minute the power went, and what came back.',
          at: [0.8, 0.5],
        },
        {
          title: 'Stop without fear',
          text: 'Hold the line, change something, carry on. The list does not move while you think.',
          at: [0.88, 0.18],
        },
      ],
    },
    phones: {
      title: 'For when you are not at the machine',
      text: 'A small page on the same address. It answers one question: is it still going?',
      names: ['line', 'cut', 'again', 'held', 'bell', 'done'],
      views: [
        <App key="line" title="Still going" small="Five in the line" tabs={relay}>
          <Rows
            on={0}
            items={[
              ['label 41', 'Second try', 'now'],
              ['label 42', 'Waiting', '1st'],
              ['receipt 12', 'Waiting', '2nd'],
              ['tidy photos', 'Waiting', '3rd'],
            ]}
          />
        </App>,
        <App key="cut" title="The power went" small="For four minutes" action="Show me the log">
          <Card
            strong
            icon={Power}
            small="Nothing was lost"
            title="label 41 goes first"
            text="It will run again from its start"
          />
          <Steps
            done={2}
            items={[
              ['Power gone', '14:02'],
              ['Back again', '14:06'],
              ['label 41', 'Running now'],
            ]}
          />
        </App>,
        <App
          key="again"
          title="Safe to run twice?"
          small="Before you add a job"
          action="Yes, add it"
          second="Not yet"
        >
          <Words
            text={[
              'Printing a label again is fine.',
              'Charging a card again *is not*. Check first, then charge.',
            ]}
          />
        </App>,
        <App key="held" title="The line is held" small="You did this, at 15:10" action="Carry on">
          <Big value="5" text="Waiting where you left them" />
          <Tip icon={Pause}>New jobs can still join at the back.</Tip>
        </App>,
        <App key="bell" title="Tell me when" small="One message, not fifty" tabs={relay} on={1}>
          <Tiles
            columns={1}
            on={[1]}
            items={[['The line is empty'], ['A job fails three times'], ['The machine stops']]}
          />
        </App>,
        <App key="done" title="Done today" small="No job tried more than twice" tabs={relay}>
          <Rows
            done={4}
            items={[
              ['label 41', 'Second try', '14:06'],
              ['label 40', 'First try', '14:02'],
              ['receipt 11', 'First try', '13:48'],
              ['menu email', 'First try', '12:00'],
            ]}
          />
        </App>,
      ],
    },
  },
  plainly: {
    opening:
      'The person who says yes to a change is often the one who cannot read it. So I wrote it out for them.',
    facts: [
      ['Size', 'Smaller than most settings files'],
      ['Needs', 'Two versions of a file'],
      ['Used for', 'Reviews, handovers, Friday nerves'],
      ['Says', 'Added, removed, changed'],
    ],
    desk: {
      title: 'The file on one side, the sentence on the other',
      text: 'Engineers look left, everyone else looks right, and both are looking at the same change.',
      view: (
        <Desk
          name="plainly"
          label="Plainly on a computer: a settings file beside three sentences that explain it"
          nav={['This change', 'Before', 'Said yes', 'People']}
          small="shop.env, two minutes ago"
          title="Three things change"
          action="Say yes"
        >
          <Cols sizes="1fr 1.1fr">
            <Term
              on={2}
              lines={[
                'SHOP_NAME=Corner',
                'OPEN_FROM=08:00',
                'OPEN_UNTIL=18:00',
                'SEND_RECEIPTS=yes',
                'GIFT_WRAP=yes',
                '',
                '# moved, not changed',
                'CURRENCY=EUR',
              ]}
            />
            <Box title="In words">
              <Words
                large
                text={[
                  'The shop now closes at *18:00*. It was 20:00.',
                  'Gift wrap is new, and it is *on*.',
                  'The old phone number is *gone*.',
                ]}
              />
              <Tip icon={Check}>The currency moved to another line. It is the same.</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'One line, one sentence',
          text: 'Pick a line in the file and its sentence lights up. Nothing is summed up as “some changes”.',
          at: [0.35, 0.4],
        },
        {
          title: 'The old value too',
          text: '“Closes at 18:00” is news. “It was 20:00” is the part that makes someone say wait.',
          at: [0.8, 0.45],
        },
        {
          title: 'It says what did not change',
          text: 'A moved line scares people. One quiet note and nobody has to ask.',
          at: [0.8, 0.8],
        },
      ],
    },
    phones: {
      title: 'Said yes to from a train',
      text: 'The review fits on a phone because a sentence does.',
      names: ['ask', 'talk', 'one', 'none', 'wait', 'past'],
      views: [
        <App
          key="ask"
          title="Three things change"
          small="Noor asks you to look"
          action="Say yes"
          second="Ask a question"
        >
          <Words
            text={[
              'The shop now closes at *18:00*. It was 20:00.',
              'Gift wrap is new, and it is *on*.',
              'The old phone number is *gone*.',
            ]}
          />
        </App>,
        <App key="talk" title="Ask first" small="About the closing time" tabs={plainly} on={2}>
          <Talk
            items={[
              ['me', 'Is 18:00 for Saturdays too?'],
              ['them', 'Yes, every day. Shall I split it?'],
              ['me', 'Please. Saturday stays at 20:00'],
            ]}
          />
        </App>,
        <App key="one" title="Closing time" small="OPEN_UNTIL" action="Put it back to 20:00">
          <Fields
            items={[
              ['Before', '20:00'],
              ['Now', '18:00'],
              ['Who changed it', 'Noor, on Tuesday'],
            ]}
          />
        </App>,
        <App key="none" title="Nothing changed" small="Two lines only moved" tabs={plainly}>
          <Big value="0" text="Things to worry about" />
          <Tip icon={Check}>CURRENCY went down six lines. It is still EUR.</Tip>
        </App>,
        <App
          key="wait"
          title="This one is big"
          small="Read it twice"
          action="I have read it"
          second="Show it to Ana"
        >
          <Card
            strong
            icon={FileText}
            small="Receipts"
            title="They are turned off"
            text="Nobody will get one until this is undone"
          />
        </App>,
        <App key="past" title="Who said yes" small="This month" tabs={plainly} on={1}>
          <Rows
            done={3}
            items={[
              ['Closing time', 'Ana', 'Tuesday'],
              ['Gift wrap', 'Ana', 'Monday'],
              ['New shop name', 'Sam', '2 May'],
              ['Receipts', 'Nobody yet', 'Waiting'],
            ]}
          />
        </App>,
      ],
    },
  },
  turnstile: {
    opening:
      'A good door does not shut. It lets you in at a pace the room can take, and never makes you feel like a thief.',
    facts: [
      ['Size', 'Two numbers and a sum'],
      ['Needs', 'To know what time it is'],
      ['Used for', 'Sign-in, search, busy mornings'],
      ['Runs on', 'One machine'],
    ],
    desk: {
      title: 'A busy morning, seen from the door',
      text: 'The first version only said yes or no. This one shows who is waiting, so you can tell a crowd from a mistake.',
      view: (
        <Desk
          name="turnstile"
          label="Turnstile on a computer: passes used through the morning, and the three busiest visitors"
          nav={['Now', 'Visitors', 'Passes', 'Try it']}
          small="09:00 to 09:12"
          title="One script is in a hurry"
          action="Change the passes"
        >
          <Cols sizes="1.6fr 1fr">
            <Box title="Asked each minute">
              <Bars
                tall
                on={[5, 6]}
                items={[
                  ['09:00', 0.16],
                  ['09:01', 0.2],
                  ['09:02', 0.18],
                  ['09:03', 0.3],
                  ['09:04', 0.44],
                  ['09:05', 0.96],
                  ['09:06', 0.88],
                  ['09:07', 0.4],
                  ['09:08', 0.24],
                  ['09:09', 0.2],
                ]}
              />
            </Box>
            <div className="flex min-h-0 flex-col gap-5">
              <Box title="Passes left">
                <Rows
                  on={0}
                  items={[
                    ['price-sync', 'Waits 2 seconds', '0 of 10'],
                    ['the website', 'Walks in', '8 of 10'],
                    ['a phone app', 'Walks in', '10 of 10'],
                  ]}
                />
              </Box>
              <Box title="What it was told" strong>
                <span className="text-[21px] leading-snug">
                  Too many at once. Try again in 2 seconds.
                </span>
              </Box>
            </div>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'A burst is allowed',
          text: 'The tall bars got in. Passes saved up in the quiet minutes paid for them.',
          at: [0.5, 0.55],
        },
        {
          title: 'Only the busy one waits',
          text: 'Everyone has their own passes. One loud script does not slow down the person beside it.',
          at: [0.85, 0.4],
        },
        {
          title: 'It says when to come back',
          text: '“No” makes a script ask again at once. “In 2 seconds” makes it wait.',
          at: [0.85, 0.82],
        },
      ],
    },
    phones: {
      title: 'The other side of the door',
      text: 'What people see when they have to wait, and what I see when they do.',
      names: ['wait', 'now', 'who', 'set', 'try', 'told'],
      views: [
        <App
          key="wait"
          title="One moment"
          small="Lots of people are signing in"
          action="It will try by itself"
        >
          <Dial part={0.7} value="2" text="seconds" />
          <Tip icon={Clock}>You have not done anything wrong.</Tip>
        </App>,
        <App key="now" title="Calm" small="Right now" tabs={gate}>
          <Bars
            on={[5]}
            items={[
              ['08', 0.2],
              ['09', 0.9],
              ['10', 0.4],
              ['11', 0.3],
              ['12', 0.5],
              ['13', 0.25],
            ]}
          />
          <Rows
            items={[
              ['Walked in', 'Nearly everyone'],
              ['Waiting', 'One script'],
            ]}
          />
        </App>,
        <App
          key="who"
          title="price-sync"
          small="A script, not a person"
          action="Write to its owner"
          second="Give it more passes"
        >
          <Fields
            items={[
              ['Passes', '0 of 10'],
              ['A new one', 'Every 2 seconds'],
              ['In a hurry since', '09:05'],
            ]}
          />
        </App>,
        <App
          key="set"
          title="How many passes?"
          small="For each visitor"
          action="Use these"
          tabs={undefined}
        >
          <Chips items={['5', '10', '20', '50']} on={1} />
          <Big value="10" text="then one more every 2 seconds" />
          <Tip>A person never notices. A busy script does.</Tip>
        </App>,
        <App key="try" title="Press it fast" small="Try to run out" action="Ask again">
          <Tiles
            columns={5}
            on={[0, 1, 2]}
            items={['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map((pass) => [pass])}
          />
          <Rows
            items={[
              ['Left', '3 of 10'],
              ['Next one', 'In a second'],
            ]}
          />
        </App>,
        <App key="told" title="What it says" small="In the reply" tabs={gate} on={2}>
          <Words text={['Too many at once.', 'Try again in *2 seconds*.', 'Your work is saved.']} />
        </App>,
      ],
    },
  },
  nextup: {
    opening:
      'Nobody says “thirty sixteen star star five”. They say every Friday at half past four, and they mean it.',
    facts: [
      ['Size', 'A small list of words'],
      ['Needs', 'A sentence'],
      ['Used for', 'Reports, backups, watering plants'],
      ['Speaks', 'English, for now'],
    ],
    desk: {
      title: 'You read the dates, not the rule',
      text: 'The week is the answer. If the block is on the wrong day, you see it before you save.',
      view: (
        <Desk
          name="nextup"
          label="Nextup on a computer: a sentence at the top, and the week it makes"
          nav={['New plan', 'Plans', 'Ran', 'Words']}
          small="You wrote"
          title="every friday at 4:30 pm"
          action="Save the plan"
        >
          <Cols sizes="1.8fr 1fr">
            <Week
              days={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
              items={[
                [0, 0, 1, 'Backup'],
                [1, 0, 1, 'Backup'],
                [2, 0, 1, 'Backup'],
                [2, 2, 1, 'Water plants'],
                [3, 0, 1, 'Backup'],
                [4, 0, 1, 'Backup'],
                [4, 3, 2, '16:30', true],
              ]}
            />
            <div className="flex min-h-0 flex-col gap-5">
              <Box title="The next four">
                <Rows
                  on={0}
                  items={[
                    ['Friday 8 May', '16:30', 'First'],
                    ['Friday 15 May', '16:30'],
                    ['Friday 22 May', '16:30'],
                    ['Friday 29 May', '16:30'],
                  ]}
                />
              </Box>
            </div>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Your own words stay',
          text: 'The sentence is the name of the plan. In a year you will still know what it does.',
          at: [0.38, 0.18],
        },
        {
          title: 'A real week',
          text: 'It sits beside the plans you already have, so two heavy jobs do not land together.',
          at: [0.55, 0.6],
        },
        {
          title: 'Four dates, always',
          text: 'The first could be luck. By the fourth you can see the pattern.',
          at: [0.85, 0.5],
        },
      ],
    },
    phones: {
      title: 'Said while walking',
      text: 'One sentence is easy to type with a thumb. Five stars and numbers are not.',
      names: ['new', 'huh', 'next', 'off', 'all', 'ran'],
      views: [
        <App
          key="new"
          title="every friday at 4:30 pm"
          small="I read this as"
          action="Save the plan"
          second="Change it"
        >
          <Rows
            icon={CalendarDays}
            on={0}
            items={[
              ['Friday 8 May', '16:30', 'First'],
              ['Friday 15 May', '16:30'],
              ['Friday 22 May', '16:30'],
            ]}
          />
        </App>,
        <App
          key="huh"
          title="I am not sure"
          small="You wrote “fridayish”"
          action="Every friday"
          second="Let me write it again"
        >
          <Words
            text={[
              'I know days and times. I do not know *ish*.',
              'I will not guess, because a guess runs on the wrong day.',
            ]}
          />
        </App>,
        <App key="next" title="In two hours" small="Water the plants" tabs={plan}>
          <Big value="12:00" text="Wednesday, like last week" />
          <Rows
            items={[
              ['Then', 'Backup', '23:00'],
              ['After that', 'Weekly report', 'Friday'],
            ]}
          />
        </App>,
        <App key="off" title="Not this Friday" small="Just once" action="Skip 8 May">
          <Tiles
            columns={2}
            on={[0]}
            items={[
              ['8 May', 'Skip it'],
              ['15 May', 'As planned'],
              ['22 May', 'As planned'],
              ['29 May', 'As planned'],
            ]}
          />
        </App>,
        <App key="all" title="Your plans" small="In your words" tabs={plan} on={1}>
          <Rows
            items={[
              ['every day at 11 pm', 'Backup', 'Tonight'],
              ['every friday at 4:30 pm', 'Weekly report', 'Friday'],
              ['every wednesday at noon', 'Water the plants', 'Today'],
            ]}
          />
        </App>,
        <App key="ran" title="It ran" small="Friday, 16:30" tabs={plan} on={2}>
          <Card
            strong
            icon={Check}
            small="Weekly report"
            title="Right on time"
            text="The next one is 15 May"
          />
          <Chips items={['Run it again', 'Skip the next']} />
        </App>,
      ],
    },
  },
};
