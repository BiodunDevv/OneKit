import { shown } from './screens-privacy';
import type { SecureDevContent } from './types';
import { words } from './words';

export const secureDevContent: SecureDevContent = {
  name: 'Nomvula Dlamini',
  role: 'privacy engineer',
  headline: ['You cannot lose', 'what you never kept.'],
  intro:
    'I’m Nomvula, a privacy engineer in Durban. I help teams to ask for less, keep it for a shorter time and really delete it. Then I build the part that does it.',
  email: 'nomvula@example.com',
  report: {
    title: 'The Umoya Gym',
    about: 'Day two of four. Every square is something that they knew about a member.',
    doors: 84,
    open: [9, 38, 66],
    found: [
      {
        id: 'id',
        title: 'A copy of everyone’s ID card',
        risk: 'high',
        means:
          'There were nine thousand, in a folder called “new folder”. They had needed one look at each.',
        fix: 'Look at the card, and give it back.',
        closed: 'Deleted on the third day',
      },
      {
        id: 'left',
        title: 'People who left in 2011',
        risk: 'middle',
        means: 'Four thousand former members still had a file, with their weight in it.',
        fix: 'Forget people a month after they leave.',
        closed: 'Deleted in a week',
      },
      {
        id: 'job',
        title: '“Employer”',
        risk: 'low',
        means: 'Nobody knew why the form asked. Somebody thought that it was the law.',
        fix: 'Take the question out.',
        closed: 'Gone in five minutes',
      },
    ],
  },
  places: ['Nurseries', 'Gyms', 'Online shops', 'Schools', 'Charities'],
  wall: ['print', 'blinds', 'keyhole', 'hall', 'vault', 'cables', 'stairs', 'street', 'ajar'],
  crafts: [
    {
      id: 'less',
      glyph: 'eye',
      title: 'Ask for less',
      text: 'I read your forms with the people who use the answers. For every question I ask one of my own: what for?',
    },
    {
      id: 'apart',
      glyph: 'key',
      title: 'Keep it apart',
      text: 'Names in one place, and the rest in another. Most of your team never needs to see who it is about.',
    },
    {
      id: 'gone',
      glyph: 'shield',
      title: 'Let it go',
      text: 'I build the button that deletes, and the clock that does it by itself. Then I check the backups.',
    },
  ],
  gaps: [
    {
      title: 'The lawyer writes a policy',
      text: 'It is eleven pages long and it is correct. It says that you delete things after a year.',
    },
    {
      title: 'The developer has a deadline',
      text: 'Nobody has told them about page nine. The data is still there, in four places.',
    },
    {
      title: 'I read page nine',
      text: 'Then I write the code that makes it true, and a sentence that your customers can understand.',
    },
  ],
  sayings: [
    {
      id: 'why',
      text: 'If nobody can tell me why you have it, I already know what to do with it.',
      when: 'Said in front of most folders',
    },
    {
      id: 'aunt',
      text: 'Write it so that my aunt could say no to it.',
      when: 'Said about every consent form',
    },
    {
      id: 'later',
      text: '“It might be useful later” is how every sad story begins.',
      when: 'Said gently, at least once a day',
    },
  ],
  facts: [
    {
      id: 'less',
      value: 4,
      unit: 'days',
      text: 'To find out what you have, where it is, and who it is about.',
    },
    {
      id: 'page',
      value: 1,
      unit: 'page',
      text: 'For your customers, instead of eleven. The lawyers get to read it first.',
    },
    {
      id: 'clock',
      value: 30,
      unit: 'days',
      text: 'How long most things need to be kept. You will be surprised.',
    },
  ],
  projects: [
    {
      slug: 'six-questions',
      name: 'Six questions',
      who: 'Umoya Gym',
      year: '2026',
      kind: 'Forms and storage',
      line: 'A gym wanted to know if you were married. So did I, but why?',
      about:
        'To join this gym you answered thirty-one questions. I sat at the desk and asked what each of them was for.',
      shown: shown.form,
      scene: 'print',
      brief: [
        'Umoya has nine gyms and one very long form. Half of the people who began it online did not finish.',
        'They asked me to make it legal. I asked if I could make it short.',
      ],
      days: [
        {
          day: 'Day 1',
          title: 'Joined the gym',
          text: 'It took me nineteen minutes. They now know my blood group.',
        },
        {
          day: 'Day 2',
          title: 'Asked “what for?”',
          text: 'Thirty-one times. The desk was very patient, and began to laugh at question twelve.',
        },
        {
          day: 'Day 3',
          title: 'Deleted a folder',
          text: 'Together, with a small ceremony. Nine thousand ID cards.',
        },
        {
          day: 'Day 4',
          title: 'Six were left',
          text: 'Each has a reason beside it. If you cannot write a reason, you cannot add a question.',
        },
      ],
      found: [
        {
          id: 'copies',
          title: 'Nine thousand ID cards',
          risk: 'high',
          means:
            'With one of them, a thief can open a bank account. They had them all, next to the music for the spin class.',
          fix: 'Look, tick a box and give it back.',
          closed: 'Deleted on the third day',
        },
        {
          id: 'weight',
          title: 'Everyone could see your weight',
          risk: 'middle',
          means: 'So could the person who sells the smoothies.',
          fix: 'Only you and your trainer can see it.',
          closed: 'Closed in two days',
        },
      ],
      made: {
        about: 'A question now needs a reason and an end. Without them, the form does not build.',
        file: 'questions.ts',
        code: `export const friend = question({
  ask: 'Who should we call if you fall?',
  why: 'So that you are not alone.',
  seenBy: ['front desk'],
  forget: after('leaving', '30d'),
});`,
        tools: ['TypeScript', 'PostgreSQL', 'A red pen', 'Patience'],
      },
      after:
        'More people finish the form now. I did not stay a member. They have forgotten me, and I checked.',
    },
    {
      slug: 'forget-me',
      name: 'Forget me',
      who: 'Kasi Basket',
      year: '2025',
      kind: 'Design and build',
      line: 'One button for the customer. Eleven systems behind it.',
      about:
        'A grocery shop had a page that said “write to us, and we will delete your data”. People wrote. That was all that happened.',
      shown: shown.forget,
      scene: 'vault',
      brief: [
        'Kasi Basket delivers food in four cities. It had two hundred letters from people who wanted to be forgotten, and one person to answer them.',
        'That person had been doing it by hand. They had got to letter 31.',
      ],
      days: [
        {
          day: 'Week 1',
          title: 'Followed one person',
          text: 'A volunteer, who works there. We found them in eleven places. They had expected two.',
        },
        {
          day: 'Week 2',
          title: 'Made a map',
          text: 'Shop, deliveries, offers, backups and a spreadsheet called “vip final 2”.',
        },
        {
          day: 'Week 4',
          title: 'Built the button',
          text: 'It asks all eleven, waits for each and says so if one does not answer.',
        },
        {
          day: 'Week 5',
          title: 'Pressed it',
          text: 'The volunteer went first. On Monday the shop asked if they were new here.',
        },
      ],
      found: [
        {
          id: 'backup',
          title: 'The backup brought people back',
          risk: 'high',
          means:
            'If the shop was ever restored, everyone who had been deleted would be there again.',
          fix: 'A list of who to forget, without names, which is used after every restore.',
          closed: 'Closed in two weeks',
        },
        {
          id: 'vip',
          title: '“vip final 2”',
          risk: 'middle',
          means: 'A list of the best customers, with their gate codes, on somebody’s laptop.',
          fix: 'Delete it, and give drivers the code for one day.',
          closed: 'Closed the same day',
        },
      ],
      made: {
        about: 'It is not done when the button is pressed. It is done when everybody has answered.',
        file: 'forget.ts',
        code: `export async function forget(person: PersonId) {
  await never.add(hash(person));

  const left = await askAll(places, { forget: person });
  if (left.length) return again(person, left, 'tomorrow');

  return tell(person, 'Done. Goodbye, and thank you.');
}`,
        tools: ['Node.js', 'PostgreSQL', 'Queues', 'Playwright'],
      },
      after:
        'The person with the letters has a new job in the same company. They choose the fruit.',
    },
    {
      slug: 'little-mango',
      name: 'Little Mango',
      who: 'Little Mango Nurseries',
      year: '2024',
      kind: 'App, from the start',
      line: 'Every parent wants the photo. Not every parent wants to be in it.',
      about:
        'Three nurseries sent photos to a large chat group. I built them a small app that sends each family its own.',
      shown: shown.nursery,
      scene: 'hall',
      brief: [
        'There were 140 parents, grandparents and one former cleaner in the group. It had six years of photos of other people’s children.',
        'Nobody had meant any harm. It had just been the easiest way.',
      ],
      days: [
        {
          day: 'Day 1',
          title: 'Asked the parents',
          text: 'Not with a form. At the gate, at four o’clock, with juice.',
        },
        {
          day: 'Day 3',
          title: 'Asked the teachers',
          text: 'They had ten seconds for a photo, and one clean hand.',
        },
        {
          day: 'Week 3',
          title: 'Showed them soft faces',
          text: 'Your own child is sharp. The others are soft, until their family says yes.',
        },
        {
          day: 'Week 7',
          title: 'Closed the group',
          text: 'We said goodbye in it, asked everybody to delete it, and brought cake to help.',
        },
      ],
      found: [
        {
          id: 'group',
          title: 'Six years of photos, with strangers',
          risk: 'high',
          means: 'Anyone who had ever been in the group still had everything.',
          fix: 'One family, one album, and nothing older than thirty days.',
          closed: 'Closed in seven weeks',
        },
      ],
      made: {
        about: 'The faces are made soft on the teacher’s phone. The sharp photo never leaves it.',
        file: 'soften.ts',
        code: `const faces = await onThisPhone.find(photo);

for (const face of faces) {
  const child = await onThisPhone.match(face);
  if (!saidYes(child, family)) photo.soften(face);
}
await send(photo, { to: family, gone: '30d' });`,
        tools: ['Swift', 'Kotlin', 'Node.js', 'Juice'],
      },
      after: 'Kai’s family said yes in the second year. Kai had asked them to.',
    },
  ],
  offers: [
    {
      id: 'look',
      name: 'What do we have?',
      price: 'R18,000',
      time: 'Four days',
      text: 'I find what you keep, where it is, and what you could let go of tomorrow.',
      gets: [
        'A map of your data, on one page',
        'A list to delete, with reasons',
        'The first folder, together',
      ],
    },
    {
      id: 'build',
      name: 'Make it true',
      price: 'R95,000',
      time: 'Five to eight weeks',
      text: 'I build what your policy promises: short forms, a button that forgets and a clock that deletes.',
      gets: [
        'All of “What do we have?”',
        'The code, in your own account',
        'One page for your customers',
        'Your team can add to it safely',
      ],
      best: true,
    },
    {
      id: 'ask',
      name: 'Ask Nomvula',
      price: 'R9,000',
      time: 'Every month',
      text: 'For teams who would like to ask before they build it, and not after.',
      gets: ['Two calls each month', 'An answer within a day', 'I read every new form'],
    },
  ],
  steps: [
    {
      id: 'person',
      title: 'I follow one person',
      text: 'Somebody from your team, who says yes. I find every place that knows them. It is always more than you think.',
      gets: 'A list with one name on it',
      scene: 'street',
    },
    {
      id: 'why',
      title: 'I ask why',
      text: 'For each thing, and to the person who uses it. “We have always done it” goes on a separate list.',
      gets: 'Reasons, or a line through it',
      scene: 'keyhole',
    },
    {
      id: 'less',
      title: 'We delete the easy part',
      text: 'In the first week and together. It feels wonderful, and it makes the rest smaller.',
      gets: 'A much emptier folder',
      scene: 'blinds',
    },
    {
      id: 'build',
      title: 'I build the rest',
      text: 'The clock, the button and the wall between names and numbers. With tests that fail if somebody forgets.',
      gets: 'Code, and a page in plain words',
      scene: 'cables',
    },
    {
      id: 'teach',
      title: 'You ask “what for?”',
      text: 'By the end, your own people do it before I can. Then you do not need me any more.',
      gets: 'One question, for ever',
      scene: 'vault',
    },
  ],
  promises: [
    {
      title: 'I look at as little as I can',
      text: 'I mostly need to know that something is there, and not what it says.',
    },
    {
      title: 'I take nothing home',
      text: 'I work on your computers. Mine has never seen a customer of yours.',
    },
    { title: 'Nobody gets told off', text: 'Every strange folder was a good idea on a busy day.' },
    {
      title: 'This page does not follow you',
      text: 'It counts nothing and remembers nothing. I do not know that you are here.',
    },
  ],
  questions: [
    {
      id: 'law',
      question: 'Are you a lawyer?',
      answer:
        'No, but I like working with yours. They say what the law wants, and I make the computer do it.',
    },
    {
      id: 'sell',
      question: 'Will we lose useful information?',
      answer:
        'You will lose a lot, and very little of it is useful. We keep what somebody uses, and can say why.',
    },
    {
      id: 'small',
      question: 'We are only six people. Do we need this?',
      answer:
        'It is the best time. It takes days now, and would take months later. You can do the first step without me: open the oldest folder.',
    },
    {
      id: 'numbers',
      question: 'Can we still count things?',
      answer:
        'Yes. You can know that four hundred people came on Monday, without knowing that one of them was Thandi.',
    },
    {
      id: 'lost',
      question: 'We think something has been stolen.',
      answer:
        'Call me today, even if you are not sure. We find out whose it is, and tell them in words that they can use.',
    },
  ],
  toolbox: [
    {
      id: 'build',
      title: 'To build',
      items: ['TypeScript', 'Node.js', 'PostgreSQL', 'Swift', 'Kotlin'],
    },
    {
      id: 'hide',
      title: 'To keep it apart',
      items: ['Encryption', 'Tokens', 'Row level security', 'Differential privacy'],
    },
    { id: 'find', title: 'To find it', items: ['SQL', 'Presidio', 'Data maps', 'Asking nicely'] },
    {
      id: 'learned',
      title: 'Training',
      items: ['CIPT, 2021', 'POPIA and GDPR', 'BSc Information Systems'],
    },
  ],
  about: {
    headline:
      'In my grandmother’s street, everyone knew everything. I liked it, until it was about me.',
    story: [
      'When I was sixteen, a clinic called our house and left a message with my uncle. By the evening, the whole street had heard it. Nobody was unkind. It was just no longer mine.',
      'I became a developer, and for years I built forms that asked for everything, because it was easy. Then I had to read what we had collected. I went home early that day.',
      'Since then I have built things that forget. I work with small teams, and I still visit that street. They know that I am here. It is fine, I told them.',
    ],
    print: 'This is drawn by the page. I would never ask you for yours.',
  },
  history: [
    {
      years: '2021 to now',
      role: 'Privacy engineer',
      place: 'Self-employed',
      about: 'Shorter forms, emptier folders and buttons that do what they say.',
    },
    {
      years: '2017 to 2021',
      role: 'Software developer',
      place: 'Ubuntu Health',
      about: 'Patient records. I learned who should not see what.',
    },
    {
      years: '2014 to 2017',
      role: 'Web developer',
      place: 'Bluff Digital',
      about: 'I built many long forms. I am sorry.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Mastodon', href: 'https://mastodon.social' },
  ],
  note: 'Nomvula, the clients and the prices are made up. Put your own here.',
  words: {
    ...words,
    workAbout: 'Three teams that know less than they used to, and are glad about it.',
    methodTitle: ['One question,', 'asked very often.'],
    methodAbout:
      'Five steps. The question is “what for?”, and you will be asking it yourself by Friday.',
    risks: { high: 'Delete it today', middle: 'This week', low: 'Next time you are there' },
    fix: 'What to do instead',
    doors: 'Things they knew',
    doorsLabel: '{count} things known about each person, {open} should not be',
    placesAbout: 'People who keep less now',
    wall: ['Some things are', 'nobody’s business.'],
    crafts: ['Ask for less. Keep it apart.', 'Let it go.'],
    craftsAbout: 'In this order. The first one is free, and does most of the work.',
    gaps: ['It says so in the policy.', 'It does not say so in the code.'],
    gapsLabel: 'Where promises get lost',
    sayings: 'Things I say near folders',
    facts: ['Smaller', 'than you feared.'],
    factsAbout: 'It is less work than a cookie banner, and people like it more.',
    offers: ['Less data.', 'Fixed price.'],
    offersAbout: 'You pay once, and then you have less to look after.',
    best: 'Includes the first four days',
    questions: ['You can read these.', 'I will not know.'],
    made: 'What I built',
    ask: 'What do you wish you did not know?',
    askAbout:
      'Please do not send me any customer data. Tell me what sort of thing it is, and that is plenty.',
    subject: 'We keep too much',
    end: ['I have already', 'forgotten you.'],
  },
};
