import { shown } from './screens';
import type { SecureDevContent } from './types';
import { words } from './words';

export const secureDevContent: SecureDevContent = {
  name: 'Edda Brink',
  role: 'software and security engineer',
  headline: ['I build software,', 'then try to break it.'],
  intro:
    'I write web apps and the systems behind them, and I test them the way a stranger would. Hire me to build it, to check it, or for both.',
  email: 'edda@example.com',
  report: {
    title: 'The Northlight Hotel',
    about: 'Day five of five. Every square is something I tried.',
    doors: 96,
    open: [17, 44, 70],
    found: [
      {
        id: 'printer',
        title: 'Guests can reach the kitchen printer',
        risk: 'high',
        means:
          'Anyone on the guest wifi can send a page to the kitchen. I ordered forty breakfasts.',
        fix: 'Give guests a network of their own.',
        closed: 'Closed the same evening',
      },
      {
        id: 'badge',
        title: 'Old staff badges still open doors',
        risk: 'middle',
        means: 'A badge keeps working after someone leaves, until a person remembers to stop it.',
        fix: 'Tie badges to the staff list, so they stop on the last day.',
        closed: 'Closed in two days',
      },
      {
        id: 'note',
        title: 'A password on a yellow note',
        risk: 'low',
        means: 'It was under the keyboard at the front desk. It usually is.',
        fix: 'A password manager, and ten friendly minutes to show how it works.',
        closed: 'Closed before lunch',
      },
    ],
  },
  places: ['Start-ups', 'Clinics', 'Banks', 'Online shops', 'Public services'],
  wall: ['hall', 'keyhole', 'cables', 'stairs', 'ajar', 'street', 'blinds', 'vault', 'print'],
  crafts: [
    {
      id: 'build',
      glyph: 'key',
      title: 'I build it',
      text: 'Web apps, sign-in, payments and the servers behind them. Small parts, clear names, and a test for everything that matters.',
    },
    {
      id: 'test',
      glyph: 'eye',
      title: 'I try to break it',
      text: 'My own work first, then yours. I read the code, try the doors and write down what opened, in words anyone can follow.',
    },
    {
      id: 'keep',
      glyph: 'shield',
      title: 'I keep it running',
      text: 'Updates, backups and an alarm that rings before your customers do. Your team learns to do it without me.',
    },
  ],
  gaps: [
    {
      title: 'The builder moves on',
      text: 'The app works, so everyone goes home. Nobody checks what happens when a visitor is not polite.',
    },
    {
      title: 'The tester leaves a list',
      text: 'Two hundred pages, and nobody left who knows the code well enough to fix it.',
    },
    {
      title: 'The gap in between',
      text: 'That is where I work. I can find the problem, write the fix and show your team both.',
    },
  ],
  sayings: [
    {
      id: 'names',
      text: 'If one tired person can break it, the person is not the problem. I change the software.',
      when: 'Said to every team, on the first morning',
    },
    {
      id: 'small',
      text: 'The safest code is the code we did not have to write.',
      when: 'Said in most planning meetings',
    },
    {
      id: 'plain',
      text: 'If I cannot explain it to the person at the front desk, I have not understood it yet.',
      when: 'Said to myself, every Friday',
    },
  ],
  facts: [
    {
      id: 'days',
      value: 5,
      unit: 'days',
      text: 'From our first call to something you can click, or a list you can act on.',
    },
    {
      id: 'page',
      value: 1,
      unit: 'page',
      text: 'To read first. The code, the tests and the details sit behind it.',
    },
    {
      id: 'stay',
      value: 30,
      unit: 'days',
      text: 'I stay after the work is live, so nothing is left half done.',
    },
  ],
  projects: [
    {
      slug: 'room-service',
      name: 'Room service',
      who: 'The Northlight Hotel',
      year: '2026',
      kind: 'Security test',
      line: 'I ordered forty breakfasts from a guest room.',
      about:
        'A small hotel wanted to know if its wifi was safe. The wifi was fine. What it could reach was not.',
      shown: shown.room,
      scene: 'hall',
      brief: [
        'The Northlight has sixty rooms, one person who looks after the computers, and a kitchen that prints its orders.',
        'They asked me to stay two nights as a guest, and to get as far as I could from the bed.',
      ],
      days: [
        {
          day: 'Day 1',
          title: 'Checked in',
          text: 'I joined the guest wifi like anyone else and looked at what answered.',
        },
        {
          day: 'Day 2',
          title: 'Found the kitchen',
          text: 'A printer said hello. It should not have been able to hear me.',
        },
        {
          day: 'Day 3',
          title: 'Forty breakfasts',
          text: 'With the manager beside me, I sent one order. The chef came out to ask.',
        },
        {
          day: 'Day 4',
          title: 'Tried the doors',
          text: 'A badge from last summer still opened the linen room.',
        },
        {
          day: 'Day 5',
          title: 'One page',
          text: 'Three things to do, in order. They did the first one before dinner.',
        },
      ],
      found: [
        {
          id: 'printer',
          title: 'Guests could reach the kitchen',
          risk: 'high',
          means:
            'The guest wifi and the kitchen shared one network, so a guest could send an order without a name on it.',
          fix: 'A separate network for guests. It took one evening and no new equipment.',
          closed: 'Closed the same evening',
        },
        {
          id: 'badge',
          title: 'Badges lived longer than jobs',
          risk: 'middle',
          means: 'Nobody had the task of switching them off.',
          fix: 'The staff list now does it. No one has to remember.',
          closed: 'Closed in two days',
        },
      ],
      made: {
        about:
          'I left them a small script. It runs each morning and says if the two networks can see each other again.',
        file: 'morning-check.ts',
        code: `for (const device of kitchen) {
  const answered = await knock(device, { from: 'guest-wifi' });
  if (answered) await tell('front desk', \`\${device.name} is open\`);
}`,
        tools: ['TypeScript', 'Node.js', 'Wireshark', 'Nmap'],
      },
      after:
        'I went back in the spring and tried again from the same bed. All I could reach was the weather.',
    },
    {
      slug: 'spare-key',
      name: 'Spare key',
      who: 'Harbour Credit Union',
      year: '2026',
      kind: 'Design and build, sign-in',
      line: 'I built the new sign-in. First I proved why they needed one.',
      about:
        'A credit union had a careful login, and a “forgot my password” page that trusted everyone.',
      shown: shown.key,
      scene: 'vault',
      brief: [
        'Harbour looks after the savings of a fishing town. Its login had been tested twice, by people who only tested the login.',
        'I asked a different question. How does someone get back in when they forget?',
      ],
      days: [
        {
          day: 'Day 1',
          title: 'Read the letters',
          text: 'Every message a member gets when something goes wrong, printed and put on a wall.',
        },
        {
          day: 'Day 2',
          title: 'Forgot my password',
          text: 'The page asked for a birthday. Birthdays are not a secret in a small town.',
        },
        {
          day: 'Day 3',
          title: 'Called the desk',
          text: 'They were kind, and that was the risk. Nobody had told them when to say no.',
        },
        {
          day: 'Day 4',
          title: 'Wrote it with them',
          text: 'The people at the desk wrote the new rule. It is four sentences long.',
        },
        {
          day: 'Week 2',
          title: 'Built the way back in',
          text: 'A new sign-in with a passkey, and one link that works once, for ten minutes.',
        },
        {
          day: 'Week 4',
          title: 'Switched it on',
          text: 'Ten members first, then a hundred, then the town. The old page went dark on a quiet Tuesday.',
        },
      ],
      found: [
        {
          id: 'reset',
          title: 'The way back in was too easy',
          risk: 'high',
          means: 'Facts that neighbours know were enough to ask for a new password.',
          fix: 'The new link goes only to a phone the member has used before.',
          closed: 'Closed in three days',
        },
        {
          id: 'desk',
          title: 'No rule for saying no',
          risk: 'middle',
          means: 'Helpful people had to decide alone, on the phone, in a hurry.',
          fix: 'A short rule they wrote themselves, and a number to call them back on.',
          closed: 'Closed in a week',
        },
      ],
      made: {
        about:
          'The link is good for one person, one time. Used or late, it says so in plain words and offers a new one.',
        file: 'reset-link.ts',
        code: `const link = await links.take(hash(token));

if (!link || link.ends < now()) return expired();
if (link.device !== visitor.device) return askAgain();

return signIn(link.member);`,
        tools: ['Next.js', 'PostgreSQL', 'Passkeys', 'Playwright'],
      },
      after: 'The rule is still taped next to the phone. Someone has drawn a small fish on it.',
    },
    {
      slug: 'next-patient',
      name: 'Next patient',
      who: 'Ward Six Clinics',
      year: '2025',
      kind: 'Rescue and rebuild',
      line: 'Every letter had a number. The next number was someone else.',
      about:
        'A group of clinics sent letters by link. The links were easy to guess, and they opened for anyone.',
      shown: shown.patient,
      scene: 'stairs',
      brief: [
        'Six clinics, one shared system, and letters people could read on their phones instead of waiting for the post.',
        'It was a good idea, built in a hurry, in a bad winter.',
      ],
      days: [
        {
          day: 'Day 1',
          title: 'Got a letter',
          text: 'They sent a pretend patient a pretend letter. I looked at the address of it.',
        },
        {
          day: 'Day 1',
          title: 'Stopped',
          text: 'I saw what was wrong within the hour, called them, and we closed the page before lunch.',
        },
        {
          day: 'Day 3',
          title: 'Built it again',
          text: 'Links that cannot be guessed, and that ask who you are.',
        },
        {
          day: 'Day 9',
          title: 'Told people',
          text: 'I helped them write to everyone. Short, honest, and no blame.',
        },
      ],
      found: [
        {
          id: 'number',
          title: 'Letters opened for anyone',
          risk: 'high',
          means: 'The page checked that a letter existed. It never checked who was asking.',
          fix: 'Every letter now asks for a code sent to the patient.',
          closed: 'Closed in an hour, rebuilt in two days',
        },
      ],
      made: {
        about:
          'The page now asks two questions before it opens a letter: is it real, and is it yours?',
        file: 'letter.ts',
        code: `export async function open(id: string, patient: Patient) {
  const letter = await letters.find(id);
  if (letter?.patient !== patient.id) return notFound();

  await log.read(letter, patient);
  return letter;
}`,
        tools: ['React', 'Node.js', 'PostgreSQL', 'Terraform'],
      },
      after:
        'The log showed that nobody else had found it. They told their patients anyway. I liked them for that.',
    },
    {
      slug: 'twice-off',
      name: 'Twice off',
      who: 'Moss & Pine',
      year: '2024',
      kind: 'Online shop, checkout',
      line: 'A discount you could use until the candle was free.',
      about: 'A shop for candles and soap gave everyone ten percent off. Then it gave it again.',
      shown: shown.checkout,
      scene: 'ajar',
      brief: [
        'Two sisters, one online shop, and a discount for new customers that they were very proud of.',
        'Their numbers felt wrong in December, and they could not say why.',
      ],
      days: [
        {
          day: 'Day 1',
          title: 'Went shopping',
          text: 'I bought soap. Then I pressed the button twice, quickly, by accident.',
        },
        {
          day: 'Day 2',
          title: 'Did it on purpose',
          text: 'Ten percent became twenty, then thirty. I stopped at one euro.',
        },
        {
          day: 'Day 3',
          title: 'Fixed it',
          text: 'The total is now worked out once, at the end, where nobody can hurry it.',
        },
      ],
      found: [
        {
          id: 'twice',
          title: 'One code, many times',
          risk: 'middle',
          means: 'The shop checked the code before it wrote down that the code was used.',
          fix: 'Check and write in one step.',
          closed: 'Closed the same day',
        },
      ],
      made: {
        about:
          'A new checkout. It marks the code as used and works out the total in the same step, so there is no gap to run through.',
        file: 'checkout.sql',
        code: `update codes
   set used_by = :order
 where code = :code
   and used_by is null
returning percent;`,
        tools: ['Vue', 'Python', 'SQL', 'Stripe'],
      },
      after: 'They paid me in euros and in candles. I asked for that.',
    },
  ],
  offers: [
    {
      id: 'check',
      name: 'Check it',
      price: '€900',
      time: 'Two days',
      text: 'One app, one page or one worry. I test it and tell you what I would fix first.',
      gets: ['A call before I start', 'One page in plain words', 'A second try when it is fixed'],
    },
    {
      id: 'build',
      name: 'Build it',
      price: '€6,800',
      time: 'Four to six weeks',
      text: 'A web app or a new part of one, tested as I go, and live at the end.',
      gets: [
        'Something to click every Friday',
        'Code your team can read',
        'All of “Check it”, on my own work',
        'Thirty days of questions',
      ],
      best: true,
    },
    {
      id: 'keep',
      name: 'Keep it',
      price: '€1,200',
      time: 'Every month',
      text: 'For teams without a person for this. I look after updates, backups and bad mornings.',
      gets: ['Updates, tested first', 'A short note each month', 'My number, for bad mornings'],
    },
  ],
  steps: [
    {
      id: 'agree',
      title: 'We agree on one thing',
      text: 'What should be true when I leave? If it is a test, we also sign what I may touch, and when.',
      gets: 'Two pages, and my phone number',
      scene: 'blinds',
    },
    {
      id: 'look',
      title: 'I look around',
      text: 'I read the code, use the app and ask people what annoys them. Annoying rules are the ones people go around.',
      gets: 'A map of how it works today',
      scene: 'street',
    },
    {
      id: 'build',
      title: 'I build the smallest version',
      text: 'It is plain, and it is real. You can use it in the first week, which is when changing your mind is cheap.',
      gets: 'A link you can send to anyone',
      scene: 'stairs',
    },
    {
      id: 'try',
      title: 'I try to break it',
      text: 'Carefully, and never with real customers’ data. When something opens I stop, take a note and close it.',
      gets: 'A call the same hour, if it is serious',
      scene: 'keyhole',
    },
    {
      id: 'hand',
      title: 'I hand it over',
      text: 'We go through it side by side. Then your team changes something without me, while I am still in the room.',
      gets: 'The code, the tests and one page to read first',
      scene: 'vault',
    },
  ],
  promises: [
    { title: 'I ask first', text: 'I never test anything without written permission.' },
    {
      title: 'You own the code',
      text: 'All of it, from the first day. You can leave with it at any time.',
    },
    {
      title: 'I do not blame people',
      text: 'There is no list of who clicked, or who wrote that line.',
    },
    { title: 'I say when I do not know', text: 'Then I find out, or find you someone who does.' },
  ],
  questions: [
    {
      id: 'both',
      question: 'Do you build or do you test?',
      answer:
        'Both, and you can hire me for one. If you already have developers, I test and help them fix. If you do not, I build.',
    },
    {
      id: 'legal',
      question: 'Is testing like this legal?',
      answer:
        'Yes, because you asked me to. We sign a paper first that says what I may touch and when.',
    },
    {
      id: 'team',
      question: 'Can you join our team for a while?',
      answer:
        'Yes, for up to three days a week. I work in your tools, and review code as well as write it.',
    },
    {
      id: 'stack',
      question: 'We do not use the tools you list. Is that a problem?',
      answer:
        'Rarely. Most of the work is the same under another name. If it is truly new to me, I learn it in my own time.',
    },
    {
      id: 'tonight',
      question: 'I think someone is inside right now.',
      answer:
        'Call me, and do not switch anything off yet. Take a photo of the screen. We start from there.',
    },
  ],
  toolbox: [
    {
      id: 'build',
      title: 'To build',
      items: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL'],
    },
    {
      id: 'test',
      title: 'To test',
      items: ['Burp Suite', 'Nmap', 'Wireshark', 'Playwright', 'Semgrep'],
    },
    {
      id: 'run',
      title: 'To run it',
      items: ['Docker', 'Terraform', 'AWS', 'Linux', 'GitHub Actions'],
    },
    {
      id: 'learned',
      title: 'Training',
      items: ['OSCP, 2022', 'AWS Security, 2024', 'BSc Computer Science'],
    },
  ],
  about: {
    headline: 'I was the child who took the lock off the biscuit tin.',
    story: [
      'My grandmother ran a small hotel on the coast and lost her keys about once a week. I got good at doors. She paid me in biscuits, and asked me to show her how I did it, so she could buy a better lock.',
      'That is still the job. At school I found computers, which are mostly doors. I wrote software for a bank for six years, and then I was the one who tested it.',
      'Since 2021 I do both, from Tallinn. I build for small teams, test for larger ones, and teach on Thursdays.',
    ],
    print: 'I do not put my face on the internet. This is not my fingerprint either. Nice try.',
  },
  history: [
    {
      years: '2021 to now',
      role: 'Software and security engineer',
      place: 'Self-employed',
      about: 'I build web apps and test other people’s. One team at a time.',
    },
    {
      years: '2018 to 2021',
      role: 'Security engineer',
      place: 'Baltic Savings',
      about: 'I tested the sign-in and the payments I had helped to build.',
    },
    {
      years: '2015 to 2018',
      role: 'Software developer',
      place: 'Baltic Savings',
      about: 'The phone app, and the quiet servers behind it.',
    },
    {
      years: '2011 to 2015',
      role: 'Support engineer',
      place: 'Sund Hosting',
      about: 'Where I learned what people do at three in the morning.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Mastodon', href: 'https://mastodon.social' },
  ],
  note: 'Edda, her clients and her prices are made up. Put your own here.',
  words: {
    ...words,
    workAbout:
      'Four jobs, from the first question to the code that stayed. Each team said I could write about it.',
    methodTitle: ['No surprises,', 'except the ones I find.'],
    methodAbout:
      'Five steps, for a new app or a test of an old one. You can stop after any of them.',
    risks: { high: 'Do it today', middle: 'This week', low: 'When you can' },
    doors: 'Doors I tried',
    doorsLabel: '{count} doors tried, {open} were open',
    placesAbout: 'People I work for',
    wall: ['Good software', 'knows who is at the door.'],
    crafts: ['One person who builds it,', 'breaks it and keeps it safe.'],
    craftsAbout: 'Hire me for one of these, or for all three.',
    gaps: ['Some people build. Some people test.', 'The trouble is in between.'],
    gapsLabel: 'What usually goes wrong',
    sayings: 'Things I say a lot',
    facts: ['What you can', 'count on.'],
    factsAbout: 'The same for a start-up, a bank or a shop with two sisters in it.',
    offers: ['Pick a size.', 'Start small.'],
    offersAbout: 'The price is the price. If it takes me longer, that is my problem.',
    best: 'Includes a full test',
    questions: ['Some answers', 'are hidden.'],
    made: 'What I built',
    ask: 'What are you working on?',
    askAbout: 'Do not send passwords or secrets. A few plain lines are enough to start.',
    subject: 'Hello, Edda',
    end: ['Lock up', 'when you leave.'],
  },
};
