import { front, pair, Showcase, Sun, trio } from '../shared/showcase';
import { basicWords } from '../shared/words';
import { details } from './details-interior';
import type { DesignStudioContent } from './types';

export const designStudioContent: DesignStudioContent = {
  name: 'Noé Castellan',
  role: 'interior designer',
  headline: 'Rooms that get better after six.',
  intro:
    'I’m Noé, an interior designer in Marseille. Homes, small restaurants and the rooms where people wait. I start with the light, and buy the sofa last.',
  email: 'noe@example.com',
  greetings: [
    { from: 0, text: 'Still up?' },
    { from: 5, text: 'Good morning.' },
    { from: 12, text: 'Good afternoon.' },
    { from: 18, text: 'Good evening.' },
    { from: 23, text: 'Still up?' },
  ],
  hours: [
    {
      from: 5,
      photo: {
        src: 'photo-1771596378772-858323ca698f',
        about: 'Morning sun falls across the wall of a small dining room',
      },
    },
    {
      from: 11,
      photo: {
        src: 'photo-1773098587088-f0a3aaab48a8',
        about: 'A living room with wooden chairs, a long sofa and a floor lamp',
      },
    },
    {
      from: 17,
      photo: {
        src: 'photo-1784126689215-c146bf48ad85',
        about: 'Low evening sun shines into a dark room through an open balcony',
      },
    },
    {
      from: 21,
      photo: {
        src: 'photo-1660836215734-e8b55eab2559',
        about: 'A small lamp glows beside a tall window at night',
      },
    },
  ],
  projects: [
    {
      slug: 'north-flat',
      name: 'North Flat',
      year: '2026',
      role: 'Home',
      line: 'Forty minutes of sun a day, and a table that catches all of it.',
      about:
        'North Flat is a dark third-floor home for two people and a dog. I moved one wall, kept nine doors and followed the sun around for a week.',
      picture: <Showcase behind={<Sun />} pieces={front(details['north-flat'], 1)} />,
      detail: details['north-flat'],
      story: [
        {
          title: 'White paint was not the answer',
          text: [
            'Everyone who had seen the flat said to paint it white. In a dark room white turns grey, and then you have a dark grey room.',
            'We painted it the colour of straw. The light is the same, but it looks as if someone left it on.',
          ],
        },
        {
          title: 'The table moved four metres',
          text: [
            'The kitchen was at the back, where the sun never came. The sensors said that between nine and ten it stands in the hall.',
            'So the wall came down, the hall became the kitchen, and breakfast is now the best hour of the day.',
          ],
        },
      ],
      details: [
        {
          title: 'Nine old doors',
          text: 'They were under six layers of paint. We sanded one and then could not stop.',
        },
        {
          title: 'Lamps at knee height',
          text: 'Light from below makes a low ceiling lift. Every room has one.',
        },
        {
          title: 'A shelf for keys',
          text: 'It is the first thing they touch each evening. It took me two weeks.',
        },
      ],
    },
    {
      slug: 'twelve-chairs',
      name: 'Twelve Chairs',
      year: '2025',
      role: 'Restaurant',
      line: 'One table, one menu and nobody waiting by the door.',
      about:
        'Douze is a restaurant with one long table in an old bakery. I designed the room, the lights and the page where you choose your chair.',
      picture: <Showcase behind={<Sun />} pieces={pair(details['twelve-chairs'], 0, 2)} />,
      detail: details['twelve-chairs'],
      story: [
        {
          title: 'Thirty seats and no cook',
          text: [
            'The first plan had thirty seats, because the bank liked that number. I spent an evening carrying plates with the owner. After eighteen we both sat down.',
            'We did the sum again with twelve people who stay longer. The bank did not mind.',
          ],
        },
        {
          title: 'One long table',
          text: [
            'The carpenter made it from the bakery’s old shelves. You can still see where the trays went in.',
            'Strangers sit beside strangers. The chairs are a little too close, on purpose.',
          ],
        },
      ],
      details: [
        {
          title: 'Numbers under the seats',
          text: 'Painted by hand. Regular guests ask for theirs.',
        },
        {
          title: 'Cork above the table',
          text: 'Twelve people can talk at once, and you still hear the one beside you.',
        },
        {
          title: 'The lights change twice',
          text: 'Once when the food comes, and once when nobody wants to leave.',
        },
      ],
    },
    {
      slug: 'soft-corner',
      name: 'Soft Corner',
      year: '2024',
      role: 'Clinic',
      line: 'A waiting room with a cave in it.',
      about:
        'Little Harbour is a clinic for children. Its waiting room had forty posters and one corner nobody fought over. I made more of those.',
      picture: <Showcase behind={<Sun />} pieces={trio(details['soft-corner'], 0, 1, 2)} />,
      detail: details['soft-corner'],
      story: [
        {
          title: 'I sat on the floor',
          text: [
            'At eighty centimetres high, the room was mostly chair legs and a big door that opened without warning.',
            'The children all chose the same place, behind the coat rack. So did I, after an hour.',
          ],
        },
        {
          title: 'Four kinds of waiting',
          text: [
            'Some people want to see the door and some want to forget it. We built a place for each: fish, a cave, a window and a bench outside.',
            'The posters went into one folder. In a year, two people have asked for it.',
          ],
        },
      ],
      details: [
        { title: 'The door has a window', text: 'At two heights. You can see who is coming.' },
        { title: 'Nothing beeps', text: 'Every machine was given a light instead.' },
        { title: 'The scales look like a boat', text: 'The caretaker built them in his garage.' },
      ],
    },
  ],
  about: {
    headline: 'I can tell you what a room is like with the lights off.',
    story: [
      'My mother cleaned hotels, and I did my homework in empty rooms. I learned which ones people made their own, and which they only slept in.',
      'I trained as a joiner before I drew anything. It means that I know what a drawer costs, and when to leave the builder alone.',
      'I take on two homes and one public room a year. I am there every week until the lamps are on.',
    ],
    photo: {
      src: 'photo-1664638413509-6aa486866f9a',
      about: 'Hands move samples of wood, wool and paint around on a white table',
    },
    day: [
      {
        hour: 7,
        title: 'Sit in it',
        text: 'Before anyone arrives. I find out where it is cold and where the noise comes from.',
        photo: {
          src: 'photo-1775744244614-beb197cfac53',
          about: 'An iron bed beside a small window in a white room',
        },
      },
      {
        hour: 10,
        title: 'Choose by hand',
        text: 'Wool, wood, paint. We touch everything in the room where it will live.',
        photo: {
          src: 'photo-1646617747559-e6add3b566a7',
          about: 'Two hands hold a sheet of red paint samples over a wooden desk',
        },
      },
      {
        hour: 14,
        title: 'Stand in the sawdust',
        text: 'I draw on the wood with the joiner. It saves three emails and a wrong shelf.',
        photo: {
          src: 'photo-1659930087003-2d64e33181f7',
          about: 'A hand marks a wooden board with a pencil among wood shavings',
        },
      },
      {
        hour: 17,
        title: 'Wait for the evening',
        text: 'A room is mostly used after six, so that is when I decide if it is finished.',
        photo: {
          src: 'photo-1541194577687-8c63bf9e7ee3',
          about: 'Orange evening light on the wall of a grey living room',
        },
      },
    ],
    questions: [
      {
        id: 'cost',
        question: 'What does a room cost?',
        answer:
          'Less if you keep the doors. I give you three totals on the first visit, and we pick one before I draw.',
      },
      {
        id: 'mine',
        question: 'Can we keep our old sofa?',
        answer: 'Please do. A home where everything is new looks like a hotel.',
      },
      {
        id: 'live',
        question: 'Can we live there meanwhile?',
        answer:
          'Often, if we go room by room. It takes longer, and you will eat a lot of sandwiches.',
      },
      {
        id: 'small',
        question: 'Do you do one room?',
        answer: 'Yes. My favourite project was a hall.',
      },
      {
        id: 'far',
        question: 'Do you work outside Marseille?',
        answer: 'As far as a train goes in a morning. I need to see the evening light as well.',
      },
    ],
  },
  plan: [
    {
      day: 'Monday',
      title: 'I sit in the room',
      text: 'With a thermos and nobody else. I write down every place where I did not want to sit.',
    },
    {
      day: 'Tuesday',
      title: 'We follow the light',
      text: 'Small sensors on the floor, and one photo an hour. You go to work, and the sun does the rest.',
    },
    {
      day: 'Wednesday',
      title: 'Everything on a table',
      text: 'Paint, wool, wood and two lamps. You choose with your hands, not from a screen.',
    },
    {
      day: 'Thursday',
      title: 'Tape on the floor',
      text: 'I mark the walls and the furniture in blue tape, at full size. Then we walk around and bump into it.',
    },
    {
      day: 'Friday',
      title: 'You get one page',
      text: 'What to keep, what to move and three totals. You could do it without me, and some people have.',
    },
  ],
  offers: [
    {
      name: 'One week',
      text: 'For a room that bothers you, and you cannot say why.',
      time: 'Five days, Monday to Friday',
      gets: [
        'A week of light, on one page',
        'Samples you can keep',
        'The new plan in tape on your floor',
        'Three honest totals',
      ],
    },
    {
      name: 'Until the lamps are on',
      text: 'For a home, a restaurant or a room full of strangers.',
      time: 'Three to eight months',
      gets: [
        'Everything in the week',
        'Drawings that builders like',
        'A visit every week',
        'One evening together at the end',
      ],
    },
  ],
  end: {
    title: 'It is getting dark. Tell me about your room.',
    text: 'I write back in the evening, when I can see what you mean.',
    photo: {
      src: 'photo-1552858725-2758b5fb1286',
      about: 'A reading lamp lights the pillows of an unmade bed',
    },
  },
  history: [
    {
      years: '2021 to now',
      role: 'Interior designer',
      place: 'Self-employed',
      about: 'Two homes and one public room a year, all within a train ride.',
    },
    {
      years: '2016 to 2021',
      role: 'Designer',
      place: 'Atelier Roux',
      about: 'Hotels, mostly. I was the one who asked where the guests put their shoes.',
    },
    {
      years: '2011 to 2016',
      role: 'Joiner',
      place: 'Hugo et Fils',
      about: 'Stairs, windows and two thousand drawers.',
    },
  ],
  links: [
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'Pinterest', href: 'https://www.pinterest.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Noé and these rooms are made up. Put your own here.',
  words: {
    ...basicWords,
    work: 'Rooms',
    workAbout: 'Three rooms. Each one started with somebody saying that it was too dark.',
    ways: 'Working together',
    weekTitle: 'Five days in one room.',
    weekAbout:
      'Most homes start with a week like this. At the end you know what to do, with or without me.',
    plan: 'Monday to Friday',
    planAbout: 'The sun moves with you as you read.',
    about: 'About',
    allWork: 'View all rooms',
    seeWork: 'See the rooms',
    hour: 'Move the sun',
    now: 'Now',
    role: 'What it is',
    year: 'Year',
    details: 'Small things you would notice',
    day: 'How a day goes',
    dayAbout: 'A room is a different room four times a day. So I visit it four times.',
    offers: 'Two ways to work',
    offersAbout:
      'Send me one photo, taken in the evening. I will tell you which of these you need.',
    choose: 'Ask about this',
    history: 'Where I have worked',
    elsewhere: 'Find me elsewhere',
    questions: 'Before you write',
    questionsAbout: 'Short answers to what people ask most.',
    moreAbout: 'More about me',
    ask: 'Tell me about your room',
    askAbout: 'What time of day do you like it least? A few lines are enough.',
  },
};
