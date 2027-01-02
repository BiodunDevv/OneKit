import { BadgeCheck, KeyRound, Lock, Wifi } from 'lucide-react';
import {
  App,
  Big,
  Box,
  Card,
  Chips,
  Cols,
  Desk,
  Fields,
  Rows,
  Steps,
  Table,
  Tip,
} from '../shared/screens';
import type { SecureDevProject } from './types';

type Shown = NonNullable<SecureDevProject['shown']>;

export const shown: Record<'room' | 'key' | 'patient' | 'checkout', Shown> = {
  room: {
    title: 'The morning check',
    text: 'One page for the front desk, and the same answer on the phone of whoever is on the night shift.',
    web: (
      <Desk
        name="Northlight"
        label="The morning check on a computer: two networks apart, sixty rooms, one old badge"
        nav={['This morning', 'Networks', 'Badges', 'Past checks']}
        small="Checked at 06:00"
        title="The two are apart"
        action="Check again"
      >
        <Cols sizes="1.5fr 1fr">
          <Box title="Knocked from the guest wifi">
            <Table
              on={0}
              head={['Device', 'Where', 'Answer']}
              rows={[
                ['Order printer', 'Kitchen', 'Silent'],
                ['Cold store', 'Kitchen', 'Silent'],
                ['Front desk', 'Lobby', 'Silent'],
                ['Door control', 'Back stairs', 'Silent'],
                ['Television', 'Room 12', 'Hello'],
              ]}
            />
          </Box>
          <Box title="Badges">
            <Rows
              icon={BadgeCheck}
              items={[
                ['Linen room', 'Six people'],
                ['Kitchen', 'Nine people'],
                ['Switched off', 'Last summer, all'],
              ]}
            />
          </Box>
        </Cols>
      </Desk>
    ),
    app: (
      <App title="All quiet" small="Checked at 06:00" action="Check again">
        <Card strong icon={Wifi} small="Guest wifi" title="Cannot reach the kitchen" />
        <Rows
          done={3}
          items={[
            ['Order printer', 'Silent'],
            ['Front desk', 'Silent'],
            ['Door control', 'Silent'],
          ]}
        />
      </App>
    ),
  },
  key: {
    title: 'The new way back in',
    text: 'The member sees four short steps. The desk sees the same steps, and when to say no.',
    web: (
      <Desk
        name="Harbour"
        label="Harbour Credit Union on a computer: one member asking to get back in, and the rule for the desk"
        address="harbour.example/desk"
        nav={['Asking now', 'Members', 'The rule']}
        small="Asked two minutes ago"
        title="Getting back in"
        action="Call them back"
      >
        <Cols sizes="1.2fr 1fr">
          <Box title="Where they are">
            <Steps
              done={2}
              items={[
                ['Asked for a link', 'From a phone they have used before', '10:02'],
                ['Link sent', 'Works once, for ten minutes', '10:02'],
                ['Opened the link', 'Waiting'],
                ['New passkey', 'Waiting'],
              ]}
            />
          </Box>
          <Box title="The rule, in four sentences">
            <Rows
              icon={Lock}
              items={[
                ['Never read a code out', 'Not even the first half'],
                ['Call back on the number we have', 'Not the one they give'],
                ['You may say no', 'Nobody will be cross'],
                ['Write it down', 'One line is enough'],
              ]}
            />
          </Box>
        </Cols>
      </Desk>
    ),
    app: (
      <App title="Welcome back" small="Harbour" action="Use my passkey" second="Send me a link">
        <Card icon={KeyRound} small="This phone" title="One touch, no password" />
        <Tip icon={Lock}>We never ask for a code on the phone.</Tip>
      </App>
    ),
  },
  patient: {
    title: 'The letter, rebuilt',
    text: 'It asks who you are before it says a letter exists. On a desk or on a phone, that order never changes.',
    web: (
      <Desk
        name="Ward Six"
        label="Ward Six Clinics on a computer: a patient’s letters, and who has read them"
        address="wardsix.example/letters"
        nav={['Letters', 'Visits', 'Who can read']}
        small="Signed in as a sample patient"
        title="Your letters"
        action="Print this one"
      >
        <Cols sizes="1fr 1.3fr">
          <Box>
            <Rows
              on={0}
              items={[
                ['Your blood test', 'Dr Sample', 'Today'],
                ['Next visit', 'Front desk', '4 March'],
                ['After your visit', 'Dr Sample', '2 February'],
              ]}
            />
          </Box>
          <Box title="Your blood test">
            <Big value="Normal" text="Nothing to do until spring" />
            <Rows
              items={[
                ['Read by you', 'On this computer', '09:14'],
                ['Written by Dr Sample', 'At the clinic', '08:30'],
              ]}
            />
          </Box>
        </Cols>
      </Desk>
    ),
    app: (
      <App title="Is it you?" small="Before we open it" action="Open my letter">
        <Fields
          items={[
            ['Code we sent you', '4 8 1 ·'],
            ['Date of birth', 'Not needed'],
          ]}
        />
        <Tip icon={Lock}>The link alone opens nothing.</Tip>
      </App>
    ),
  },
  checkout: {
    title: 'The new checkout',
    text: 'The total is worked out once, in one place. Press the button as fast as you like.',
    web: (
      <Desk
        name="Moss & Pine"
        label="The Moss and Pine checkout on a computer: three things, one discount, one total"
        address="mossandpine.example/checkout"
        top
        nav={['Candles', 'Soap', 'Basket']}
        on={2}
        small="Three things"
        title="Your basket"
        action="Pay €37.80"
      >
        <Cols sizes="1.5fr 1fr">
          <Box>
            <Rows
              items={[
                ['Cedar candle', 'Large', '€24.00'],
                ['Oat soap', 'Two bars', '€12.00'],
                ['Matches', 'One box', '€6.00'],
              ]}
            />
          </Box>
          <Box title="One total">
            <Rows
              on={2}
              items={[
                ['Before', '', '€42.00'],
                ['HELLO10', 'Used once', '−€4.20'],
                ['To pay', '', '€37.80'],
              ]}
            />
          </Box>
        </Cols>
      </Desk>
    ),
    app: (
      <App title="€37.80" small="Three things" action="Pay now">
        <Chips items={['Card', 'Bank', 'Gift card']} />
        <Rows
          items={[
            ['Cedar candle', 'Large', '€24.00'],
            ['Oat soap', 'Two bars', '€12.00'],
            ['HELLO10', 'Already used', '−€4.20'],
          ]}
        />
      </App>
    ),
  },
};
