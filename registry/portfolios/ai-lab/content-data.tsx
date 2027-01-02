import { front, pair, Showcase } from '../shared/showcase';
import { details } from './details-data';
import type { AiLabContent } from './types';
import { words } from './words';

export const aiLabContent: AiLabContent = {
  name: 'Yusra Habsi',
  role: 'data scientist',
  headline: ['I turn a lot of numbers', 'into one honest sentence.'],
  intro:
    'I’m Yusra, a data scientist in Muscat. I build forecasts for clinics, buses and airports. They tell you what will probably happen, and how much to trust them.',
  email: 'yusra@example.com',
  wallpaper: {
    src: 'photo-1666837147745-1c9dea9908a4',
    about: 'Sand dunes run down to a blue sea',
  },
  projects: [
    {
      slug: 'how-long',
      detail: details['how-long'],
      name: 'How Long',
      icon: 'clock',
      year: '2026',
      who: 'Al Waha Clinic',
      line: 'How long will I wait? A range, and a reason.',
      about:
        'How Long looks at the queue in a clinic and says how long it will take. It never gives one number, because one number is always wrong.',
      picture: <Showcase tone="main" pieces={front(details['how-long'])} />,
      talk: {
        ask: 'How long until it is my turn?',
        answer: 'Between 40 and 60 minutes. Go and have a coffee, and I will call you.',
        from: '14 people before you, 10:20',
      },
      limits: ['Give one exact number', 'Know who is ill, or with what', 'Change who goes first'],
      story: [
        {
          title: 'Everyone hated the first one',
          text: [
            'It said “47 minutes”. It was quite a good model and it was off by nine, which is excellent. People came to the desk at minute 48.',
            'So I changed the sentence and not the model. “40 to 60” is right nine times in ten, and nobody has complained about it since.',
          ],
        },
        {
          title: 'The desk knows more',
          text: [
            'A nurse told me that Sundays after a holiday are different, because everybody has waited to be ill. It was not in my data. It is now.',
            'The model asks the desk before it says anything. They overrule it about twice a day, and they are usually right.',
          ],
        },
      ],
      after: 'They put a second coffee machine where people used to queue at the desk.',
    },
    {
      slug: 'half-empty',
      detail: details['half-empty'],
      name: 'Half Empty',
      icon: 'bus',
      year: '2025',
      who: 'City Buses, Muscat',
      line: 'The same buses, where the people are.',
      about:
        'Half Empty predicts how full each bus will be, and shows planners what happens when they move one. It found room for a whole school without a new bus.',
      picture: <Showcase tone="tint" pieces={pair(details['half-empty'], 0, 3)} />,
      talk: {
        ask: 'Do we need more buses on line 12?',
        answer: 'Probably not. Move the 11:00 bus to 07:20, and try it for a week.',
        from: 'Six months of tickets, and 60 drivers',
      },
      limits: [
        'Change a timetable by itself',
        'Follow one person from stop to stop',
        'Hide the days that it has not seen',
      ],
      story: [
        {
          title: 'The average bus',
          text: [
            'On paper, line 12 was 58 per cent full. I rode it at seven in the morning and could not get on. At eleven I had the whole bus to myself.',
            'That was the day I stopped showing averages to people.',
          ],
        },
        {
          title: 'Thursdays',
          text: [
            'The model was wrong every Thursday for six months, and I had added three clever things to it. Then a driver told me that the school finishes early.',
            'I took out the three clever things and put in the school bell.',
          ],
        },
      ],
      after: 'They tried it for a week, and then another. That was two years ago.',
    },
    {
      slug: 'dust-day',
      detail: details['dust-day'],
      name: 'Dust Day',
      icon: 'wind',
      year: '2024',
      who: 'Wadi Airfield',
      line: 'Tomorrow’s dust, by ten to four today.',
      about:
        'Dust Day tells a small airport in the desert if dust is coming. When a sensor goes quiet, it says that it does not know.',
      picture: <Showcase tone="ink" pieces={front(details['dust-day'])} />,
      talk: {
        ask: 'Will there be dust tomorrow?',
        answer: 'Likely after noon, 82 in 100. Put the covers on before twelve.',
        from: 'Wind, rain and one mast, 15:50',
      },
      limits: [
        'Tell a pilot that it is safe to fly',
        'Guess when its sensors are off',
        'Forget the days when it was wrong',
      ],
      story: [
        {
          title: 'Forty sources, then three',
          text: [
            'I am a little ashamed of the first version. It read forty things, from satellites to the price of diesel. It was very slow and quite good.',
            'I took them out one at a time, and nothing changed until there were three left. Those three run on a small computer in the tower.',
          ],
        },
        {
          title: 'The quiet mast',
          text: [
            'One afternoon the mast in the desert stopped. The model carried on, filled the gap by itself and said that all was fine. It was not fine.',
            'Now a quiet mast means “I do not know”. It is one day in nine, and they say that it is the reason they trust the other eight.',
          ],
        },
      ],
      after: 'The head of the tower still looks out of the window. So do I.',
    },
  ],
  layers: [
    {
      id: 'words',
      title: 'The sentence',
      text: 'What will probably happen, and what you could do about it. You can say it on the phone.',
    },
    {
      id: 'sources',
      title: 'What it is made from',
      text: 'As few things as possible. If I cannot name them all, there are too many.',
    },
    {
      id: 'doubt',
      title: 'How often it is right',
      text: 'Checked each month against what really happened, and shown to everyone who uses it.',
    },
  ],
  answer: {
    text: 'Dust is likely after noon.',
    sources: ['Wind, 15:40', 'Rain, last seven days', 'Desert mast, 15:45'],
    sure: 2,
  },
  promises: [
    {
      id: 'unsure',
      title: 'It can say “too early to tell”',
      text: 'A model that always has an answer is making some of them up.',
    },
    {
      id: 'undo',
      title: 'You can go back',
      text: 'Each change starts as a test for a week. Nothing is for ever.',
    },
    {
      id: 'source',
      title: 'You can see the rows',
      text: 'Press a number, and you get to the exact days that it came from.',
    },
    {
      id: 'quiet',
      title: 'No news is no message',
      text: 'If tomorrow is a normal day, you do not hear from it.',
    },
  ],
  tests: [
    {
      ask: 'How full is the 07:20 on a normal Monday?',
      why: 'It has seen a hundred of them. It should give a range, and the days behind it.',
      does: 'answers',
    },
    {
      ask: 'And on the first day of school?',
      why: 'It has seen two of those. It should say so, and ask somebody who was there.',
      does: 'asks',
    },
    {
      ask: 'Which of our drivers is the worst?',
      why: 'You could work it out from the data. That does not make it a good idea.',
      does: 'refuses',
    },
    {
      ask: 'Sales went up after the poster. Was it the poster?',
      why: 'It was also the holidays. It should ask for a shop without a poster.',
      does: 'asks',
    },
    {
      ask: 'Just give me one number.',
      why: 'People do need one sometimes. It should give the middle, and keep the range beside it.',
      does: 'answers',
    },
  ],
  doubt: [
    {
      ask: 'Will the 08:00 bus be full?',
      says: 'Yes. It has been, 96 Mondays out of 100.',
      sure: 96,
    },
    {
      ask: 'Will there be dust tomorrow?',
      says: 'Likely, after noon. Two of three sources say so.',
      sure: 82,
    },
    {
      ask: 'How long is the wait for bones?',
      says: 'Between 25 and 70 minutes. One machine is off.',
      sure: 56,
    },
    {
      ask: 'How busy is the first day after Eid?',
      says: 'Busier than usual, perhaps. I have only seen it twice.',
      sure: 28,
    },
  ],
  offers: [
    {
      name: 'One look',
      about: 'For when you have data and a feeling.',
      time: 'One week',
      items: ['You send what you have', 'I tell you what it can answer', 'And what it never will'],
    },
    {
      name: 'One forecast',
      about: 'For a decision that you make every day.',
      time: 'Three to five months',
      items: [
        'Days beside the people who decide',
        'A simple version in week three',
        'A page that shows if it was right',
        'Your team can run it without me',
      ],
    },
    {
      name: 'A second pair of eyes',
      about: 'For a model that you already have.',
      time: 'Two weeks',
      items: [
        'I check it on days it has not seen',
        'I look for who it is wrong about',
        'Two pages, in plain words',
      ],
    },
  ],
  questions: [
    {
      id: 'enough',
      question: 'Do we have enough data?',
      answer:
        'More often than you think. A year of a boring spreadsheet is better than a week of something exciting.',
    },
    {
      id: 'ai',
      question: 'Does it have to be AI?',
      answer:
        'No. Two of my best forecasts are an average with a bit of common sense. I always build that first, and the clever one has to beat it.',
    },
    {
      id: 'right',
      question: 'How do we know that it is right?',
      answer:
        'We let it predict last year, without having seen it. After that, a page keeps score, and everybody can read it.',
    },
    {
      id: 'people',
      question: 'Will it replace our planners?',
      answer:
        'It has no idea that the school finishes early on Thursdays. They do. It gives them a better start to the morning.',
    },
    {
      id: 'private',
      question: 'Is our data safe with you?',
      answer:
        'It stays on your computers, and I come to it. I take out names before I look at anything.',
    },
    {
      id: 'wrong',
      question: 'When were you last wrong?',
      answer: 'On Thursday. A lift was broken. It is on the page, with the others.',
    },
  ],
  about: {
    headline: 'My father guesses the weather by smell. I am still trying to beat him.',
    story: [
      'He was a fisherman, and would stand at the door and say “not today”. He could not explain it. I wanted to know how often he was right, so I kept a notebook for a year. I was eleven.',
      'He was right 81 times in 100. When he was unsure he said so, and that is the part I have tried to copy.',
      'I studied statistics in Muscat and then in Leeds, where the weather is easier to predict. I came home because the questions are better here.',
    ],
    photo: {
      src: 'photo-1715297923840-44ed5c4c2cc6',
      about: 'Wind draws lines on a sand dune in low sun',
    },
  },
  history: [
    {
      years: '2021 to now',
      role: 'Data scientist',
      place: 'Self-employed',
      about: 'Forecasts for people who have to decide something by four o’clock.',
    },
    {
      years: '2017 to 2021',
      role: 'Data scientist',
      place: 'Gulf Ferries',
      about: 'How many cars will come, and how many are only pretending.',
    },
    {
      years: '2015 to 2017',
      role: 'Statistician',
      place: 'The health ministry',
      about: 'Counting, carefully.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Yusra and these projects are made up. Put your own here.',
  words: {
    ...words,
    chat: {
      name: 'Hello. What should I call you?',
      message: 'What do you have to guess every day?',
      email: 'Where can Yusra write back?',
      ready: 'Thank you, {name}. I can put that in an email now.',
      next: 'Next',
      change: 'change this',
    },
    ask: 'What would you like to know a day early?',
    askAbout: 'Tell me what you decide, and when you have to. I reply within two days.',
    workTitle: ['Three forecasts.', 'Each helps with one decision.'],
    workAbout: 'I built them beside the people who use them, and we keep score together.',
    readMore: 'How it was made',
    tests: 'How I test',
    testsTitle: ['A forecast is easy.', 'A fair one is not.'],
    testsAbout:
      'Five questions I ask every model before anyone trusts it, and what a good one does with them.',
    does: { answers: 'It answers', asks: 'It asks back', refuses: 'It says no' },
    doubt: ['When is a guess', 'good enough?'],
    doubtAbout:
      'Move the line. Under it, the model stays quiet and a person decides. You choose where it sits, because you live with the mistakes.',
    need: 'Speak only when this sure',
    says: '{count} of {all} are answered',
    sureOf: '{count}% sure',
    pass: 'I have not seen enough days like this. Please ask someone who was there.',
    laptop: 'Try a forecast',
    apps: 'Forecasts',
    layers: ['What is', 'behind a number.'],
    sure: '{count} of 3 agree',
    hub: ['It reads', 'what you already write down.'],
    hubAbout:
      'You do not need a new system. I start with the calls, pictures, notes and sheets that you have, and send the answer to where you look.',
    hears: ['Calls', 'Pictures', 'Notes', 'Sheets'],
    answers: ['Phone', 'Email', 'Calendar'],
    assistant: 'The model',
    promises: ['Four things', 'you can count on.'],
    unsure: 'Two days are too few to tell. Ask me on Friday?',
    look: 'Counting',
    moved: 'One more bus at 07:20',
    redo: 'Try again',
    page: 'Rows 212 to 306',
    quiet: 'A normal day',
    offers: ['Three ways', 'to begin.'],
    offersAbout: 'I take on two forecasts a year, and have time for a few looks in between.',
    questions: ['Ask me', 'about your numbers.'],
    questionsAbout: 'Pick a question. I wrote the answers myself.',
    talk: 'What it says',
    limits: 'What it may not do',
    end: ['That was the last row.', 'Look out of the window.'],
    time: 'It is {time} where you are. I am fairly sure.',
  },
};
