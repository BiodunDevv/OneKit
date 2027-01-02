import type { ReactNode } from 'react';
import { Snippet } from '../shared/showcase';
import { details } from './details-devops';
import { centred, desk, phone } from './tiles';

export const code: Record<keyof typeof details, ReactNode> = {
  'quiet-night': (
    <Snippet
      file="alerts/texts.yaml"
      on={[2]}
      lines={[
        'alert: TextsNotSent',
        'ask: can people get a text?',
        'wait: 4m',
        'wake: one-person',
        'do: runbooks/sender.md',
      ]}
    />
  ),
  'green-door': (
    <Snippet
      file="release.yaml"
      on={[2]}
      lines={[
        'steps: [1, 10, 25, 100]',
        'pause: 5m',
        'close_if: tickets_per_minute < 80%',
        'go_back: always',
        'name: milla',
      ]}
    />
  ),
  'small-bill': (
    <Snippet
      file="infra/school.tf"
      on={[1]}
      lines={[
        'schedule "lessons" {',
        '  wake = "06:50"',
        '  sleep = "20:00"',
        '  days = ["mon", "fri"]',
        '}',
      ]}
    />
  ),
};

export const wall: { id: string; view: ReactNode }[] = [
  { id: 'calm', view: phone(details['quiet-night'], 1, 'main') },
  {
    id: 'logs',
    view: centred(
      <Snippet
        size={3}
        file="tail -f night.log"
        on={[3]}
        lines={[
          '01:00 backup, done',
          '02:00 backup, tested',
          '02:04 certificates, 60 days',
          '03:00 nothing',
          '04:00 nothing',
          '05:00 nothing',
          '06:00 good morning',
        ]}
      />,
      'tint',
    ),
  },
  { id: 'door-desk', view: desk(details['green-door'], 'quiet') },
  { id: 'bill', view: phone(details['small-bill'], 0, 'tint') },
  { id: 'night-desk', view: desk(details['quiet-night'], 'tint') },
  {
    id: 'plan',
    view: centred(
      <Snippet
        size={3}
        file="terraform plan"
        on={[5]}
        lines={[
          '~ shop-web   2 to 4 machines',
          '+ shop-cache new',
          '- test-old-2 not used',
          '',
          'Change: 1. Add: 1.',
          'Remove: 1. Petri said yes.',
        ]}
      />,
      'main',
    ),
  },
  { id: 'door', view: phone(details['green-door'], 0, 'quiet') },
  {
    id: 'book',
    view: centred(
      <Snippet
        size={3}
        file="runbooks/sender.md"
        on={[1]}
        lines={[
          '# Texts are not going out',
          '1. Breathe. Nobody waits yet.',
          '2. Restart the sender.',
          '3. Send one to yourself.',
          '4. Still broken? Wake Oona.',
          '5. Write down what it was.',
        ]}
      />,
      'quiet',
    ),
  },
  { id: 'bill-desk', view: desk(details['small-bill'], 'quiet') },
  { id: 'shut', view: phone(details['green-door'], 1, 'tint') },
  {
    id: 'back',
    view: centred(
      <Snippet
        size={3}
        file="door back"
        on={[3]}
        lines={[
          '$ door back',
          'Version 213 is ready.',
          'Moving everyone over.',
          'Done in 9 seconds.',
          '',
          '$ echo "That was practice."',
        ]}
      />,
      'main',
    ),
  },
  { id: 'wake', view: phone(details['quiet-night'], 0, 'quiet') },
];
