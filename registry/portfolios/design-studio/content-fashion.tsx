import { front, pair, Showcase, Sun, trio } from '../shared/showcase';
import { basicWords } from '../shared/words';
import { details } from './details-fashion';
import type { DesignStudioContent } from './types';

export const designStudioContent: DesignStudioContent = {
  name: 'Ximena Salas',
  role: 'fashion designer',
  headline: 'Clothes for the tenth winter.',
  intro:
    'I’m Ximena, a fashion designer in Lima. Coats, work clothes and repairs. I make few things, make them slowly, and put the maker’s name inside.',
  email: 'ximena@example.com',
  greetings: [
    { from: 0, text: 'Still sewing?' },
    { from: 5, text: 'Good morning.' },
    { from: 12, text: 'Good afternoon.' },
    { from: 18, text: 'Good evening.' },
    { from: 23, text: 'Still sewing?' },
  ],
  hours: [
    {
      from: 5,
      photo: {
        src: 'photo-1753164597544-a2736833357e',
        about: 'An empty sewing studio in pale morning light, with coats on a rail',
      },
    },
    {
      from: 11,
      photo: {
        src: 'photo-1753162661728-9c12d689022b',
        about: 'A designer pins a white pattern to a dress form',
      },
    },
    {
      from: 17,
      photo: {
        src: 'photo-1773511237767-0e324389922a',
        about: 'Two hands guide cream wool under a sewing machine',
      },
    },
    {
      from: 21,
      photo: {
        src: 'photo-1606501126768-b78d4569d3f9',
        about: 'A hand holds dark cloth under the small light of a sewing machine',
      },
    },
  ],
  projects: [
    {
      slug: 'one-coat',
      name: 'One Coat',
      year: '2026',
      role: 'Coat and shop',
      line: 'A shop that sells one coat, and makes it after you ask.',
      about:
        'Uno sells a single wool coat. I drew the coat, found the people who sew it and designed a shop that shows them at work.',
      picture: <Showcase behind={<Sun />} pieces={trio(details['one-coat'], 0, 2, 1)} />,
      detail: details['one-coat'],
      story: [
        {
          title: 'Forty drawings, one coat',
          text: [
            'I used to show forty pieces a season. Shops bought nine. The others went into boxes, and I knew where the boxes went.',
            'So I asked what would happen if there was only one, and I worked on it until I had nothing left to change.',
          ],
        },
        {
          title: 'Three weeks is the good part',
          text: [
            'Everyone told me people would not wait. Then Rosa sent a customer a photo of her sleeve. That customer sent it to eleven friends.',
            'Now every order gets a photo on the ninth day. It is the day when people start to worry.',
          ],
        },
      ],
      details: [
        {
          title: 'The label has a name on it',
          text: 'Rosa, Elmer or Doña Julia. They sign in thread.',
        },
        {
          title: 'A pocket for a phone, and one for a hand',
          text: 'They are not the same pocket.',
        },
        {
          title: 'It can be opened up',
          text: 'The side seams have three spare centimetres. People change, and the coat can too.',
        },
      ],
    },
    {
      slug: 'market-blue',
      name: 'Market Blue',
      year: '2025',
      role: 'Work clothes',
      line: 'Five jackets, one blue and the right number of pockets.',
      about:
        'The people of a Lima market wanted to look like one place. I made five jackets for five kinds of work, in the blue of the market’s doors.',
      picture: <Showcase behind={<Sun />} pieces={front(details['market-blue'], 1)} />,
      detail: details['market-blue'],
      story: [
        {
          title: 'Nobody asked the fish sellers',
          text: [
            'They had been given jackets before. Those were white, with four pockets, and were used to wrap ice.',
            'I worked at a fish stall for a week. By Wednesday I had cut off all my pockets.',
          ],
        },
        {
          title: 'Sixty washes',
          text: [
            'We washed every cloth sixty times, with the market’s own soap. Two of the five fell apart and one turned purple.',
            'The one that stayed got better. It is a little paler, like the doors.',
          ],
        },
      ],
      details: [
        {
          title: 'Names inside, not outside',
          text: 'They wanted to be a team at work and themselves at lunch.',
        },
        { title: 'Snaps, not buttons', text: 'You can open them with cold hands.' },
        {
          title: 'The old ones come back',
          text: 'Worn jackets turn into bags for the fruit stalls.',
        },
      ],
    },
    {
      slug: 'second-life',
      name: 'Second Life',
      year: '2024',
      role: 'Repairs',
      line: 'Two tailors in a window, and a line of people with buttons.',
      about:
        'Segunda is a mending table in a shop window, every Saturday. I set it up, found Carlos and Nelly, and made the page that keeps their list.',
      picture: <Showcase behind={<Sun />} pieces={pair(details['second-life'], 1, 3)} />,
      detail: details['second-life'],
      story: [
        {
          title: 'The missing button',
          text: [
            'I asked fifty people for something they no longer wore. I expected bad taste and wrong sizes. I got buttons.',
            'They were not tired of their clothes. They did not know whom to ask.',
          ],
        },
        {
          title: 'Sit where people can see you',
          text: [
            'Carlos wanted a back room. I asked him to try the window for one Saturday. A boy watched him for an hour and then went home to fetch his trousers.',
            'They have not left the window since.',
          ],
        },
      ],
      details: [
        {
          title: 'Red thread',
          text: 'It costs nothing extra to show the mend. Nelly calls it an honest scar.',
        },
        { title: 'A tin of buttons', text: 'People bring more than they take.' },
        {
          title: 'We teach it too',
          text: 'One chair at the table is always for somebody learning.',
        },
      ],
    },
  ],
  about: {
    headline: 'I learned to sew by taking my grandmother’s coat apart.',
    story: [
      'She was not pleased. But she sat down beside me and we put it together again, and it took the whole of June.',
      'I studied in Lima and worked in Milan, where I drew sleeves for eight years. Then I came home and wanted to know the people who sew them.',
      'The studio is four people and a cat. We make one new thing a year, and look after everything we made before.',
    ],
    photo: {
      src: 'photo-1568288796918-03e7d93306bd',
      about: 'Two hands sew white cloth with a needle and thread',
    },
    day: [
      {
        hour: 7,
        title: 'Touch the cloth',
        text: 'Before I draw. Cloth has ideas of its own, and it is better to hear them early.',
        photo: {
          src: 'photo-1771098403201-8d0d32e2a062',
          about: 'Rolls of bright woven cloth on a shelf',
        },
      },
      {
        hour: 10,
        title: 'Draw it on the table',
        text: 'Full size, in chalk. A small drawing always lies about a shoulder.',
        photo: {
          src: 'photo-1753162658542-dd053c2b5196',
          about: 'A designer draws at a desk beside a dress form',
        },
      },
      {
        hour: 14,
        title: 'Sew it badly',
        text: 'The first one is in old sheets. I wear it on the bus and see what happens.',
        photo: {
          src: 'photo-1517840545241-b491010a8af4',
          about: 'A hand guides green cloth through a white sewing machine',
        },
      },
      {
        hour: 17,
        title: 'Take something off',
        text: 'A seam, a pocket, a button. If nobody asks where it went, it stays off.',
        photo: {
          src: 'photo-1753164597585-6d42636ea099',
          about: 'Fashion drawings and a tape measure pinned to a grid',
        },
      },
    ],
    questions: [
      {
        id: 'one',
        question: 'Do you make clothes for one person?',
        answer: 'Twice a year, usually a wedding or a stage. Ask early.',
      },
      {
        id: 'team',
        question: 'Can you dress our whole team?',
        answer:
          'Yes, if I can work with you for a week first. I need to find out about the pockets.',
      },
      {
        id: 'price',
        question: 'Why does a coat cost that much?',
        answer: 'The page shows every part of it: the wool, Rosa’s hours, the buttons and me.',
      },
      {
        id: 'leather',
        question: 'Do you use leather or fur?',
        answer: 'No. Wool, cotton and things that were something else before.',
      },
      {
        id: 'fix',
        question: 'My coat is torn. What now?',
        answer:
          'Bring it on a Saturday. If we made it, mending is free for as long as you have it.',
      },
    ],
  },
  plan: [
    {
      day: 'Monday',
      title: 'I do the job',
      text: 'In whatever you wear now. I find out where it pulls, and what the pockets are really for.',
    },
    {
      day: 'Tuesday',
      title: 'Cloth on the table',
      text: 'Ten kinds, no drawings. People say what they think of cloth much faster than of pictures.',
    },
    {
      day: 'Wednesday',
      title: 'We cut old sheets',
      text: 'A first one in cotton that nobody is afraid to cut. By evening it is mostly pins.',
    },
    {
      day: 'Thursday',
      title: 'Somebody wears it',
      text: 'For a whole day, at work, without me. They come back with notes and coffee on it.',
    },
    {
      day: 'Friday',
      title: 'You get one pattern',
      text: 'One size, one page about the cloth and what it would cost. Any good tailor can work from it.',
    },
  ],
  offers: [
    {
      name: 'One week',
      text: 'For a team, a stage or a shop that needs the right thing to wear.',
      time: 'Five days, Monday to Friday',
      gets: [
        'A day at work in your clothes',
        'Ten cloths to choose from',
        'One piece that somebody has worn',
        'A pattern that is yours',
      ],
    },
    {
      name: 'From wool to winter',
      text: 'For a first collection, or for clothes that hundreds of people will wear.',
      time: 'Six to nine months',
      gets: [
        'Everything in the week',
        'All sizes, tried on by real people',
        'Makers I know by name',
        'A plan for mending it',
      ],
    },
  ],
  end: {
    title: 'The machine is still warm. Write to me.',
    text: 'I answer between the second coffee and the first seam.',
    photo: {
      src: 'photo-1560796952-f1c9b838544c',
      about: 'The needle of a sewing machine close up, in black and white',
    },
  },
  history: [
    {
      years: '2020 to now',
      role: 'Designer and founder',
      place: 'Studio Salas',
      about: 'Four people, a cat and one new thing each year.',
    },
    {
      years: '2012 to 2020',
      role: 'Designer',
      place: 'A large house in Milan',
      about: 'Sleeves. Eight years of sleeves, and I am still not tired of them.',
    },
    {
      years: '2009 to 2012',
      role: 'Pattern cutter',
      place: 'Gamarra market',
      about: 'Fast, loud and the best school there is.',
    },
  ],
  links: [
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'Pinterest', href: 'https://www.pinterest.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Ximena and these clothes are made up. Put your own here.',
  words: {
    ...basicWords,
    work: 'Work',
    workAbout: 'Three projects. One sells, one works and one mends.',
    ways: 'Working together',
    weekTitle: 'Five days to the first stitch.',
    weekAbout: 'It starts with your job, not with my drawing. By Friday someone has worn it.',
    plan: 'Monday to Friday',
    planAbout: 'The sun moves with you as you read.',
    about: 'About',
    allWork: 'View all projects',
    seeWork: 'See my work',
    hour: 'Move the sun',
    now: 'Now',
    role: 'What I made',
    year: 'Year',
    details: 'Small things you feel',
    day: 'How a day goes',
    dayAbout: 'Cloth in the morning, scissors in the afternoon, and never the other way round.',
    offers: 'Two ways to work',
    offersAbout:
      'Tell me who will wear it and where. I will tell you which one it is, and what it costs.',
    choose: 'Ask about this',
    history: 'Where I have worked',
    elsewhere: 'Find me elsewhere',
    questions: 'Before you write',
    questionsAbout: 'Short answers to what people ask most.',
    moreAbout: 'More about me',
    ask: 'Who will wear it?',
    askAbout: 'Tell me what they do all day, and if it rains there. A few lines are enough.',
  },
};
