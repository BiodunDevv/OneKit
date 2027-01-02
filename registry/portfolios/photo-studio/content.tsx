import { galleries } from './galleries';
import type { PhotoStudioContent } from './types';
import { words } from './words';

export const photoStudioContent: PhotoStudioContent = {
  name: 'Lowlight',
  role: 'photography and film studio',
  headline: 'We photograph people and the places they work.',
  intro:
    'Lowlight is a photography and film studio in Glasgow. For every picture a client gets, we take 36. Here are all of them, even the bad ones.',
  email: 'hello@example.com',
  statement:
    'The other thirty-five are not mistakes. They are how we learned where to stand, when to wait and what to leave out.',
  rolls: [
    {
      slug: 'first-haul',
      name: 'First Haul',
      year: '2026',
      kind: 'People at work',
      who: 'Kilbrae Fishing Co-op',
      line: 'Three mornings with the boats that leave before the light.',
      about:
        'Kilbrae sells straight to kitchens. They wanted pictures for their boxes, and no more stock photos of somebody else’s sea.',
      kept: 3,
      frames: [
        {
          photo: {
            src: 'photo-1687706418918-1c95d829b478',
            about: 'A dark fishing boat passes a lighthouse',
          },
          note: 'A good boat. It was only passing.',
        },
        {
          photo: {
            src: 'photo-1622713486130-aa0177e64542',
            about: 'A green trawler under a wide blue sky',
          },
          note: 'Too sunny. Nobody would believe the cold.',
        },
        {
          photo: {
            src: 'photo-1634675041632-2435d922ece3',
            about: 'Gulls fly round a small blue boat',
          },
          note: 'The gulls took over.',
        },
        {
          photo: {
            src: 'photo-1676557059206-38b9764db28f',
            about: 'Fishermen gather a net beside a round boat at sunrise',
          },
          note: 'Everyone is busy, and the sun has just arrived.',
        },
        {
          photo: {
            src: 'photo-1626398607497-9da131c4ba20',
            about: 'A wooden boat alone on a flat green sea',
          },
          note: 'Calm, but there is nobody in it.',
        },
        {
          photo: {
            src: 'photo-1614847780743-f23203e89064',
            about: 'Green and orange nets hang over a wall',
          },
          note: 'We kept this one for the lid of the box.',
        },
        {
          photo: { src: 'photo-1722281226246-35aa5d4b067d', about: 'A distant boat on a grey sea' },
          note: 'We were on the wrong boat.',
        },
        {
          photo: {
            src: 'photo-1635358084578-cf2bcbb86588',
            about: 'A mast in front of a red sunset',
          },
          note: 'Pretty. It says holiday, not work.',
        },
        {
          photo: {
            src: 'photo-1507124441518-c9584b9dc520',
            about: 'A net is pulled from dark water',
          },
          note: 'The close one. It is on their vans now.',
        },
      ],
      story: [
        {
          title: 'The first two mornings',
          text: [
            'On the first morning we stood on the harbour wall and took boats. They were handsome, and they could have been anywhere.',
            'On the second we went out with them and were mostly sick. We took nineteen pictures of grey.',
          ],
        },
        {
          title: 'The third',
          text: [
            'We stopped following the boats and waited on the beach where they land. At ten to six the sun came up behind four people pulling in a net. It lasted about a minute.',
          ],
        },
      ],
      gallery: galleries['first-haul'],
      prints: [5, 8],
      after: {
        title: 'Where it went',
        text: [
          'The picture is on every box. The net is printed inside the lid, so it is the first thing a cook sees.',
        ],
      },
    },
    {
      slug: 'hot-work',
      name: 'Hot Work',
      year: '2025',
      kind: 'People at work',
      who: 'Garrow Steelworks',
      line: 'A workshop that makes stairs, and the half second when the steel gives way.',
      about:
        'A family workshop wanted to hire three people. Their old advert had a picture of the building. We suggested a picture of the job.',
      kept: 4,
      frames: [
        {
          photo: {
            src: 'photo-1504328345606-18bbc8c9d7d1',
            about: 'A welder in a mask at a bright joint',
          },
          note: 'The mask tells you nothing.',
        },
        {
          photo: {
            src: 'photo-1609348632802-b952f368fc3a',
            about: 'A welder bends over a blue flame',
          },
          note: 'Strong, but the room fights with the flame.',
        },
        {
          photo: {
            src: 'photo-1606722590583-6951b5ea92ad',
            about: 'Hands shape a metal pot on a small anvil',
          },
          note: 'Lovely hands. It was the other workshop.',
        },
        {
          photo: {
            src: 'photo-1504917595217-d4dc5ebe6122',
            about: 'Blurred sparks fly off a grinder',
          },
          note: 'We focused on the wrong thing.',
        },
        {
          photo: {
            src: 'photo-1508465818649-14a170138405',
            about: 'A spray of gold sparks in the dark',
          },
          note: 'The lights were off by accident. We left them off.',
        },
        {
          photo: {
            src: 'photo-1714504904786-b6732390b206',
            about: 'A torch cuts through steel beams',
          },
          note: 'So close. The sparks fall, they do not fly.',
        },
        {
          photo: {
            src: 'photo-1515630771457-09367d0ae038',
            about: 'Hands hold a grinder against steel',
          },
          note: 'Too bright to feel hot.',
        },
        {
          photo: {
            src: 'photo-1701743807536-a8c7de05b84b',
            about: 'Tools hang on a rail by a window',
          },
          note: 'Their tools, at lunch.',
        },
        {
          photo: {
            src: 'photo-1621855047481-c0e2e0b879e9',
            about: 'Two worn hands rest on a metal bench',
          },
          note: 'The founder, who did not want to be in it.',
        },
      ],
      story: [
        {
          title: 'Too much light',
          text: [
            'We arrived with four lamps. Everything we took looked like a catalogue, clean and a little bored.',
          ],
        },
        {
          title: 'Then the power went',
          text: [
            'A fuse blew just after two. Somebody kept cutting, because the torch runs on gas, and for the first time we could see what they see.',
            'We did not turn the lamps back on.',
          ],
        },
      ],
      gallery: galleries['hot-work'],
      prints: [8, 7],
      after: {
        title: 'Where it went',
        text: [
          'It went on one poster at the bus stop outside the college. They took the building off their website as well.',
        ],
      },
    },
    {
      slug: 'under-glass',
      name: 'Under Glass',
      year: '2025',
      kind: 'Places',
      who: 'Dunmore Botanic Garden',
      line: 'An old glasshouse, before it closed for repairs.',
      about:
        'The city was about to take the glasshouse apart, pane by pane. We had four days to show what it was like to stand inside it.',
      kept: 2,
      frames: [
        {
          photo: {
            src: 'photo-1573709386836-c54798c06761',
            about: 'Vines climb under a glass roof',
          },
          note: 'You can feel the damp. You cannot see the way out.',
          at: [0.5, 0.35],
        },
        {
          photo: {
            src: 'photo-1573143033275-0c49551f5788',
            about: 'The pointed front of a white glasshouse',
          },
          note: 'From outside. We were asked for the inside.',
          at: [0.5, 0.6],
        },
        {
          photo: {
            src: 'photo-1701186598427-5eb8f1717d2a',
            about: 'Hanging plants and a small table in a glass room',
          },
          note: 'Somebody has just left the chair.',
        },
        {
          photo: {
            src: 'photo-1696454596847-dda5f2dc0555',
            about: 'A small glasshouse with an open door',
          },
          note: 'The gardener’s own one. Not in the job.',
          at: [0.5, 0.45],
        },
        {
          photo: { src: 'photo-1713305298073-0c5d481bf381', about: 'A path between tall palms' },
          note: 'We waited for somebody to walk in. Nobody did.',
          at: [0.5, 0.55],
        },
        {
          photo: {
            src: 'photo-1618517907999-79de90fbffe8',
            about: 'A glasshouse behind a field of flowers',
          },
          note: 'For the postcard shop.',
        },
        {
          photo: {
            src: 'photo-1521687615313-6d3aadf452cf',
            about: 'Broad leaves under a round glass roof',
          },
          note: 'The roof, and the reason for the repairs.',
          at: [0.5, 0.6],
        },
        {
          photo: {
            src: 'photo-1573718264906-465d5bea2adf',
            about: 'A glasshouse lit from inside at dusk',
          },
          note: 'It was a party. We were not invited.',
          at: [0.5, 0.4],
        },
        {
          photo: {
            src: 'photo-1495573925654-ebcb91667e78',
            about: 'Cactus plants in an old brick glasshouse',
          },
          note: 'The dry room. Everyone forgets it.',
          at: [0.5, 0.6],
        },
      ],
      story: [
        {
          title: 'Four days, one chair',
          text: [
            'Visitors kept moving the same green chair to wherever the sun was. By the second day we were photographing the chair.',
          ],
        },
        {
          title: 'What we left out',
          text: [
            'There are no people in the pictures. The garden asked for some, and then saw the empty chair and changed its mind.',
          ],
        },
      ],
      gallery: galleries['under-glass'],
      prints: [0, 7],
      after: {
        title: 'Where it went',
        text: [
          'The pictures hung along the fence while the glass was away. The chair was still there when it opened again.',
        ],
      },
    },
    {
      slug: 'last-tram',
      name: 'Last Tram',
      year: '2024',
      kind: 'Short film and pictures',
      who: 'Clydeline Trams',
      line: 'One line, from ten at night until nobody is left.',
      about:
        'Clydeline was going to end its night service. The drivers asked us to ride it for a week first and show who was on board.',
      kept: 2,
      frames: [
        {
          photo: {
            src: 'photo-1516900557549-41557d405adf',
            about: 'Red tram lights on a wet street',
          },
          note: 'The best rain. No people.',
          at: [0.5, 0.45],
        },
        {
          photo: {
            src: 'photo-1606152535347-ddf675903712',
            about: 'A tram at a busy stop in blue light',
          },
          note: 'It looks like rush hour. It was ten past one.',
        },
        {
          photo: {
            src: 'photo-1634663101891-3a95e6f4224b',
            about: 'People stand on the step of a tram as the street rushes past',
          },
          note: 'Full, fast and a little out of hand.',
        },
        {
          photo: {
            src: 'photo-1575540174518-88980a6db322',
            about: 'Traffic lights glow along a city street',
          },
          note: 'Missed the tram. Took this.',
        },
        {
          photo: {
            src: 'photo-1700324800384-93e554525a85',
            about: 'An old cream tram waits under lamps',
          },
          note: 'The driver waited for us. We still missed it.',
        },
        {
          photo: {
            src: 'photo-1672317665481-31de0779856b',
            about: 'Trails of light cross a junction',
          },
          note: 'Everyone has taken this one.',
        },
        {
          photo: { src: 'photo-1671834214964-483ca0789b10', about: 'An empty platform at night' },
          note: 'This is what we were told we would find.',
        },
        {
          photo: {
            src: 'photo-1640888991718-72b255310bc0',
            about: 'Strip lights in an empty station',
          },
          note: 'The end of the line, and our lift home.',
        },
        {
          photo: {
            src: 'photo-1565584875476-b4954aec3129',
            about: 'A pale green platform with iron pillars',
          },
          note: 'Morning. We had run out of film for the night.',
        },
      ],
      story: [
        {
          title: 'The empty tram',
          text: [
            'The company had pictures of empty platforms, and they were true. They had been taken on a Monday.',
          ],
        },
        {
          title: 'Friday',
          text: [
            'Nurses, bakers, a whole wedding. On the fifth night we could not get on, so we took the picture from a taxi.',
          ],
        },
      ],
      gallery: galleries['last-tram'],
      prints: [0, 6],
      after: {
        title: 'Where it went',
        text: [
          'The film is four minutes long and has no words. It was shown at the meeting, and the night line stayed.',
        ],
      },
    },
  ],
  services: [
    {
      id: 'people',
      name: 'People at work',
      text: 'We come to where the work happens and stay out of the way. Nobody has to pose.',
      time: 'One to three days',
      photo: { src: 'photo-1606722590583-6951b5ea92ad', about: '' },
    },
    {
      id: 'places',
      name: 'Places',
      text: 'Rooms, streets and buildings. We visit first without a camera, to see what the light does.',
      time: 'Two visits',
      photo: { src: 'photo-1713305298073-0c5d481bf381', about: '' },
    },
    {
      id: 'films',
      name: 'Short films',
      text: 'Under five minutes, with the real sound of the place. It uses the same three people as the pictures.',
      time: 'About a month',
      photo: { src: 'photo-1634663101891-3a95e6f4224b', about: '' },
    },
    {
      id: 'choosing',
      name: 'Choosing',
      text: 'You have thousands of pictures already. We sit with you for a day and find the thirty you need.',
      time: 'One day',
      photo: { src: 'photo-1614847780743-f23203e89064', about: '' },
    },
  ],
  packages: [
    {
      id: 'half',
      name: 'A morning',
      text: 'One person or one place, before everyone else arrives.',
      price: '£650',
      time: 'Half a day, ready in a week',
      keeps: 6,
      gets: [
        'One of us and one camera',
        'The whole sheet, with our notes',
        'Six finished pictures',
      ],
    },
    {
      id: 'day',
      name: 'A day’s work',
      text: 'From the first kettle to the last light switch. This is what we are best at.',
      price: '£1,200',
      time: 'One day, ready in two weeks',
      keeps: 18,
      gets: [
        'Two of us',
        'A visit the week before',
        'Eighteen finished pictures',
        'An hour together, choosing',
      ],
    },
    {
      id: 'season',
      name: 'A season',
      text: 'The same place, again and again, until it stops posing.',
      price: '£4,800',
      time: 'Five days over three months',
      keeps: 36,
      gets: [
        'All three of us',
        'A full roll of finished pictures',
        'A short film with real sound',
        'A box of prints for the wall',
      ],
    },
  ],
  days: [
    {
      at: '06:10',
      title: 'We arrive before you',
      text: 'We learn where the light comes in and where the kettle is.',
    },
    {
      at: '08:00',
      title: 'The camera stays down',
      text: 'We say hello to everyone. Nobody is photographed before they know our names.',
    },
    {
      at: '11:30',
      title: 'Then it starts',
      text: 'By now nobody looks up. Most of the pictures we keep are from this hour.',
    },
    {
      at: '16:45',
      title: 'We stay for the end',
      text: 'The tidying up is often better than the work. So we wait for it.',
    },
  ],
  about: {
    headline: 'There are no pictures of us.',
    story: [
      'We are three people, and one of us is always holding the camera. It seemed honest to leave it that way.',
      'Most of what we do is waiting. We arrive early, learn everyone’s name and put the camera down until they forget about it.',
      'Then we print every frame small, on one sheet, and argue about it with a pencil.',
    ],
    photo: {
      src: 'photo-1583324961572-9f4afd9ffee6',
      about: 'Hands hold a strip of film up to warm light',
    },
  },
  people: [
    {
      name: 'Ailsa Rennie',
      job: 'Camera',
      about: 'Stands in the wrong place until it is the right one.',
      roll: 'first-haul',
      frame: 8,
    },
    {
      name: 'Bram Okafor',
      job: 'Light and sound',
      about: 'Owns four lamps and would rather use a window.',
      roll: 'hot-work',
      frame: 7,
    },
    {
      name: 'Keiko Lund',
      job: 'Choosing and film',
      about: 'Holds the pencil, so has the last word.',
      roll: 'last-tram',
      frame: 0,
    },
  ],
  history: [
    {
      years: '2023 to now',
      role: 'Three of us',
      place: 'an old bakery in Govan',
      about: 'The darkroom is where the ovens were. It is still the warmest room.',
    },
    {
      years: '2020 to 2023',
      role: 'Two of us',
      place: 'Ailsa’s kitchen',
      about: 'Prints dried over the sink. Dinner was often late.',
    },
    {
      years: '2018',
      role: 'The first roll',
      place: 'a ferry to Arran',
      about: 'Thirty-six pictures of fog. We kept one, and it is on our wall.',
    },
  ],
  questions: [
    {
      id: 'film',
      question: 'Do you really use film?',
      answer:
        'Sometimes. Mostly we use a digital camera and keep the rule: thirty-six tries for each picture.',
    },
    {
      id: 'others',
      question: 'Can we see the ones you dropped?',
      answer:
        'Yes. You get the whole sheet, with our notes. You may disagree with us, and some people do.',
    },
    {
      id: 'kinds',
      question: 'Do you photograph weddings, food or products?',
      answer:
        'Yes to all three, if we can be there while it is being made. A kitchen before a wedding is our favourite room.',
    },
    {
      id: 'rights',
      question: 'Who owns the pictures?',
      answer: 'You can use them anywhere, for as long as you like. We ask to show them here.',
    },
    {
      id: 'travel',
      question: 'Do you travel?',
      answer:
        'Yes, by train when there is one. Travel is in the price we give you, so it does not surprise anyone.',
    },
  ],
  links: [
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'Vimeo', href: 'https://vimeo.com' },
  ],
  note: 'The studio, its people and its clients are made up. Put your own here.',
  words: {
    ...words,
    ask: 'What should people see?',
    askAbout: 'Tell us where it happens and who will be there. A few lines are enough.',
    workAbout: 'Move across a picture to see the rest of its roll.',
    workTitle: 'Every frame, even the bad ones.',
    pricesTitle: 'You pay for the day, not the picture.',
    pricesAbout:
      'Travel, lunch and arguing about frames are in the price. So is the right to use the pictures for good.',
    keeps: '{count} finished pictures',
    days: 'What the day is like',
    services: 'What we do',
    servicesAbout: 'Four things. We say no to the rest, and tell you who is good at it.',
    rollAbout: 'Pick a frame to see what we thought of it.',
    people: 'Who is behind it',
    peopleAbout: 'So here is the frame each of us fought for and lost.',
    history: 'How we got here',
    questions: 'People ask',
    questionsAbout: 'If yours is not here, write to us.',
    end: 'End of the roll.',
    endAbout: 'Shall we load another?',
  },
};
