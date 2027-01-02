import type { ReactNode } from 'react';
import { Snippet } from '../shared/showcase';
import { details } from './details-data';
import { centred, desk, phone } from './tiles';

export const code: Record<keyof typeof details, ReactNode> = {
  'six-oclock': (
    <Snippet
      file="models/day.sql"
      on={[3]}
      lines={[
        'select shop, day,',
        '  sum(amount) as sold,',
        '  count(*) as receipts',
        '  from receipts_once',
        ' group by shop, day;',
      ]}
    />
  ),
  'wind-table': (
    <Snippet
      file="turbines/odd.py"
      on={[2]}
      lines={[
        'def odd(turbine, near, hours=72):',
        '  mine = warmth(turbine, hours)',
        '  theirs = median(warmth(n) for n in near)',
        '  return (mine - theirs) / spread(near)',
      ]}
    />
  ),
  'one-reader': (
    <Snippet
      file="match/rules.py"
      on={[3]}
      lines={[
        'score = same_name(a, b) * 4',
        'score += same_street(a, b) * 3',
        'score += near_date(a, b) * 2',
        'if score < 9: ask_a_librarian(a, b)',
      ]}
    />
  ),
};

export const wall: { id: string; view: ReactNode }[] = [
  { id: 'day', view: phone(details['six-oclock'], 0, 'main') },
  {
    id: 'run',
    view: centred(
      <Snippet
        size={3}
        file="runs/tonight"
        on={[5]}
        lines={[
          '23:10 12 shops expected',
          '23:40 11 shops here',
          '23:41 14 doubles removed',
          '23:42 adds up to the cent',
          '05:40 Hill Street: still late',
          '05:52 ready, with one gap',
        ]}
      />,
      'tint',
    ),
  },
  { id: 'wind-desk', view: desk(details['wind-table'], 'quiet') },
  { id: 'reader', view: phone(details['one-reader'], 0, 'tint') },
  { id: 'six-desk', view: desk(details['six-oclock'], 'tint') },
  {
    id: 'query',
    view: centred(
      <Snippet
        size={3}
        file="select * from day;"
        on={[3]}
        lines={[
          ' shop         | sold  | late',
          ' Station Road | 4,812 | no',
          ' Old Market   | 3,944 | no',
          ' Hill Street  |       | yes',
          ' North Gate   | 2,160 | no',
          '(12 rows)',
        ]}
      />,
      'main',
    ),
  },
  { id: 'warm', view: phone(details['wind-table'], 1, 'quiet') },
  {
    id: 'tests',
    view: centred(
      <Snippet
        size={3}
        file="checks"
        on={[3]}
        lines={[
          '✓ no receipt twice',
          '✓ every shop, or marked late',
          '✓ nothing from tomorrow',
          '✓ late is never zero',
          '✓ two people stay two people',
          '',
          '5 passed',
        ]}
      />,
      'quiet',
    ),
  },
  { id: 'reader-desk', view: desk(details['one-reader'], 'quiet') },
  { id: 'late', view: phone(details['six-oclock'], 1, 'tint') },
  {
    id: 'dates',
    view: centred(
      <Snippet
        size={3}
        file="match/dates.py"
        on={[3]}
        lines={[
          'def near_date(a, b):',
          '  if a.born == b.born:',
          '    return 1.0',
          '  # River library, 1987 to 1998',
          '  if flipped(a.born) == b.born:',
          '    return 0.8',
          '  return 0.0',
        ]}
      />,
      'main',
    ),
  },
  { id: 'found', view: phone(details['wind-table'], 2, 'quiet') },
];
