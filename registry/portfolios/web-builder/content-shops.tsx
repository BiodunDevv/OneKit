import { collage, front, note, pair, Showcase, Snippet, Stairs } from '../shared/showcase';
import { basicWords } from '../shared/words';
import { details } from './details-shops';
import { face } from './faces';
import type { WebBuilderContent } from './types';

export const webBuilderContent: WebBuilderContent = {
  name: 'Selam Tesfaye',
  role: 'online shop builder',
  headline: 'I build shops for people who make things by hand.',
  intro:
    'I’m Selam. I design and build online shops in Addis Ababa, for potters, beekeepers and florists. You can run yours from a phone, with flour on your hands.',
  email: 'selam@example.com',
  picture: (
    <Showcase
      tone="main"
      pieces={collage([
        details['two-kilns'].phones.views[0],
        details['amber-row'].phones.views[0],
        details['same-day'].phones.views[0],
        details['two-kilns'].phones.views[2],
      ])}
    />
  ),
  desk: {
    src: 'photo-1648747067192-790595bc6d5e',
    about: 'Someone folds a cardboard box on a table in a bright room',
  },
  projects: [
    {
      slug: 'two-kilns',
      name: 'Two Kilns',
      year: '2026',
      kind: 'Pottery shop',
      line: 'Every mug is the only one. The shop finally knows it.',
      about:
        'Two Kilns sells mugs straight from the shelf in the photo. You press the one you want, and it is yours.',
      picture: <Showcase behind={<Stairs />} pieces={front(details['two-kilns'])} />,
      detail: details['two-kilns'],
      tools: ['TypeScript', 'Next.js', 'Stripe', 'A good lamp'],
      story: [
        {
          title: 'Eighteen photos every Saturday',
          text: [
            'The potters had a shop before. Each mug needed a photo, a title, a weight and a number. After two months they stopped filling it.',
            'I asked what they did like to do. “Put them on the shelf,” said Marta. So that is now the whole job.',
          ],
        },
        {
          title: 'Two people, one mug',
          text: [
            'On opening day, forty people look at the same shelf. Two of them press the same mug in the same second.',
            'The first one has it for eight minutes. The other one sees it lift off the shelf, which is honest, and a little sad.',
          ],
        },
      ],
      code: {
        file: 'hold.ts',
        text: `export async function hold(piece: string, buyer: string) {
  const until = new Date(Date.now() + 8 * 60_000);
  const [row] = await sql\`
    update pieces set buyer = \${buyer}, held_until = \${until}
    where id = \${piece} and sold_at is null
      and (held_until < now() or buyer = \${buyer})
    returning id\`;
  return row ? { yours: true, until } : { yours: false };
}`,
        why: 'The database decides who was first, in one step. Two people can never pay for the same mug.',
      },
      lessons: [
        {
          title: 'Show the crack',
          text: 'We tell you what is wrong before you buy it. Nobody has sent one back.',
        },
        {
          title: 'One photo is enough',
          text: 'If a job takes ten minutes less, it gets done. That is most of my work.',
        },
        {
          title: 'Leave the gap',
          text: 'An empty place on the shelf says more than any “only 2 left”.',
        },
      ],
    },
    {
      slug: 'amber-row',
      name: 'Amber Row',
      year: '2025',
      kind: 'Honey shop',
      line: 'It sells what is in the jars now, and waits for the rest.',
      about:
        'Amber Row sells honey from one family’s hives. The shop follows the year, so in January there is one jar and in July there are three.',
      picture: <Showcase behind={<Stairs />} pieces={front(details['amber-row'], 1)} />,
      detail: details['amber-row'],
      tools: ['TypeScript', 'Astro', 'SMS', 'PostgreSQL'],
      story: [
        {
          title: 'No honey in January',
          text: [
            'The old shop said “out of stock” for half of the year, in red. People thought that the family had closed.',
            'Bees do not go out of stock. They sleep. The page now says what month it is, and what will come.',
          ],
        },
        {
          title: 'A shop you can text',
          text: [
            'They are on a hill with no good signal, and nobody there wanted a dashboard.',
            'So they send a message: “acacia 140 jars 12”. The shop answers with what it understood, and waits for a yes.',
          ],
        },
      ],
      code: {
        file: 'message.ts',
        text: `const line = /^(\\w+(?: \\w+)?)\\s+(\\d+) jars?\\s+(\\d+)$/i;

export function read(text: string) {
  const [, name, jars, price] = text.trim().match(line) ?? [];
  const honey = name && kinds.find((kind) => alike(kind.name, name));
  if (!honey) return { say: 'Which honey? Try “acacia 140 jars 12”.' };
  return { honey, jars: Number(jars), price: Number(price),
    say: \`\${honey.name}: \${jars} jars at $\${price}. Yes or no?\` };
}`,
        why: 'It always repeats what it read before it changes anything. A wrong price on a hill is hard to fix.',
      },
      lessons: [
        {
          title: 'Sell one thing well',
          text: 'One jar on the first page sold more than twelve did.',
        },
        {
          title: 'Say what it costs',
          text: 'Posting is in the price from the start. The last page has nothing new on it.',
        },
        {
          title: 'Write once',
          text: 'When the lime honey is ready you get one message. Not a newsletter.',
        },
      ],
    },
    {
      slug: 'same-day',
      name: 'Same Day',
      year: '2024',
      kind: 'Flower shop',
      line: 'Whatever came from the market this morning, until it is gone.',
      about:
        'Corner is a florist, and Same Day is their shop. It opens with the morning’s flowers and closes by itself when they run out.',
      picture: <Showcase behind={<Stairs />} pieces={pair(details['same-day'], 0, 2)} />,
      detail: details['same-day'],
      tools: ['TypeScript', 'SvelteKit', 'Redis', 'A yellow bike'],
      story: [
        {
          title: 'The picture was a lie',
          text: [
            'The old site showed a bunch with peonies all year. Somebody got carnations in November, and called to cry about it.',
            'Now there is one photo a day, of a real bucket, taken at six.',
          ],
        },
        {
          title: 'Flowers are about a person',
          text: [
            'I read a hundred old cards. Sorry, thank you, get well, I said yes. Nobody had ever written about a flower.',
            'So the card comes first and is the biggest thing on the page. The flowers come after.',
          ],
        },
      ],
      code: {
        file: 'bunch.ts',
        text: `export function bunches(bucket: Stem[], size: number) {
  const have = new Map(bucket.map((stem) => [stem.name, stem.count]));
  const recipe = recipes[size];
  return Math.min(
    ...recipe.map(({ name, or, count }) => {
      const stems = (have.get(name) ?? 0) + (have.get(or) ?? 0);
      return Math.floor(stems / count);
    }),
  );
}`,
        why: 'It counts how many bunches the bucket can still make, and allows one swap for each flower. At zero, the shop shuts.',
      },
      lessons: [
        {
          title: 'Never say “oops”',
          text: 'Someone may be ordering for a funeral. Every message on the site is calm.',
        },
        {
          title: 'Let it close',
          text: 'A shop that can say “that was all” is trusted the next day.',
        },
        {
          title: 'Four taps',
          text: 'Size, card, time, pay. We tried five, and lost people at the fifth.',
        },
      ],
    },
  ],
  people: [
    {
      id: 'selam',
      name: 'Selam Tesfaye',
      job: 'Design and code',
      city: 'Addis Ababa',
      lat: 9,
      lon: 38.7,
      zone: 'Africa/Addis_Ababa',
      picture: face({ skin: 't', hair: 'k', shirt: 'e', cut: 'round' }, 'l'),
      about: 'That is me. I build the shop, and I buy the first thing in it.',
    },
    {
      id: 'pavel',
      name: 'Pavel Horák',
      job: 'Photos',
      city: 'Brno',
      lat: 49.2,
      lon: 16.6,
      zone: 'Europe/Prague',
      picture: face({ skin: 's', hair: 'd', shirt: 'i', cut: 'short', beard: true }, 'y'),
      about: 'Pavel shows makers how to take a good photo beside a window, and then goes home.',
    },
    {
      id: 'mei',
      name: 'Mei Lin Goh',
      job: 'Payments and post',
      city: 'Penang',
      lat: 5.4,
      lon: 100.3,
      zone: 'Asia/Kuala_Lumpur',
      picture: face({ skin: 's', hair: 'k', shirt: 'g', cut: 'short', glasses: true }, 's'),
      about:
        'Mei Lin knows what it costs to send a mug anywhere. She is usually right to the cent.',
    },
    {
      id: 'camila',
      name: 'Camila Duarte',
      job: 'Words',
      city: 'Montevideo',
      lat: -34.9,
      lon: -56.2,
      zone: 'America/Montevideo',
      picture: face({ skin: 'o', hair: 'd', shirt: 'y', cut: 'long' }, 'i'),
      about: 'Camila writes the small texts. There is no “oops” in any of them.',
    },
  ],
  steps: [
    {
      id: 'behind',
      title: 'I stand behind the counter',
      text: 'One day in your shop, or at your kitchen table. I pack, I carry, and I ask why.',
      picture: (
        <Showcase
          tone="main"
          pieces={note(
            <Snippet
              size={2.3}
              file="notes/saturday.md"
              on={[2]}
              lines={[
                'Marta puts the mugs on the shelf.',
                'Takes one photo for her sister.',
                'That photo is the shop.',
                'Ask about the dog.',
              ]}
            />,
          )}
        />
      ),
    },
    {
      id: 'one',
      title: 'One thing on sale in a week',
      text: 'A real page where a real person can buy one real thing. Usually it is me.',
      picture: <Showcase tone="tint" pieces={pair(details['amber-row'], 0, 2)} />,
    },
    {
      id: 'all',
      title: 'Then the whole shelf',
      text: 'Everything you make, your prices, your words, and the post office worked out.',
      picture: <Showcase tone="quiet" pieces={front(details['same-day'], 2)} />,
    },
    {
      id: 'yours',
      title: 'You run it alone',
      text: 'We do one busy Saturday together. After that you have my number, and rarely need it.',
      picture: (
        <Showcase
          tone="ink"
          pieces={note(
            <Snippet
              size={2.3}
              file="your-shop.txt"
              on={[2]}
              lines={[
                'New shelf: take one photo',
                'Change a price: send a text',
                'Too busy? Close the shop',
                'Something odd? Call Selam',
              ]}
            />,
          )}
        />
      ),
    },
  ],
  about: {
    headline: 'My aunt sold baskets, and remembered every person who bought one.',
    story: [
      'I sat beside her at the market every Saturday. She knew who had a new kitchen and who needed a present, and she never once said “customers also bought”.',
      'Then I built shops for large companies. They knew everything about people, and remembered nobody.',
      'I try to build the first kind. They are small, they have an opening time, and there is a person in them.',
    ],
  },
  history: [
    {
      years: '2021 to now',
      role: 'Shop builder',
      place: 'Self-employed',
      about: 'Five or six shops a year, for people who make what they sell.',
    },
    {
      years: '2018 to 2021',
      role: 'Lead developer',
      place: 'Basket & Co',
      about: 'The checkout of a very large shop. I made it two pages shorter.',
    },
    {
      years: '2015 to 2018',
      role: 'Web developer',
      place: 'Blue Gate Studio',
      about: 'Hotels, coffee and a museum gift shop.',
    },
  ],
  questions: [
    {
      id: 'small',
      question: 'I only sell six things. Is that too small?',
      answer:
        'No, that is my favourite size. Six things can each have a good photo and a true sentence.',
    },
    {
      id: 'self',
      question: 'Can I change things myself?',
      answer:
        'All of it, from your phone. If you need to call me to change a price, I have done it wrong.',
    },
    {
      id: 'pay',
      question: 'Who takes the money?',
      answer: 'A payment company does, and sends it to your bank. It never goes through me.',
    },
    {
      id: 'move',
      question: 'We have a shop already. Can you move it?',
      answer:
        'Yes. Your old links keep working, and your customers will not notice the move, only the speed.',
    },
    {
      id: 'sell',
      question: 'Will I sell more?',
      answer:
        'I do not promise that. I promise that it will be easy to buy from you, and easy for you to sell.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'Instagram', href: 'https://www.instagram.com' },
  ],
  note: 'Selam, the shops and the people here are made up. Put your own here.',
  words: {
    ...basicWords,
    projects: 'Shops',
    projectsAbout: 'Three small shops. Each of them breaks a rule that big shops live by.',
    allProjects: 'View all shops',
    seeProjects: 'See the shops',
    about: 'About',
    steps: 'How a shop opens',
    stepsAbout: 'It begins at your table and ends with a stranger at your door.',
    globe: 'Open somewhere',
    globeAbout:
      'Four of us, spread out like the parcels. When Camila starts writing, Mei Lin has closed the post office.',
    globeLabel: 'A globe showing where each of us works, and where it is day now',
    globeHint: 'Press a name for the time there, or drag the globe.',
    meet: 'Meet the crew',
    crew: 'Crew',
    pick: 'Pick someone',
    people: 'The people behind the counter',
    peopleAbout: 'You talk to me. They show up when there is something heavy to carry.',
    history: 'Where I have worked',
    questions: 'Ask at the counter',
    questionsAbout: 'Things that makers ask me first.',
    tools: 'Made with',
    kind: 'What it is',
    year: 'Year',
    code: 'A piece of the code',
    lessons: 'What I would do again',
    ask: 'What do you make?',
    askAbout: 'Tell me what it is, and where you sell it now. A few lines are enough.',
    subject: 'Hello, Selam',
  },
};
