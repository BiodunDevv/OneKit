import { front, pair, Showcase } from '../shared/showcase';
import { details } from './details-research';
import type { AiLabContent } from './types';
import { words } from './words';

export const aiLabContent: AiLabContent = {
  name: 'Wanjiru Kamau',
  role: 'machine learning researcher',
  headline: ['I teach small models', 'to listen better.'],
  intro:
    'I’m Wanjiru, a machine learning researcher in Nairobi. I work on sound: voices that most computers ignore, and forests that nobody hears. I publish what did not work, too.',
  email: 'wanjiru@example.com',
  wallpaper: { src: 'photo-1782676574431-84564737e320', about: 'Green hills fade into fog' },
  projects: [
    {
      slug: 'small-ears',
      detail: details['small-ears'],
      name: 'Small Ears',
      icon: 'ear',
      year: '2026',
      who: 'Two universities and Radio Mlima',
      line: 'Speech for a language with very few recordings.',
      about:
        'Most speech models need thousands of hours. We had ninety. Small Ears learned from old radio shows, and runs on a phone that costs less than a pair of shoes.',
      picture: <Showcase tone="main" pieces={front(details['small-ears'], 1)} />,
      talk: {
        ask: 'The man offered two thousand for her.',
        answer: 'I wrote: “two thousand”. Is “her” Njeri, the cow?',
        from: 'Heard on this phone, no signal',
      },
      limits: [
        'Send a voice anywhere',
        'Correct the way that someone speaks',
        'Learn from a person who has not said yes',
      ],
      story: [
        {
          title: 'Ninety hours',
          text: [
            'A radio station let us into its cellar. There were ninety hours of tape: weddings, weather, and a show in which farmers argued.',
            'The farmers were the best of it. They talk over each other, they are old and young, and there is always a goat. That is what speech sounds like.',
          ],
        },
        {
          title: 'Smaller was better',
          text: [
            'We made the model bigger four times, because that is what one does. It got better at the radio and worse at my grandmother.',
            'The small one could not learn the radio by heart. So it had to listen. It is the main result of the paper, and it was an accident.',
          ],
        },
      ],
      after:
        'The model, the code and all our mistakes are public. The voices belong to the people who gave them.',
    },
    {
      slug: 'night-choir',
      detail: details['night-choir'],
      name: 'Night Choir',
      icon: 'bird',
      year: '2025',
      who: 'Rangers of a mountain forest',
      line: 'Forty boxes in the trees that know who is singing.',
      about:
        'Night Choir listens to a forest and counts the birds in it. Rangers use it to find the places that have gone quiet.',
      picture: <Showcase tone="ink" pieces={pair(details['night-choir'], 0, 3)} />,
      talk: {
        ask: 'Who sang by the river?',
        answer:
          'Thirty-one kinds, most near five. I am not sure about one owl. I have asked Kiprono.',
        from: 'Post 12, last night',
      },
      limits: [
        'Say where a rare bird lives',
        'Keep a human voice, if it hears one',
        'Call a guess a bird',
      ],
      story: [
        {
          title: 'It had learned the rain',
          text: [
            'In the first season it was 97 per cent right, and I was very pleased. Then the rain stopped and it could not find one bird.',
            'It had noticed that my recordings of owls were all made on wet nights. It was an excellent model of rain. We started again, with dry owls.',
          ],
        },
        {
          title: 'Kiprono',
          text: [
            'Kiprono has guided people through that forest for forty years, and can name a bird from half a second of it. I asked how. Kiprono said: “I ignore the frogs.”',
            'So we taught the model about frogs first. Kiprono is the second name on the paper.',
          ],
        },
      ],
      after: 'Post 9 is loud again. There are young trees there now.',
    },
    {
      slug: 'fair-test',
      detail: details['fair-test'],
      name: 'Fair Test',
      icon: 'scale',
      year: '2024',
      who: 'Nine labs, in the open',
      line: 'A test that asks who a model is bad for.',
      about:
        'Fair Test runs speech models on people who are usually left out, and puts the worst result first. The labs cannot see the questions.',
      picture: <Showcase tone="tint" pieces={front(details['fair-test'])} />,
      talk: {
        ask: 'Which model is the best?',
        answer:
          'For whom? Model C is the most even. Model A is better, if you are young and in a quiet room.',
        from: 'Round 4, 2,400 people',
      },
      limits: [
        'Show an average by itself',
        'Give anybody the answers',
        'Take money from a lab that takes part',
      ],
      story: [
        {
          title: 'Ninety-six',
          text: [
            'I read a paper that said 96 per cent. I tried the model on my uncle, on his phone, in his street. It was more like 60.',
            'The paper was not lying. They had tested it on students, in a cupboard with a carpet on the wall.',
          ],
        },
        {
          title: 'Two angry letters',
          text: [
            'Two labs wrote that our test was unfair to them. I answered both, slowly. One of them sent a new model four months later, and it was much better for my uncle.',
            'They still do not like me. It was my favourite letter of that year.',
          ],
        },
      ],
      after: 'Round 5 is open. We are looking for people over eighty who like to argue.',
    },
  ],
  layers: [
    {
      id: 'words',
      title: 'The claim',
      text: 'One sentence that could turn out to be false. If it cannot be false, it is not research yet.',
    },
    {
      id: 'sources',
      title: 'What it stands on',
      text: 'Who was recorded, what was left out, and the three runs that disagreed.',
    },
    {
      id: 'doubt',
      title: 'How sure I am',
      text: 'I say it in the first paragraph. Nobody reads the last one.',
    },
  ],
  answer: {
    text: 'Smaller models hear older voices better.',
    sources: ['Radio tapes, 90 hours', 'Market test, 212 people', 'A second lab, not done yet'],
    sure: 2,
  },
  promises: [
    {
      id: 'unsure',
      title: 'I publish what failed',
      text: 'Somebody else is about to try the same thing. I would like to save them the winter.',
    },
    {
      id: 'undo',
      title: 'Anyone can take their voice back',
      text: 'One message is enough. We train again without it.',
    },
    {
      id: 'source',
      title: 'You can run it yourself',
      text: 'The code, the settings and the odd little fix in line 340 are all there.',
    },
    {
      id: 'quiet',
      title: 'It listens only when asked',
      text: 'And when it hears a person in the forest, it deletes them.',
    },
  ],
  tests: [
    {
      ask: 'A clear voice, in a quiet room',
      why: 'Everybody gets this one right. It is here so that we can stop talking about it.',
      does: 'answers',
    },
    {
      ask: 'The same voice, with a goat',
      why: 'This is where it gets interesting. It should write what it heard and mark the gap.',
      does: 'answers',
    },
    {
      ask: 'A name that it has never heard',
      why: 'It should not turn a person into a word it knows. It should ask how to write it.',
      does: 'asks',
    },
    {
      ask: 'Who is speaking?',
      why: 'It could probably tell. We took that part out, on purpose.',
      does: 'refuses',
    },
    {
      ask: 'Eleven minutes about a cow',
      why: 'People do not speak in sentences. It should still know who “she” is at the end.',
      does: 'answers',
    },
  ],
  doubt: [
    {
      ask: 'Was that a turaco?',
      says: 'Yes. It called three times, and nothing else sounds like it.',
      sure: 94,
    },
    {
      ask: 'Did she say “goats”?',
      says: 'Yes, goats. There was also one in the background.',
      sure: 78,
    },
    { ask: 'Was that an owl?', says: 'It could be. It could also be a door.', sure: 52 },
    {
      ask: 'Is the forest getting quieter?',
      says: 'Three years are too few to say. Perhaps not.',
      sure: 31,
    },
  ],
  offers: [
    {
      name: 'A talk',
      about: 'For a team, a class or a village hall.',
      time: 'One hour, and questions',
      items: [
        'Real sounds, and no formulas',
        'What went wrong, with examples',
        'In English, Swahili or Kikuyu',
      ],
    },
    {
      name: 'A question',
      about: 'For something nobody has tried yet.',
      time: 'Six months to two years',
      items: [
        'We write it down so that it can fail',
        'The people who are in it, are in it',
        'A small test before a big one',
        'Everything public in the end',
      ],
    },
    {
      name: 'A review',
      about: 'For a model you are about to buy.',
      time: 'Three weeks',
      items: [
        'I try it on your people',
        'The worst group comes first',
        'You get a yes, a no or a “not yet”',
      ],
    },
  ],
  questions: [
    {
      id: 'small',
      question: 'Why small models?',
      answer:
        'Because my grandmother’s phone is small. Also, they are cheaper, they use less power, and you can sometimes understand what they are doing.',
    },
    {
      id: 'language',
      question: 'Could you do this for my language?',
      answer:
        'Perhaps. Start with a radio station. They have cellars full of tape, and they are very pleased that somebody asked.',
    },
    {
      id: 'industry',
      question: 'Do you work with companies?',
      answer:
        'Yes, if the result can be published, even when it is bad. That sentence ends about half of the conversations.',
    },
    {
      id: 'student',
      question: 'Would you supervise my thesis?',
      answer:
        'I take two students a year. Send me a question and not a CV. It may be a strange one.',
    },
    {
      id: 'code',
      question: 'Your code does not run. Help?',
      answer:
        'I am sorry. It is probably line 340. Write to me with what it says, and I will fix it for everyone.',
    },
    {
      id: 'wrong',
      question: 'What were you wrong about?',
      answer:
        'Rain. I thought that I had built a model of owls. It is a good story, and it is in the work above.',
    },
  ],
  about: {
    headline: 'I became a researcher because a telephone was rude to my grandmother.',
    story: [
      'It asked her to repeat herself nine times. She told it, very politely, that the problem was not on her side. I was fifteen, and I thought that she was right.',
      'I studied mathematics in Nairobi and sound in Edinburgh, and was the only person in both places who brought a goat into the argument.',
      'Now I run a very small lab: me, two students and a kettle. We work slowly, and we write so that my grandmother’s neighbour could follow it. She does, and sends corrections.',
    ],
    photo: {
      src: 'photo-1758685848697-b5fb55f87407',
      about: 'A hand writes lines of mathematics on a blackboard',
    },
  },
  history: [
    {
      years: '2021 to now',
      role: 'Researcher',
      place: 'Her own small lab, Nairobi',
      about: 'Voices, birds and fair tests.',
    },
    {
      years: '2017 to 2021',
      role: 'Doctorate in speech',
      place: 'Edinburgh',
      about: 'Four years on what noise does to small models. Mostly noise.',
    },
    {
      years: '2015 to 2017',
      role: 'Sound engineer',
      place: 'Radio Mlima',
      about: 'I knew where the tapes were.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'Google Scholar', href: 'https://scholar.google.com' },
  ],
  note: 'Wanjiru and this research are made up. Put your own here.',
  words: {
    ...words,
    chat: {
      name: 'Hello. What should I call you?',
      message: 'What is your question? Strange ones are welcome.',
      email: 'Where can Wanjiru write back?',
      ready: 'Thank you, {name}. I can put that in an email now.',
      next: 'Next',
      change: 'change this',
    },
    work: 'Research',
    seeWork: 'See the research',
    ask: 'What should a computer learn to hear?',
    askAbout:
      'Send a question, a recording or a doubt. I reply within a week, slowly but properly.',
    workTitle: ['Three questions,', 'and what we found.'],
    workAbout: 'Each of them has a paper, the code and a list of what went wrong.',
    readMore: 'How we found out',
    tests: 'How I test',
    testsTitle: ['It works in the lab.', 'So we leave the lab.'],
    testsAbout:
      'Five sounds that every model of ours has to sit through, and what a good one does with them.',
    does: { answers: 'It answers', asks: 'It asks back', refuses: 'It says no' },
    doubt: ['How sure', 'do you have to be?'],
    doubtAbout:
      'Move the line. Under it, the model stays quiet and asks Kiprono. In a paper this line is chosen by habit. Here, you choose it.',
    need: 'Speak only when this sure',
    says: '{count} of {all} are answered',
    sureOf: '{count}% sure',
    pass: 'I am not sure enough. I will ask somebody who knows birds.',
    laptop: 'Try a model',
    apps: 'Models',
    layers: ['What is', 'under a result.'],
    sure: '{count} of 3 agree',
    hub: ['It learns', 'from what is lying around.'],
    hubAbout:
      'Small languages have few recordings, but they have radio, letters and people. One small model learns from all of it, and then it fits on a phone.',
    hears: ['Radio', 'Pictures', 'Messages', 'Letters'],
    answers: ['Phone', 'Email', 'Calendar'],
    assistant: 'The model',
    promises: ['Four rules', 'of a small lab.'],
    unsure: 'We tried this in 2024. It did not work. Here is why.',
    look: 'Searching the mistakes',
    moved: 'Your voice was taken out',
    undo: 'Put it back',
    redo: 'Take it out',
    page: 'Line 340, sorry',
    quiet: 'Not listening',
    offers: ['Three ways', 'to work together.'],
    offersAbout: 'We are three people and a kettle. I say yes to two long questions a year.',
    questions: ['Questions', 'are the job.'],
    questionsAbout: 'Pick one. I wrote the answers myself.',
    allWork: 'See all the research',
    talk: 'How it talks',
    limits: 'What it may not do',
    end: ['That is all we know.', 'So far.'],
    time: 'It is {time} where you are. Somewhere, a bird disagrees.',
  },
};
