import { Inset, Scene } from '../shared/scene';
import { details } from './details';
import * as draw from './drawings';
import * as sketch from './sketches';
import type { CasebookContent } from './types';

export const casebook: CasebookContent = {
  name: 'Mara Lindqvist',
  role: 'Product designer',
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
        <Scene
          photo={{
            src: 'photo-1758654860024-9e352f70d1f9',
            about: 'People on chairs along both walls of a long clinic hallway',
          }}
        >
          <Inset>
            <draw.Appointment />
          </Inset>
        </Scene>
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
      cover: (
        <Scene
          photo={{
            src: 'photo-1781786438702-cdc788dcb5c8',
            about: 'A passenger ferry crossing a calm blue sea',
          }}
        >
          <Inset>
            <draw.Ferry />
          </Inset>
        </Scene>
      ),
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
      cover: (
        <Scene
          photo={{
            src: 'photo-1631010231931-d2c396b444ec',
            about: 'Two cardboard parcels with blank labels',
          }}
        >
          <Inset>
            <draw.Parcel />
          </Inset>
        </Scene>
      ),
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
      cover: (
        <Scene
          photo={{
            src: 'photo-1599028274511-e02a767949a3',
            about: 'An old white radiator under a window',
          }}
        >
          <Inset>
            <draw.Boiler />
          </Inset>
        </Scene>
      ),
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
        answer: 'Yes. I do not hand over screens with the words missing.',
      },
      {
        id: 'team',
        question: 'Can you work with our developers?',
        answer: 'I prefer it. I join their chat, and I stay until the work is live.',
      },
      {
        id: 'small',
        question: 'Is one broken screen too small?',
        answer: 'No. One screen is often the whole problem. Send it to me.',
      },
      {
        id: 'start',
        question: 'How do we start?',
        answer:
          'Tell me what keeps going wrong. We talk for half an hour, then I say how I would begin.',
      },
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
    pauseScreens: 'Stop the moving screens',
    playScreens: 'Let the screens move',
    skip: 'Skip to the content',
    home: 'home',
    menu: 'Main',
    cases: 'Cases',
    about: 'About',
    contact: 'Contact',
    history: 'Where I have worked',
    open: 'Read the case',
    allCases: 'All cases',
    contents: 'In this case',
    problem: 'What went wrong',
    attempts: 'What I tried',
    kept: 'Kept',
    dropped: 'Dropped',
    steps: 'What I took out',
    removed: 'Removed',
    built: 'What we made',
    result: 'What changed',
    nextCase: 'Next case',
    see: 'See the cases',
    casesAbout:
      'Each one starts with something that went wrong, and shows what I took out to fix it.',
    stepGone: '1 step removed',
    stepsGone: '{count} steps removed',
    moreAbout: 'More about me',
    ways: 'How I work',
    elsewhere: 'Find me elsewhere',
    opens: 'Opens {site} in a new tab',
    newTab: 'opens in a new tab',
    questions: 'Before you write',
    questionsAbout: 'Short answers to what people ask first.',
    email: 'Email',
    top: 'Back to the top',
    before: 'Before',
    after: 'After',
    write: 'Write the email',
    subject: 'Something keeps going wrong',
    opened: 'Your email app is open',
    openedAbout: 'Press send there to finish.',
    again: 'Write another',
    ask: 'What keeps going wrong?',
    askAbout: 'Tell me about the moment people get stuck. A few lines are enough.',
    missing: 'This page is missing',
    missingAbout: 'Fitting, really. The cases are all still here.',
  },
};
