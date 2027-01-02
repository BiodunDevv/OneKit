import { collage, front, note, only, pair, Showcase, Snippet, Stairs } from '../shared/showcase';
import { basicWords } from '../shared/words';
import { details } from './details-games';
import { face } from './faces';
import type { WebBuilderContent } from './types';

export const webBuilderContent: WebBuilderContent = {
  name: 'Ignacia Vidal',
  role: 'game developer',
  headline: 'I make small games with one good idea in them.',
  intro:
    'I’m Ignacia. I design, draw and code games in Valparaíso. They are short, they work on an old phone, and they all have an end.',
  email: 'ignacia@example.com',
  picture: (
    <Showcase
      tone="main"
      pieces={collage([
        details['lantern-hill'].phones.views[0],
        details['one-jump'].phones.views[0],
        details['last-ferry'].phones.views[0],
        details['one-jump'].phones.views[1],
      ])}
    />
  ),
  desk: {
    src: 'photo-1635830625698-3b9bd74671ca',
    about: 'Someone with headphones sits at a desk in the dark, in front of a bright screen',
  },
  projects: [
    {
      slug: 'lantern-hill',
      name: 'Lantern Hill',
      year: '2026',
      kind: 'A climb in the dark',
      line: 'Walk up a hill with a light that gets smaller.',
      about:
        'In Lantern Hill you climb in the dark with one lantern. It lasts an evening, and most people play it in bed.',
      picture: <Showcase behind={<Stairs />} pieces={front(details['lantern-hill'])} />,
      detail: details['lantern-hill'],
      tools: ['Godot', 'GDScript', 'Aseprite', 'A cello'],
      story: [
        {
          title: 'I took out the monsters',
          text: [
            'There were eleven. People ran from them, and never looked at the hill.',
            'When I switched them off to fix a bug, a friend played for an hour and then asked me what was hiding in the trees. Nothing was. It was perfect.',
          ],
        },
        {
          title: 'The light had to be unfair',
          text: [
            'At first the lantern shrank at the same speed for everybody. Good players finished with half of it left, and were bored.',
            'Now it listens to you. If you stand still it burns slower, and if you run it notices.',
          ],
        },
      ],
      code: {
        file: 'lantern.gd',
        text: `func _process(delta: float) -> void:
    var hurry := velocity.length() / top_speed
    oil -= delta * lerpf(0.4, 1.6, hurry)
    radius = move_toward(radius, oil * 0.12, delta * 8.0)
    if oil < 10.0:
        flicker(1.0 - oil / 10.0)`,
        why: 'Running costs four times as much as standing. The light moves slowly to its new size, so it never jumps.',
      },
      lessons: [
        {
          title: 'Silence is free',
          text: 'Half of the hill has no music. It is the half people write to me about.',
        },
        {
          title: 'Let them stop',
          text: 'The game saves at every step. You can fall asleep and lose nothing.',
        },
        {
          title: 'An end',
          text: 'It finishes. Then it says good night and does not ask you for a rating.',
        },
      ],
    },
    {
      slug: 'one-jump',
      name: 'One Jump',
      year: '2025',
      kind: 'Sixty-four puzzles',
      line: 'You get one jump per level. Spend it well.',
      about:
        'One Jump is a game of steps, flags and regret. Every level fits on one screen, and you may leave the ground once.',
      picture: <Showcase behind={<Stairs />} pieces={front(details['one-jump'])} />,
      detail: details['one-jump'],
      tools: ['TypeScript', 'Canvas', 'Vite', 'Graph paper'],
      story: [
        {
          title: 'It was a bug',
          text: [
            'I was making a normal game and the jump broke after the first try. I could not fix it that evening, so I tried to finish the level anyway.',
            'I did, by falling. It was the best thing in the game, and I deleted the others.',
          ],
        },
        {
          title: 'Nobody reads the rules',
          text: [
            'The first level used to explain it. People pressed past the words and then fell off.',
            'Now the first level is a gap that you can only cross one way. You learn the rule by needing it.',
          ],
        },
      ],
      code: {
        file: 'jump.ts',
        text: `export function press(player: Player, now: number): Player {
  const near = now - player.leftGroundAt < 90;
  const may = player.jumps > 0 && (player.grounded || near);
  if (!may) return { ...player, askedAt: now };
  return { ...player, jumps: player.jumps - 1, up: 11.5 };
}`,
        why: 'You may press a little late, up to 90 milliseconds after the edge. Nobody sees it. They only say that it feels fair.',
      },
      lessons: [
        {
          title: 'Start again fast',
          text: 'A quarter of a second. Any longer, and people begin to think about their lives.',
        },
        {
          title: 'Show the end',
          text: 'The flag is always on the screen. Hope does most of the work.',
        },
        {
          title: 'Play it yourself first',
          text: 'You can only share a level that you have finished. It kept the mean ones out.',
        },
      ],
    },
    {
      slug: 'last-ferry',
      name: 'Last Ferry',
      year: '2024',
      kind: 'A puzzle a day',
      line: 'Seat everyone on a small boat, and keep the peace.',
      about:
        'Last Ferry gives everyone the same passengers each day. Each of them has one rule about where to sit, and will not tell you.',
      picture: <Showcase behind={<Stairs />} pieces={pair(details['last-ferry'], 0, 2)} />,
      detail: details['last-ferry'],
      tools: ['TypeScript', 'Svelte', 'SQLite', 'A real ferry'],
      story: [
        {
          title: 'I watched a real one',
          text: [
            'I took the last boat home for a year. Everybody sits down in the same order, and somebody always moves.',
            'I wrote down why. The sun, a smell, an ex-husband. Those notes became the rules.',
          ],
        },
        {
          title: 'It must be possible',
          text: [
            'The computer makes the boat, and then it solves it. If there is no perfect answer, it throws the boat away.',
            'I still play each one the evening before. A puzzle can be possible and not be funny.',
          ],
        },
      ],
      code: {
        file: 'boat.ts',
        text: `export function boatFor(day: string): Boat {
  const random = seeded(day);
  for (let attempt = 0; attempt < 500; attempt++) {
    const boat = fill(random);
    const answers = solve(boat);
    if (answers.length > 0 && answers.length < 4) return boat;
  }
  return favourites[random() * favourites.length | 0];
}`,
        why: 'The date is the seed, so everyone gets the same boat. One to three answers feels clever. More than that feels like luck.',
      },
      lessons: [
        {
          title: 'One a day',
          text: 'People asked for more. They would have finished in a week and forgotten it.',
        },
        {
          title: 'No streak to lose',
          text: 'If you miss a day, the boat leaves without you. That is all that happens.',
        },
        {
          title: 'Rules with faces',
          text: 'Nobody remembers “not beside number four”. Everybody remembers the geese.',
        },
      ],
    },
  ],
  people: [
    {
      id: 'ignacia',
      name: 'Ignacia Vidal',
      job: 'Design and code',
      city: 'Valparaíso',
      lat: -33,
      lon: -71.6,
      zone: 'America/Santiago',
      picture: face({ skin: 'o', hair: 'e', shirt: 'b', cut: 'round', glasses: true }, 'c'),
      about: 'That is me. I make the rules, and I am bad at my own games.',
    },
    {
      id: 'sefo',
      name: 'Sefo Leota',
      job: 'Music and sound',
      city: 'Apia',
      lat: -13.8,
      lon: -171.8,
      zone: 'Pacific/Apia',
      picture: face({ skin: 't', hair: 'k', shirt: 'g', cut: 'bun', beard: true }, 'y'),
      about: 'Sefo plays the cello, and recorded every creak in Lantern Hill on a real gate.',
    },
    {
      id: 'ottilie',
      name: 'Ottilie Brandt',
      job: 'Drawing',
      city: 'Leipzig',
      lat: 51.3,
      lon: 12.4,
      zone: 'Europe/Berlin',
      picture: face({ skin: 's', hair: 'd', shirt: 'e', cut: 'short' }, 'l'),
      about: 'Ottilie draws in squares. She can do a whole person in forty of them.',
    },
    {
      id: 'ama',
      name: 'Ama Serwaa',
      job: 'Words',
      city: 'Kumasi',
      lat: 6.7,
      lon: -1.6,
      zone: 'Africa/Accra',
      picture: face({ skin: 't', hair: 'k', shirt: 'y', cut: 'long' }, 'i'),
      about: 'Ama wrote the man with the accordion. She says that he is based on nobody.',
    },
  ],
  steps: [
    {
      id: 'paper',
      title: 'It starts on paper',
      text: 'Coins, cards and a pencil. If it is not fun on a table, a computer will not help.',
      picture: (
        <Showcase
          tone="main"
          pieces={note(
            <Snippet
              size={2.3}
              file="notes/rules.md"
              on={[1]}
              lines={[
                'The player has a light.',
                'The light gets smaller.',
                'Is that enough?',
                '(Yes. Stop adding things.)',
              ]}
            />,
          )}
        />
      ),
    },
    {
      id: 'ugly',
      title: 'An ugly one in a week',
      text: 'Grey boxes and no sound. Five people play it, and I am not allowed to speak.',
      picture: <Showcase tone="tint" pieces={pair(details['one-jump'], 1, 3)} />,
    },
    {
      id: 'pretty',
      title: 'Then it gets a face',
      text: 'Ottilie draws, Sefo records, and I take out half of the rules.',
      picture: <Showcase tone="quiet" pieces={only(details['one-jump'].desk.view, 'desk')} />,
    },
    {
      id: 'out',
      title: 'It goes out of the door',
      text: 'On phones and computers on the same day. I fix what breaks, and then I leave it alone.',
      picture: (
        <Showcase
          tone="ink"
          pieces={note(
            <Snippet
              size={2.3}
              file="release.txt"
              on={[3]}
              lines={['Size: 38 MB', 'Needs: any phone since 2016', 'Adverts: none', 'Ends: yes']}
            />,
          )}
        />
      ),
    },
  ],
  about: {
    headline: 'My first game had one level, because that was all I could fit.',
    story: [
      'I made it on my brother’s calculator, in school, under a desk. It was a dot that ran away from another dot. Half of the class failed maths that year.',
      'I later worked on very big games, with four hundred people. I made doors. Good doors, but I never saw anybody open one.',
      'So now I make small ones. I can still fit the whole game in my head, and I have met people who finished it.',
    ],
  },
  history: [
    {
      years: '2021 to now',
      role: 'Game developer',
      place: 'Self-employed',
      about: 'One small game a year, and help with other people’s.',
    },
    {
      years: '2017 to 2021',
      role: 'Gameplay programmer',
      place: 'Tall House Games',
      about: 'Doors, ladders and one very difficult horse.',
    },
    {
      years: '2014 to 2017',
      role: 'Programmer',
      place: 'The science museum',
      about: 'Games for a wall that six children touch at once.',
    },
  ],
  questions: [
    {
      id: 'mine',
      question: 'Can you make my idea into a game?',
      answer:
        'Maybe. Tell it to me in one sentence. If I want to play it, I will make you an ugly one in a week.',
    },
    {
      id: 'cost',
      question: 'What does a small game cost?',
      answer:
        'The ugly one has a fixed price. After that you know what you are buying, and so do I.',
    },
    {
      id: 'teach',
      question: 'Do you make games for schools or museums?',
      answer: 'Yes, and I like it. They are the only clients who let me watch the players.',
    },
    {
      id: 'where',
      question: 'Where can people play them?',
      answer: 'On phones, computers and in a browser. I build for the oldest one first.',
    },
    {
      id: 'help',
      question: 'Can you help with a game we have?',
      answer: 'Yes. Most often I take something out. Bring somebody who can say yes to that.',
    },
  ],
  links: [
    { label: 'itch.io', href: 'https://itch.io' },
    { label: 'GitHub', href: 'https://github.com' },
  ],
  note: 'Ignacia, the games and the people here are made up. Put your own here.',
  words: {
    ...basicWords,
    projects: 'Games',
    projectsAbout:
      'Three games. Each one fits in a sentence, and it took me a year to find the sentence.',
    allProjects: 'View all games',
    seeProjects: 'See the games',
    about: 'About',
    steps: 'How a game happens',
    stepsAbout: 'From a pencil to your pocket, with a lot of falling in between.',
    globe: 'Somebody is always playing',
    globeAbout:
      'Four of us, in four places that never share a lunch. When I go to bed, Sefo is picking up the cello.',
    globeLabel: 'A globe showing where each of us works, and where it is day now',
    globeHint: 'Press a name for the time there, or drag the globe.',
    meet: 'Meet the players',
    crew: 'Players',
    pick: 'Choose a player',
    people: 'The people who make them',
    peopleAbout: 'I do the rules. They do the parts that you remember.',
    history: 'Where I have worked',
    questions: 'Talk to me',
    questionsAbout: 'Pick something to say. I have short answers.',
    tools: 'Made with',
    kind: 'What it is',
    year: 'Year',
    code: 'A piece of the code',
    lessons: 'What I would do again',
    ask: 'What should we play?',
    askAbout: 'Tell me the idea in one sentence, and who it is for. A few lines are enough.',
    subject: 'Hello, Ignacia',
  },
};
