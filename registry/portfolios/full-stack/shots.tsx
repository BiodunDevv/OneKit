import type { ReactNode } from 'react';
import { Snippet } from '../shared/showcase';
import { details } from './details';
import { centred, desk, phone } from './tiles';

export const code: Record<keyof typeof details, ReactNode> = {
  truing: (
    <Snippet
      file="server/jobs.ts"
      on={[2]}
      lines={[
        "app.post('/jobs/:id/ready', async (req) => {",
        '  const job = await jobs.find(req.params.id);',
        "  await jobs.update(job.id, { state: 'ready' });",
        '  await tell(job.owner);',
        '});',
      ]}
    />
  ),
  latch: (
    <Snippet
      file="server/rooms.sql"
      on={[3]}
      lines={[
        'select room, state, guest',
        '  from rooms',
        ' where floor = 1',
        "   and state = 'clean'",
        ' order by room;',
      ]}
    />
  ),
  halfcrate: (
    <Snippet
      file="packing/swap.go"
      on={[1]}
      lines={[
        'for _, box := range boxes {',
        '  if stock.Short("carrots") {',
        '    box.Swap("carrots", "beetroot")',
        '  }',
        '}',
      ]}
    />
  ),
  boxfile: (
    <Snippet
      file="GET /search?q=tanner+street"
      on={[3]}
      lines={[
        '{',
        '  "found": 3,',
        '  "first": {',
        '    "box": 112, "shelf": "C4",',
        '    "year": 1887, "sure": false',
        '  } }',
      ]}
    />
  ),
};

export const wall: { id: string; view: ReactNode }[] = [
  { id: 'truing-phone', view: phone(details.truing, 0, 'main') },
  {
    id: 'server',
    view: centred(
      <Snippet
        size={3}
        file="server/jobs.ts"
        on={[4]}
        lines={[
          "app.post('/jobs/:id/ready',",
          '  async (req) => {',
          '    const job = await jobs.find(',
          '      req.params.id);',
          "    await job.set('ready');",
          '    await tell(job.owner);',
          '    return job;',
          '  });',
        ]}
      />,
      'tint',
    ),
  },
  { id: 'latch-desk', view: desk(details.latch, 'quiet') },
  { id: 'crate-phone', view: phone(details.halfcrate, 0, 'tint') },
  { id: 'truing-desk', view: desk(details.truing, 'tint') },
  {
    id: 'database',
    view: centred(
      <Snippet
        size={3}
        file="psql truing"
        on={[3]}
        lines={[
          'select id, job, state from jobs;',
          '',
          '  id  | job          | state',
          ' 1040 | Brakes       | ready',
          ' 1041 | New chain    | waiting',
          ' 1042 | Puncture     | waiting',
          ' 1043 | Wheel        | waiting',
          '(4 rows)',
        ]}
      />,
      'main',
    ),
  },
  { id: 'latch-phone', view: phone(details.latch, 2, 'quiet') },
  {
    id: 'request',
    view: centred(
      <Snippet
        size={3}
        file="POST /jobs/1040/ready"
        on={[0]}
        lines={[
          '200 OK, 61 ms',
          '{',
          '  "id": 1040,',
          '  "state": "ready",',
          '  "owner": "told",',
          '  "sent": 1',
          '}',
        ]}
      />,
      'quiet',
    ),
  },
  { id: 'boxfile-desk', view: desk(details.boxfile, 'quiet') },
  { id: 'truing-customer', view: phone(details.truing, 3, 'tint') },
  {
    id: 'tests',
    view: centred(
      <Snippet
        size={3}
        file="pnpm test"
        on={[6]}
        lines={[
          '✓ saves with no signal',
          '✓ hears the same press twice',
          '✓ two people, one job',
          '✓ swaps carrots for beetroot',
          '✓ gives each room one guest',
          '',
          '5 passed',
        ]}
      />,
      'main',
    ),
  },
  { id: 'boxfile-phone', view: phone(details.boxfile, 1, 'quiet') },
];
