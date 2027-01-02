import { shown } from './screens-tester';
import type { SecureDevContent } from './types';
import { words } from './words';

export const secureDevContent: SecureDevContent = {
  name: 'Dario Pellegrin',
  role: 'penetration tester',
  headline: ['I break in', 'so that nobody else does.'],
  intro:
    'I’m Dario, a penetration tester in Trieste. Companies ask me to get into their systems and buildings, in writing. Then I show them how I did it, and we shut it together.',
  email: 'dario@example.com',
  report: {
    title: 'The Old Harbour Office',
    about: 'Night two of three. Every square is a way in that I tried.',
    doors: 120,
    open: [22, 61, 93],
    found: [
      {
        id: 'parcel',
        title: 'A parcel can open the front door',
        risk: 'high',
        means:
          'I held a large box and somebody kindly let me in. I was alone on the third floor for an hour.',
        fix: 'One desk for parcels, outside the second door.',
        closed: 'Closed in a week',
      },
      {
        id: 'screen',
        title: 'The meeting room is still signed in',
        risk: 'middle',
        means: 'The big screen shows the whole calendar, to anybody with a chair.',
        fix: 'It signs out when the lights go off.',
        closed: 'Closed the next day',
      },
      {
        id: 'paper',
        title: 'The printer remembers',
        risk: 'low',
        means: 'The last forty pages can be printed again. I chose the lunch menu.',
        fix: 'One setting, called “forget”.',
        closed: 'Closed while I watched',
      },
    ],
  },
  places: ['Trams', 'Libraries', 'Harbours', 'Insurers', 'Town halls'],
  wall: ['ajar', 'street', 'hall', 'vault', 'blinds', 'keyhole', 'print', 'stairs', 'cables'],
  crafts: [
    {
      id: 'apps',
      glyph: 'eye',
      title: 'Apps and websites',
      text: 'I use your app like a customer with bad manners. I change numbers, press twice and ask for other people’s things.',
    },
    {
      id: 'rooms',
      glyph: 'key',
      title: 'Offices and doors',
      text: 'With a letter in my pocket that says I am allowed to. I try the back stairs, the smokers’ door and the phrase “I am from the lift company”.',
    },
    {
      id: 'people',
      glyph: 'shield',
      title: 'Messages and calls',
      text: 'I write the message that a thief would write. Nobody is ever named afterwards, and the best story wins a cake.',
    },
  ],
  gaps: [
    {
      title: 'A tool makes a list',
      text: 'It finds nine hundred things. Eight hundred are about a printer that was thrown away.',
    },
    {
      title: 'A thief makes a plan',
      text: 'They need three small things that fit together. None of the three looks bad by itself.',
    },
    {
      title: 'So I look for the path',
      text: 'I show you one way, from the street to the money. Then we cut it in the cheapest place.',
    },
  ],
  sayings: [
    {
      id: 'kind',
      text: 'People hold doors open because they are kind. I would rather change the door.',
      when: 'Said after most visits',
    },
    {
      id: 'small',
      text: 'Nobody breaks in through the thing that you are worried about.',
      when: 'Said at the first meeting',
    },
    {
      id: 'stop',
      text: 'I stop at the first locked thing that holds somebody’s life in it. We both know what is in there.',
      when: 'Said before I sign',
    },
  ],
  facts: [
    {
      id: 'call',
      value: 1,
      unit: 'hour',
      text: 'The longest you wait for my call, if I find something serious.',
    },
    {
      id: 'pages',
      value: 4,
      unit: 'pages',
      text: 'The whole report. What I did, what it means and what to close first.',
    },
    {
      id: 'again',
      value: 60,
      unit: 'days',
      text: 'Then I come back and try the same path again. It is in the price.',
    },
  ],
  projects: [
    {
      slug: 'free-ride',
      name: 'Free ride',
      who: 'Linea Trams',
      year: '2026',
      kind: 'App test',
      line: 'I rode for a week on a ticket from last May.',
      about:
        'A tram company had a new app with tickets in it. The ticket was a picture. Pictures can be copied.',
      shown: shown.tram,
      scene: 'street',
      brief: [
        'Linea runs nine tram lines and had just stopped selling paper. They were proud of the app, and they should be. It is a nice app.',
        'They asked: can somebody ride for free? I asked if they wanted to know how, or how many.',
      ],
      days: [
        {
          day: 'Day 1',
          title: 'Bought a ticket',
          text: 'One, honestly. I looked at what the phone kept of it.',
        },
        {
          day: 'Day 2',
          title: 'Sent it to myself',
          text: 'A second phone, in my other pocket, had the same ticket. Both were good.',
        },
        {
          day: 'Day 3',
          title: 'Changed the clock',
          text: 'I told the phone that it was May. The ticket believed it.',
        },
        {
          day: 'Day 5',
          title: 'Met an inspector',
          text: 'They scanned it and wished me a nice day. I showed them my letter, and they laughed first.',
        },
        {
          day: 'Day 8',
          title: 'Sat down with the team',
          text: 'We drew the new ticket on a paper bag.',
        },
      ],
      found: [
        {
          id: 'copy',
          title: 'One ticket, any number of phones',
          risk: 'high',
          means:
            'The app checked that a ticket was real. It did not ask if somebody else was using it right now.',
          fix: 'A code that changes every thirty seconds, and belongs to one phone.',
          closed: 'Closed in three weeks',
        },
        {
          id: 'clock',
          title: 'The phone decided what time it was',
          risk: 'middle',
          means: 'Old tickets came back to life when the clock went back.',
          fix: 'The tram says what time it is.',
          closed: 'Closed in two days',
        },
      ],
      made: {
        about:
          'I leave the break-in behind as a test. It tries the same trick each night, and it should always lose.',
        file: 'same-ticket.test.ts',
        code: `test('one ticket, two phones', async () => {
  const ticket = await buy(first);
  await copy(ticket, second);

  expect(await ride(first, ticket)).toBe('welcome');
  expect(await ride(second, ticket)).toBe('no');
});`,
        tools: ['Burp Suite', 'Frida', 'Two old phones', 'TypeScript'],
      },
      after: 'I pay for the tram now. The inspector from Day 5 still checks my letter.',
    },
    {
      slug: 'quiet-please',
      name: 'Quiet, please',
      who: 'Biblioteca Civica',
      year: '2025',
      kind: 'Network test',
      line: 'From a reading desk to every reader’s card, without a sound.',
      about:
        'A town library gives everyone a free computer. It also gave everyone a way to the back office.',
      shown: shown.library,
      scene: 'blinds',
      brief: [
        'The library has eighteen computers for the public, and a system that knows what forty thousand people have read.',
        'What you read is a private thing. They asked me if it still was.',
      ],
      days: [
        {
          day: 'Day 1',
          title: 'Sat down',
          text: 'I took desk nine, by the window, and borrowed a book about locks.',
        },
        {
          day: 'Day 1',
          title: 'Looked around',
          text: 'The computer could see the printer. It could also see something called CARDS.',
        },
        {
          day: 'Day 2',
          title: 'Knocked',
          text: 'It wanted a password. The password was in its manual, which is on the internet.',
        },
        {
          day: 'Day 2',
          title: 'Stopped',
          text: 'I saw one name, and it was the director’s. I closed it and went upstairs to them.',
        },
      ],
      found: [
        {
          id: 'room',
          title: 'Readers and records shared one network',
          risk: 'high',
          means: 'Anybody at a free computer could reach the system with every reader in it.',
          fix: 'Two networks, and a wall between them that is tried each night.',
          closed: 'Closed in four days',
        },
        {
          id: 'default',
          title: 'The password from the manual',
          risk: 'high',
          means: 'Nobody had changed it since the day it was delivered, in 2014.',
          fix: 'A long one, kept in a safe place by two people.',
          closed: 'Closed in ten minutes',
        },
      ],
      made: {
        about:
          'The wall is only useful if it is still there. This runs after closing time, from desk nine.',
        file: 'after-closing.sh',
        code: `for place in cards fines staff; do
  if nc -z -w 2 "$place" 443; then
    tell director "desk 9 can reach $place"
  fi
done`,
        tools: ['Nmap', 'Wireshark', 'Bash', 'A library card'],
      },
      after: 'They let me keep the book for a month longer. Then they sent a reminder.',
    },
    {
      slug: 'dear-silvana',
      name: 'Dear Silvana',
      who: 'Porto Vecchio Shipping',
      year: '2024',
      kind: 'Messages test',
      line: 'I wrote the perfect false email. Silvana did not like it.',
      about:
        'A shipping office had nearly paid a thief. They wanted to know if it could happen again, and to whom.',
      shown: shown.post,
      scene: 'print',
      brief: [
        'In the spring, somebody had written to them as a customer with a new bank account. They noticed eleven minutes before the payment.',
        'I was asked to try the same. I had one rule: nobody will be named, whatever happens.',
      ],
      days: [
        {
          day: 'Week 1',
          title: 'Read what is public',
          text: 'Names, ships and a photo of the Christmas party. It is enough.',
        },
        {
          day: 'Week 2',
          title: 'Wrote a good one',
          text: 'From the right customer, about the right ship, on a busy Friday.',
        },
        {
          day: 'Week 2',
          title: 'Nine people opened it',
          text: 'Four of them answered. One person called the customer to ask, and that was Silvana.',
        },
        {
          day: 'Week 3',
          title: 'Told everybody',
          text: 'I showed them how I had written it. Then Silvana told them how she knew.',
        },
      ],
      found: [
        {
          id: 'change',
          title: 'An email could change a bank account',
          risk: 'high',
          means: 'One person, one message and one busy Friday were enough to move the money.',
          fix: 'A call to the old number, and a second person.',
          closed: 'Closed the same week',
        },
        {
          id: 'shame',
          title: 'People were afraid to ask',
          risk: 'middle',
          means: 'Two of them had thought that it was strange, and did not want to look silly.',
          fix: 'A button, and someone who always says thank you.',
          closed: 'Closed in two weeks',
        },
      ],
      made: {
        about: 'The button is small. The important part is the last line.',
        file: 'strange.ts',
        code: `export async function strange(message: Message, by: Person) {
  await hold(message);
  await desk.add({ message, by });

  await tell(by, 'Thank you. We will look at it now.');
}`,
        tools: ['GoPhish', 'TypeScript', 'A telephone', 'One cake'],
      },
      after: 'I try again every autumn. Silvana sends me a list of spelling mistakes.',
    },
  ],
  offers: [
    {
      id: 'one',
      name: 'One door',
      price: '€1,400',
      time: 'Three days',
      text: 'One app, one office or one question that keeps you awake.',
      gets: [
        'A letter that says what I may do',
        'A call within the hour, if it is serious',
        'Two pages, and another try',
      ],
    },
    {
      id: 'path',
      name: 'The whole path',
      price: '€7,500',
      time: 'Three weeks',
      text: 'From the street to the thing that matters most. Apps, people and doors, in whatever order a thief would choose.',
      gets: [
        'All three kinds of test',
        'The report, in four pages',
        'A day with your team to close it',
        'I come back after sixty days',
      ],
      best: true,
    },
    {
      id: 'autumn',
      name: 'Every autumn',
      price: '€3,200',
      time: 'Once a year',
      text: 'For those who have closed it, and want to know that it has stayed closed.',
      gets: ['Last year’s path, tried again', 'One new idea', 'The cake'],
    },
  ],
  steps: [
    {
      id: 'letter',
      title: 'We write the letter',
      text: 'What I may touch, when, and who to call if the police do. I keep it in my jacket. I have needed it twice.',
      gets: 'A signed letter, one copy for each of us',
      scene: 'print',
    },
    {
      id: 'watch',
      title: 'I watch',
      text: 'I look at what is public, and sit in the café opposite. People tell you a lot about a building by how they enter it.',
      gets: 'Nothing yet, and that is normal',
      scene: 'street',
    },
    {
      id: 'try',
      title: 'I try',
      text: 'Quietly, and always with a way to undo it. If I find a real thief’s footprints, I stop and call you.',
      gets: 'A message each evening, in one line',
      scene: 'ajar',
    },
    {
      id: 'show',
      title: 'I show you',
      text: 'Not slides. We walk the same way together, from the first door to the last, and you see what I saw.',
      gets: 'The path, and four pages about it',
      scene: 'hall',
    },
    {
      id: 'return',
      title: 'I come back',
      text: 'After sixty days I try it all again, on a day that you do not know.',
      gets: 'One line that says “closed”, I hope',
      scene: 'vault',
    },
  ],
  promises: [
    {
      title: 'Nothing without a letter',
      text: 'Not even a look. If you ask me about a competitor, we are finished.',
    },
    {
      title: 'Nothing gets broken',
      text: 'If a test could stop your business, we do it at night, or on a copy.',
    },
    {
      title: 'No names',
      text: 'You will hear that somebody opened the door. You will not hear who.',
    },
    {
      title: 'I delete it all',
      text: 'After ninety days I have nothing of yours. You get a note when it is done.',
    },
  ],
  questions: [
    {
      id: 'legal',
      question: 'How do you not get arrested?',
      answer:
        'With a letter, signed by someone who is allowed to sign it. I also say hello to the night guard, afterwards.',
    },
    {
      id: 'down',
      question: 'Could our systems go down?',
      answer:
        'It is very rare. We talk about what must never stop, and I leave that alone or test a copy.',
    },
    {
      id: 'scan',
      question: 'We already have a scanner. Why you?',
      answer: 'Keep it, it is good at lists. It has never carried a large box to your front door.',
    },
    {
      id: 'staff',
      question: 'Should we tell our staff?',
      answer:
        'Afterwards, always. Before, tell two people. If nobody knows, somebody will call the police, and they would be right.',
    },
    {
      id: 'found',
      question: 'What if you find nothing?',
      answer:
        'Then you get a short report, and I have had a bad month. It has happened once. They had a very good caretaker.',
    },
  ],
  toolbox: [
    { id: 'apps', title: 'For apps', items: ['Burp Suite', 'Frida', 'ffuf', 'SQLMap', 'Python'] },
    { id: 'nets', title: 'For networks', items: ['Nmap', 'BloodHound', 'Wireshark', 'Impacket'] },
    {
      id: 'rooms',
      title: 'For buildings',
      items: ['A large box', 'A yellow vest', 'Lock picks', 'The letter'],
    },
    {
      id: 'learned',
      title: 'Training',
      items: ['OSCP, 2019', 'CREST CRT, 2021', 'Theatre school, one year'],
    },
  ],
  about: {
    headline: 'I left theatre school after a year. It was the best training I ever had.',
    story: [
      'I was not a good actor, but I could walk into any room as if I belonged there. One evening I did it at an insurance company, for a bet, and then wrote them a letter to say sorry.',
      'They did not call the police. They asked what else I could open. I did not know anything about computers, so I learned, for three years, at night.',
      'I work from Trieste with one partner, who checks everything that I write and has never believed a word I say. I recommend it.',
    ],
    print: 'You will not find a photo of me here. It would make the next visit harder.',
  },
  history: [
    {
      years: '2022 to now',
      role: 'Penetration tester',
      place: 'Self-employed',
      about: 'Apps, offices and messages. Twelve visits a year.',
    },
    {
      years: '2018 to 2022',
      role: 'Security tester',
      place: 'Adria Insurance',
      about: 'The ones I had written to. They were very fair about it.',
    },
    {
      years: '2015 to 2018',
      role: 'Night porter',
      place: 'Hotel Molo',
      about: 'I learned who walks past at four, and why.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Mastodon', href: 'https://mastodon.social' },
  ],
  note: 'Dario, the clients and the prices are made up. Put your own here.',
  words: {
    ...words,
    workAbout:
      'Three ways in, from the first knock to the day they were shut. Each client has read what I wrote here.',
    methodTitle: ['First a letter,', 'then a large box.'],
    methodAbout:
      'Five steps, always in this order. The first one is the one that keeps me out of prison.',
    risks: { high: 'Close it today', middle: 'Close it this week', low: 'Close it some day' },
    doors: 'Ways in that I tried',
    doorsLabel: '{count} ways in tried, {open} worked',
    placesAbout: 'Places that asked me in',
    wall: ['Every building', 'has a smokers’ door.'],
    crafts: ['Three ways in.', 'I try all of them.'],
    craftsAbout: 'You may know which one worries you. It is usually one of the others.',
    gaps: ['You have a list.', 'A thief has a plan.'],
    gapsLabel: 'Why lists are not enough',
    sayings: 'Things I say at the door',
    facts: ['What you get', 'from a polite thief.'],
    factsAbout: 'The same for a library and for an insurer.',
    offers: ['Three sizes', 'of trouble.'],
    offersAbout: 'One price, agreed before I come. Boxes and vests are included.',
    best: 'Includes the second visit',
    questions: ['I also keep', 'a few secrets.'],
    made: 'What I left behind',
    ask: 'What should nobody get into?',
    askAbout: 'Please do not send me passwords. I would only have to put them in the report.',
    subject: 'Please break in',
    end: ['I was', 'never here.'],
  },
};
