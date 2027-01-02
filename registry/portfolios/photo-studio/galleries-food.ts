import type { RollGallery } from './types';

export const galleries: Record<
  'before-bread' | 'one-lemon' | 'open-fire' | 'after-midnight',
  RollGallery
> = {
  'before-bread': {
    opening:
      'Everybody photographs the loaf. The bakery asked for what happens in the nine hours before it.',
    facts: [
      ['Where', 'A bakery with no windows'],
      ['Shot in', 'Two nights'],
      ['Crew', 'Me, and one lamp'],
      ['Used for', 'Paper bags and a wall'],
    ],
    desk: {
      title: 'The baker chose with flour on the mouse',
      text: 'He looked at every frame on the office computer at four in the morning, and then went back to the oven.',
      notes: [
        {
          title: 'Wrong dough stays in',
          text: 'He can see from a photo that it needed ten more minutes. He wanted to keep those to show his team.',
          at: [0.3, 0.5],
        },
        {
          title: 'Cut for the bag',
          text: 'The gallery shows each picture on a paper bag before it is printed.',
          at: [0.85, 0.75],
        },
        {
          title: 'One choice',
          text: 'The printer gets the file a minute later, in brown.',
          at: [0.88, 0.15],
        },
      ],
    },
    phones: {
      title: 'Seen between two batches',
      text: 'Bakers have eleven free minutes at a time. I planned for nine.',
    },
    votes: [
      ['Rafiq, the baker', 'That is exactly how it feels'],
      ['His mother', 'Too much flour, as always'],
    ],
    talk: [
      ['them', 'You cannot see the bread.'],
      ['me', 'That is the idea.'],
      ['them', 'Hm. I am hungry, though.'],
    ],
    plan: {
      title: 'Back door at 02:00',
      small: 'Second night',
      light: 'One lamp, from the left',
      done: 2,
      steps: [
        ['Mixing', 'Stand away from the machine', '02:00'],
        ['Shaping', 'Forty seconds for each one', '03:20'],
        ['The oven', 'It opens once. Be ready', '04:30'],
        ['Breakfast', 'The best of my working life', '06:00'],
      ],
    },
    crew: [
      ['Farah', 'One lamp, one apron'],
      ['Rafiq', 'Does not stop for anybody'],
      ['The cat', 'Lives in the flour store. Officially, no'],
    ],
    ask: 'Leave the flour where it lands. I will clean my camera at home.',
  },
  'one-lemon': {
    opening:
      'The cookbook had ninety recipes and no money for ninety pictures. So we took the fruit, and the dark.',
    facts: [
      ['Where', 'My kitchen table'],
      ['Shot in', 'Three evenings'],
      ['Crew', 'Me, and a black curtain'],
      ['Used for', 'Nine chapters and a cover'],
    ],
    desk: {
      title: 'A whole book from one bowl',
      text: 'The publisher moved the frames around until the chapters had an order. The lemon went to the front by itself.',
      notes: [
        {
          title: 'Each one is a chapter',
          text: 'They needed room for a title, so I left a lot of nothing. Nothing is hard to photograph.',
          at: [0.35, 0.5],
        },
        {
          title: 'The jokes are marked',
          text: 'Nobody will print the lemon with the nails. I still wanted them to see it.',
          at: [0.85, 0.75],
        },
        {
          title: 'The cover',
          text: 'Half a lemon and no words. They added the words, and made them small.',
          at: [0.85, 0.4],
        },
      ],
    },
    phones: {
      title: 'Held next to the real lemon',
      text: 'The author checked the yellow in her own kitchen, by the window, and sent me back once.',
    },
    votes: [
      ['The author', 'I can taste it'],
      ['The publisher', 'Where will the title go?'],
    ],
    talk: [
      ['them', 'Could it be a bit more yellow?'],
      ['me', 'It could be a bit more lemon.'],
      ['them', 'Yes. That.'],
    ],
    plan: {
      title: 'Curtain down at 19:00',
      small: 'Third evening, my kitchen',
      light: 'One window, almost closed',
      done: 1,
      steps: [
        ['The market', 'Buy twelve, use one', '17:00'],
        ['The curtain', 'Everything goes black', '19:00'],
        ['The cut', 'It dries in four minutes', '19:30'],
        ['Dinner', 'Lemon, for the third time', '21:00'],
      ],
    },
    crew: [
      ['Farah', 'Camera, knife and broom'],
      ['The lemon', 'Had a long day'],
      ['My neighbour', 'Gets the other eleven'],
    ],
    ask: 'No oil, no glue, no hairspray. If I photograph it, I eat it.',
  },
  'open-fire': {
    opening: 'The cook told me that I had one second. He was being generous.',
    facts: [
      ['Where', 'Three kitchens, one street'],
      ['Shot in', 'Five dinners'],
      ['Crew', 'Me, and an old coat'],
      ['Used for', 'A menu, and a job advert'],
    ],
    desk: {
      title: 'Cooks looking at cooks',
      text: 'Three kitchens shared one gallery. They hardly looked at their own pictures. They wanted to see who had the bigger flame.',
      notes: [
        {
          title: 'No food in it',
          text: 'The plate looks the same everywhere. This is the part that only happens here.',
          at: [0.35, 0.5],
        },
        {
          title: 'They voted for the sweat',
          text: 'I had marked the clean one. I was wrong, and the note under it says so.',
          at: [0.85, 0.75],
        },
        {
          title: 'Three sets of files',
          text: 'Each kitchen takes its own, and no one else’s. They check.',
          at: [0.88, 0.15],
        },
      ],
    },
    phones: {
      title: 'Passed round after the last table',
      text: 'One phone, nine cooks, and somebody always scrolls too fast.',
    },
    votes: [
      ['Chef Lau', 'My eyebrows grew back'],
      ['The other kitchen', 'Ours is bigger'],
    ],
    talk: [
      ['them', 'Is that real?'],
      ['me', 'It took the hair off my arm.'],
      ['them', 'Put it on the menu.'],
    ],
    plan: {
      title: 'Kitchen at 18:30',
      small: 'Fourth dinner, Chef Lau',
      light: 'Whatever is on fire',
      done: 2,
      steps: [
        ['Stand there', 'On the cross made of tape', '18:30'],
        ['First orders', 'Do not speak to anybody', '19:00'],
        ['The big one', 'He nods, then I have a second', '20:15'],
        ['The floor', 'I help to wash it', '23:30'],
      ],
    },
    crew: [
      ['Farah', 'Wool coat, no scarf'],
      ['Chef Lau', 'Nods before the flame'],
      ['The dishwasher', 'Knows where it is safe'],
    ],
    ask: 'Show me where I must not stand. I will draw a line there and stay behind it.',
  },
  'after-midnight': {
    opening: 'After midnight a city stops pretending, and eats noodles on a plastic chair.',
    facts: [
      ['Where', 'Nine corners'],
      ['Shot in', 'Eleven nights'],
      ['Crew', 'Me, always hungry'],
      ['Used for', 'A map that fits in a pocket'],
    ],
    desk: {
      title: 'A map made of signs',
      text: 'The night market office put each frame on a street corner. People walk from one to the next, and arrive full.',
      notes: [
        {
          title: 'Dark is dark',
          text: 'I did not brighten anything. If you cannot see the door, neither could I.',
          at: [0.3, 0.75],
        },
        {
          title: 'Everybody was asked',
          text: 'First I ate, then I asked. People who have fed you say yes more often.',
          at: [0.85, 0.75],
        },
        {
          title: 'The one they kept',
          text: 'You can count the stools. They are all taken, and it is ten to two.',
          at: [0.85, 0.4],
        },
      ],
    },
    phones: {
      title: 'Read while walking',
      text: 'The map had to work at arm’s length, in the rain, with a skewer in the other hand.',
    },
    votes: [
      ['Uncle Seng', 'Write down my opening hours'],
      ['The office', 'We did not know number six'],
    ],
    talk: [
      ['them', 'Is that one still open?'],
      ['me', 'Until the soup is gone.'],
      ['them', 'I am putting my shoes on.'],
    ],
    plan: {
      title: 'Start hungry, 23:00',
      small: 'Ninth night',
      light: 'Signs, and one fridge',
      wet: true,
      done: 1,
      steps: [
        ['Uncle Seng', 'Order first, camera later', '23:00'],
        ['The long corner', 'Stand by the lamp post', '00:20'],
        ['Number six', 'It has no name', '01:50'],
        ['Home', 'Write down the prices', '03:00'],
      ],
    },
    crew: [
      ['Farah', 'One small camera'],
      ['My cousin', 'Knows everybody'],
      ['You', 'Bring coins'],
    ],
    ask: 'We eat at every stop. If you cannot, please pretend.',
  },
};
