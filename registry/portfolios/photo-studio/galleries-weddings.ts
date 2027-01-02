import type { RollGallery } from './types';

export const galleries: Record<
  'the-rain' | 'two-hours-before' | 'last-song' | 'long-table',
  RollGallery
> = {
  'the-rain': {
    opening:
      'It rained on the one day that it was not allowed to. Ten minutes later, nobody wanted it to stop.',
    facts: [
      ['Where', 'A lane outside Galway'],
      ['Took', 'Forty minutes of rain'],
      ['Crew', 'Just me, and a borrowed umbrella'],
      ['Kept', 'One for the wall, sixty for the album'],
    ],
    desk: {
      title: 'The whole family, on one screen',
      text: 'They opened it on a big screen after the honeymoon, with both mothers on the sofa.',
      notes: [
        {
          title: 'The blurred ones are in',
          text: 'You will love a blurred one. I cannot tell you which, so I leave them all.',
          at: [0.3, 0.5],
        },
        {
          title: 'A note for each',
          text: 'I write down what had just happened. In ten years you will not remember, and this will.',
          at: [0.85, 0.75],
        },
        {
          title: 'One big one',
          text: 'You choose the picture for the wall. I have an opinion, and I keep it to myself.',
          at: [0.88, 0.15],
        },
      ],
    },
    phones: {
      title: 'In your pocket the next morning',
      text: 'You get ten pictures before breakfast, so that your aunt can stop asking.',
    },
    votes: [
      ['Her mother', 'I said it would rain'],
      ['His mother', 'I am framing the red one'],
    ],
    talk: [
      ['them', 'Were we really that wet?'],
      ['me', 'Look at the shoes.'],
      ['them', 'Worth it.'],
    ],
    plan: {
      title: 'Ceremony at two',
      small: 'Saturday, the church',
      light: 'Rain at three, and we are ready',
      wet: true,
      done: 2,
      steps: [
        ['Her house', 'Side door, mind the dog', '11:00'],
        ['The church', 'I stand on the left', '13:40'],
        ['Outside', 'Umbrellas are in my car', '14:45'],
        ['The lane', 'Ten minutes, only you two', '15:10'],
      ],
    },
    crew: [
      ['Niamh', 'One person, two cameras'],
      ['Her brother', 'Holds the umbrella'],
      ['The dog', 'Was not invited, came anyway'],
    ],
    ask: 'Please do not look at me. Look at each other, or at the cake.',
  },
  'two-hours-before': {
    opening:
      'The quietest part of a wedding is a bedroom at noon, with six people in it and one missing shoe.',
    facts: [
      ['Where', 'Her aunt’s house'],
      ['Took', 'Two hours'],
      ['Crew', 'Just me, on the stairs'],
      ['Kept', 'Her hands, and everyone else’s'],
    ],
    desk: {
      title: 'Nobody remembers this part',
      text: 'You are too busy being dressed. So it is the part that people look at longest afterwards.',
      notes: [
        {
          title: 'Hands before faces',
          text: 'There are six people in one picture, and you know every one of them by a bracelet.',
          at: [0.35, 0.5],
        },
        {
          title: 'Asked first',
          text: 'I knock. Some of these minutes are not for a camera, and I go and make tea.',
          at: [0.85, 0.75],
        },
        {
          title: 'In order',
          text: 'It runs from the first button to the front door. You can hear it get louder.',
          at: [0.3, 0.3],
        },
      ],
    },
    phones: {
      title: 'Sent to six bridesmaids',
      text: 'Each one gets the pictures that she is in, and nobody has to ask for them.',
    },
    votes: [
      ['Her aunt', 'That is my good carpet'],
      ['Her sister', 'I found the shoe. Please note that'],
    ],
    talk: [
      ['them', 'I do not remember you being there.'],
      ['me', 'That is the nicest thing you could say.'],
      ['them', 'Who made the tea?'],
    ],
    plan: {
      title: 'I knock at eleven',
      small: 'Friday, her aunt’s house',
      light: 'One good window, upstairs',
      done: 1,
      steps: [
        ['Hello and tea', 'The camera stays in the bag', '11:00'],
        ['The dress', 'Near the window, please', '11:40'],
        ['The shoe', 'There is always a shoe', '12:30'],
        ['The stairs', 'I go first, backwards', '12:55'],
      ],
    },
    crew: [
      ['Niamh', 'One person, soft shoes'],
      ['Her sister', 'Knows where everything is'],
      ['Her father', 'Waits at the bottom of the stairs'],
    ],
    ask: 'Leave the bags and the cups where they are. They were there on the day.',
  },
  'last-song': {
    opening:
      'At ten past eleven the shoes come off. That is when I change my lens and stop being polite.',
    facts: [
      ['Where', 'A tent in a field'],
      ['Took', 'From nine until they threw me out'],
      ['Crew', 'Just me, with earplugs'],
      ['Kept', 'The uncle. Obviously'],
    ],
    desk: {
      title: 'Loud, even without the sound',
      text: 'They put it on the wall at their first anniversary party, and everybody did the same dance again.',
      notes: [
        {
          title: 'Blur stays in',
          text: 'If everything is sharp, nobody was dancing.',
          at: [0.35, 0.5],
        },
        {
          title: 'Guests can take one',
          text: 'Each guest may save the picture they are in. Some have asked for it to be deleted.',
          at: [0.85, 0.75],
        },
        {
          title: 'The order is the music',
          text: 'I keep the list of songs beside the frames. It explains a lot.',
          at: [0.4, 0.3],
        },
      ],
    },
    phones: {
      title: 'Opened in a taxi at two',
      text: 'The first ones go out the same night, while your feet still hurt.',
    },
    votes: [
      ['The groom', 'I did not know I could do that'],
      ['The uncle', 'Delete it. No, keep it'],
    ],
    talk: [
      ['them', 'Is that my dad?'],
      ['me', 'For three songs.'],
      ['them', 'He told us that he went to bed.'],
    ],
    plan: {
      title: 'First dance at nine',
      small: 'Saturday, the tent',
      light: 'Small bulbs, and nothing else',
      done: 2,
      steps: [
        ['The speeches', 'I sit under the table', '19:30'],
        ['First dance', 'Two minutes alone, then everyone', '21:00'],
        ['Shoes off', 'This is the good part', '23:10'],
        ['Last song', 'I stay until it ends', '01:00'],
      ],
    },
    crew: [
      ['Niamh', 'Comfortable boots'],
      ['The band', 'Warns me before the loud bit'],
      ['You', 'Forget that I am there'],
    ],
    ask: 'Tell the band that I may stand on the stage. It is for a good reason.',
  },
  'long-table': {
    opening:
      'For four minutes the table is perfect. Then a hundred people sit down, and it gets better.',
    facts: [
      ['Where', 'A garden with one old wall'],
      ['Took', 'One long afternoon'],
      ['Crew', 'Just me, before the guests'],
      ['Kept', 'The candles, just before'],
    ],
    desk: {
      title: 'The florist used it too',
      text: 'The people who made the day get their pictures as well. They worked since five, and nobody had photographed a table for them.',
      notes: [
        {
          title: 'Empty, then full',
          text: 'The same seat twice, an hour apart. It is my favourite trick and it is not a trick.',
          at: [0.35, 0.5],
        },
        {
          title: 'Names of the makers',
          text: 'The gallery says who grew the flowers and who ironed ninety napkins.',
          at: [0.85, 0.75],
        },
        {
          title: 'Ready to print',
          text: 'The cards they sent to say thank you came from here.',
          at: [0.88, 0.15],
        },
      ],
    },
    phones: {
      title: 'Checked with a tray in one hand',
      text: 'The cook looked at it between two courses, and said that the lemons had been worth it.',
    },
    votes: [
      ['The cook', 'You got the lemons'],
      ['Her grandmother', 'I am in the good light'],
    ],
    talk: [
      ['them', 'It looks so calm.'],
      ['me', 'Behind me, someone had dropped the cake.'],
      ['them', 'They what?'],
    ],
    plan: {
      title: 'Dinner at six',
      small: 'Sunday, the garden',
      light: 'Behind the wall by seven',
      done: 1,
      steps: [
        ['The empty table', 'Four minutes, nobody moves', '17:40'],
        ['People sit', 'I walk behind the chairs', '18:00'],
        ['Speeches', 'Watch the people listening', '18:45'],
        ['Candles', 'The best light of the day', '19:20'],
      ],
    },
    crew: [
      ['Niamh', 'Arrives before the chairs do'],
      ['The florist', 'Is still working, do not disturb'],
      ['The cook', 'Will give you one lemon cake'],
    ],
    ask: 'Put me at the end of the table. I eat fast.',
  },
};
