import { Showcase, sheet } from '../shared/showcase';
import { details } from './details';
import * as draw from './drawings';
import * as sketch from './sketches';
import type { CaseStudyContent } from './types';
import { words } from './words';

export const caseStudy: CaseStudyContent = {
  name: 'Mara Lindqvist',
  role: 'Product designer, writer and researcher',
  headline: 'I design the screens people see when something has gone wrong.',
  intro:
    'Missed appointments, cancelled ferries, lost parcels. A bad moment is when a product has to be at its clearest.',
  email: 'mara@example.com',
  note: 'Sample text. Mara and these projects are made up.',

  cases: [
    {
      slug: 'missed-appointment',
      title: 'The missed appointment',
      client: 'Elm Street Clinic',
      year: '2026',
      summary:
        'People who missed a visit were too embarrassed to book again. We stopped telling them off and offered a new time.',
      cover: (
        <Showcase tone="tint" pieces={sheet(details['missed-appointment'], <draw.Appointment />)} />
      ),
      facts: [
        { label: 'My part', value: 'Research and design' },
        { label: 'With', value: 'Two nurses, one developer' },
        { label: 'Length', value: 'Ten weeks' },
        { label: 'Made for', value: 'Phones' },
      ],
      detail: details['missed-appointment'],
      problem: [
        'When someone missed a visit, the clinic sent a letter. It listed the rules, warned about the next time and gave a phone number that was often busy.',
        'Nurses told us the letter worked too well. People felt ashamed and did not come back, even when they needed to.',
      ],
      attempts: [
        {
          idea: 'A kinder letter',
          sketch: <sketch.KinderLetter />,
          why: 'It read better, but it still arrived days later and still ended with a phone call.',
          kept: false,
        },
        {
          idea: 'Ask why they missed it',
          sketch: <sketch.AskWhy />,
          why: 'Every reason we listed felt like an excuse being marked. Nobody needed the answer.',
          kept: false,
        },
        {
          idea: 'Offer three times straight away',
          sketch: <sketch.ThreeTimes />,
          why: 'People picked one before they had time to feel bad about it.',
          kept: true,
        },
      ],
      steps: [
        { text: 'Visit missed' },
        { text: 'Letter sent', removed: true },
        { text: 'Read the rules', removed: true },
        { text: 'Call the desk', removed: true },
        { text: 'Pick a new time' },
      ],
      built: [
        'A message goes out within the hour. It says what happened in one line, then shows three times, soonest first.',
        'The last choice is always a call back from a person. Some things are hard to type.',
      ],
      change: {
        before: <draw.AppointmentBefore />,
        after: <draw.AppointmentAfter />,
        caption: 'The letter people used to get, and the message they get now.',
      },
      result: [
        'The clinic stopped sending the letter. The desk now hears from people who want to talk, not people who are stuck.',
      ],
    },
    {
      slug: 'cancelled-ferry',
      title: 'The cancelled ferry',
      client: 'Holm Island Ferries',
      year: '2025',
      summary:
        'The sign said cancelled and nothing else. Now it says how to get home, and that your ticket still works.',
      cover: <Showcase tone="quiet" pieces={sheet(details['cancelled-ferry'], <draw.Ferry />)} />,
      facts: [
        { label: 'My part', value: 'Lead designer' },
        { label: 'With', value: 'The harbour crew' },
        { label: 'Length', value: 'One winter' },
        { label: 'Made for', value: 'Signs and phones' },
      ],
      detail: details['cancelled-ferry'],
      problem: [
        'In bad weather the boat stops. The sign on the quay changed one word, and everyone walked to the same small window to ask the same question.',
        'The crew already knew the answer. It was on a sheet of paper behind the glass.',
      ],
      attempts: [
        {
          idea: 'A live map of every boat',
          sketch: <sketch.BoatMap />,
          why: 'It was lovely to look at. It did not help anyone who was cold and wanted to leave.',
          kept: false,
        },
        {
          idea: 'Put the answer on the sign',
          sketch: <sketch.AnswerSign />,
          why: 'One line says what to take and when. People read it and walked to the bus.',
          kept: true,
        },
        {
          idea: 'Say that the ticket still works',
          sketch: <sketch.GoodTicket />,
          why: 'This was the second question at the window, every time.',
          kept: true,
        },
      ],
      steps: [
        { text: 'See the sign' },
        { text: 'Queue at the window', removed: true },
        { text: 'Ask about tickets', removed: true },
        { text: 'Walk to the bus' },
      ],
      built: [
        'The crew choose the reason and the way round. The sign, the website and the text message all change together.',
        'It works with gloves on. The buttons are large because the people pressing them are outside.',
      ],
      change: {
        before: <draw.FerryBefore />,
        after: <draw.FerryAfter />,
        caption: 'The same sign on the quay, before and after.',
      },
      result: [
        'The sheet of paper is gone from the window. The crew write the message once, then get on with the boat.',
      ],
    },
    {
      slug: 'lost-parcel',
      title: 'The lost parcel',
      client: 'Packhorse',
      year: '2024',
      summary:
        'A lost parcel meant a form, a photo and a wait. We asked what would happen if the shop simply believed people.',
      cover: <Showcase tone="main" pieces={sheet(details['lost-parcel'], <draw.Parcel />)} />,
      facts: [
        { label: 'My part', value: 'Design and prototype' },
        { label: 'With', value: 'The support team' },
        { label: 'Length', value: 'Six weeks' },
        { label: 'Made for', value: 'Web' },
      ],
      detail: details['lost-parcel'],
      problem: [
        'The form asked for a receipt, a photo of the doorstep and a reason. Most of it was already known, and nobody read the rest.',
        'People who had lost one thing were being asked to prove it.',
      ],
      attempts: [
        {
          idea: 'A shorter form',
          sketch: <sketch.ShortForm />,
          why: 'Half the questions is still an argument. We were asking the wrong thing.',
          kept: false,
        },
        {
          idea: 'Say sorry, then offer a choice',
          sketch: <sketch.TwoChoices />,
          why: 'Send another, or give the money back. Support agreed to almost every claim anyway.',
          kept: true,
        },
      ],
      steps: [
        { text: 'Parcel is late' },
        { text: 'Find the receipt', removed: true },
        { text: 'Take a photo', removed: true },
        { text: 'Wait for a reply', removed: true },
        { text: 'Choose what happens' },
      ],
      built: [
        'The page opens with the fault and whose it is. Two buttons follow. Anything unusual goes to a person, quietly, after the customer is done.',
      ],
      change: {
        before: <draw.ParcelBefore />,
        after: <draw.ParcelAfter />,
        caption: 'The same page, before and after.',
      },
      result: [
        'The form was deleted. Support kept one idea from this project for everything else: believe people first.',
      ],
    },
    {
      slug: 'cold-boiler',
      title: 'The cold boiler',
      client: 'Varm Heating',
      year: '2023',
      summary:
        'The display said F22. It now says the water pressure is low, and which tap to open.',
      cover: <Showcase tone="tint" pieces={sheet(details['cold-boiler'], <draw.Boiler />)} />,
      facts: [
        { label: 'My part', value: 'Words and screens' },
        { label: 'With', value: 'Three engineers' },
        { label: 'Length', value: 'Four months' },
        { label: 'Made for', value: 'A small display' },
      ],
      detail: details['cold-boiler'],
      problem: [
        'A cold house, a code and a manual nobody can find. Most faults on this boiler can be fixed by the person standing in front of it.',
      ],
      attempts: [
        {
          idea: 'A code to scan with a phone',
          sketch: <sketch.ScanCode />,
          why: 'It moved the manual to a smaller screen and left people standing in the cold.',
          kept: false,
        },
        {
          idea: 'Write the fault in words',
          sketch: <sketch.FaultWords />,
          why: 'We had room for two lines. That turned out to be enough.',
          kept: true,
        },
        {
          idea: 'Say when not to touch it',
          sketch: <sketch.DoNotTouch />,
          why: 'If a fault is unsafe, the screen says so first and gives one number to call.',
          kept: true,
        },
      ],
      steps: [
        { text: 'House goes cold' },
        { text: 'Look up the code', removed: true },
        { text: 'Book an engineer', removed: true },
        { text: 'Open the left tap' },
      ],
      built: [
        'I sat with the engineers and rewrote every fault as a sentence. Each one says what happened, whether it is safe and what to do next.',
      ],
      change: {
        before: <draw.BoilerBefore />,
        after: <draw.BoilerAfter />,
        caption: 'The same display, before and after.',
      },
      result: [
        'The codes are still there, in small type, for the engineers. Everyone else gets a sentence.',
      ],
    },
  ],

  about: {
    portrait: <draw.Portrait />,
    place: 'Gothenburg',
    headline:
      'I used to answer the phone when products failed. Now I design them so fewer people call.',
    story: [
      'I started on a support desk, answering for products I had not made. It taught me where things break, and how people feel when they do.',
      'Now I work with small teams, from the first conversation to the last line of text. I write the words myself, because the words are most of the design.',
    ],
    ways: [
      {
        title: 'Start with the worst day',
        text: 'I design the failed payment before the home page. If the worst day is clear, the good days are easy.',
      },
      {
        title: 'Listen to the phone',
        text: 'I sit with the people who answer it. They already know what to fix.',
      },
      {
        title: 'Take something out',
        text: 'I look for a step to remove before I look for a screen to add.',
      },
      {
        title: 'Say it out loud',
        text: 'If I would not say it to someone standing in front of me, it does not go on the screen.',
      },
    ],
    questions: [
      {
        id: 'words',
        question: 'Do you write the words too?',
        usual: 'The copy will be provided by another team.',
        answer: 'Yes. I do not hand over screens with the words missing.',
      },
      {
        id: 'team',
        question: 'Can you work with our developers?',
        usual: 'I am a strong communicator with cross-functional experience.',
        answer: 'I prefer it. I join their chat, and I stay until the work is live.',
      },
      {
        id: 'small',
        question: 'Is one broken screen too small?',
        usual: 'Minimum project sizes apply.',
        answer: 'No. One screen is often the whole problem. Send it to me.',
      },
      {
        id: 'start',
        question: 'How do we start?',
        usual: 'Please complete the enquiry form.',
        answer:
          'Tell me what keeps going wrong. We talk for half an hour, then I say how I would begin.',
      },
    ],
  },
  changes: [
    {
      who: 'Elm Street Clinic',
      before: 'A letter with the rules in it',
      after: 'Three new times to pick from',
    },
    {
      who: 'The ferry company',
      before: 'Cancelled. Visit our website.',
      after: 'The next boat you can still catch',
    },
    {
      who: 'The parcel service',
      before: 'Status: exception',
      after: 'Where it is, and who has it',
    },
    {
      who: 'Varm Heating',
      before: 'Error F28',
      after: 'The gas is off. Call this number.',
    },
  ],
  board: [
    { kind: 'Someone said', text: '“I did not open the letter. I knew what was in it.”' },
    { kind: 'I saw', text: 'The phone rang eleven times before anyone could pick it up.' },
    { kind: 'I counted', text: 'Five steps to book again. Only one of them was choosing a time.' },
    { kind: 'I guessed wrong', text: 'A kinder letter. It was still a letter.' },
    { kind: 'So we made', text: 'One message, within the hour, with three times to choose from.' },
  ],
  services: [
    {
      title: 'Find out',
      text: 'You know something is wrong, but not what. I talk to the people who use it and the people who answer the phone.',
      gets: [
        'Six to eight conversations',
        'The three problems worth fixing',
        'Recordings you can share',
      ],
    },
    {
      title: 'Design it',
      text: 'Apps, websites and the small screens on machines. I start with the part that fails, then do the easy parts.',
      gets: [
        'Something to click in week one',
        'Every state, also the sad ones',
        'Files your developers can use',
      ],
    },
    {
      title: 'Write it',
      text: 'Buttons, errors, emails and letters. I write as if the reader is in a hurry, because they usually are.',
      gets: [
        'Every word on every screen',
        'A short guide for your team',
        'Messages for the bad days',
      ],
    },
    {
      title: 'Keep it clear',
      text: 'Products fill up again. Twice a year I go through yours, and take out what nobody needs.',
      gets: ['A list, worst first', 'A day of fixing with your team', 'A shorter product'],
    },
  ],
  tools: [
    { name: 'To find out', items: ['Interviews', 'Support calls', 'Diaries', 'Maze'] },
    { name: 'To design', items: ['Paper', 'Figma', 'HTML and CSS', 'Design systems'] },
    { name: 'To write', items: ['Plain language', 'Reading aloud', 'Tone guides'] },
    { name: 'To check', items: ['Usability tests', 'Screen readers', 'Contrast checks'] },
  ],
  method: {
    headline: 'I take words out until it helps.',
    intro:
      'This is a real kind of message, and the way I work on one. Scroll, and watch what goes.',
    labels: ['As it arrived', 'Without the apology', 'Without the blame', 'What was left'],
    draft: [
      { text: 'We apologise for any inconvenience this may cause.', cut: 1 },
      { text: 'Your payment' },
      { text: 'transaction', cut: 3 },
      { text: 'did not go through' },
      { text: 'because the details you entered were invalid', cut: 2 },
      { text: '(error 51).', cut: 2 },
      { text: 'You have not been charged.' },
      { text: 'For further assistance, please refer to the following steps.', cut: 3 },
      { text: 'Try another card, or call your bank.' },
      { text: 'Thank you for your patience and understanding.', cut: 1 },
    ],
  },
  history: [
    {
      years: '2024 to now',
      role: 'Independent designer',
      place: 'Gothenburg',
      about: 'Clinics and ferries. Mostly the moments after something fails.',
    },
    {
      years: '2020 to 2024',
      role: 'Senior product designer',
      place: 'Varm Heating',
      about: 'Every screen on the boiler, and the app beside it.',
    },
    {
      years: '2017 to 2020',
      role: 'Designer',
      place: 'Packhorse',
      about: 'Tracking, returns and lost parcels.',
    },
    {
      years: '2015 to 2017',
      role: 'Support',
      place: 'Packhorse',
      about: 'Two years on the phone. The best design course I have taken.',
    },
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Writing', href: 'https://medium.com' },
  ],
  weekly: {
    messages: [
      {
        where: 'Parking app',
        bad: 'Transaction failed (402).',
        good: 'Your card was declined. You have not been charged.',
        why: 'It talks about the money. That is the first thing anyone wants to know.',
      },
      {
        where: 'School portal',
        bad: 'Invalid input in field 7.',
        good: 'Add your child’s date of birth, like 14 May 2019.',
        why: 'Nobody counts fields. Name it, and show what a right answer looks like.',
      },
      {
        where: 'Bank letter',
        bad: 'Your application was unsuccessful.',
        good: 'We cannot lend you this amount. Call us today and a person will tell you why.',
        why: 'A no is easier to hear with a next step beside it.',
      },
      {
        where: 'Front door lock',
        bad: 'Device offline.',
        good: 'The lock has no signal. Your key still works.',
        why: 'Someone is standing outside. Tell them how to get in.',
      },
      {
        where: 'Delivery text',
        bad: 'Delivery attempted.',
        good: 'We knocked at 11:05. Your parcel is with Nina at number 12.',
        why: 'An attempt is our story. Where the parcel is now is theirs.',
      },
      {
        where: 'Photo app',
        bad: 'Are you sure? This cannot be undone.',
        good: 'Delete 24 photos? They stay in the bin for 30 days.',
        why: 'Say what will go, and how to get it back.',
      },
    ],
    words: {
      title: 'One bad message a week',
      text: 'A new one every Monday. Read it, then put it right.',
      action: 'Put it right',
      undo: 'Show the bad one',
      before: 'before',
      after: 'after',
      previous: 'Previous message',
      next: 'Next message',
    },
  },

  words: {
    ...words,
    changesAbout:
      'The old words, and the ones that took their place. Most of the work is in that line.',
    boardAbout:
      'This is the one from the clinic. Follow the thread from the first thing I heard to the thing we made.',
    casesAbout:
      'Each one starts with something that went wrong, and shows what I took out to fix it.',
    subject: 'Something keeps going wrong',
    letter: ['Hello Mara, I am', ', and this keeps going wrong:', '. Write back to me at', '.'],
    askAbout: 'Tell me about the moment people get stuck. A few lines are enough.',
    missingAbout: 'Fitting, really. The cases are all still here.',
  },
};
