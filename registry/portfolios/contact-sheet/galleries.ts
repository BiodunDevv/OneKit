import type { RollGallery } from './types';

export const galleries: Record<
  'first-haul' | 'hot-work' | 'under-glass' | 'last-tram',
  RollGallery
> = {
  'first-haul': {
    opening:
      'They did not want a pretty boat. They wanted the people who buy their fish to know how cold it was.',
    facts: [
      ['Where', 'A beach and a harbour wall'],
      ['Shot in', 'Three mornings'],
      ['Crew', 'Two of us, one flask'],
      ['Used for', 'Boxes, vans and the shop'],
    ],
    desk: {
      title: 'They saw every frame, not our favourites',
      text: 'The co-op opened the whole roll on the office computer and argued about it, which is the point.',
      notes: [
        {
          title: 'Nothing is hidden',
          text: 'The bad ones are there too. It is easier to trust the good one when you see what it beat.',
          at: [0.3, 0.5],
        },
        {
          title: 'Our note under each',
          text: 'One honest line for every frame. Some of them are not kind to us.',
          at: [0.85, 0.75],
        },
        {
          title: 'One choice, one button',
          text: 'They pick a frame, and the files for the printer are ready a minute later.',
          at: [0.88, 0.15],
        },
      ],
    },
    phones: {
      title: 'Chosen on deck, with wet thumbs',
      text: 'The skipper never sits at a desk. So the gallery, the plan and the answer all fit on a phone.',
    },
    votes: [
      ['Moira, the co-op', 'This one. I can hear it.'],
      ['Davie, the boat', 'You can see my good side'],
    ],
    talk: [
      ['them', 'Is that the morning it was minus four?'],
      ['me', 'It is. Nobody could feel their hands.'],
      ['them', 'Good. Keep it.'],
    ],
    plan: {
      title: 'Meet at 05:10',
      small: 'Third morning, the beach',
      light: 'Sunrise at 05:48',
      done: 1,
      steps: [
        ['The car park', 'Bring a torch', '05:10'],
        ['On the sand', 'Stand behind the boat', '05:30'],
        ['They pull the net', 'Do not ask them to wait', '05:48'],
        ['Breakfast', 'You are buying', '07:00'],
      ],
    },
    crew: [
      ['Lowlight', 'Two people, two cameras'],
      ['Davie', 'He decides if we go'],
      ['Three more', 'Names on the day'],
    ],
    ask: 'Please wear what you always wear. The orange is perfect.',
  },
  'hot-work': {
    opening:
      'An advert for a job should show you the job. Ours smells of hot metal and lasts half a second.',
    facts: [
      ['Where', 'One workshop, lights off'],
      ['Shot in', 'Two days'],
      ['Crew', 'Three of us, in boots'],
      ['Used for', 'One poster and the website'],
    ],
    desk: {
      title: 'The whole family voted',
      text: 'Three generations stood around one screen. The gallery keeps who said what, so nobody has to remember.',
      notes: [
        {
          title: 'Votes have names',
          text: 'A heart tells you nothing. “That is what it looks like” tells you everything.',
          at: [0.85, 0.8],
        },
        {
          title: 'Side by side',
          text: 'The bright frames sit next to the dark ones. Nobody asked for the lamps back.',
          at: [0.35, 0.5],
        },
        {
          title: 'Large when it matters',
          text: 'The kept frame is always the biggest thing on the page.',
          at: [0.85, 0.4],
        },
      ],
    },
    phones: {
      title: 'Looked at between two cuts',
      text: 'The screen had to work with a glove on one hand and a mask pushed up.',
    },
    votes: [
      ['Isla, the daughter', 'That is what it looks like'],
      ['Her father', 'You left the lights off?'],
    ],
    talk: [
      ['them', 'Did you add the sparks later?'],
      ['me', 'No. That is your cousin.'],
      ['them', 'Then we want that one on the bus stop.'],
    ],
    plan: {
      title: 'Start at 13:00',
      small: 'Second day, the workshop',
      light: 'None, and we like it',
      done: 2,
      steps: [
        ['Safety talk', 'Boots, glasses, no scarves', '13:00'],
        ['The long bench', 'Hands first', '13:30'],
        ['Cutting', 'Stand behind the yellow line', '14:10'],
        ['Tea', 'Ask the founder again', '15:30'],
      ],
    },
    crew: [
      ['Lowlight', 'Two cameras, one fire blanket'],
      ['Isla', 'Says when it is safe'],
      ['The founder', 'Does not want to be in it'],
    ],
    ask: 'Cotton only, please. Sparks go through everything else.',
  },
  'under-glass': {
    opening:
      'In a week the roof would be gone. We had four days, one green chair and very good light.',
    facts: [
      ['Where', 'One glasshouse'],
      ['Shot in', 'Four days'],
      ['Crew', 'One of us, quietly'],
      ['Used for', 'The garden fence and a small book'],
    ],
    desk: {
      title: 'Nine pictures, one building',
      text: 'The garden needed to see the order as well as the pictures, because people would walk past them along a fence.',
      notes: [
        {
          title: 'The order is a walk',
          text: 'From the door to the dry room, as a visitor would go. Drag one and the walk changes.',
          at: [0.35, 0.5],
        },
        {
          title: 'No people',
          text: 'We sent two with visitors in them. The garden put them back themselves.',
          at: [0.85, 0.75],
        },
        {
          title: 'Ready for the fence',
          text: 'The files come with the size of each panel, so the printer did not have to ask.',
          at: [0.88, 0.15],
        },
      ],
    },
    phones: {
      title: 'Held up against the real thing',
      text: 'The gardener stood in the same spot with the phone in her hand, and told us what was missing.',
    },
    votes: [
      ['Aileen, the garden', 'Somebody has just left'],
      ['The head gardener', 'That chair should not be there'],
    ],
    talk: [
      ['them', 'Could we have one with visitors?'],
      ['me', 'Of course. Look at the chair first.'],
      ['them', 'Oh. No, leave it empty.'],
    ],
    plan: {
      title: 'Doors at 07:30',
      small: 'Third day, the palm house',
      light: 'Cloud until ten',
      wet: true,
      done: 1,
      steps: [
        ['Side gate', 'The key is under the pot', '07:30'],
        ['Palm house', 'Before they open the windows', '07:45'],
        ['The dry room', 'Everyone forgets it', '09:30'],
        ['Visitors', 'Follow the chair', '10:00'],
      ],
    },
    crew: [
      ['Lowlight', 'One person, soft shoes'],
      ['Aileen', 'Has the keys'],
      ['The chair', 'Moves with the sun'],
    ],
    ask: 'Please do not water before nine. We like it, but the lens does not.',
  },
  'last-tram': {
    opening:
      'The company said that nobody rides the last tram. So we rode it for a week and counted them with a camera.',
    facts: [
      ['Where', 'One line, end to end'],
      ['Shot in', 'Seven nights'],
      ['Crew', 'Two of us, one warm coat'],
      ['Used for', 'A four-minute film and a meeting'],
    ],
    desk: {
      title: 'A week of nights on one page',
      text: 'The drivers used it to choose what to show the company. They were much better at it than we were.',
      notes: [
        {
          title: 'The empty ones stay in',
          text: 'Monday really was empty. Leaving it out would have made Friday a lie.',
          at: [0.3, 0.75],
        },
        {
          title: 'Faces were asked',
          text: 'Everybody you can recognise said yes, and the gallery keeps that next to the frame.',
          at: [0.85, 0.75],
        },
        {
          title: 'The film comes from here',
          text: 'The kept frames became the order of the film. We cut it in one day.',
          at: [0.4, 0.4],
        },
      ],
    },
    phones: {
      title: 'Answers at ten past one',
      text: 'The drivers looked at it on their break, in the dark, at the end of the line.',
    },
    votes: [
      ['Callum, a driver', 'That is every Friday'],
      ['The company', 'We did not know'],
    ],
    talk: [
      ['them', 'You could not get on?'],
      ['me', 'Not one of us. We took a taxi.'],
      ['them', 'Put that in the film.'],
    ],
    plan: {
      title: 'First stop, 22:00',
      small: 'Fifth night, Friday',
      light: 'Rain, and street lamps',
      wet: true,
      done: 2,
      steps: [
        ['Meet Callum', 'At the front door', '22:00'],
        ['The hospital', 'The nurses change over', '23:10'],
        ['The wedding', 'They invited us', '00:20'],
        ['End of the line', 'Somebody drive us home', '01:30'],
      ],
    },
    crew: [
      ['Lowlight', 'One camera, one microphone'],
      ['Callum', 'Drives until half past one'],
      ['You', 'Sit anywhere but the front'],
    ],
    ask: 'We ask before we take a picture. It is fine to say no.',
  },
};
