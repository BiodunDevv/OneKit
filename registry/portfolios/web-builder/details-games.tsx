import {
  Flag,
  Gamepad2,
  Heart,
  Lightbulb,
  Mountain,
  Settings,
  Ship,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import type { Detail } from '../shared/detail';
import {
  App,
  type AppProps,
  Bars,
  Big,
  Chips,
  Fields,
  Rows,
  Talk,
  Tiles,
  Tip,
  Words,
} from '../shared/screens';
import { ferry, jump, lantern, Play, Screen } from './worlds';

const hill: AppProps['tabs'] = [
  [Lightbulb, 'Play'],
  [Mountain, 'Hill'],
  [Settings, 'You'],
];
const sky: AppProps['tabs'] = [
  [Flag, 'Levels'],
  [Trophy, 'Friends'],
  [Heart, 'Made by you'],
];
const sea: AppProps['tabs'] = [
  [Ship, 'Today'],
  [Users, 'People'],
  [Star, 'Past days'],
];

export const details: Record<'lantern-hill' | 'one-jump' | 'last-ferry', Detail> = {
  'lantern-hill': {
    opening:
      'You have a lantern and a hill. The lantern gets smaller. That is the whole game, and it took me two years to take the rest out.',
    facts: [
      ['My part', 'Everything except the music'],
      ['With', 'Sefo, on a borrowed cello'],
      ['Took', 'Two years'],
      ['Length', 'One evening'],
    ],
    desk: {
      title: 'The dark is drawn, not painted black',
      text: 'Every square on the hill has a colour. You only see the ones that the light can reach.',
      view: (
        <Screen
          draw={lantern}
          hud={['Lantern 62', 'Step 148']}
          label="Lantern Hill on a computer: a small person climbs a dark hill with a glowing lantern"
        />
      ),
      notes: [
        {
          title: 'Three rings of light',
          text: 'Bright, warm and nearly gone. Players learn to read the edge in about a minute.',
          at: [0.5, 0.35],
        },
        {
          title: 'Trees you hear first',
          text: 'In the dark, they creak. Then the light finds them, and you are already afraid.',
          at: [0.82, 0.35],
        },
        {
          title: 'No map',
          text: 'Up is the only direction. People thank me for that.',
          at: [0.9, 0.06],
        },
      ],
    },
    phones: {
      title: 'Played with one thumb, in bed',
      text: 'I made it for that moment when you should be asleep. So it is quiet, and it ends.',
      views: [
        <Play
          key="play"
          draw={lantern}
          hud={['Lantern 62', 'Step 148']}
          label="Lantern Hill on a phone: a lantern lights a small part of a dark hill"
        />,
        <App key="hill" title="Halfway" small="The hill" tabs={hill} on={1}>
          <Bars
            on={[3]}
            items={[
              ['Gate', 12],
              ['Well', 28],
              ['Bell', 44],
              ['You', 58],
              ['Hut', 78],
              ['Top', 100],
            ]}
          />
          <Tip icon={Lightbulb}>There is oil at the hut. Probably.</Tip>
        </App>,
        <App key="rest" title="Rest here?" small="Step 148" action="Blow out the light">
          <Words large text={['The hill will *wait*. It has done this before.']} />
        </App>,
        <App key="you" title="Easier on the eyes" small="Settings" tabs={hill} on={2}>
          <Fields
            items={[
              ['Shaking', 'Off'],
              ['Light', 'A little wider'],
              ['Sounds', 'Also as words'],
              ['One hand', 'Left'],
            ]}
          />
        </App>,
      ],
    },
  },
  'one-jump': {
    opening:
      'You may jump once in every level. My nephew said that was stupid. Then he played for three hours.',
    facts: [
      ['My part', 'Design and code'],
      ['With', 'Ottilie, who drew the clouds'],
      ['Took', 'Six months'],
      ['Levels', '64, and then yours'],
    ],
    desk: {
      title: 'Sixty-four ways to spend one jump',
      text: 'Each level fits on one screen, so you can see the whole problem before you move.',
      view: (
        <Screen
          draw={jump}
          hud={['Level 12', 'Jumps 1']}
          label="One Jump on a computer: steps in a blue sky, a yellow square in the air and a flag"
        />
      ),
      notes: [
        {
          title: 'The number one',
          text: 'It is always there, and it always says 1 or 0. It is the best joke in the game.',
          at: [0.92, 0.06],
        },
        {
          title: 'You can fall',
          text: 'Falling is free. Most of the answers start with letting go.',
          at: [0.28, 0.5],
        },
        {
          title: 'The flag is near',
          text: 'You always see the end. It makes you believe that it is easy.',
          at: [0.9, 0.35],
        },
      ],
    },
    phones: {
      title: 'Two minutes, or the whole train ride',
      text: 'A level starts again in a quarter of a second. Nobody puts the phone down in a quarter of a second.',
      views: [
        <Play
          key="play"
          draw={jump}
          hud={['Level 12', 'Jumps 1']}
          label="One Jump on a phone: a yellow square is in the air between green steps"
        />,
        <App key="levels" title="Twelve of 64" small="Levels" tabs={sky}>
          <Tiles
            columns={4}
            on={[11]}
            items={[
              '1',
              '2',
              '3',
              '4',
              '5',
              '6',
              '7',
              '8',
              '9',
              '10',
              '11',
              '12',
              '13',
              '14',
              '15',
              '16',
            ].map((name) => [name])}
          />
        </App>,
        <App key="friends" title="Level 12" small="Falls before the flag" tabs={sky} on={1}>
          <Rows
            icon={Trophy}
            on={1}
            items={[
              ['Bruno', 'He had help', '4'],
              ['You', 'This morning', '9'],
              ['Auntie Rosa', 'Still trying', '61'],
            ]}
          />
        </App>,
        <App key="make" title="Your own level" small="Made by you" action="Play it first">
          <Chips items={['Step', 'Spikes', 'Flag']} on={2} />
          <Tip icon={Flag}>You can only share a level that you have finished yourself.</Tip>
          <Fields
            items={[
              ['Name', 'Sorry, Bruno'],
              ['Your falls', '23'],
            ]}
          />
        </App>,
      ],
    },
  },
  'last-ferry': {
    opening:
      'Everyone wants to go home, and nobody wants to sit beside the man with the accordion.',
    facts: [
      ['My part', 'Rules, code and bad jokes'],
      ['With', 'Ama, who wrote the people'],
      ['Took', 'Nine months'],
      ['New puzzle', 'Every day at six'],
    ],
    desk: {
      title: 'One boat a day',
      text: 'Everybody in the world gets the same passengers. You have until midnight to seat them.',
      view: (
        <Screen
          draw={ferry}
          hud={['Tuesday', '3 unhappy']}
          label="Last Ferry on a computer: a small boat from above with passengers in their seats"
        />
      ),
      notes: [
        {
          title: 'Each face has one rule',
          text: 'She needs a window. He is afraid of geese. You meet them by getting it wrong.',
          at: [0.45, 0.4],
        },
        {
          title: 'Three unhappy',
          text: 'The only score. Zero is possible every day, and I check that by hand.',
          at: [0.92, 0.06],
        },
        {
          title: 'Empty seats',
          text: 'They look like a gift. They are where the trouble starts.',
          at: [0.56, 0.6],
        },
      ],
    },
    phones: {
      title: 'A small thing to do over breakfast',
      text: 'One puzzle a day, and then it tells you to go outside.',
      views: [
        <Play
          key="play"
          draw={ferry}
          hud={['Tuesday', '3 unhappy']}
          label="Last Ferry on a phone: passengers on a small boat from above"
        />,
        <App key="who" title="Mr Okoro" small="On the boat today" tabs={sea} on={1}>
          <Talk
            items={[
              ['them', 'I will sit anywhere.'],
              ['them', 'Not there.'],
              ['me', 'By the window?'],
              ['them', 'With the geese?'],
            ]}
          />
        </App>,
        <App key="done" title="Everyone is happy" small="Tuesday, done" action="Show a friend">
          <Big value="0" text="unhappy, after 14 moves" />
          <Tip icon={Gamepad2}>That is all for today. Go outside.</Tip>
        </App>,
        <App key="past" title="Five good days" small="Past days" tabs={sea} on={2}>
          <Bars
            on={[6]}
            items={[
              ['W', 60],
              ['T', 30],
              ['F', 8],
              ['S', 8],
              ['S', 8],
              ['M', 8],
              ['T', 8],
            ]}
          />
          <Words
            text={['On Thursday there was a *wedding party*. We do not talk about Thursday.']}
          />
        </App>,
      ],
    },
  },
};
