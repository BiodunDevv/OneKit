import { galleries } from './galleries-weddings';
import type { PhotoStudioContent } from './types';
import { words } from './words';

export const photoStudioContent: PhotoStudioContent = {
  name: 'Niamh Corrigan',
  role: 'wedding photographer',
  headline: 'Your wedding, as it was. Not as it was planned.',
  intro:
    'I’m Niamh, and I photograph weddings in Galway and wherever there is a ferry. For the one on your wall I take 36. Here they all are, umbrellas included.',
  email: 'niamh@example.com',
  statement:
    'The others are not bad pictures. They are how I found out who was going to cry, where the light would be and which uncle to follow.',
  rolls: [
    {
      slug: 'the-rain',
      name: 'The Rain',
      year: '2026',
      kind: 'Weddings',
      who: 'Orla and Tom',
      line: 'The one thing nobody had ordered turned out to be the best guest.',
      about:
        'Orla and Tom had planned a garden. They got a lane, four umbrellas and forty minutes of rain.',
      kept: 4,
      frames: [
        {
          photo: {
            src: 'photo-1518104593124-ac2e82a5eb9d',
            about: 'A couple under a clear umbrella, seen through wet glass',
          },
          note: 'Through the car window. I was still dry.',
        },
        {
          photo: {
            src: 'photo-1595407891863-7dfd3a4aac8c',
            about: 'A couple kiss beneath the edge of an umbrella',
          },
          note: 'Lovely. You cannot tell that it is raining.',
        },
        {
          photo: {
            src: 'photo-1537123650928-6680fa9b24a0',
            about: 'Two people in outline under a dark umbrella',
          },
          note: 'It could be anyone, and that is the trouble.',
        },
        {
          photo: {
            src: 'photo-1559568294-457004bb9be5',
            about: 'A couple hide behind a round red and white umbrella on a road',
          },
          note: 'They were laughing. I only got the umbrella.',
        },
        {
          photo: {
            src: 'photo-1575513130961-deb7d06f0a76',
            about: 'A couple kiss under a small red umbrella against a white sky',
          },
          note: 'The sky went white, and there was nothing left but them.',
        },
        {
          photo: {
            src: 'photo-1691883098544-0ac0ad44d97e',
            about: 'A bride under a clear umbrella with small lights, at night',
          },
          note: 'Her brother’s idea. Her brother was proud.',
        },
        {
          photo: {
            src: 'photo-1640654519510-c2284215ce96',
            about: 'A couple under two clear umbrellas on a path',
          },
          note: 'Two umbrellas are one too many.',
        },
        {
          photo: {
            src: 'photo-1685223366876-892c28363596',
            about: 'Guests in dark coats walk down a street under clear umbrellas',
          },
          note: 'The guests. I nearly kept this one.',
        },
        {
          photo: {
            src: 'photo-1533087417752-ae9823bb03fd',
            about: 'A clear umbrella from above, wet with rain',
          },
          note: 'I was on a wall. Please do not ask.',
        },
      ],
      story: [
        {
          title: 'The plan was a garden',
          text: [
            'There were a hundred white chairs on the grass. At twenty to three, every one of them was a small pond.',
            'Somebody cried, and it was not the bride. She asked where my car was, because I had four umbrellas in it.',
          ],
        },
        {
          title: 'Ten minutes alone',
          text: [
            'I walked them down the lane behind the church and then stood far away. They forgot me almost at once.',
            'A bus passed. The sky went completely white. It lasted as long as the kiss did.',
          ],
        },
      ],
      gallery: galleries['the-rain'],
      prints: [7, 8],
      after: {
        title: 'Where it hangs',
        text: [
          'Above their stairs, quite large. The umbrella is in the stand by the door, and they still use it.',
        ],
      },
    },
    {
      slug: 'two-hours-before',
      name: 'Two Hours Before',
      year: '2026',
      kind: 'Getting ready',
      who: 'Ines and Ruth',
      line: 'Six people, one window and a missing shoe.',
      about:
        'The morning belongs to the people who knew you first. I sat on the stairs and waited to be let in.',
      kept: 5,
      frames: [
        {
          photo: {
            src: 'photo-1682226335318-f1911fdef7c1',
            about: 'Hands fasten the small buttons of a lace dress',
          },
          note: 'Good hands. The window was too kind.',
        },
        {
          photo: {
            src: 'photo-1536567307162-551e460b7fc2',
            about: 'A bride in a veil looks out of a window',
          },
          note: 'She is waiting for me to finish. You can tell.',
        },
        {
          photo: {
            src: 'photo-1525096590600-f5d442a7f796',
            about: 'Someone helps with a white shoe under a long lace dress',
          },
          note: 'The shoe had been under the sofa.',
        },
        {
          photo: {
            src: 'photo-1584126467121-0db1e6bb47a7',
            about: 'Two hands tie a white bow on a lace dress',
          },
          note: 'Third try at the bow. Her aunt did it in one.',
        },
        {
          photo: {
            src: 'photo-1706678078716-bfc9eaad297c',
            about: 'A dress hangs on a wall while a hand holds up white shoes',
          },
          note: 'Every wedding has this picture. Here is ours.',
        },
        {
          photo: {
            src: 'photo-1601912871051-601509a36f64',
            about: 'Many hands reach in to hold the hands of a bride',
          },
          note: 'Nobody told them to. I only had to breathe out.',
        },
        {
          photo: {
            src: 'photo-1675697993822-988a8d11cd25',
            about: 'White ankle boots stand between flowers in front of a dress',
          },
          note: 'The boots were her own idea, and the best one.',
        },
        {
          photo: {
            src: 'photo-1700157249887-0335949ba11f',
            about: 'A hand straightens a shoe with a pink flower',
          },
          note: 'Sharp on the carpet. I like the carpet.',
        },
        {
          photo: {
            src: 'photo-1769230366780-b8ad489f7291',
            about: 'A pearl bracelet is fastened round an ankle above a white shoe',
          },
          note: 'Her grandmother’s. It did not fit her wrist.',
        },
      ],
      story: [
        {
          title: 'I do not start with the camera',
          text: [
            'I come in, I say hello, and I carry something. By the time I take the first picture, I have usually made tea.',
            'People think that they have to hold still. So I wait until they are bored of me.',
          ],
        },
        {
          title: 'Somebody said “now”',
          text: [
            'It was five to one and the car was outside. Her sister held out a hand, and then everybody did.',
            'I had not planned it, and neither had they. It was over before the door opened.',
          ],
        },
      ],
      gallery: galleries['two-hours-before'],
      prints: [8, 6],
      after: {
        title: 'Where it went',
        text: [
          'Each of the six has a small print. Ruth keeps hers in her wallet, behind her bus card.',
        ],
      },
    },
    {
      slug: 'last-song',
      name: 'Last Song',
      year: '2025',
      kind: 'Parties',
      who: 'Aoife and Dan',
      line: 'From the first dance to the last shoe.',
      about: 'Aoife and Dan told me that they do not dance. Then they hired a nine-piece band.',
      kept: 3,
      frames: [
        {
          photo: {
            src: 'photo-1714972383570-44ddc9738355',
            about: 'A couple dance in the middle of a cheering crowd',
          },
          note: 'Too many arms. All of them happy.',
        },
        {
          photo: {
            src: 'photo-1439539698758-ba2680ecadb9',
            about: 'Two people watch sparklers from behind',
          },
          note: 'Quiet, in a very loud minute.',
        },
        {
          photo: {
            src: 'photo-1482575832494-771f74bf6857',
            about: 'Guests dance in a tent under strings of small lights',
          },
          note: 'Everyone is here. Nobody is the picture.',
        },
        {
          photo: {
            src: 'photo-1758810409996-583f3bad7d51',
            about: 'A man swings his partner low over a dance floor in red light',
          },
          note: 'It is blurred, it is crooked, and it is that night.',
        },
        {
          photo: {
            src: 'photo-1525170700600-2355220a3365',
            about: 'Hands rest on the back of a dress with beads',
          },
          note: 'The slow one. It was hot in there.',
        },
        {
          photo: {
            src: 'photo-1639330693395-0944b5bef0c7',
            about: 'A bride stands in beams of stage light',
          },
          note: 'She had taken the microphone. Good for her.',
        },
        {
          photo: {
            src: 'photo-1741502516040-0980c5d9938c',
            about: 'A man spins a bride under his arm in a hall',
          },
          note: 'His mother taught him on Thursday.',
        },
        {
          photo: {
            src: 'photo-1501255133540-c675b2234546',
            about: 'Two guests dance close together in a dark tent',
          },
          note: 'Cousins, I was told. Twice.',
        },
        {
          photo: {
            src: 'photo-1595971138831-b66fe19b2a8b',
            about: 'A couple dance alone on a wooden floor between arches of light',
          },
          note: 'Beautiful, and much too tidy.',
        },
      ],
      story: [
        {
          title: 'Two people who do not dance',
          text: [
            'They had asked for two minutes, and then for everyone to join them. They had practised in the kitchen and were sure that it was terrible.',
            'It was not. But it was careful, and careful looks like nothing in a photograph.',
          ],
        },
        {
          title: 'Then the shoes came off',
          text: [
            'At ten past eleven the band played something from school. I was under a table, changing a battery.',
            'I came up, and he had her almost on the floor. I pressed once and did not look at the screen. I already knew.',
          ],
        },
      ],
      gallery: galleries['last-song'],
      prints: [4, 0],
      after: {
        title: 'What they did with it',
        text: ['They sent it out as the thank-you card. On the back it says: “We do not dance.”'],
      },
    },
    {
      slug: 'long-table',
      name: 'Long Table',
      year: '2025',
      kind: 'Dinners',
      who: 'Meabh and Elif',
      line: 'Ninety seats, one old wall and four perfect minutes.',
      about:
        'A dinner is the slow part, where people say the things that they practised in the car. I began before anyone sat down.',
      kept: 3,
      frames: [
        {
          photo: {
            src: 'photo-1586718520704-f7f9db04b8c0',
            about: 'Lemons and glasses on a white tablecloth in hard sunlight',
          },
          note: 'The lemons cast a better shadow than the glasses did.',
        },
        {
          photo: {
            src: 'photo-1625680613227-4537c26f5d82',
            about: 'Candles and red flowers on a long white table outside',
          },
          note: 'Too early. The candles are only decoration.',
        },
        {
          photo: {
            src: 'photo-1520869309377-88c9274a27c2',
            about: 'A wooden table stands alone under bare trees in the evening',
          },
          note: 'The day before. Nobody was worried yet.',
        },
        {
          photo: {
            src: 'photo-1795492340379-78a296cafdc1',
            about: 'A long table with candles under small lights at dusk',
          },
          note: 'The last minute when it was ours.',
        },
        {
          photo: {
            src: 'photo-1689781307118-030db9290d38',
            about: 'A long white table under vines, seen from above',
          },
          note: 'From the ladder. It looks like a hotel.',
        },
        {
          photo: {
            src: 'photo-1781090876896-2dd07110eb55',
            about: 'Glasses, candles and flowers close together on a table',
          },
          note: 'Everything is in it, so nothing is.',
        },
        {
          photo: {
            src: 'photo-1758810740772-7c35e4e2b41c',
            about: 'A folded blue napkin on a plate with a tall glass',
          },
          note: 'Ninety of these. Somebody ironed each one.',
        },
        {
          photo: {
            src: 'photo-1792736945715-65bc897f405c',
            about: 'Plates of food on a wooden table with a red cloth',
          },
          note: 'An hour later. Much better, and far too yellow.',
        },
        {
          photo: {
            src: 'photo-1588274347149-9c02f0cf05ad',
            about: 'Someone eats dessert at a warm, crowded table',
          },
          note: 'Her grandmother did not stop for me.',
        },
      ],
      story: [
        {
          title: 'Four minutes',
          text: [
            'The florist steps back, the cook steps back, and the guests are still at the gate. It lasts about four minutes.',
            'I have photographed that gap at every wedding for eight years. It is the only time all day when nobody needs anything.',
          ],
        },
        {
          title: 'The light went behind the wall',
          text: [
            'I had chosen a picture from half past five, in full sun. It was correct.',
            'Then the sun dropped behind the wall and the candles began to matter. I went back and ran.',
          ],
        },
      ],
      gallery: galleries['long-table'],
      prints: [1, 8],
      after: {
        title: 'Where it went',
        text: ['On the florist’s van, with her name on it. That is where it belongs.'],
      },
    },
  ],
  services: [
    {
      id: 'day',
      name: 'The whole day',
      text: 'From the first cup of tea to the last song. I am alone, and quieter than your cousin with a phone.',
      time: 'About fourteen hours',
      photo: { src: 'photo-1595407891863-7dfd3a4aac8c', about: '' },
    },
    {
      id: 'small',
      name: 'Very small weddings',
      text: 'Two people, two witnesses and a lunch. I do love these, and they cost less.',
      time: 'Three hours',
      photo: { src: 'photo-1559568294-457004bb9be5', about: '' },
    },
    {
      id: 'eve',
      name: 'The evening before',
      text: 'Everyone arrives, nobody is dressed up and your parents meet. It is often the best evening.',
      time: 'One evening',
      photo: { src: 'photo-1520869309377-88c9274a27c2', about: '' },
    },
    {
      id: 'book',
      name: 'The book',
      text: 'Sixty pictures on heavy paper, in the order that it happened. It is made by a printer that I can walk to.',
      time: 'Six weeks',
      photo: { src: 'photo-1675697993822-988a8d11cd25', about: '' },
    },
  ],
  packages: [
    {
      id: 'small',
      name: 'Just you two',
      text: 'A registry office, a beach, a lunch. Bring the dog.',
      price: '€700',
      time: 'Three hours, ready in a week',
      keeps: 9,
      gets: ['Me and one camera', 'Every frame, with my notes', 'Ten pictures the next morning'],
    },
    {
      id: 'day',
      name: 'The whole day',
      text: 'From the kettle until somebody turns off the music.',
      price: '€2,400',
      time: 'One day, ready in four weeks',
      keeps: 27,
      gets: [
        'A walk together the week before',
        'Every frame, with my notes',
        'One large print for the wall',
        'Four umbrellas',
      ],
    },
    {
      id: 'all',
      name: 'The day and the book',
      text: 'The same, and something to put on a shelf for the next fifty years.',
      price: '€3,300',
      time: 'Ready in ten weeks',
      keeps: 36,
      gets: [
        'Everything in the whole day',
        'The evening before',
        'A book with sixty pictures',
        'Two small books for the parents',
      ],
    },
  ],
  days: [
    {
      at: '11:00',
      title: 'I make the tea',
      text: 'Nobody is nervous about a person who carries cups. The camera stays in my bag.',
    },
    {
      at: '14:00',
      title: 'I stand on the left',
      text: 'So that you look past me at each other. If you see me, I have done it wrong.',
    },
    {
      at: '16:30',
      title: 'Twelve family pictures',
      text: 'Only twelve, from a list, in twenty minutes. Then you are allowed to have a drink.',
    },
    {
      at: '23:10',
      title: 'The shoes come off',
      text: 'This is what I came for. I stay until the last song, whatever it is.',
    },
  ],
  about: {
    headline: 'My own wedding has four pictures. My favourite is out of focus.',
    story: [
      'The photographer was late, the film ran out, and my father dropped the camera. The one that I love was taken by a seven-year-old.',
      'It taught me everything. Nobody needs to look perfect, but someone has to be standing in the right place.',
      'I used to photograph news. It is the same job. You cannot ask anybody to do it again.',
    ],
    photo: {
      src: 'photo-1766475973471-e5cca8cfb7ab',
      about: 'A white umbrella lies open on a path through a green wood',
    },
  },
  people: [
    {
      name: 'Niamh Corrigan',
      job: 'Camera and tea',
      about: 'I fought for the guests in the street. I still think that I was right.',
      roll: 'the-rain',
      frame: 7,
    },
    {
      name: 'Séamus Daly',
      job: 'Prints and books',
      about: 'Chooses the paper, and hides the pictures that I forgot to love.',
      roll: 'two-hours-before',
      frame: 8,
    },
    {
      name: 'Lotte Kramer',
      job: 'Second camera, big weddings',
      about: 'Stands on the right, so that I can stand on the left.',
      roll: 'last-song',
      frame: 1,
    },
  ],
  history: [
    {
      years: '2019 to now',
      role: 'Wedding photographer',
      place: 'Galway, and ferries',
      about: 'Twenty weddings a year and not one more. I want to remember the names.',
    },
    {
      years: '2013 to 2019',
      role: 'News photographer',
      place: 'The Western Post',
      about: 'Floods, elections and very serious sheep.',
    },
    {
      years: '2011',
      role: 'The first wedding',
      place: 'My cousin’s',
      about: 'She could not pay me. She gave me a goat, for about a day.',
    },
  ],
  questions: [
    {
      id: 'rain',
      question: 'What if it rains?',
      answer: 'I have four umbrellas in the car, and I hope it does.',
    },
    {
      id: 'pose',
      question: 'We hate being photographed. Is that a problem?',
      answer: 'You are the people I like best. I will ask you to walk somewhere, and that is all.',
    },
    {
      id: 'all',
      question: 'Do we get every picture?',
      answer:
        'Every frame, with my notes. The ones with closed eyes too. You will miss some of them in twenty years.',
    },
    {
      id: 'when',
      question: 'How long do we have to wait?',
      answer:
        'Ten pictures the next morning, and the rest in four weeks. Your aunt can have the ten.',
    },
    {
      id: 'far',
      question: 'Would you come to another country?',
      answer: 'Yes, by boat or train if I can. Travel is in the price, so you will hear it once.',
    },
  ],
  links: [
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'Pinterest', href: 'https://www.pinterest.com' },
  ],
  note: 'Niamh, the couples and the prices are made up. Put your own here.',
  words: {
    ...words,
    work: 'Weddings',
    workAbout: 'Move across a picture to see everything else that happened that day.',
    workTitle: 'Every frame, closed eyes too.',
    allWork: 'See every frame',
    seeWork: 'See the weddings',
    pricesTitle: 'One price, said once.',
    pricesAbout:
      'Travel, umbrellas and the day I spend choosing are in it. There is no list of extras.',
    keeps: '{count} prints, by hand',
    days: 'How I spend your day',
    services: 'What I do',
    servicesAbout: 'Four things, and all of them end with somebody in tears. Good ones.',
    rollAbout: 'Pick a frame to read what had just happened.',
    people: 'Who comes along',
    peopleAbout: 'Each of us fought for a frame and lost. Here they are.',
    history: 'How I got here',
    questions: 'Couples ask',
    questionsAbout: 'If yours is not here, write to me.',
    end: 'That was the last song.',
    endAbout: 'When is yours?',
    ask: 'When, and where?',
    askAbout: 'Tell me the date, the place and how you met. The last one is the one I read first.',
    subject: 'Our wedding',
  },
};
