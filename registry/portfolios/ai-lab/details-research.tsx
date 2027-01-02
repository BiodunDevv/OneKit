import {
  Bird,
  BookOpen,
  Check,
  Ear,
  Mic,
  Moon,
  Scale,
  Settings,
  TreePine,
  TriangleAlert,
  Users,
  WifiOff,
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
  Dial,
  Fields,
  Rows,
  Shot,
  Steps,
  Table,
  Talk,
  Tip,
  Words,
} from '../shared/screens';

const ears: AppProps['tabs'] = [
  [Mic, 'Speak'],
  [BookOpen, 'Notes'],
  [Settings, 'Words'],
];
const forest: AppProps['tabs'] = [
  [Bird, 'Last night'],
  [TreePine, 'Posts'],
  [Ear, 'Listen'],
];
const fair: AppProps['tabs'] = [
  [Scale, 'Results'],
  [Users, 'Who'],
  [BookOpen, 'Paper'],
];

export const details: Record<'small-ears' | 'night-choir' | 'fair-test', Detail> = {
  'small-ears': {
    opening:
      'My grandmother has talked to a great many telephones. None of them has ever understood her.',
    facts: [
      ['The question', 'Can a small model learn a small language?'],
      ['With', 'Two universities, one radio station'],
      ['Took', 'Two years'],
      ['Runs on', 'A phone from 2017, without signal'],
    ],
    desk: {
      title: 'We listened to what it got wrong',
      text: 'A score hides everything interesting. So we built a page to hear each mistake, and sorted them by what had caused them.',
      view: (
        <Desk
          name="Small Ears"
          label="A page for listening to a speech model’s mistakes: what was said, what it heard, and why"
          nav={['Mistakes', 'Voices', 'Words', 'Paper']}
          small="Test 14, 212 mistakes"
          title="It gets lost in the market"
          action="Play them all"
        >
          <Cols sizes="1.6fr 1fr">
            <Box title="What it heard">
              <Table
                head={['Said', 'Heard', 'Why']}
                on={0}
                rows={[
                  ['two goats', 'two coats', 'Loud market'],
                  ['the day after', 'today after', 'Spoke fast'],
                  ['Wairimu', 'why remove', 'A name'],
                  ['one thousand', 'one thousand', 'Right!'],
                ]}
              />
            </Box>
            <Box title="Where mistakes come from">
              <Bars
                on={[0]}
                items={[
                  ['Noise', 92],
                  ['Names', 61],
                  ['Speed', 38],
                  ['Age', 20],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'You can hear it',
          text: 'Each row plays. After an hour of markets, I knew what the next test had to be.',
          at: [0.4, 0.45],
        },
        {
          title: 'Names are people',
          text: 'It was worst at names, and names matter most. We collected nine hundred more of them.',
          at: [0.4, 0.62],
        },
        {
          title: 'Age is low',
          text: 'We were proud of this one. Most models do badly with older voices. Ours had learned from radio.',
          at: [0.88, 0.6],
        },
      ],
    },
    phones: {
      title: 'The test that counted',
      text: 'I gave it to my grandmother. She told it about a cow for eleven minutes.',
      views: [
        <App key="talk" title="I am listening" small="No signal needed" tabs={ears}>
          <Card strong icon={Mic} title="0:42" text="Speak as you would to a neighbour" />
          <Tip icon={WifiOff}>Nothing leaves this phone.</Tip>
        </App>,
        <App key="note" title="About the cow" small="Your note, 11 minutes" tabs={ears} on={1}>
          <Words
            text={[
              'She is called *Njeri* and she does not like the new gate.',
              'The man said *two thousand*. I told him to go home.',
            ]}
          />
        </App>,
        <App
          key="ask"
          title="Did I hear this right?"
          small="One word"
          action="Yes"
          second="No, let me say it"
        >
          <Words large text={['“two *goats*”']} />
        </App>,
        <App key="names" title="Names I know" small="From you" tabs={ears} on={2}>
          <Rows
            items={[
              ['Njeri', 'A cow'],
              ['Wairimu', 'Your sister'],
              ['Mwangi', 'There are four'],
            ]}
          />
        </App>,
      ],
    },
  },
  'night-choir': {
    opening:
      'You can count the birds in a forest by looking. Or you can be quiet, and let them tell you.',
    facts: [
      ['The question', 'Is this forest getting quieter?'],
      ['With', 'Rangers, and one patient bird expert'],
      ['Took', 'Three rainy seasons'],
      ['Hears', '61 kinds of bird, two kinds of frog'],
    ],
    desk: {
      title: 'A whole night, on one screen',
      text: 'Forty small boxes sit in trees and listen. In the morning the rangers see who sang, and where it was too quiet.',
      view: (
        <Desk
          name="Night Choir"
          label="A forest listening page: a photo of misty trees and the birds heard last night"
          address="nightchoir.example"
          top
          nav={['Last night', 'Posts', 'Kinds', 'Not sure']}
          small="Post 12, by the river"
          title="31 kinds of bird"
          action="Listen to post 12"
        >
          <Cols sizes="1.1fr 1.3fr">
            <Shot tall src="photo-1759434188758-194121b6169b" />
            <Box title="Who sang, hour by hour">
              <Bars
                tall
                on={[5, 6]}
                items={[
                  ['19', 64],
                  ['21', 30],
                  ['23', 22],
                  ['1', 18],
                  ['3', 26],
                  ['5', 96],
                  ['6', 88],
                ]}
              />
              <Rows
                items={[
                  ['A turaco', 'Three times, near five', 'Sure'],
                  ['An owl?', 'Send it to Kiprono', 'Not sure'],
                ]}
              />
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Not sure goes to Kiprono',
          text: 'They have listened to birds for forty years. The model asks them about six times a night, and learns.',
          at: [0.8, 0.78],
        },
        {
          title: 'Silence is a result',
          text: 'One post went quiet for a week. Somebody had been cutting trees there.',
          at: [0.8, 0.5],
        },
        {
          title: 'The place is hidden',
          text: 'If a rare bird sings, the page does not say where. Some people would like to know that too much.',
          at: [0.3, 0.16],
        },
      ],
    },
    phones: {
      title: 'Carried along the path at six',
      text: 'The rangers walk past the posts anyway. Now they know which one to stop at.',
      views: [
        <App
          key="night"
          photo="photo-1628841380003-90e0e39b3ba1"
          title="31 kinds"
          small="Last night"
          tabs={forest}
        >
          <Chips items={['Loud near five', 'One new']} />
        </App>,
        <App
          key="quiet"
          title="Post 9 is quiet"
          small="For four nights"
          action="I will go and look"
        >
          <Fields
            items={[
              ['Usually', '24 kinds'],
              ['Last night', '5 kinds'],
              ['The box', 'Works fine'],
            ]}
          />
          <Tip icon={TriangleAlert}>Go in twos.</Tip>
        </App>,
        <App
          key="ask"
          title="Is this an owl?"
          small="For Kiprono, 02:14"
          action="Yes, an owl"
          second="No"
        >
          <Dial part={0.52} value="52" text="in 100, says the model" />
        </App>,
        <App key="year" title="Is it quieter?" small="Three years" tabs={forest}>
          <Bars
            on={[2]}
            items={[
              ['2022', 74],
              ['2023', 70],
              ['2024', 79],
            ]}
          />
          <Tip icon={Moon}>No. But three years is not long, for a forest.</Tip>
        </App>,
      ],
    },
  },
  'fair-test': {
    opening:
      'Everyone’s model was the best. It said so in the title. So I built a test where nobody could mark their own homework.',
    facts: [
      ['The question', 'Who is it bad for?'],
      ['With', 'Nine labs, two of them unhappy'],
      ['Took', 'One year, and it goes on'],
      ['Open', 'All of it, except the answers'],
    ],
    desk: {
      title: 'The worst number comes first',
      text: 'Most tables show an average. This one shows the group of people for whom the model works worst, because they are the ones who will notice.',
      view: (
        <Desk
          name="Fair Test"
          label="Results of a test for speech models: for each one, the best group and the worst group"
          address="fairtest.example"
          top
          nav={['Results', 'Who', 'How', 'Take part']}
          small="Round 4, nine models"
          title="Good for most is not good"
          action="Test your model"
        >
          <Cols sizes="1.6fr 1fr">
            <Box title="Words it got right, in 100">
              <Table
                head={['', 'Worst group', 'Best group', 'Gap']}
                on={0}
                rows={[
                  ['Model C', '84', '91', '7'],
                  ['Model F', '80', '94', '14'],
                  ['Model A', '61', '96', '35'],
                  ['Model H', '58', '90', '32'],
                ]}
              />
            </Box>
            <Box title="Model A">
              <Rows
                items={[
                  ['Best', 'Young, in a quiet room', '96'],
                  ['Worst', 'Over 70, on a phone', '61'],
                ]}
              />
              <Tip icon={Scale}>It would win on the average.</Tip>
            </Box>
          </Cols>
        </Desk>
      ),
      notes: [
        {
          title: 'Sorted by the worst',
          text: 'Model A came first everywhere else. Here it is third, and its makers wrote to me about it.',
          at: [0.35, 0.62],
        },
        {
          title: 'We hold the answers',
          text: 'You send us the model and we run it. You cannot practise on the questions.',
          at: [0.88, 0.16],
        },
        {
          title: 'People, not “data”',
          text: 'Each group is described in words that its members agreed to.',
          at: [0.88, 0.5],
        },
      ],
    },
    phones: {
      title: 'Read by people who buy these things',
      text: 'A hospital used it to choose. They did not read the paper. They read one sentence.',
      views: [
        <App key="one" title="Model C" small="Round 4" tabs={fair}>
          <Words large text={['It works *almost as well* for older people as for young ones.']} />
          <Fields
            items={[
              ['Worst', '84 in 100'],
              ['Best', '91 in 100'],
            ]}
          />
        </App>,
        <App key="who" title="Who was asked" small="2,400 people" tabs={fair} on={1}>
          <Rows
            items={[
              ['Over 70', 'Said yes, and were paid', '410'],
              ['On a phone', 'In a street', '620'],
              ['Learned it later', 'As adults', '380'],
            ]}
          />
        </App>,
        <App key="mail" title="A lab wrote to us" small="Model A" action="Write back">
          <Talk
            items={[
              ['them', 'Your test is unfair to us.'],
              ['me', 'Which group should I leave out?'],
              ['them', 'We will send a new version.'],
            ]}
          />
        </App>,
        <App key="again" title="Test it again" small="Model A, second try" tabs={fair}>
          <Steps
            done={3}
            items={[
              ['Sent', 'On Monday'],
              ['Run', 'Nobody watched', '4 h'],
              ['Worst group', '61 became 79'],
              ['Published', 'Both numbers stay'],
            ]}
          />
          <Tip icon={Check}>That was the point of it.</Tip>
        </App>,
      ],
    },
  },
};
