import {
  Bus,
  CalendarDays,
  Check,
  Droplets,
  Heart,
  Home,
  MessageSquare,
  Package,
  Phone,
  Ship,
  Thermometer,
  Ticket,
  TriangleAlert,
  Wrench,
} from 'lucide-react';
import type { Detail } from '../shared/detail';
import {
  App,
  type AppProps,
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
  Talk,
  Tiles,
  Tip,
  Week,
  Words,
} from '../shared/screens';

const clinic: AppProps['tabs'] = [
  [CalendarDays, 'Visits'],
  [MessageSquare, 'Messages'],
  [Heart, 'You'],
];
const ferry: AppProps['tabs'] = [
  [Ship, 'Boats'],
  [Bus, 'Way round'],
  [Ticket, 'Tickets'],
];
const shop: AppProps['tabs'] = [
  [Package, 'Parcels'],
  [MessageSquare, 'Help'],
  [Home, 'Address'],
];
const heat: AppProps['tabs'] = [
  [Thermometer, 'Heat'],
  [Droplets, 'Water'],
  [Wrench, 'Help'],
];

export const details: Record<
  'missed-appointment' | 'cancelled-ferry' | 'lost-parcel' | 'cold-boiler',
  Detail
> = {
  'missed-appointment': {
    opening:
      'Nobody misses a visit on purpose. The first line of the message had to sound like someone who knows that.',
    facts: [
      ['Who reads it', 'People who feel bad already'],
      ['Who sends it', 'The desk, without typing'],
      ['Read on', 'A phone, often on a bus'],
      ['Left out', 'The word “missed” in capitals'],
    ],
    desk: {
      title: 'The desk sees who needs a person',
      text: 'The nurses kept one screen open all day. It had to show the few calls worth making, and hide the rest.',
      view: (
        <Desk
          name="Elm Street"
          label="The clinic's desk on a computer: free times this week, and two people who asked for a call"
          nav={['This week', 'Call back', 'Messages', 'Rooms']}
          small="Thursday, 10:40"
          title="Two people want a call"
          action="Call Mr Amari"
        >
          <Cols sizes="1.9fr 1fr">
            <Week
              days={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
              items={[
                [0, 0, 2, 'Full'],
                [0, 3, 2, '14:00 free', true],
                [1, 1, 3, 'Full'],
                [2, 0, 2, 'Full'],
                [2, 3, 1, 'Full'],
                [3, 1, 2, 'Full'],
                [3, 4, 1, 'Full'],
                [4, 0, 1, '09:40 free', true],
                [4, 2, 3, 'Full'],
              ]}
            />
            <Box title="Would like to talk">
              <Rows
                icon={Phone}
                on={0}
                items={[
                  ['Mr Amari', 'Missed 10:20', '4 min'],
                  ['Jo Park', 'After lunch', '13:00'],
                ]}
              />
              <Tip icon={Check}>Six more chose a new time by themselves.</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Only the calls that matter',
          text: 'People who picked a new time never appear here. The list is short, so it gets done.',
          at: [0.85, 0.4],
        },
        {
          title: 'Free times are loud',
          text: 'Everything full is grey. The desk can read a gap to someone on the phone without searching.',
          at: [0.45, 0.55],
        },
        {
          title: 'No red, anywhere',
          text: 'Red made the nurses feel late too. A missed visit is now the same colour as any other.',
          at: [0.4, 0.2],
        },
      ],
    },
    phones: {
      title: 'Every message, in the order people meet it',
      text: 'Six small screens, and none of them asks why.',
      views: [
        <App
          key="missed"
          title="You missed 10:20."
          small="That happens. Pick a new time."
          action="Friday 09:40"
          second="Call me instead"
        >
          <Rows
            icon={CalendarDays}
            on={0}
            items={[
              ['Friday', 'With Dr Osei', '09:40'],
              ['Monday', 'With Dr Osei', '14:00'],
              ['Tuesday', 'With Dr Lund', '08:20'],
            ]}
          />
        </App>,
        <App key="done" title="Friday, 09:40" small="You are booked" action="Put it in my calendar">
          <Big value="3 days" text="With Dr Osei, room 2" />
          <Tip icon={MessageSquare}>We will write on Thursday evening. Once.</Tip>
        </App>,
        <App
          key="call"
          title="We will call you"
          small="Nothing to fill in"
          action="After 13:00 is better"
        >
          <Card
            strong
            icon={Phone}
            small="Before noon"
            title="Ines, a nurse"
            text="From a number that ends in 40"
          />
          <Words
            text={['If you cannot talk, let it ring. She will try *once more* and then write.']}
          />
        </App>,
        <App
          key="before"
          title="Tomorrow at 09:40"
          small="Elm Street Clinic"
          action="I will be there"
          second="I need another time"
        >
          <Route way={2} pin="Clinic" />
          <Rows
            items={[
              ['Bring', 'Only yourself'],
              ['Lift', 'To the left of the door'],
            ]}
          />
        </App>,
        <App key="late" title="Running late?" small="Your visit is in ten minutes" tabs={clinic}>
          <Tiles
            columns={1}
            on={[0]}
            items={[
              ['Ten minutes', 'We can wait'],
              ['Half an hour', 'We will fit you in'],
              ['Not today', 'Show me new times'],
            ]}
          />
        </App>,
        <App key="talk" title="Ines" small="Nurse" tabs={clinic} on={1}>
          <Talk
            items={[
              ['them', 'Hello, no rush. Is Friday better?'],
              ['me', 'Yes. Sorry about today'],
              ['them', 'You do not have to be sorry. See you Friday.'],
            ]}
          />
        </App>,
      ],
    },
  },
  'cancelled-ferry': {
    opening:
      '“Cancelled” is a full stop. People on a cold quay need a comma, and then the way home.',
    facts: [
      ['Who reads it', 'Someone holding a bag'],
      ['Who writes it', 'The crew, in gloves'],
      ['Read from', 'Twenty metres away'],
      ['Left out', '“We apologise for”'],
    ],
    desk: {
      title: 'Two presses, then back to the boat',
      text: 'The crew choose why and which way round. They see the sign before anyone else does.',
      view: (
        <Desk
          name="Holm Ferries"
          label="The crew's screen: choose a reason and a way round, and see the sign before it changes"
          nav={['Change the sign', 'Boats', 'Buses', 'Sent']}
          small="The 15:10 to Holm"
          title="Why is it not going?"
          action="Change the sign"
        >
          <Cols sizes="1fr 1fr">
            <Tiles
              tall
              columns={2}
              on={[0]}
              items={[
                ['Wind', 'Too strong'],
                ['Ice', 'On the steps'],
                ['Engine', 'Being mended'],
                ['Crew', 'Somebody is ill'],
              ]}
            />
            <div className="flex min-h-0 flex-col gap-5">
              <Box title="Which way round?">
                <Rows
                  icon={Bus}
                  on={0}
                  items={[
                    ['Bus 4', 'Over the bridge', '15:20'],
                    ['Bus 11', 'The long way', '15:45'],
                  ]}
                />
              </Box>
              <Box title="The sign will say" strong>
                <span className="font-bold text-[40px] leading-tight tracking-[-0.03em]">
                  Take bus 4 at 15:20
                </span>
                <span className="text-[20px]">Your ticket still works</span>
              </Box>
            </div>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Four reasons are enough',
          text: 'We counted what the crew wrote on paper for a winter. Everything was one of these.',
          at: [0.35, 0.5],
        },
        {
          title: 'The way round comes first',
          text: 'The sign cannot change until a bus is picked. Bad news never goes out alone.',
          at: [0.8, 0.4],
        },
        {
          title: 'Exactly what they will read',
          text: 'The blue box is the sign, word for word. Nobody is surprised by their own message.',
          at: [0.8, 0.8],
        },
      ],
    },
    phones: {
      title: 'The sign, for people still at home',
      text: 'It is better to know in the kitchen than on the quay.',
      views: [
        <App
          key="off"
          title="Take bus 4 at 15:20"
          small="The 15:10 is not going"
          action="Show me the stop"
          second="Wait for the next boat"
        >
          <Rows
            icon={Ship}
            items={[
              ['Why', 'The wind is too strong'],
              ['Your ticket', 'It works on the bus'],
              ['You are home at', '16:05, not 15:50'],
            ]}
          />
        </App>,
        <App
          key="stop"
          title="Two minutes away"
          small="Bus 4, from the red shelter"
          tabs={ferry}
          on={1}
        >
          <Route way={1} pin="Bus 4" />
          <Steps
            done={1}
            items={[
              ['The quay', 'You are here'],
              ['Red shelter', 'Behind the café'],
              ['Holm', 'The last stop', '16:05'],
            ]}
          />
        </App>,
        <App key="ticket" title="Still good" small="Your ticket" tabs={ferry} on={2}>
          <Card
            strong
            icon={Ticket}
            small="One way to Holm"
            title="Any boat, or bus 4"
            text="Until midnight tomorrow"
          />
          <Fields
            items={[
              ['Show the driver', 'This screen'],
              ['If the phone is flat', 'Say “Holm ferry”'],
            ]}
          />
        </App>,
        <App
          key="ahead"
          title="It may not go tomorrow"
          small="Tonight, 19:30"
          action="Write to me at 06:00"
        >
          <Words text={['The wind gets up after ten. The *first two boats* should be fine.']} />
          <Rows
            icon={Ship}
            done={2}
            items={[
              ['07:10', 'Should go'],
              ['09:10', 'Should go'],
              ['11:10', 'We do not think so'],
            ]}
          />
        </App>,
        <App key="back" title="We are sailing again" small="From 17:10" tabs={ferry}>
          <Big value="17:10" text="To Strand, then Holm" />
          <Tip icon={Check}>The sea is calm enough. Bring a hat.</Tip>
        </App>,
        <App key="all" title="Today" small="From the quay" tabs={ferry}>
          <Rows
            on={1}
            items={[
              ['14:10', 'Holm', 'Left'],
              ['15:10', 'Holm', 'Bus 4'],
              ['16:10', 'Holm', 'Ask at 15:30'],
              ['17:10', 'Strand', 'On time'],
            ]}
          />
        </App>,
      ],
    },
  },
  'lost-parcel': {
    opening:
      'The shop had a form to catch the few people who lie. Everyone else had to fill it in too.',
    facts: [
      ['Who reads it', 'Someone who lost a present'],
      ['Who answers', 'Nobody, if all goes well'],
      ['Read on', 'Any screen with a browser'],
      ['Left out', 'Every box on the form'],
    ],
    desk: {
      title: 'Support gets the strange ones',
      text: 'When people are believed, the easy claims answer themselves. What is left needs a human.',
      view: (
        <Desk
          name="Packhorse"
          label="The support screen: three parcels that need a person, and the many that did not"
          address="packhorse.example/help"
          nav={['Needs a person', 'Put right', 'Vans', 'Words']}
          small="Wednesday"
          title="Three need a person"
          action="Open the first"
        >
          <Cols sizes="1.6fr 1fr">
            <Table
              on={0}
              head={['What happened', 'Who', 'They chose', 'Since']}
              rows={[
                ['Lost twice', 'Ada Wren', 'Nothing yet', '09:10'],
                ['It was medicine', 'T. Bello', 'A call', '10:25'],
                ['The box was empty', 'Lou Hart', 'Another one', '11:02'],
              ]}
            />
            <div className="flex min-h-0 flex-col gap-5">
              <Box title="Lost twice" strong>
                <span className="text-[21px] leading-snug">
                  Do not send a third by the same van. Ask Ada what would help.
                </span>
              </Box>
              <Box title="Put right without us">
                <Rows
                  done={3}
                  items={[
                    ['Sent again', 'Before noon', '14'],
                    ['Money back', 'Today', '5'],
                    ['Found next door', 'Nice', '2'],
                  ]}
                />
              </Box>
            </div>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Short by design',
          text: 'A claim only lands here when the usual two answers would be wrong.',
          at: [0.4, 0.45],
        },
        {
          title: 'It says what to do',
          text: 'The box gives the next step in a sentence, written by the person who handled the last one.',
          at: [0.85, 0.35],
        },
        {
          title: 'The good news stays in sight',
          text: 'Support asked for this list. It helps to see the day going well.',
          at: [0.85, 0.8],
        },
      ],
    },
    phones: {
      title: 'Two buttons, and then it is over',
      text: 'From “where is it” to “it is sorted” without one empty box.',
      views: [
        <App
          key="lost"
          title="We lost it."
          small="You do not need to prove anything"
          action="Send another"
          second="Give me my money back"
        >
          <Card
            icon={Package}
            small="Green kettle"
            title="Should have come Monday"
            text="It left the van and never arrived"
          />
          <Tip>Another one can be there on Friday.</Tip>
        </App>,
        <App key="late" title="Running late" small="Green kettle" tabs={shop}>
          <Steps
            done={2}
            items={[
              ['Packed', 'Saturday'],
              ['On the van', 'Monday, 07:30'],
              ['At your door', 'We thought Monday'],
              ['If not by tonight', 'We will say it is lost'],
            ]}
          />
        </App>,
        <App
          key="again"
          title="On its way again"
          small="A different van this time"
          action="Leave it with Nina"
        >
          <Big value="Friday" text="Between nine and eleven" />
          <Rows
            items={[
              ['Green kettle', 'Packed twice as well'],
              ['You pay', 'Nothing'],
            ]}
          />
        </App>,
        <App key="money" title="It is back with you" small="Sent just now" action="Done">
          <Big value="€34" text="On the card you paid with" />
          <Tip icon={Check}>Banks can be slow. If you cannot see it by Tuesday, write to us.</Tip>
        </App>,
        <App
          key="next"
          title="It turned up!"
          small="A week later"
          action="Keep it"
          second="Come and get it"
        >
          <Words
            text={[
              'Your first kettle was *next door*. Keep it, or give it to someone who needs tea.',
            ]}
          />
        </App>,
        <App key="talk" title="A person" small="Ruth, until six today" tabs={shop} on={1}>
          <Talk
            items={[
              ['me', 'It was a birthday present. It is today'],
              ['them', 'Oh no. I can have one there by five.'],
              ['me', 'Really?'],
              ['them', 'The van is two streets away from you.'],
            ]}
          />
        </App>,
      ],
    },
  },
  'cold-boiler': {
    opening:
      'F22 means the water pressure is low. It takes as much room to say so, and then you are warm again.',
    facts: [
      ['Who reads it', 'Someone in two jumpers'],
      ['Who wrote it', 'Me, beside the engineers'],
      ['Read on', 'Two lines of small type'],
      ['Left out', 'The manual'],
    ],
    desk: {
      title: 'Every fault has to pass the same test',
      text: 'We kept the sentences in one list. The engineers checked that they were true, and I checked that my neighbour understood.',
      view: (
        <Desk
          name="Varm words"
          label="The list of faults on a computer, each written as a sentence with its code beside it"
          nav={['Faults', 'Display', 'App', 'Checked']}
          small="Fault F22"
          title="The water pressure is low"
          action="Send to the boiler"
        >
          <Cols sizes="1.5fr 1fr">
            <Table
              on={0}
              head={['What it says', 'Was', 'Safe', 'Who fixes it']}
              rows={[
                ['The water pressure is low', 'F22', 'Yes', 'You'],
                ['The water is frozen outside', 'F28', 'Yes', 'You'],
                ['A fan has stopped', 'F32', 'Yes', 'Us'],
                ['The flame went out', 'F29', 'Wait', 'Us'],
                ['Turn it off now', 'F49', 'No', 'Us, today'],
              ]}
            />
            <div className="flex min-h-0 flex-col gap-5">
              <div className="grid flex-1 content-center gap-3 rounded-[24px] bg-foreground p-8 text-background">
                <span className="font-semibold text-[34px] leading-tight">Pressure is low.</span>
                <span className="text-[26px] leading-tight">Open the left tap.</span>
                <span className="text-[17px] opacity-75">F22</span>
              </div>
              <Box title="Room left">
                <span className="text-[20px]">Line one: 4 letters. Line two: 2 letters.</span>
              </Box>
            </div>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Safe is its own column',
          text: 'If the answer is no, the sentence starts with what to do. The reason can wait.',
          at: [0.5, 0.5],
        },
        {
          title: 'At the real size',
          text: 'We always saw the words on the display itself. A lovely sentence that does not fit is no use.',
          at: [0.85, 0.4],
        },
        {
          title: 'The code stays, small',
          text: 'Engineers asked for it, and they were right. It sits in the corner and bothers nobody.',
          at: [0.8, 0.55],
        },
      ],
    },
    phones: {
      title: 'The same sentence, with a little more room',
      text: 'The app says what the boiler says, then shows you which tap.',
      views: [
        <App
          key="low"
          title="The pressure is low"
          small="Safe. You can fix this."
          action="Show me the tap"
        >
          <Dial part={0.18} value="0.6" text="It should be 1.5" />
          <Tip icon={Droplets}>It often happens after you empty a radiator.</Tip>
        </App>,
        <App key="tap" title="Open the left tap" small="Slowly" action="It says 1.5 now">
          <Steps
            done={1}
            items={[
              ['Look under the boiler', 'Two taps, side by side'],
              ['Turn the left one', 'A quarter turn'],
              ['Watch the dial', 'Stop at 1.5'],
              ['Close it', 'You are done'],
            ]}
          />
        </App>,
        <App key="warm" title="Warm by seven" small="That was all" tabs={heat}>
          <Big value="17°" text="Living room, going up" />
          <Rows
            icon={Thermometer}
            items={[
              ['18:20', 'You opened the tap', '17°'],
              ['19:00', 'We think', '20°'],
            ]}
          />
        </App>,
        <App
          key="stop"
          title="Turn it off now"
          small="Do not open anything"
          action="Call 0800 000 000"
          label="Turn the boiler off now and call the number"
        >
          <Card
            strong
            icon={TriangleAlert}
            small="Then"
            title="Open a window"
            text="Wait outside the room"
          />
          <Tip icon={Phone}>Somebody always answers, at night too.</Tip>
        </App>,
        <App
          key="ours"
          title="This one is ours"
          small="A fan has stopped"
          action="Tomorrow at eight"
          second="Another time"
        >
          <Rows
            icon={Wrench}
            items={[
              ['Is it safe?', 'Yes, but it will stay cold'],
              ['Who comes', 'Emil, with the right part'],
              ['Until then', 'The shower still works'],
            ]}
          />
        </App>,
        <App key="home" title="Everything is fine" small="Varm, in the kitchen" tabs={heat}>
          <Dial part={0.52} value="1.5" text="Just right" />
          <Rows
            items={[
              ['Next check', 'In October'],
              ['Last fault', 'You fixed it'],
            ]}
          />
        </App>,
      ],
    },
  },
};
