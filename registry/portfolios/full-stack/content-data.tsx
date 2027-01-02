import { Croissant } from 'lucide-react';
import { layers, Showcase } from '../shared/showcase';
import { details } from './details-data';
import { code, wall } from './shots-data';
import type { FullStackContent } from './types';
import { words } from './words';

export const fullStackContent: FullStackContent = {
  name: 'Anjali Deshmukh',
  role: 'data engineer',
  headline: ['I bring the numbers in on time,', 'and make them agree.'],
  intro:
    'I’m Anjali, a data engineer in Pune. I collect numbers from tills, turbines and old card drawers, check them, and put them where somebody can use them.',
  email: 'anjali@example.com',
  trip: {
    job: {
      icon: <Croissant />,
      id: 'Tuesday',
      name: 'Twelve bakeries',
      checks: ['No receipt twice', 'Nothing from tomorrow', 'It adds up to the cent'],
      before: 'checking',
      after: 'ready',
      next: [
        ['Wed', 'Twelve bakeries', 'tonight'],
        ['Thu', 'Twelve bakeries', 'later'],
      ],
    },
    steps: [
      { at: 0, text: 'The night shift says yes' },
      { at: 30, text: 'Every receipt is counted once' },
      { at: 75, text: 'The day is saved in one piece' },
      { at: 110, text: 'The owner’s page changes' },
      { at: 160, text: 'Everybody reads the same number' },
    ],
    file: 'pipeline/day.py',
    lines: [
      '@job(at="23:40", again_is_fine=True)',
      'def day(date):',
      '    receipts = read_all(shops, date)',
      '    once = receipts.drop_same("receipt_id")',
      '',
      '    check(once.total == tills.total(date))',
      '    with one_piece() as save:',
      '        save.replace("day", date, once.by_shop())',
      '',
      '    tell("ready", date, late=missing(shops, once))',
    ],
    lit: [[], [2, 3], [5, 6, 7], [9], [0]],
  },
  wall,
  crafts: [
    {
      layer: 'front',
      title: 'Pages with one number on them',
      text: 'The one that you need, how old it is, and what it does not know. On any screen.',
    },
    {
      layer: 'back',
      title: 'Pipelines that can run twice',
      text: 'If one file is late or broken, the rest carry on and it tries again. The answer stays the same.',
    },
    {
      layer: 'mobile',
      title: 'Messages with a reason in them',
      text: '“Sales are low” helps nobody. “Tuesday was a holiday” does.',
    },
  ],
  projects: [
    {
      slug: 'six-oclock',
      detail: details['six-oclock'],
      name: 'Six O’Clock',
      year: '2026',
      who: 'Patil Bakeries',
      line: 'Twelve shops, three kinds of till and one number before the bread.',
      about:
        'Patil has twelve bakeries. Each sent its sales in its own way. I built the part that reads them all, and a page that is ready before the owner is.',
      picture: <Showcase tone="quiet" pieces={layers(details['six-oclock'], code['six-oclock'])} />,
      built: [
        { layer: 'back', text: 'A nightly job that reads twelve tills and can run twice' },
        { layer: 'front', text: 'One page that says how yesterday went' },
        { layer: 'mobile', text: 'A message at six, with the gaps marked' },
      ],
      code: {
        title: 'Late is not zero',
        text: 'If a shop has not sent anything, its day is empty and not 0. It is one line of code, and it ended most of the arguments.',
        file: 'models/day.sql',
        lines: [
          'select shops.name,',
          '  case when sent.at is null',
          '    then null          -- we do not know',
          '    else coalesce(sold.total, 0)',
          '  end as total',
          'from shops',
          'left join sent using (shop)',
        ],
      },
      story: [
        {
          title: 'Two people, two totals',
          text: [
            'The office had a spreadsheet and so did the owner. They were 312 apart, every day, for a year.',
            'I sat with both of them. One counted cakes that had been ordered and the other counted cakes that had been eaten. Both were right.',
          ],
        },
        {
          title: 'The till at Hill Street',
          text: [
            'It went missing about once a week, and the page said that nobody had bought bread. The manager there got a lot of worried calls.',
            'Somebody was unplugging it to charge a phone. The page now says “late”, and I bought them a longer cable.',
          ],
        },
      ],
      after: 'The two spreadsheets are still there. Nobody has opened them since May.',
    },
    {
      slug: 'wind-table',
      detail: details['wind-table'],
      name: 'Wind Table',
      year: '2025',
      who: 'Sahyadri Wind',
      line: 'Twenty-eight turbines, and which one to drive to.',
      about:
        'Sahyadri looks after turbines on a long hill. I store what they say, compare each one with its neighbours and put one at the top of a list.',
      picture: <Showcase tone="tint" pieces={layers(details['wind-table'], code['wind-table'])} />,
      built: [
        { layer: 'back', text: 'Storage for eleven thousand numbers a second' },
        { layer: 'back', text: 'A check that compares each turbine with the ones beside it' },
        { layer: 'mobile', text: 'A list that works at the bottom of a tower, with no signal' },
      ],
      code: {
        title: 'Keep the fine ones small',
        text: 'We keep every number for a week and a short version of it for ever. The short one remembers the highest and the lowest, because those are what people ask about.',
        file: 'turbines/shorter.sql',
        lines: [
          'create materialized view minute as',
          'select turbine, minute_of(at) as at,',
          '  min(warmth), max(warmth),',
          '  avg(warmth), count(*) as heard',
          'from readings',
          'group by 1, 2;',
        ],
      },
      story: [
        {
          title: 'My clever model',
          text: [
            'I spent five weeks on it. It was right eight times in ten. I showed it to the engineers, and one of them said: we just look at the next one along.',
            'I wrote that in eleven lines. It was right nine times in ten.',
          ],
        },
        {
          title: 'The sensor that said 20',
          text: [
            'Number 9 was always at exactly 20 degrees. It was wonderfully healthy. It was also broken.',
            'So the first check is not about the turbine. It asks if the number has moved at all.',
          ],
        },
      ],
      after: 'My model is in a folder called “nice try”. The eleven lines are on the hill.',
    },
    {
      slug: 'one-reader',
      detail: details['one-reader'],
      name: 'One Reader',
      year: '2024',
      who: 'Five town libraries',
      line: 'Five lists of people, joined with great care.',
      about:
        'Five libraries became one. Each had its own cards, its own dates and its own way to spell a street. I joined them without losing anybody.',
      picture: <Showcase tone="main" pieces={layers(details['one-reader'], code['one-reader'])} />,
      built: [
        { layer: 'back', text: 'Matching that gives a score, and knows when to ask' },
        { layer: 'front', text: 'A page where a librarian compares two cards' },
        { layer: 'mobile', text: 'One card that opens in all five libraries' },
      ],
      code: {
        title: 'You can always take it apart',
        text: 'Nothing is ever overwritten. Two cards point to one person, and if that was wrong, one of them stops pointing.',
        file: 'match/join.sql',
        lines: [
          'insert into same_person (card, person, by, at)',
          'values (:card, :person, :librarian, now());',
          '',
          '-- to undo: nothing was lost',
          'update same_person set ended = now()',
          ' where card = :card and ended is null;',
        ],
      },
      story: [
        {
          title: 'The fifth of April',
          text: [
            'Four hundred people had a birthday that was nearly right. I blamed the import for two days.',
            'Then a librarian told me about a colleague who had learned to write dates in another country. They had worked at the river from 1987 to 1998, and everybody had liked them.',
          ],
        },
        {
          title: 'A father and a son',
          text: [
            'The score said that A. Rao and Arun Rao were one person, with the same street, the same phone and the same books about trains.',
            'They were a father and a son. After that, I let a person look at everything under nine.',
          ],
        },
      ],
      after: 'In the first year there were four undos. One was a pair of twins.',
    },
  ],
  ship: [
    {
      id: 'ask',
      title: 'Ask who reads it',
      text: 'I start with the person who needs the number, and what they do after they have read it.',
      lines: [
        '$ cat notes/day-one.md',
        'Owner reads it at 05:55.',
        'Then decides about dough.',
        'Needs: one number.',
      ],
    },
    {
      id: 'look',
      title: 'Look at the raw thing',
      text: 'The real files, by eye, for a whole day. The first surprise is usually in the first ten rows.',
      lines: ['$ head receipts.csv', '23:59, bread, 3', '24:01, bread, 1', '-- 24:01?'],
    },
    {
      id: 'thin',
      title: 'One number, all the way',
      text: 'From one till to one phone, in the first week. Ugly, but true.',
      lines: ['$ run day --shop station-road', 'read 1,204', 'kept 1,198', 'sent 1 number'],
    },
    {
      id: 'check',
      title: 'Then the checks',
      text: 'Each surprise becomes a small test. By the end there are more tests than numbers.',
      lines: ['$ checks', '✓ no receipt twice', '✓ nothing from tomorrow', '✓ late is never zero'],
    },
    {
      id: 'stay',
      title: 'Stay for one full month',
      text: 'Months have odd ends. I want to be there for the first one.',
      lines: ['$ history day', '31 nights', '31 ready before six', '2 with a gap, and marked'],
    },
  ],
  timing: [
    {
      name: 'The yes',
      from: 0,
      long: 12,
      text: 'A person agrees, or a clock does. After that nobody has to touch it.',
    },
    {
      name: 'Reading the shops',
      from: 12,
      long: 70,
      text: 'Twelve at once. The slow one does not hold up the others.',
    },
    {
      name: 'Only once',
      from: 70,
      long: 20,
      text: 'A receipt that came twice is counted once. It happens every night.',
    },
    {
      name: 'Does it add up?',
      from: 88,
      long: 18,
      text: 'The total must match the tills to the cent. If not, it stops here and tells me.',
    },
    {
      name: 'Saved in one piece',
      from: 106,
      long: 14,
      text: 'You see yesterday’s old numbers or the new ones. You never see half of each.',
    },
    {
      name: 'On the page',
      from: 118,
      long: 60,
      text: 'The owner’s phone changes by itself, and says how fresh the number is.',
    },
  ],
  tools: [
    { name: 'Moving it', items: ['Python', 'Airflow', 'Kafka', 'Plain files'] },
    { name: 'Keeping it', items: ['PostgreSQL', 'DuckDB', 'Parquet', 'BigQuery'] },
    { name: 'Shaping it', items: ['SQL', 'dbt', 'Spark, if I must'] },
    { name: 'Trusting it', items: ['pytest', 'Great Expectations', 'A phone call'] },
  ],
  about: {
    headline: 'My first data job was counting birds.',
    story: [
      'I was nineteen and had a notebook, a lake and a professor who did not believe my numbers. He was right. I had counted one flock twice, because it had turned round.',
      'I still think about that flock. Most of my work is making sure that nothing is counted twice, and that nobody is left out because they arrived late.',
      'I work with people who have a lot of numbers and little trust in them. By the end there are usually fewer numbers.',
    ],
    photo: {
      src: 'photo-1588081381435-778ea0a4956e',
      about: 'Birds sit in rows on wires under a pale blue sky',
    },
    questions: [
      {
        id: 'sheet',
        question: 'We do it all in a spreadsheet. Is that bad?',
        answer:
          'Not at all. Show it to me. It is the best description of what you need that I will ever get.',
      },
      {
        id: 'big',
        question: 'Is our data big enough?',
        answer:
          'If it fits on a laptop, that is good news. It is cheaper, and I can look at all of it.',
      },
      {
        id: 'wrong',
        question: 'Two reports say different things. Who is right?',
        answer:
          'Often both of them. They count different things and have the same name. I find out which, and give them two names.',
      },
      {
        id: 'private',
        question: 'There are people’s names in it. Is that a problem?',
        answer:
          'It is a responsibility. I take out what nobody needs on the first day, and write down who may see the rest.',
      },
      {
        id: 'after',
        question: 'Who looks after it when you go?',
        answer:
          'Somebody on your side, and I teach them. It is mostly SQL, with notes that explain the odd parts.',
      },
    ],
  },
  history: [
    {
      years: '2022 to now',
      role: 'Data engineer',
      place: 'Self-employed',
      about: 'Bakeries, wind and libraries. I like things that you can go and visit.',
    },
    {
      years: '2018 to 2022',
      role: 'Data engineer',
      place: 'Metro Lines, Pune',
      about: 'Four million journeys a day, and one turnstile that counted backwards.',
    },
    {
      years: '2015 to 2018',
      role: 'Analyst',
      place: 'The river institute',
      about: 'Water levels, rain and some very old paper.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Anjali and these projects are made up. Put your own here.',
  words: {
    ...words,
    layers: { front: 'Pages', back: 'Pipelines', mobile: 'Messages' },
    ticket: { from: 'From', to: 'To', you: 'You' },
    ask: 'Which number do you not trust?',
    askAbout: 'Tell me where it comes from and who reads it. A few lines are enough.',
    workTitle: ['Three jobs,', 'from the till to the truth.'],
    workAbout: 'Each one began with two people who had different totals.',
    stack: 'How I work',
    stackTitle: ['Behind one number,', 'quite a lot of care.'],
    stackAbout:
      'What I ask first, what I build it with, and what happens in the night before you read it.',
    timing: ['One night,', 'timed.'],
    follow: 'Follow one day of sales from twelve bakery tills to the owner’s page',
    press: 'Publish Tuesday',
    queued: 'Waiting for signal. Nothing is half sent',
    saved: 'Everybody sees the same number',
    table: 'days',
    customer: 'What the owner sees',
    fixing: 'Tuesday is being counted',
    ready: 'A good Tuesday',
    readyAbout: 'Eight per cent more than most. It was the almond ones.',
    fixingAbout: 'You still see Monday until all of it is here.',
    wall: ['Numbers for people', 'who have bread in the oven.'],
    wallAbout: 'Bakers, engineers on a hill and five librarians.',
    crafts: ['Three things', 'I build.'],
    send: 'Send five files',
    sent: '{count} of 5 read',
    order: 'file',
    notice: [
      'Sales look low',
      'Tuesday was a holiday in three towns. I checked.',
      'Fine, thank you',
    ],
    ship: ['How a number', 'earns its place.'],
    shipAbout: 'The same five steps for ten rows or ten billion.',
    tools: ['What I', 'reach for.'],
    toolsAbout: 'I pick the smallest one that does the job. It is often a single file.',
    built: 'What I built',
    history: 'Where I have worked',
    questions: 'Before you write',
    end: ['And it', 'all adds up.'],
  },
};
