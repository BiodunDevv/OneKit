import { Scene } from '../shared/scene';
import { basicWords } from '../shared/words';
import { details } from './details';
import { ForemanScreen, KelpScreen, MarginalScreen, SecondPassScreen } from './screens';
import type { NightShiftContent } from './types';

const photos = {
  book: {
    src: 'photo-1778664254177-99b082efa8ff',
    about: 'The page of an open book in a round mirror, next to a cup, in warm lamp light',
  },
  site: {
    src: 'photo-1643704169438-efd6d5707214',
    about: 'A builder with ear protection and a radio looks up at a steel frame',
  },
  boat: {
    src: 'photo-1570112066010-2b4598b3f634',
    about: 'A small white fishing boat under a steep grey cliff',
  },
  letters: {
    src: 'photo-1526554850534-7c78330d5f90',
    about: 'White and cream envelopes laid out side by side',
  },
};

export const nightShiftContent: NightShiftContent = {
  name: 'Runa Solberg',
  role: 'designer and builder of AI assistants',
  headline: ['I design software', 'that answers back.'],
  intro:
    'I’m Runa. From Tromsø, I design and build assistants that say where an answer came from, and say so when they don’t know.',
  email: 'runa@example.com',
  wallpaper: {
    src: 'photo-1787756933190-8eb30693efd0',
    about: 'A town with its lights on under snowy mountains, in blue evening light',
  },
  projects: [
    {
      slug: 'marginal',
      detail: details.marginal,
      name: 'Marginal',
      icon: 'book',
      year: '2026',
      who: 'A small publisher',
      line: 'Ask a book a question. It answers with a page number.',
      about:
        'Marginal sits beside an e-book and answers questions about it. It never goes past the page you have reached, so it cannot spoil the ending.',
      picture: (
        <Scene photo={photos.book}>
          <MarginalScreen />
        </Scene>
      ),
      talk: {
        ask: 'Who is Aslak again?',
        answer: 'The ferryman. You met him in the fog, when he refused the money.',
        from: 'Page 41',
      },
      limits: [
        'Talk about a page you have not read',
        'Answer without a page number',
        'Write in the margin unless you ask it to',
      ],
      story: [
        {
          title: 'The first version knew too much',
          text: [
            'It answered everything, and answered well. Then a reader asked about the sister, and learned that there was a sister.',
            'So the assistant now reads at your speed. It gets the pages you have turned and nothing else. What it has not seen, it cannot tell.',
          ],
        },
        {
          title: 'Short, then silent',
          text: [
            'People ask in the middle of a sentence and want to get back to it. Answers are two lines long. If you want more, the page number takes you there.',
          ],
        },
      ],
      after: 'The publisher’s editors use it on drafts, to find the cousin with two names.',
    },
    {
      slug: 'foreman',
      detail: details.foreman,
      name: 'Foreman',
      icon: 'mic',
      year: '2025',
      who: 'A building company',
      line: 'A site report you can say out loud, with your gloves on.',
      about:
        'Foreman turns two minutes of talking into the daily report. The person who spoke reads it, changes it and signs it before anyone else can see it.',
      picture: (
        <Scene photo={photos.site}>
          <ForemanScreen />
        </Scene>
      ),
      talk: {
        ask: 'North stairs are done, but we are short of bolts.',
        answer: 'Added both. Shall I ask Ingrid to order bolts? I did not catch the size.',
        from: 'Said at 15:42',
      },
      limits: [
        'Send a report that nobody has read',
        'Guess a number it did not hear',
        'Keep the recording after you sign',
      ],
      story: [
        {
          title: 'Reports were written in the van',
          text: [
            'Every evening, from memory, with cold hands. The reports were short because the day was long.',
            'The site is loud, so I tested with a saw running. The assistant repeats each number back. That one habit removed most of the mistakes.',
          ],
        },
        {
          title: 'It asks one question',
          text: [
            'Early versions asked five. People hung up on it. Now it picks the one that matters most, and leaves the rest as gaps you can see.',
          ],
        },
      ],
      after: 'Reports are longer now. I am still not sure if that is good.',
    },
    {
      slug: 'kelp',
      detail: details.kelp,
      name: 'Kelp',
      icon: 'waves',
      year: '2024',
      who: 'A harbour association',
      line: 'Weather for small boats, in one sentence you can act on.',
      about:
        'Kelp reads three forecasts and says what they mean for your boat and your route. When the forecasts disagree, it says that first.',
      picture: (
        <Scene photo={photos.boat}>
          <KelpScreen />
        </Scene>
      ),
      talk: {
        ask: 'Can I cross before lunch?',
        answer: 'The forecasts do not agree after eleven. Before ten, all three say calm.',
        from: 'Three forecasts, 06:10',
      },
      limits: [
        'Say that it is safe to go',
        'Hide a forecast that disagrees',
        'Use a forecast older than three hours',
      ],
      story: [
        {
          title: 'Never say safe',
          text: [
            'The harbour master gave me one rule on the first day. The sea decides what is safe. The assistant may only say what the forecasts say.',
            'We wrote a test for it. Thousands of ways to ask “is it safe?”, and none may end in a yes.',
          ],
        },
        {
          title: 'Disagreement is the news',
          text: [
            'I had planned to average the three forecasts. Fishermen laughed at that. When forecasts disagree, that is the thing they want to know.',
          ],
        },
      ],
      after: 'The harbour has a screen with it by the coffee machine. People argue with it.',
    },
    {
      slug: 'second-pass',
      detail: details['second-pass'],
      name: 'Second Pass',
      icon: 'letter',
      year: '2023',
      who: 'A legal advice office',
      line: 'It reads the letter you have been afraid to open.',
      about:
        'Take a photo of an official letter. Second Pass says what it wants from you, by when, and who can help, in plain words.',
      picture: (
        <Scene photo={photos.letters}>
          <SecondPassScreen />
        </Scene>
      ),
      talk: {
        ask: 'Is this bad?',
        answer: 'They want one form by 14 March. Nothing has been decided yet. Here is the form.',
        from: 'Second paragraph',
      },
      limits: [
        'Give legal advice',
        'Make a letter sound better than it is',
        'Keep a copy of your letter',
      ],
      story: [
        {
          title: 'The pile by the door',
          text: [
            'Advisers told me about the pile. People bring a bag of unopened letters, and the first hour goes on sorting them.',
            'So the first thing it says is never the date or the amount. It says what has not happened yet. That is what people need in order to read on.',
          ],
        },
        {
          title: 'A person at the end',
          text: [
            'Every answer ends with a name and a phone number. The assistant gets you to the door. Someone else opens it.',
          ],
        },
      ],
      after: 'The office still gets the bags. There are fewer letters in them.',
    },
  ],
  layers: [
    {
      id: 'words',
      title: 'The words',
      text: 'Short enough to read while doing something else. Plain enough to be wrong in a way you can notice.',
    },
    {
      id: 'sources',
      title: 'Where they came from',
      text: 'Each claim keeps hold of its source. If there is no source, there is no claim.',
    },
    {
      id: 'doubt',
      title: 'How sure it is',
      text: 'The part most products hide. I design it first, because it changes everything above it.',
    },
  ],
  answer: {
    text: 'Calm until ten. After that, the forecasts disagree.',
    sources: ['Coast forecast, 06:10', 'Harbour mast, 06:25', 'Sea model, 05:50'],
    sure: 2,
  },
  promises: [
    {
      id: 'unsure',
      title: 'It can say it does not know',
      text: 'I write that answer before I write any other.',
    },
    {
      id: 'undo',
      title: 'It can be told no',
      text: 'Whatever it does for you, you can take back.',
    },
    {
      id: 'source',
      title: 'It shows where it looked',
      text: 'One press takes you to the page, not to another answer.',
    },
    {
      id: 'quiet',
      title: 'It knows when to be quiet',
      text: 'No greetings, no praise, no questions to keep you there.',
    },
  ],
  offers: [
    {
      name: 'One evening',
      about: 'For a product that already talks.',
      time: 'One evening and a letter',
      items: ['I try to confuse it', 'You watch', 'You get a list, worst first'],
    },
    {
      name: 'One winter',
      about: 'For an assistant that does not exist yet.',
      time: 'Three months, one client',
      items: [
        'Time with the people who will use it',
        'A working version in week two',
        'Design and code, by me',
        'Tests your team can run',
      ],
    },
    {
      name: 'Now and then',
      about: 'For teams who want a second opinion.',
      time: 'Two days a month',
      items: ['I read real conversations', 'We fix one thing', 'You can stop at any time'],
    },
  ],
  questions: [
    {
      id: 'need',
      question: 'Do we need AI for this?',
      answer:
        'Often not. A good search box or a better form is cheaper and never makes things up. I will tell you in the first call.',
    },
    {
      id: 'model',
      question: 'Which model do you use?',
      answer:
        'The smallest one that passes the tests. I build it so you can change it later, because you will want to.',
    },
    {
      id: 'wrong',
      question: 'What if it gets something wrong?',
      answer:
        'It will. So we decide together which mistakes are fine and which are not, and I test for the second kind every day.',
    },
    {
      id: 'private',
      question: 'Where do our conversations go?',
      answer:
        'To you, and nowhere else. They are deleted after thirty days, unless you ask for less.',
    },
    {
      id: 'you',
      question: 'Is this you answering?',
      answer:
        'I wrote these answers, one evening in January. Nothing here is made up on the spot. For a new question, write to me.',
    },
  ],
  about: {
    headline: 'The sun goes down in November and comes back in January. I get a lot done.',
    story: [
      'I was a radio operator before I was a designer. You learn to say things once, clearly, and to say “say again” when you did not hear. Most assistants could use a year of that.',
      'I studied design in Bergen and taught myself to build, because drawings of a conversation never talk back. Now I do both, with one client at a time.',
      'In winter I work late and walk at noon, when it is nearly light. In summer I am harder to reach.',
    ],
    photo: {
      src: 'photo-1795041068091-7b82cef4df19',
      about: 'A boat covered in snow at night, under a single harbour light',
    },
  },
  history: [
    {
      years: '2022 to now',
      role: 'Designer and builder',
      place: 'on my own',
      about: 'Assistants for readers, builders, sailors and people with letters.',
    },
    {
      years: '2018 to 2022',
      role: 'Product designer',
      place: 'Fjordlys',
      about: 'Voice control for people who cannot use their hands.',
    },
    {
      years: '2013 to 2016',
      role: 'Radio operator',
      place: 'on the coast',
      about: 'Listening, mostly.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Runa and these projects are made up. Put your own here.',
  words: {
    ...basicWords,
    ask: 'What should it be able to answer?',
    askAbout: 'Tell me who will ask, and what goes wrong today. I reply within two days.',
    work: 'Work',
    workTitle: ['Four assistants.', 'Each knows one thing well.'],
    workAbout: 'I drew them, built them and listened to them being used.',
    seeWork: 'See the work',
    readMore: 'How it was made',
    about: 'About',
    laptop: 'Try an assistant',
    apps: 'Assistants',
    from: 'From',
    layers: ['What sits', 'under an answer.'],
    sure: '{count} of 3 agree',
    sources: 'Sources',
    hub: ['It goes', 'where people already are.'],
    hubAbout:
      'Nobody wants one more place to look. I connect an assistant to what is already open, and let it answer there.',
    hears: ['Voice', 'Photos', 'Messages', 'Documents'],
    answers: ['Phone', 'Email', 'Calendar'],
    assistant: 'The assistant',
    promises: ['Four promises', 'I build in.'],
    unsure: 'I could not find that. Ask Ingrid?',
    look: 'Looking',
    moved: 'Moved to Friday',
    undo: 'Undo',
    redo: 'Move it',
    page: 'Page 41, line 12',
    quiet: 'Nothing new',
    offers: ['Three ways', 'to work together.'],
    offersAbout: 'I take one large job each winter, and keep evenings free for small ones.',
    choose: 'Ask about this',
    questions: ['Go on,', 'ask me something.'],
    questionsAbout: 'Pick a question. I wrote the answers myself.',
    thinking: 'Thinking',
    allWork: 'See every project',
    who: 'For',
    year: 'Year',
    talk: 'How it talks',
    limits: 'What it may not do',
    after: 'Since then',
    history: 'Where I have worked',
    elsewhere: 'Find me elsewhere',
    end: ['Close the laptop.', 'Go outside.'],
    time: 'It is {time} where you are. The rest can wait.',
  },
};
