import { front, pair, Showcase, Sun, trio } from '../shared/showcase';
import { basicWords } from '../shared/words';
import { details } from './details';
import type { DesignStudioContent } from './types';

export const designStudioContent: DesignStudioContent = {
  name: 'Mila Aarts',
  role: 'designer and art director',
  headline: 'Design for ordinary days.',
  intro:
    'I’m Mila, a designer in Rotterdam. Products, brands, rooms, signs and screens. I draw it, build a rough one, and stay until it works in somebody’s hand.',
  email: 'mila@example.com',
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
        src: 'photo-1576153192396-180ecef2a715',
        about: 'A hand draws phone screens in pen across a large sheet of paper',
      },
    },
    {
      from: 11,
      photo: {
        src: 'photo-1600697395543-ef3ee6e9af7b',
        about: 'A designer in glasses draws the side of a product with a curved ruler',
      },
    },
    {
      from: 17,
      photo: {
        src: 'photo-1698434156098-68e834638679',
        about: 'A hand draws the layout of an app on white paper at a black desk',
      },
    },
    {
      from: 21,
      photo: {
        src: 'photo-1790949242144-cf3a57ce2b3b',
        about: 'Small drawings pinned to a board above a workbench, under a lamp',
      },
    },
  ],
  projects: [
    {
      slug: 'halo',
      name: 'Halo',
      year: '2026',
      role: 'Product and app',
      line: 'A lamp that wakes you with light, and an app with one dial.',
      about:
        'Halo is a bedside lamp that gets brighter until you wake. I designed the lamp’s one button and the app that goes with it.',
      picture: <Showcase behind={<Sun />} pieces={trio(details.halo)} />,
      detail: details.halo,
      story: [
        {
          title: 'Nobody wants an app at six in the morning',
          text: [
            'The first version had sounds, scenes and a sleep diary. People set it up once, then went back to the alarm on their phone.',
            'I asked five people to keep a note by the bed. Every note was about the night before, never about the morning. They wanted to set a time and forget it.',
          ],
        },
        {
          title: 'One dial, turned the night before',
          text: [
            'The app is now a single ring. Turn it to the time you want to be awake, and the ring shows how long the light will take to get there.',
            'In the morning the phone is not needed at all. Press the top of the lamp and it stops.',
          ],
        },
      ],
      details: [
        {
          title: 'The ring has notches',
          text: 'The phone ticks every five minutes, so it can be set in the dark.',
        },
        {
          title: 'No snooze button',
          text: 'Pressing the lamp dims it. It gets bright again slowly, which does the same job.',
        },
        {
          title: 'It works without the phone',
          text: 'The lamp keeps the last time it was given, even after a power cut.',
        },
      ],
    },
    {
      slug: 'postroom',
      name: 'Postroom',
      year: '2025',
      role: 'Service and app',
      line: 'Which shelf is my parcel on? One screen that answers it.',
      about:
        'Postroom is for blocks of flats with a shared parcel room. It tells each person what has come and where it is.',
      picture: <Showcase behind={<Sun />} pieces={front(details.postroom)} />,
      detail: details.postroom,
      story: [
        {
          title: 'The problem was the shelf, not the message',
          text: [
            'The building already sent an email for each parcel. People still walked in and turned over every box, because the email never said where to look.',
            'I spent two afternoons in the room. The caretaker knew where everything was. Nobody had asked her to write it down, because there was nowhere to write it.',
          ],
        },
        {
          title: 'Start with the person who puts it there',
          text: [
            'I designed the caretaker’s side first. She takes a photo, taps a shelf, and that is all. It had to be quicker than the paper list or she would go back to paper.',
            'The message to the neighbour then writes itself: it is here, shelf B, second from the left.',
          ],
        },
      ],
      details: [
        {
          title: 'Letters on the shelves',
          text: 'Big vinyl letters did more than any screen. They went up first.',
        },
        {
          title: 'Ask a neighbour',
          text: 'One tap lets someone next door collect it, and tells the caretaker.',
        },
        {
          title: 'Quiet after nine',
          text: 'Parcels that arrive late wait until morning to say so.',
        },
      ],
    },
    {
      slug: 'first-oven',
      name: 'First Oven',
      year: '2024',
      role: 'Brand and shop',
      line: 'A bakery shop that closes its orders when the oven is full.',
      about:
        'First Oven is a small bakery that bakes once a day. I designed its name, its bags and an order page that knows how big the oven is.',
      picture: <Showcase behind={<Sun />} pieces={pair(details['first-oven'])} />,
      detail: details['first-oven'],
      story: [
        {
          title: 'Sold out is not an error',
          text: [
            'The old shop took orders all night, and the baker rang people in the morning to say sorry. He hated those calls.',
            'So the page shows a tray. Each order fills a place on it. When the tray is full, orders open again for the day after.',
          ],
        },
        {
          title: 'The same tray everywhere',
          text: [
            'The tray became the drawing on the bags, the sign above the door and the sheet the baker prints at four in the morning.',
            'It means one idea to learn. A full tray is a good day.',
          ],
        },
      ],
      details: [
        {
          title: 'Pick a shade',
          text: 'People choose how dark they like the crust by pointing at a loaf.',
        },
        {
          title: 'Bread for tomorrow',
          text: 'The page never offers today’s bread. It is already in the oven.',
        },
        {
          title: 'One sheet of paper',
          text: 'The day’s orders fit on a page that can have flour on it.',
        },
      ],
    },
    {
      slug: 'tideline',
      name: 'Tideline',
      year: '2023',
      role: 'Signs and timetable',
      line: 'A ferry timetable for an island where the sea decides.',
      about:
        'Tideline is the timetable for a small island ferry. The times change with the tide, so the old printed table was often wrong.',
      picture: <Showcase behind={<Sun />} pieces={front(details.tideline)} />,
      detail: details.tideline,
      story: [
        {
          title: 'A table nobody could read',
          text: [
            'The printed timetable had a column for each tide. Visitors read the wrong one and missed the last boat home.',
            'People who live there never looked at it. They looked at the water, or they asked the man who sells tickets.',
          ],
        },
        {
          title: 'Say what he says',
          text: [
            'I wrote down how he answered. He never said a time first. He said: you have time for a coffee. Or: run.',
            'The sign on the quay now does the same. It shows the next boat, how long you have, and the last one back.',
          ],
        },
      ],
      details: [
        {
          title: 'The last boat is always there',
          text: 'It stays on the sign all day. Missing it is the one costly mistake.',
        },
        {
          title: 'It can be read from the road',
          text: 'The next time is as tall as a hand, for people who are running.',
        },
        {
          title: 'Chalk still works',
          text: 'There is a blank line at the bottom for the skipper to write on.',
        },
      ],
    },
  ],
  about: {
    headline: 'Good design is what you stop noticing by Tuesday.',
    story: [
      'I grew up above my parents’ lighting shop. I learned early that people do not buy a lamp. They buy the way the room looks at six in the evening.',
      'I studied industrial design, then moved to screens, and I have kept one foot in each since. I like projects that have both a thing you can hold and a page that explains it.',
      'I work alone, with one client at a time. You get my whole week, and you get me, not a team you have never met.',
    ],
    photo: {
      src: 'photo-1620206299258-ac415ce0f7d3',
      about: 'Two people draw on the same large sheet of paper',
    },
    day: [
      {
        hour: 7,
        title: 'Look',
        text: 'I go where the thing is used and watch, before anyone explains it to me.',
        photo: {
          src: 'photo-1620326079720-500ba364af6a',
          about: 'Hands write on yellow notes on a long sheet of paper',
        },
      },
      {
        hour: 10,
        title: 'Draw',
        text: 'Paper first. I show you drawings on the second day, not slides.',
        photo: {
          src: 'photo-1576595580361-90a855b84b20',
          about: 'Phone screens drawn in green and black pen, with notes around them',
        },
      },
      {
        hour: 14,
        title: 'Make',
        text: 'A rough one that works. We learn more from it than from a perfect picture.',
        photo: {
          src: 'photo-1695712551846-4dc15433fbd4',
          about: 'Small models and colour samples on a white worktable',
        },
      },
      {
        hour: 17,
        title: 'Take away',
        text: 'Before I stop, I remove one part and see if anyone misses it.',
        photo: {
          src: 'photo-1627757757997-369fb38812e1',
          about: 'Three drawn phone screens beside a black pen',
        },
      },
    ],
    questions: [
      {
        id: 'when',
        question: 'When could you start?',
        answer:
          'I take one project at a time. Write to me and I will tell you when the next place is free.',
      },
      {
        id: 'build',
        question: 'Do you build it too?',
        answer:
          'I build the first working version. For the real one I sit with your developers until it is out.',
      },
      {
        id: 'small',
        question: 'Is my project too small?',
        answer: 'Probably not. A sign or a label can be a very good project.',
      },
      {
        id: 'kinds',
        question: 'What kinds of things do you design?',
        answer:
          'Lamps, packaging, shop fronts, websites, apps and one timetable. The questions are the same each time.',
      },
      {
        id: 'remote',
        question: 'Do you work from far away?',
        answer: 'Yes, but I like to visit once at the start. It saves weeks of guessing.',
      },
    ],
  },
  plan: [
    {
      day: 'Monday',
      title: 'I come and watch',
      text: 'I stand where it is used and say very little. By lunch I have a list of things nobody mentioned.',
    },
    {
      day: 'Tuesday',
      title: 'We draw on paper',
      text: 'Ten bad ideas, then two good ones. Everyone draws, and the person who says they cannot is often the one to watch.',
    },
    {
      day: 'Wednesday',
      title: 'I make a rough one',
      text: 'Card, tape and one working screen. It looks terrible, so people are honest about it.',
    },
    {
      day: 'Thursday',
      title: 'Someone uses it',
      text: 'Not you and not me. I write down where their hand stops.',
    },
    {
      day: 'Friday',
      title: 'You get one page',
      text: 'What to make, what to leave out, and what I would do on Monday. You keep everything we drew.',
    },
  ],
  offers: [
    {
      name: 'One week',
      text: 'For a question you keep coming back to.',
      time: 'Five days, Monday to Friday',
      gets: [
        'A visit to where it is used',
        'Drawings on the second day',
        'One rough version you can try',
        'A short note on what to do next',
      ],
    },
    {
      name: 'Until it is out',
      text: 'For something new, or something that needs to start again.',
      time: 'Three months or so',
      gets: [
        'Everything in the week',
        'The real design, for screens, paper or objects',
        'Days beside the people who build it',
        'A visit a month after it opens',
      ],
    },
  ],
  end: {
    title: 'The lamp is on. Write to me.',
    text: 'I read my letters at seven, before the first drawing.',
    photo: {
      src: 'photo-1767288322682-af2063ad3f49',
      about: 'A brass lamp lights a desk by a window after sunset',
    },
  },
  history: [
    {
      years: '2022 to now',
      role: 'Product designer',
      place: 'Self-employed',
      about: 'One client at a time, from the first visit to the day it opens.',
    },
    {
      years: '2018 to 2022',
      role: 'Senior designer',
      place: 'Studio Kade',
      about: 'Ticket machines, door phones and other things people press in the rain.',
    },
    {
      years: '2014 to 2018',
      role: 'Designer',
      place: 'Lumen & Zoon',
      about: 'Lamps, and the small printed sheets that come in the box with them.',
    },
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'Are.na', href: 'https://www.are.na' },
  ],
  note: 'Mila and her projects are made up. Put your own here.',
  words: {
    ...basicWords,
    work: 'Work',
    workAbout: 'Four projects. Each has something to hold and something to read.',
    ways: 'Working together',
    weekTitle: 'Five days is enough to know.',
    weekAbout: 'Most projects start with one week. This is what happens in it.',
    plan: 'Monday to Friday',
    planAbout: 'The sun moves with you as you read.',
    about: 'About',
    allWork: 'View all projects',
    seeWork: 'See my work',
    hour: 'Move the sun',
    now: 'Now',
    role: 'What I did',
    year: 'Year',
    details: 'Small things that mattered',
    day: 'How a day goes',
    dayAbout: 'The same four parts, whatever it is we are making.',
    offers: 'Two ways to work',
    offersAbout:
      'Write to me with the problem, and I will tell you which one it is, and what it costs.',
    choose: 'Ask about this',
    history: 'Where I have worked',
    elsewhere: 'Find me elsewhere',
    questions: 'Before you write',
    questionsAbout: 'Short answers to what people ask most.',
    moreAbout: 'More about me',
    askAbout: 'Tell me what you are making and who it is for. A few lines are enough.',
  },
};
