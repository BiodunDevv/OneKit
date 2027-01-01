import type { Release, WorkYear } from './types';

const notes: Record<string, string[]> = {
  tally: [
    'Start a run with one tap, even with gloves on',
    'Runs keep recording when the phone locks',
    'Pace is read out every kilometre',
    'A missed day no longer breaks your row',
    'The map draws twice as fast on old phones',
    'Pause by itself at a red light',
    'Share a run without showing where you live',
    'Shoes tell you when they are worn out',
    'Works in aeroplane mode from start to end',
    'Hills are shown before you reach them',
    'Large text fits on every screen',
    'Battery use is down on long runs',
    'The year in one picture, ready to print',
  ],
  larder: [
    'Add food by pointing the camera at the receipt',
    'Use-soon list on the lock screen',
    'Two people can tick the same shopping list',
    'Recipes only use what you already have',
    'Portions change without doing sums',
    'The screen stays awake while you cook',
    'Undo brings back a deleted shelf',
    'Timers have names now, such as “rice”',
    'Leftovers get their own shelf',
    'The list is sorted by the aisles of your shop',
    'Open a recipe with a wet finger',
    'Move a whole kitchen to a new phone',
    'A quiet mode for the holidays',
  ],
  coastline: [
    'Maps can be saved before you lose signal',
    'The tide is shown on every beach path',
    'Turn back in time: it knows when it gets dark',
    'Paths closed for nesting birds are marked',
    'The compass works when the phone is flat',
    'Photos stay on your phone unless you share them',
    'Steep parts are drawn darker',
    'Find the nearest drinking water',
    'Walks can be followed by voice alone',
    'Saved maps take half the space',
    'Report a broken path in two taps',
    'The bus back is on the last page of each walk',
    'Winter paths, with the muddy ones taken out',
  ],
  kiln: [
    'Book a wheel in three taps',
    'A message when your pot is out of the kiln',
    'Cancel until noon and someone else gets the place',
    'Glaze colours are shown before and after firing',
    'The studio can close a day in one step',
    'Pay for clay by weight',
    'Teachers see who is new today',
    'The calendar starts on the day you choose',
    'A lost pot can be found by its mark',
    'Booking works with a screen reader, tested with two potters',
    'The waiting list moves by itself',
    'Gift a class to a friend',
    'Every booking can be taken out as a file',
  ],
};

const order = Object.keys(notes);
const first: Record<string, number> = { tally: 4, larder: 3, coastline: 2, kiln: 1 };

const weekly: Release[] = Array.from({ length: 52 }, (_, index) => {
  const app = order[index % order.length] as string;
  const turn = Math.floor(index / order.length);
  return {
    week: index + 1,
    app,
    version: `${(first[app] ?? 1) + Math.floor(turn / 5)}.${turn % 5}`,
    text: notes[app]?.[turn] ?? '',
  };
});

const list = (...items: [number, string, string, string, string?][]): Release[] =>
  items.map(([week, app, version, text, photo]) => ({ week, app, version, text, photo }));

export const years: [WorkYear, ...WorkYear[]] = [
  {
    year: 2026,
    about: 'One release a week, all year. Fifty-two in the end.',
    releases: weekly,
  },
  {
    year: 2025,
    about: 'Kiln opened, and the releases got smaller and closer together.',
    releases: list(
      [3, 'tally', '3.0', 'A new map, drawn from scratch', 'photo-1637045569815-3eead486ed85'],
      [5, 'larder', '2.0', 'Share a kitchen with the people you live with'],
      [
        8,
        'coastline',
        '1.3',
        'Tide times for forty more beaches',
        'photo-1532546430529-1be093fd5aaf',
      ],
      [10, 'tally', '3.1', 'Runs are saved every ten seconds, so none get lost'],
      [
        13,
        'kiln',
        '0.8',
        'The first studio books its wheels with it',
        'photo-1607556671927-78a6605e290b',
      ],
      [15, 'larder', '2.1', 'Scan two things at once', 'photo-1498654077810-12c21d4d6dc3'],
      [18, 'kiln', '0.9', 'Teachers can see their own week'],
      [
        20,
        'coastline',
        '1.4',
        'Walks can be sorted by how steep they are',
        'photo-1530792271526-7ddf516473b3',
      ],
      [
        23,
        'tally',
        '3.2',
        'Warm weather advice before you leave',
        'photo-1612626360035-324ebf7d27f1',
      ],
      [26, 'larder', '2.2', 'Recipes in Portuguese'],
      [
        29,
        'coastline',
        '1.5',
        'Shade is shown on the map in summer',
        'photo-1597201423947-3e0028337902',
      ],
      [
        32,
        'tally',
        '3.3',
        'Your watch and your phone agree now',
        'photo-1434494878577-86c23bcb06b9',
      ],
      [36, 'kiln', '0.10', 'Pay for a class when you book it'],
      [
        39,
        'larder',
        '2.3',
        'Reminders come at dinner time, not at noon',
        'photo-1669130183473-3a4c8524082f',
      ],
      [42, 'coastline', '1.6', 'Ferries are on the map', 'photo-1618576359687-00c71b8861cd'],
      [
        45,
        'kiln',
        '0.11',
        'Three more studios, and a colour for each',
        'photo-1772607407371-44031ae3b69f',
      ],
      [48, 'tally', '3.4', 'Dark mode that is really dark'],
      [50, 'larder', '2.4', 'A shelf for the freezer', 'photo-1515872474884-c6a548860190'],
    ),
  },
  {
    year: 2024,
    about: 'Coastline arrived. Long quiet months, then a lot at once.',
    releases: list(
      [6, 'tally', '2.0', 'Runs, walks and rides in one place', 'photo-1786361284466-94428e67d61c'],
      [9, 'larder', '1.2', 'Add food by its barcode', 'photo-1542838132-92c53300491e'],
      [
        14,
        'coastline',
        '1.0',
        'Twelve walks near Porto, with maps',
        'photo-1663060722923-e7babc6f09b7',
      ],
      [
        19,
        'tally',
        '2.1',
        'Goals you can change in the middle of a month',
        'photo-1580058572462-98e2c0e0e2f0',
      ],
      [
        23,
        'coastline',
        '1.1',
        'Thirty more walks, sent in by people who do them',
        'photo-1740754849427-398a16ff9ad0',
      ],
      [
        28,
        'larder',
        '1.3',
        'A list for the shop, made from what is missing',
        'photo-1597362925123-77861d3fbac7',
      ],
      [
        35,
        'tally',
        '2.2',
        'Move all your runs in from another app',
        'photo-1623390003553-4fa3f9fceb89',
      ],
      [
        41,
        'coastline',
        '1.2',
        'Saved walks open without a signal',
        'photo-1538509413798-8b3fc7da2e95',
      ],
      [
        47,
        'larder',
        '1.4',
        'Recipes for the food you throw away most',
        'photo-1738673363712-a2700a132bfc',
      ],
    ),
  },
  {
    year: 2023,
    about: 'Where it started: two apps, made in the evenings.',
    releases: list(
      [11, 'tally', '1.0', 'Press start, run, press stop', 'photo-1598379682609-c617fa376f76'],
      [17, 'tally', '1.1', 'It counts your week for you', 'photo-1474546652694-a33dd8161d66'],
      [24, 'tally', '1.2', 'Kilometres or miles', 'photo-1457470572216-1240fac24b37'],
      [33, 'larder', '1.0', 'A list of what is in your kitchen', 'photo-1557844352-761f2565b576'],
      [40, 'larder', '1.1', 'It tells you what to eat first', 'photo-1580910365145-862a086868c6'],
      [
        46,
        'tally',
        '1.3',
        'Large numbers you can read while you run',
        'photo-1767268536524-24933566e213',
      ],
    ),
  },
];
