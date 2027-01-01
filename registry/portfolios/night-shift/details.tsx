import {
  BookOpen,
  FileText,
  Mic,
  Phone as PhoneIcon,
  Settings,
  ShieldCheck,
  Waves,
  Wind,
} from 'lucide-react';
import type { Detail } from '../shared/detail';
import {
  App,
  Bars,
  Big,
  Box,
  Card,
  Chips,
  Cols,
  Desk,
  Dial,
  Fields,
  Route,
  Rows,
  Shot,
  Steps,
  Table,
  Talk,
  Tip,
  Words,
} from '../shared/screens';
import { ForemanScreen, KelpScreen, MarginalScreen, SecondPassScreen } from './screens';

export const details: Record<'marginal' | 'foreman' | 'kelp' | 'second-pass', Detail> = {
  marginal: {
    opening:
      'A good reading companion is mostly quiet. It knows the page you are on, and it would rather say nothing than spoil the next one.',
    facts: [
      ['My part', 'Design and prototype'],
      ['With', 'Two editors, one engineer'],
      ['Took', 'Five months'],
      ['Runs on', 'Readers, phones, computers'],
    ],
    desk: {
      title: 'For editors, the margin is a desk',
      text: 'The same assistant, next to a draft. It finds the cousin with two names and points at the pages.',
      view: (
        <Desk
          name="Marginal"
          label="Marginal on a laptop: a draft with one name marked, and the pages where it changes"
          nav={['The draft', 'People', 'Places', 'Questions']}
          small="Chapter four"
          title="The ferry does not wait"
          action="Ask about this"
        >
          <Cols sizes="1.6fr 1fr">
            <Words
              large
              text={[
                'The fog had eaten the far side. *Aslak* counted the coins and gave them back.',
                '“Not tonight,” he said. “Tonight the water wants paying, and it does not take money.”',
                'She stood on the boards until the lamp was gone.',
              ]}
            />
            <Box title="Two names, one man">
              <Rows
                items={[
                  ['Aslak', 'Pages 41, 44 and 52', '3'],
                  ['Aksel', 'Page 88', '1'],
                ]}
              />
              <Tip icon={BookOpen}>Page 88 may be a slip. I have not changed it.</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Points, never edits',
          text: 'It shows the line and the page. The editor decides if it was a slip or a secret.',
          at: [0.85, 0.5],
        },
        {
          title: 'One question at a time',
          text: 'There is no list of errors. Nobody wants to open a draft and see a list of errors.',
          at: [0.4, 0.5],
        },
        {
          title: 'The text stays large',
          text: 'The book keeps most of the screen. The assistant gets what is left.',
          at: [0.4, 0.3],
        },
      ],
    },
    phones: {
      title: 'In bed, on the bus, one page at a time',
      text: 'Answers are two lines long, so that the book gets you back quickly.',
      views: [
        <MarginalScreen key="ask" />,
        <App
          key="ahead"
          title="I have not read that yet"
          small="You are on page 112"
          action="Back to the book"
        >
          <Talk
            items={[
              ['me', 'Does she ever cross?'],
              ['them', 'That would be after page 112. I only know what you know.'],
            ]}
          />
          <Tip icon={BookOpen}>It gets each page when you turn it.</Tip>
        </App>,
        <App key="people" title="People so far" small="Up to page 112">
          <Rows
            items={[
              ['Aslak', 'The ferryman', '41'],
              ['Runhild', 'Waits on the boards', '12'],
              ['The boy', 'Has no name yet', '97'],
              ['The widow', 'Sells the lamp', '60'],
            ]}
          />
          <Tip>Numbers are where you met them.</Tip>
        </App>,
        <App key="notes" title="Your margin" small="Three notes">
          <Card small="Page 41" title="“The water wants paying”" text="Read this one out loud." />
          <Card strong small="Page 97" title="Who is the boy?" text="Asked twice" />
          <Card small="Page 103" title="The lamp again" />
        </App>,
        <App key="quiet" title="How much should I say?" action="Keep it like this">
          <Chips items={['Short', 'A little more']} />
          <Dial part={0.48} value="112" text="of 236 pages read" />
          <Tip icon={Settings}>It never writes in the book unless you ask.</Tip>
        </App>,
      ],
    },
  },
  foreman: {
    opening:
      'Nobody on a building site wants to type. So the report begins with a voice, and ends with a person who has read it.',
    facts: [
      ['My part', 'Research, design, voice'],
      ['With', 'Ingrid and her crew'],
      ['Took', 'Eight months'],
      ['Runs on', 'Phones and the site office'],
    ],
    desk: {
      title: 'The office reads it the same evening',
      text: 'Gaps are left open on purpose. A blank is more honest than a guess.',
      view: (
        <Desk
          name="Foreman"
          label="Foreman on a laptop: today’s report with one gap marked, the size of the bolts"
          nav={['Today', 'This week', 'Orders', 'People']}
          small="Signed by Ingrid at 16:20"
          title="North building, Tuesday"
          action="Order bolts"
        >
          <Cols sizes="1.5fr 1fr">
            <Table
              on={1}
              head={['What was said', 'At', 'State']}
              rows={[
                ['North stairs are done', '15:42', 'Done'],
                ['Short of bolts', '15:42', 'Size missing'],
                ['Crane leaves at noon', '15:43', 'Tomorrow'],
                ['Two people off sick', '15:44', 'Noted'],
                ['Rain came in on level 3', '15:44', 'Photo'],
              ]}
            />
            <Box title="Level 3">
              <Shot tall src="photo-1643704169438-efd6d5707214" />
              <Tip icon={Mic}>“Rain came in by the lift, about a bucket.”</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Said, then written',
          text: 'Each line keeps the time it was spoken. The sound itself is deleted after signing.',
          at: [0.4, 0.45],
        },
        {
          title: 'A gap is allowed',
          text: '“Size missing” is the most useful thing on the page. Somebody can still go and look.',
          at: [0.55, 0.5],
        },
        {
          title: 'Nothing leaves unsigned',
          text: 'The office cannot see a report until the person who spoke has read it.',
          at: [0.35, 0.15],
        },
      ],
    },
    phones: {
      title: 'Two minutes, with gloves on',
      text: 'One large button, a voice that repeats the numbers, and a page to sign.',
      views: [
        <ForemanScreen key="talk" />,
        <App
          key="listen"
          title="I am listening"
          small="Hold the phone or put it down"
          action="I am finished"
        >
          <Bars
            items={[
              ['a', 20],
              ['b', 48],
              ['c', 74],
              ['d', 38],
              ['e', 92],
              ['f', 60],
              ['g', 30],
              ['h', 66],
              ['i', 24],
            ]}
            on={[2, 4, 7]}
          />
          <Words large text={['“North stairs are done, but we are *short of bolts*.”']} />
        </App>,
        <App key="ask" title="One question" action="Say the size" second="Leave it blank">
          <Talk
            items={[
              ['me', 'We are short of bolts.'],
              ['them', 'Which size? I did not catch it over the saw.'],
            ]}
          />
          <Tip icon={Mic}>It asks once. Then it leaves a gap.</Tip>
        </App>,
        <App
          key="sign"
          title="Read it before they do"
          small="Tuesday, five lines"
          action="Sign and send"
        >
          <Rows
            done={4}
            items={[
              ['North stairs are done', '15:42'],
              ['Crane leaves at noon', '15:43'],
              ['Two people off sick', '15:44'],
              ['Rain on level 3', 'With a photo'],
              ['Bolts, size missing', '15:42'],
            ]}
          />
        </App>,
        <App key="week" title="This week" small="North building">
          <Steps
            done={2}
            items={[
              ['Monday', 'Floor poured on level 2', 'Signed'],
              ['Tuesday', 'Stairs done, short of bolts', 'Signed'],
              ['Wednesday', 'Crane leaves at noon', ''],
              ['Thursday', 'Windows arrive', ''],
            ]}
          />
        </App>,
      ],
    },
  },
  kelp: {
    opening:
      'Three forecasts look at the same sea and say different things. Most apps hide that. For a small boat, it is the most important part.',
    facts: [
      ['My part', 'Design and words'],
      ['With', 'The harbour master'],
      ['Took', 'One winter'],
      ['Runs on', 'Phones and a screen on the quay'],
    ],
    desk: {
      title: 'The screen by the coffee machine',
      text: 'All three forecasts, side by side. Where they part, the page says so in large letters.',
      view: (
        <Desk
          name="Kelp"
          label="Kelp on a laptop: three forecasts agree until eleven and then part"
          nav={['Today', 'Tomorrow', 'Routes', 'Forecasts']}
          small="Read at 06:10"
          title="Calm until ten. Then they disagree."
        >
          <Cols sizes="1fr 1fr 1fr">
            <Box title="Coast">
              <Bars
                tall
                items={[
                  ['6', 18],
                  ['8', 20],
                  ['10', 26],
                  ['12', 34],
                  ['14', 38],
                ]}
                on={[0, 1, 2]}
              />
            </Box>
            <Box title="Inshore">
              <Bars
                tall
                items={[
                  ['6', 16],
                  ['8', 22],
                  ['10', 28],
                  ['12', 62],
                  ['14', 78],
                ]}
                on={[0, 1, 2]}
              />
            </Box>
            <Box title="Open sea">
              <Bars
                tall
                items={[
                  ['6', 20],
                  ['8', 20],
                  ['10', 30],
                  ['12', 50],
                  ['14', 92],
                ]}
                on={[0, 1, 2]}
              />
            </Box>
          </Cols>
          <Tip icon={Wind}>Two of three say strong wind after noon. One says it stays calm.</Tip>
        </Desk>
      ),
      notes: [
        {
          title: 'Side by side',
          text: 'The same hours and the same scale, so that your eye can find where they part.',
          at: [0.5, 0.5],
        },
        {
          title: 'Colour means all agree',
          text: 'Only the hours in colour are shared by all three. The grey ones are still an argument.',
          at: [0.3, 0.6],
        },
        {
          title: 'It never says safe',
          text: 'There is no green light on this page, and there never will be.',
          at: [0.5, 0.2],
        },
      ],
    },
    phones: {
      title: 'One sentence, before you untie the rope',
      text: 'It fits on a wet phone in one hand, and it always says how old it is.',
      views: [
        <KelpScreen key="now" />,
        <App
          key="route"
          title="Across the sound"
          small="Your usual way"
          action="Ask about the way back"
        >
          <Route way={0} pin="You" />
          <Rows
            items={[
              ['Before ten', 'All three say calm'],
              ['After eleven', 'They disagree'],
              ['Way back', 'Nobody agrees'],
            ]}
          />
        </App>,
        <App key="safe" title="Is it safe?" small="I cannot say that">
          <Talk
            items={[
              ['me', 'So is it safe to go?'],
              ['them', 'I can only tell you what the forecasts say. The sea decides the rest.'],
              ['me', 'And what do they say?'],
              ['them', 'Calm before ten. After that, two say wind.'],
            ]}
          />
        </App>,
        <App key="old" title="This is too old" small="No signal since 05:40" action="Try again">
          <Big value="3 h" text="is the oldest forecast it will use" />
          <Tip icon={Waves}>Look at the water, or ask on channel 16.</Tip>
        </App>,
        <App key="boat" title="Your boat" small="So that wind means something" action="Save">
          <Fields
            items={[
              ['Length', 'Six metres'],
              ['Engine', 'Ten, and one oar'],
              ['You turn round at', 'Waves over one metre'],
            ]}
          />
        </App>,
      ],
    },
  },
  'second-pass': {
    opening:
      'An unopened letter gets heavier every week. The first sentence has to make it light enough to pick up.',
    facts: [
      ['My part', 'Design and plain words'],
      ['With', 'Three advisers'],
      ['Took', 'Six months'],
      ['Runs on', 'Phones and the advice office'],
    ],
    desk: {
      title: 'For the adviser, the bag is already sorted',
      text: 'With permission, the letters arrive in order: what is due first, and what can wait.',
      view: (
        <Desk
          name="Second Pass"
          label="Second Pass on a laptop: five letters in order, the first needs a form by 14 March"
          nav={['Today', 'Letters', 'Forms', 'Calls']}
          small="Shared for this visit only"
          title="Five letters, one is urgent"
          action="Open the form"
        >
          <Cols sizes="1.4fr 1fr">
            <Table
              on={0}
              head={['From', 'By', 'Wants']}
              rows={[
                ['Housing office', '14 March', 'One form'],
                ['Water company', '30 March', 'A meter photo'],
                ['Bank', 'No date', 'Nothing'],
                ['Housing office', 'Past', 'Nothing now'],
                ['School', '2 April', 'A signature'],
              ]}
            />
            <Box title="In plain words">
              <Words
                text={[
                  'Nothing has been decided yet.',
                  'They want to know *who lives in the flat*. It is the same form as last year.',
                ]}
              />
              <Shot tall src="photo-1526554850534-7c78330d5f90" />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Sorted by what it wants',
          text: 'Not by who sent it. Two of the five letters want nothing at all.',
          at: [0.4, 0.5],
        },
        {
          title: 'For one visit',
          text: 'When the visit ends, the office can no longer see the letters.',
          at: [0.3, 0.15],
        },
        {
          title: 'The letter is still there',
          text: 'The plain words sit next to the real ones. An adviser can check every line.',
          at: [0.85, 0.5],
        },
      ],
    },
    phones: {
      title: 'Take a photo. Breathe out.',
      text: 'What has not happened, what they want, and who picks up the phone.',
      views: [
        <SecondPassScreen key="read" />,
        <App
          key="photo"
          title="Hold it flat"
          small="One page at a time"
          action="Take the photo"
          label="Second Pass: hold the letter flat and take a photo"
        >
          <Shot tall src="photo-1526554850534-7c78330d5f90" />
          <Tip icon={ShieldCheck}>The photo stays on this phone.</Tip>
        </App>,
        <App key="want" title="They want one form" small="By 14 March" action="Fill it in with me">
          <Rows
            items={[
              ['Who lives with you', 'Two names'],
              ['Since when', 'A month is enough'],
              ['Your signature', 'At the end'],
            ]}
          />
          <Tip icon={FileText}>It takes about ten minutes.</Tip>
        </App>,
        <App
          key="person"
          title="Talk to a person"
          small="They know this letter"
          action="Call Hanne"
        >
          <Card
            strong
            icon={PhoneIcon}
            small="Advice office"
            title="Hanne"
            text="Picks up until four today"
          />
          <Rows
            items={[
              ['Bring', 'The letter, and your keys'],
              ['It costs', 'Nothing'],
              ['Language', 'They can find an interpreter'],
            ]}
          />
        </App>,
        <App key="pile" title="The pile is smaller" small="Three read, two to go">
          <Rows
            done={3}
            items={[
              ['Bank', 'Wanted nothing'],
              ['Housing office', 'The old one'],
              ['School', 'Signed'],
              ['Water company', 'Until 30 March'],
              ['Housing office', 'Until 14 March'],
            ]}
          />
        </App>,
      ],
    },
  },
};
