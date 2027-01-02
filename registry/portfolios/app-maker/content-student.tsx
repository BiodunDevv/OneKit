import { Showcase, trio } from '../shared/showcase';
import { details } from './details-student';
import { years } from './releases-student';
import type { AppMakerContent } from './types';
import { words } from './words';

export const appMakerContent: AppMakerContent = {
  name: 'Linh Pham',
  role: 'computer science student',
  title: 'One thing a week',
  headline: 'I learn one thing a week, then I ship it.',
  intro:
    'I’m Linh, a second-year computer science student in Da Nang. Each week I learn one thing and put it into an app that my friends really use.',
  email: 'linh@example.com',
  money: { currency: 'USD', locale: 'en-US' },
  apps: [
    {
      slug: 'third-floor',
      name: 'Third Floor',
      year: '2025',
      kind: 'Library seats',
      line: 'Find a free seat before you climb the stairs.',
      about:
        'Third Floor shows which seats in the university library are free. Students open it on the stairs, and the library uses it too.',
      picture: <Showcase tone="main" pieces={trio(details['third-floor'], 0, 1, 2)} />,
      screen: details['third-floor'].phones.views[1],
      detail: details['third-floor'],
      tools: ['Kotlin', 'Go', 'PostgreSQL', 'Small paper codes'],
      story: [
        {
          title: 'Two people sat on one chair',
          text: [
            'On the second day, two people got the same seat in the same second. I had read about this in a book and thought it was a story to frighten students.',
            'Now the database decides who was first. I can explain why on a whiteboard, and I have done it at two parties.',
          ],
        },
        {
          title: 'Exam week',
          text: [
            'Forty people used it on a normal day. In exam week it was three hundred, and the page took nine seconds.',
            'I wanted to buy a bigger server. My teacher asked me what was slow. It was one missing index, and it cost nothing.',
          ],
        },
      ],
      choices: [
        { title: 'No names', text: 'A seat is taken or it is free. I never wanted to know more.' },
        {
          title: 'Twenty minutes',
          text: 'You can go for lunch. You cannot leave a jumper there until Thursday.',
        },
        {
          title: 'Tell them it broke',
          text: 'With no signal, the app says how old its answer is.',
        },
      ],
    },
    {
      slug: 'forty-cards',
      name: 'Forty Cards',
      year: '2025',
      kind: 'Studying',
      line: 'Forty study cards a day, and then it sends you away.',
      about:
        'Forty Cards helps you remember things for longer than one night. Hard cards come back sooner, and after forty it stops.',
      picture: <Showcase tone="tint" pieces={trio(details['forty-cards'], 1, 0, 2)} />,
      screen: details['forty-cards'].phones.views[1],
      detail: details['forty-cards'],
      tools: ['Swift', 'SwiftUI', 'SQLite', 'Two papers'],
      story: [
        {
          title: 'The first version was for me',
          text: [
            'It had one card. Then it had a back. I was so proud of the turn that I showed it to my mother, twice.',
            'Huy asked for a copy, then his whole row did. That was the day I learned what a backup is.',
          ],
        },
        {
          title: 'Six bad minutes',
          text: [
            'I changed how packs are stored and did not test it with old ones. For six minutes, ninety people had no cards.',
            'I wrote to all of them. Now there is a copy every night, and a test with the oldest pack I have.',
          ],
        },
      ],
      choices: [
        {
          title: 'It stops',
          text: 'People asked for a “more” button. The ones who stopped at forty were still here in June.',
        },
        {
          title: 'A day ends at four',
          text: 'For a student, one in the morning is still yesterday.',
        },
        { title: 'Almost', text: 'There are three answers. “Almost” is the honest one.' },
      ],
    },
    {
      slug: 'whose-turn',
      name: 'Whose Turn',
      year: '2025',
      kind: 'Shared flats',
      line: 'Who cleans the kitchen today, without a fight.',
      about:
        'Whose Turn keeps the peace in a shared flat. It knows who is next, who is away and who paid for the rice.',
      picture: <Showcase tone="ink" pieces={trio(details['whose-turn'], 0, 2, 1)} />,
      screen: details['whose-turn'].phones.views[2],
      detail: details['whose-turn'],
      tools: ['Flutter', 'Dart', 'Supabase', 'An old tablet'],
      story: [
        {
          title: 'I built a scoreboard',
          text: [
            'It showed who had cleaned the most. It was correct, it had nice colours, and nobody spoke at dinner.',
            'We voted four to nothing. I deleted it, and learned more that evening than in the whole term.',
          ],
        },
        {
          title: 'Time is hard',
          text: [
            'An went home to Seoul for a month. Her reminders came at two in the morning, and then twice on a Sunday.',
            'I now store one true time and show it in the place where you are. It sounds easy. It took nine days.',
          ],
        },
      ],
      choices: [
        {
          title: 'Ask one person',
          text: 'If everyone gets the reminder, no one takes out the bins.',
        },
        {
          title: 'A swap needs a yes',
          text: 'The first version let you give your turn away. That lasted one day.',
        },
        {
          title: 'Small debts fade',
          text: 'Under two dollars, the app forgets. Friends do that too.',
        },
      ],
    },
  ],
  years,
  week: [
    {
      day: 'Monday',
      title: 'Find what I do not know',
      text: 'Usually it finds me first. I write it at the top of a page.',
      tool: 'Notebook',
    },
    {
      day: 'Tuesday',
      title: 'Read about it',
      text: 'The real documentation, not a film about it. It is slower, and I remember it.',
      tool: 'Library',
    },
    {
      day: 'Wednesday',
      title: 'Make it very small',
      text: 'An empty project with only that one thing in it. I break it on purpose.',
      tool: 'Laptop',
    },
    {
      day: 'Thursday',
      title: 'Put it in an app',
      text: 'Now it has to live with other code. This is where I find out if I understood.',
      tool: 'Editor',
    },
    {
      day: 'Friday',
      title: 'Ship it, and explain it',
      text: 'To my friends’ phones, and then to Huy, with a pen. If he gets it, so do I.',
      tool: 'Whiteboard',
    },
  ],
  offers: [
    {
      name: 'One evening',
      about: 'For a first-year student who is stuck. I was, too.',
      one: 10,
      both: 15,
      each: 'for two hours',
      gets: ['We fix it together', 'You type, I ask', 'A drawing to take home'],
      subject: 'I am stuck',
    },
    {
      name: 'A small app',
      about: 'For a club, a café or a class that needs one thing to work.',
      one: 300,
      both: 450,
      each: 'in four weeks',
      gets: ['On your phone in a week', 'You can see all of the code', 'I fix what I break'],
      subject: 'A small app',
    },
    {
      name: 'A summer',
      about: 'For a team that would like a curious person from June to August.',
      one: 900,
      both: 900,
      each: 'a month',
      gets: [
        'Full days, and many questions',
        'Tests with everything I write',
        'A talk about it at the end',
      ],
      subject: 'A summer with your team',
    },
  ],
  about: {
    headline: 'Two years ago I thought that Java was short for JavaScript.',
    photo: {
      src: 'photo-1696215104268-7263f3afa2d2',
      about: 'Da Nang across a calm, pale blue bay, seen from a green hill',
    },
    story: [
      'I chose computer science because my cousin said it was mostly typing. It is mostly being wrong, politely, until you are not.',
      'I learn slowly from books and quickly from people who are annoyed with my app. So I give it to people early.',
      'I live with Huy, An and Thảo, and a plant that should not be alive.',
    ],
    rules: [
      {
        title: 'One thing at a time',
        text: 'If I learn two things in a week, I can explain neither.',
      },
      { title: 'Someone must use it', text: 'An app that nobody opens teaches you nothing.' },
      {
        title: 'Write down the mistake',
        text: 'I have a list. It is long, and no mistake is on it twice. Nearly.',
      },
      { title: 'Ask early', text: 'After one hour of being stuck, I go and find a person.' },
    ],
  },
  history: [
    {
      years: '2025 to now',
      role: 'Student, computer science',
      place: 'University in Da Nang',
      about: 'Second year. I like networks, and databases have started to like me.',
    },
    {
      years: '2026 to now',
      role: 'Helper in the first-year lab',
      place: 'The same building',
      about: 'Wednesdays. I am the one who asks what you expected to happen.',
    },
    {
      years: '2023 to 2025',
      role: 'Weekend help',
      place: 'My aunt’s phone shop',
      about: 'Screens, batteries, and explaining passwords to grandfathers.',
    },
  ],
  questions: [
    {
      id: 'when',
      question: 'When can you start?',
      answer: 'In the summer, full days. During the term I have Fridays, and one free evening.',
    },
    {
      id: 'know',
      question: 'What do you not know yet?',
      answer: 'A lot. I have never worked on code that is older than I am. I would like to.',
    },
    {
      id: 'code',
      question: 'Can we see your code?',
      answer: 'All of it, the early parts too. Please start with the newest.',
    },
    {
      id: 'alone',
      question: 'Did you really build these alone?',
      answer:
        'The code, yes. Two librarians, three flatmates and one row of a lecture hall told me what was wrong with it.',
    },
    {
      id: 'grades',
      question: 'How are your grades?',
      answer: 'Good in most things. I failed one maths test, and made an app about it.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Linh, the apps and the prices are made up. Put your own here.',
  words: {
    ...words,
    appsTitle: 'Three apps my friends use.',
    appsAbout: 'Each one started with something that annoyed me before breakfast.',
    releases: 'Learned',
    releasesTitle: 'Everything I learned.',
    releasesAbout: 'One line a week, with the mistakes left in.',
    allReleases: 'See every week',
    weekTitle: 'How I learn a thing.',
    weekAbout: 'Five days, one question. On Friday someone else has to understand it too.',
    yearTitle: 'Two years of it.',
    offers: 'Work with me',
    offersAbout: 'I am still learning, and the prices say so.',
    rules: 'What works for me',
    history: 'So far',
    questions: 'Fair questions',
    questionsAbout: 'Ask me anything. I may have to look it up.',
    choices: 'Small decisions',
    ask: 'Is there something I could learn with you?',
    askAbout: 'A summer, a small job, or a bug you want company for. A few lines are enough.',
    subject: 'Hello, Linh',
  },
};
