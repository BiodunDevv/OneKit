import { galleries } from './galleries-food';
import type { PhotoStudioContent } from './types';
import { words } from './words';

export const photoStudioContent: PhotoStudioContent = {
  name: 'Farah Aziz',
  role: 'food photographer',
  headline: 'Food, before it knows that it is being watched.',
  intro:
    'I’m Farah, a food photographer in Singapore. I photograph kitchens, markets and single lemons. I take 36 for each one you get, and then I eat.',
  email: 'farah@example.com',
  statement:
    'Most of them are only nice. Nice makes you think of a menu. I keep going until one of them makes you hungry.',
  rolls: [
    {
      slug: 'before-bread',
      name: 'Before Bread',
      year: '2026',
      kind: 'Bakeries',
      who: 'Nine Hours Bakery',
      line: 'Two nights of dough, and not a single loaf.',
      about:
        'The bakery is named after the time it takes. They wanted pictures of the time, not of the bread.',
      kept: 1,
      frames: [
        {
          photo: {
            src: 'photo-1517686469429-8bdb88b9f907',
            about: 'Hands press dough flat on a white table',
          },
          note: 'A nice start. It looks like a cooking course.',
        },
        {
          photo: {
            src: 'photo-1652283319196-9288add2d60c',
            about: 'Dough drops between two hands into flour',
          },
          note: 'It fell at the right moment. He has done it a million times.',
        },
        {
          photo: {
            src: 'photo-1513844316321-dd2466411c4c',
            about: 'A hand lines up round pieces of dough on a table',
          },
          note: 'Row of six. The seventh is behind my elbow.',
        },
        {
          photo: {
            src: 'photo-1547197309-082bdc50ce8b',
            about: 'A baker puts round loaves into a dark tray',
          },
          note: 'The white shirt took all the light.',
        },
        {
          photo: {
            src: 'photo-1586270211622-781b5dda0d4b',
            about: 'Two floury hands over a heap of dough and a bowl',
          },
          note: 'This was the moment before he sneezed.',
        },
        {
          photo: {
            src: 'photo-1656237464012-7e22a14401ad',
            about: 'A baker lays long loaves on a board beside an oven',
          },
          note: 'Good, but you can read the clock. It was late.',
        },
        {
          photo: {
            src: 'photo-1649675602217-416a4fafcecb',
            about: 'Two hands shape a small piece of dough',
          },
          note: 'Lovely thumbs. Not enough happens.',
        },
        {
          photo: {
            src: 'photo-1620567845971-d4d280176e68',
            about: 'Old hands press into wet dough, seen from above',
          },
          note: 'His father’s hands. I owe him a print.',
        },
        {
          photo: {
            src: 'photo-1623169495428-d758bc8a55a4',
            about: 'Hands press a flat piece of dough in half darkness',
          },
          note: 'My lamp fell over. I rather like it.',
        },
      ],
      story: [
        {
          title: 'The first night was pretty',
          text: [
            'I brought two lamps and a cloth. Everything looked soft and warm, like an advert for butter.',
            'Rafiq said that it was very nice and that he had never worked in such a place.',
          ],
        },
        {
          title: 'So I left the lamps in the car',
          text: [
            'On the second night I used only the one over his table. It is hard and it comes from the left, and flour hangs in it.',
            'He dropped the dough, as he does every forty seconds. I had nineteen tries.',
          ],
        },
      ],
      gallery: galleries['before-bread'],
      prints: [7, 8],
      after: {
        title: 'Where it went',
        text: ['On the paper bags, in brown. People have started to keep the bags.'],
      },
    },
    {
      slug: 'one-lemon',
      name: 'One Lemon',
      year: '2026',
      kind: 'Cookbooks',
      who: 'Saffron Street Books',
      line: 'Nine chapters, one black curtain and a great deal of fruit.',
      about:
        'A cookbook about sour things. The author said that she did not want to see one finished dish in it.',
      kept: 4,
      frames: [
        {
          photo: {
            src: 'photo-1543773407-ebc74e2bc7ff',
            about: 'A white jug, a cup and lemons on a table against a dark wall',
          },
          note: 'Too polite. It wants to be a painting.',
        },
        {
          photo: {
            src: 'photo-1543788454-8f380ccd2bf8',
            about: 'Red oranges in a pale blue bowl in the dark',
          },
          note: 'The bowl won, and it was not invited.',
        },
        {
          photo: {
            src: 'photo-1555464735-4706a5ef4bf6',
            about: 'One mandarin with a dark leaf on a wooden block',
          },
          note: 'So close. The leaf has more to say than the fruit.',
        },
        {
          photo: {
            src: 'photo-1634781327801-39edb1470de6',
            about: 'Lemons and oranges close together in a bowl',
          },
          note: 'A shop window.',
        },
        {
          photo: {
            src: 'photo-1786282405203-f7cbd2529d81',
            about: 'Half a lemon glows in complete darkness',
          },
          note: 'One lemon, one window. I stopped there.',
        },
        {
          photo: {
            src: 'photo-1792426430939-87faa42191ee',
            about: 'Orange juice is poured into a tall glass',
          },
          note: 'My first and last juice picture.',
        },
        {
          photo: {
            src: 'photo-1775211861018-ca73471808ef',
            about: 'Half a lemon on a board in front of two whole ones',
          },
          note: 'Fine, until you have seen the other one.',
        },
        {
          photo: {
            src: 'photo-1792363896614-0dadf926e254',
            about: 'Half a lemon lies in a nest of nails',
          },
          note: 'It was late, and I was having fun.',
        },
        {
          photo: {
            src: 'photo-1650826631017-1c4e27c976cf',
            about: 'Many cut oranges and lemons in a circle, from above',
          },
          note: 'Forty minutes of cutting. We drank it all.',
        },
      ],
      story: [
        {
          title: 'Twelve lemons',
          text: [
            'I bought twelve and arranged them for two evenings. I added a jug, then a cloth, then a second cloth. It got worse with everything I added.',
            'My neighbour came in for sugar and said that it looked like a hotel.',
          ],
        },
        {
          title: 'Then eleven went next door',
          text: [
            'I gave her the lot, except one. I cut it, closed the curtain nearly all the way and sat down.',
            'It dries in about four minutes. In the third one it seemed to have its own light.',
          ],
        },
      ],
      gallery: galleries['one-lemon'],
      prints: [7, 8],
      after: {
        title: 'Where it went',
        text: ['On the cover, with the title very small. The nails are on page 212. She insisted.'],
      },
    },
    {
      slug: 'open-fire',
      name: 'Open Fire',
      year: '2025',
      kind: 'Kitchens',
      who: 'Three kitchens on Keong Road',
      line: 'One second of flame, and a cook who did not blink.',
      about:
        'Three restaurants could not find cooks. We made pictures for people who would like this, not for people who would like dinner.',
      kept: 2,
      frames: [
        {
          photo: {
            src: 'photo-1600565193348-f74bd3c7ccdf',
            about: 'A chef in a white coat holds a pan under a tall flame',
          },
          note: 'Very good. He had waited for me, and you can see it.',
        },
        {
          photo: {
            src: 'photo-1589293053074-e5499abade96',
            about: 'A cook turns food over a bright fire in a small kitchen',
          },
          note: 'He is there, but his back does not say much.',
        },
        {
          photo: {
            src: 'photo-1737324086960-0c7395e357cb',
            about: 'A cook in a dark kitchen stands behind a huge flame',
          },
          note: 'I took one step back. It was the right one.',
        },
        {
          photo: {
            src: 'photo-1681889870627-750bba92dc4e',
            about: 'A cook bends over a pan in a white kitchen',
          },
          note: 'Two in the afternoon. Nothing burns at two.',
        },
        {
          photo: {
            src: 'photo-1782196020161-df1a9bf21f64',
            about: 'A cook behind a counter with a flame beside him',
          },
          note: 'For the guests. He does a better one in the back.',
        },
        {
          photo: {
            src: 'photo-1706011465964-7a226eea129a',
            about: 'Flames roll over wood inside an oven',
          },
          note: 'Only the fire. It needs someone to be afraid for.',
        },
        {
          photo: {
            src: 'photo-1768179690909-6468edbd7eb5',
            about: 'A cook in a tall hat stands by a dark brick oven',
          },
          note: 'Everything is right except the light.',
        },
        {
          photo: {
            src: 'photo-1765448856945-481569592cf3',
            about: 'An old cook reaches into an oven beside a stack of plates',
          },
          note: 'Mr Tan, 41 years at this oven. He has the print.',
        },
        {
          photo: {
            src: 'photo-1770670644186-954ad24ac8d6',
            about: 'A fire glows at the back of a dark oven',
          },
          note: 'After closing. I was sitting on a bucket.',
        },
      ],
      story: [
        {
          title: 'I stood too close',
          text: [
            'For three dinners I did what you do, and went nearer. I got a lot of fire, and some of my own hair.',
            'A flame that fills the picture could be a gas bill. You do not know how big it is.',
          ],
        },
        {
          title: 'One step back',
          text: [
            'Chef Lau nodded, which means one second. Somebody pushed past me and I had to step back into the dark.',
            'That was the missing part: the man, and how small he looked, and that he did not care.',
          ],
        },
      ],
      gallery: galleries['open-fire'],
      prints: [7, 8],
      after: {
        title: 'Where it went',
        text: ['On the door of each kitchen, with a phone number. Mr Tan answers it.'],
      },
    },
    {
      slug: 'after-midnight',
      name: 'After Midnight',
      year: '2025',
      kind: 'Streets',
      who: 'The night market office',
      line: 'Nine corners that are only awake when you are not.',
      about:
        'The city has a famous market and a hundred small kitchens nobody writes about. They asked me to find nine.',
      kept: 8,
      frames: [
        {
          photo: {
            src: 'photo-1791691099285-6f345afcbae9',
            about: 'A dark shop front with one bright painted sign',
          },
          note: 'It had just closed. So had my umbrella.',
        },
        {
          photo: {
            src: 'photo-1774763343132-da7461ecd1ea',
            about: 'People eat on low seats in front of a crowded noodle stall',
          },
          note: 'Everybody is in it, including my cousin.',
        },
        {
          photo: {
            src: 'photo-1718493981275-8fc771868b33',
            about: 'A red neon sign glows above a noodle bar',
          },
          note: 'The sign is so good that you forget to eat.',
        },
        {
          photo: {
            src: 'photo-1779902431972-3433d66fd143',
            about: 'A small open food shop at the end of a dark street',
          },
          note: 'Number six. It has no name, and the best eggs.',
        },
        {
          photo: {
            src: 'photo-1682339329708-503d4dc4fcfc',
            about: 'Warm lights and signs in an empty outdoor bar',
          },
          note: 'Too early. Cities are shy until one.',
        },
        {
          photo: {
            src: 'photo-1785637492447-ca616c374af3',
            about: 'People sit behind the lit window of a corner shop',
          },
          note: 'I like the man on the phone. He stayed two hours.',
        },
        {
          photo: {
            src: 'photo-1738839129331-c637ae1a5d38',
            about: 'A cook in yellow stands in a tiny lit kitchen at night',
          },
          note: 'Almost. He turned round a second later.',
        },
        {
          photo: {
            src: 'photo-1571159673104-a061dbd970a5',
            about: 'A food stall with a yellow roof shines on an empty street',
          },
          note: 'They opened at three. I was the first.',
        },
        {
          photo: {
            src: 'photo-1747206132159-b4198d10d915',
            about: 'People sit close together at a bright street stall at night',
          },
          note: 'Every stool is taken, and it is ten to two.',
        },
      ],
      story: [
        {
          title: 'I photographed signs',
          text: [
            'For a week I came home with neon. It was easy and it looked expensive, and not one person in it was eating.',
            'My cousin looked at them and asked me where the people were.',
          ],
        },
        {
          title: 'Order first',
          text: [
            'So I changed the rule. I sat down, ordered, ate, and only then took the camera out. It was slower, and my jacket still smells of garlic.',
            'On the ninth night I could not find a stool. I walked across the road to wait, and turned round.',
          ],
        },
      ],
      gallery: galleries['after-midnight'],
      prints: [1, 7],
      after: {
        title: 'Where it went',
        text: [
          'On a folding map with nine corners. They had to print it again, with a line that says: come hungry.',
        ],
      },
    },
  ],
  services: [
    {
      id: 'kitchens',
      name: 'Kitchens at work',
      text: 'I come for the whole dinner and stand where the dishwasher tells me. Nothing is cooked for the camera.',
      time: 'Two to five evenings',
      photo: { src: 'photo-1765448856945-481569592cf3', about: '' },
    },
    {
      id: 'books',
      name: 'Cookbooks',
      text: 'The whole book in one light, so that it feels as if one person cooked it.',
      time: 'One to three months',
      photo: { src: 'photo-1555464735-4706a5ef4bf6', about: '' },
    },
    {
      id: 'bags',
      name: 'Bags, boxes and labels',
      text: 'One picture that still works when it is small, brown and a bit greasy.',
      time: 'About two weeks',
      photo: { src: 'photo-1649675602217-416a4fafcecb', about: '' },
    },
    {
      id: 'menu',
      name: 'The eight dishes',
      text: 'For a restaurant that needs honest pictures of what it really serves, on its own plates.',
      time: 'One day',
      photo: { src: 'photo-1543788454-8f380ccd2bf8', about: '' },
    },
  ],
  packages: [
    {
      id: 'eight',
      name: 'The eight dishes',
      text: 'One quiet afternoon before you open.',
      price: 'S$900',
      time: 'One day, ready in a week',
      keeps: 8,
      gets: ['Me, one lamp, no glue', 'Your plates, your table', 'Every frame, with my notes'],
    },
    {
      id: 'dinner',
      name: 'A whole dinner',
      text: 'From the first onion to the wet floor.',
      price: 'S$1,600',
      time: 'Two evenings, ready in two weeks',
      keeps: 20,
      gets: [
        'A visit without a camera',
        'The cooks, if they like',
        'Every frame, with my notes',
        'I help to wash up',
      ],
    },
    {
      id: 'book',
      name: 'A book',
      text: 'Or a menu that wants to be one.',
      price: 'S$7,500',
      time: 'Two months',
      keeps: 36,
      gets: [
        'One light for the whole book',
        'I cook each recipe first',
        'A cover you can read from across a shop',
        'Files that your printer will like',
      ],
    },
  ],
  days: [
    {
      at: '10:00',
      title: 'I go to the market',
      text: 'With your cook, if they let me. You see what people love by what they put back.',
    },
    {
      at: '14:00',
      title: 'I eat first',
      text: 'If I do not know what it tastes like, I cannot show you. It is also lunch.',
    },
    {
      at: '18:30',
      title: 'I stand on my cross',
      text: 'The kitchen puts tape on the floor for me. I stay there until somebody nods.',
    },
    {
      at: '23:45',
      title: 'We look at all of them',
      text: 'With the cooks, on one phone. They always choose better than I do.',
    },
  ],
  about: {
    headline: 'I was a very bad cook, for six years.',
    story: [
      'I burned things in good restaurants in three countries. But I always knew when a plate was right, and I could never say why.',
      'One night the photographer did not come, and the chef gave me the camera to get me out of the way. I am still out of the way.',
      'I use no glue, no oil and no plastic ice. If it melts, we eat it and make another one.',
    ],
    photo: {
      src: 'photo-1798290250076-8fc736403d04',
      about: 'A cup of tea among mandarins and small lights on a pale cloth',
    },
  },
  people: [
    {
      name: 'Farah Aziz',
      job: 'Camera and appetite',
      about: 'I wanted the mandarin on the cover. I still do, a little.',
      roll: 'one-lemon',
      frame: 2,
    },
    {
      name: 'Joon Park',
      job: 'Cooks it again',
      about: 'Makes each dish three times, and never the same way.',
      roll: 'before-bread',
      frame: 7,
    },
    {
      name: 'Priya Nair',
      job: 'Choosing and printing',
      about: 'Says “hungry” or “not hungry”. That is the whole test.',
      roll: 'after-midnight',
      frame: 6,
    },
  ],
  history: [
    {
      years: '2020 to now',
      role: 'Food photographer',
      place: 'Singapore',
      about: 'Kitchens, books and one brand of soy sauce that I would buy anyway.',
    },
    {
      years: '2017 to 2020',
      role: 'Assistant',
      place: 'Studio Marigold',
      about: 'I learned about light, and that ice cream in adverts is potato.',
    },
    { years: '2011 to 2017', role: 'Cook', place: 'Three countries', about: 'Mostly onions.' },
  ],
  questions: [
    {
      id: 'real',
      question: 'Is the food real?',
      answer: 'Always. I eat it afterwards, and so does everybody else in the room.',
    },
    {
      id: 'style',
      question: 'Do we need somebody to arrange it?',
      answer:
        'Usually not. Your cook has put it on a plate ten thousand times. I ask them to do it once more.',
    },
    {
      id: 'small',
      question: 'We are a very small place. Is that fine?',
      answer: 'Small places have the best light and the best stories. Ask me for the eight dishes.',
    },
    {
      id: 'phone',
      question: 'Will it look good on a delivery app?',
      answer: 'Yes. I send each picture in a small square as well, and check it on an old phone.',
    },
    {
      id: 'eat',
      question: 'Is there anything you do not eat?',
      answer: 'Anything with a pretend strawberry on it.',
    },
  ],
  links: [
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Farah, the kitchens and the prices are made up. Put your own here.',
  words: {
    ...words,
    workAbout: 'Move across a picture to see what I tried before it.',
    workTitle: 'Every frame, burnt ones too.',
    pricesTitle: 'Less than throwing away a menu.',
    pricesAbout:
      'The market, the travel and the washing up are in the price. You may use the pictures for as long as you cook.',
    keeps: '{count} finished pictures',
    days: 'A day in your kitchen',
    services: 'What I photograph',
    servicesAbout: 'Four things. All of them smell good.',
    rollAbout: 'Pick a frame to see why I kept going.',
    people: 'Who is in the kitchen',
    peopleAbout: 'We never agree. Here is the frame that each of us lost.',
    history: 'How I got here',
    questions: 'Cooks ask',
    questionsAbout: 'If yours is not here, write to me.',
    end: 'The plate is empty.',
    endAbout: 'What is next?',
    ask: 'What are you cooking?',
    askAbout: 'Tell me what it is, where it is and when you are closed. A few lines are enough.',
    subject: 'Hungry',
  },
};
