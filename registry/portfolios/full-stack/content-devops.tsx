import { Rocket } from 'lucide-react';
import { layers, Showcase } from '../shared/showcase';
import { details } from './details-devops';
import { code, wall } from './shots-devops';
import type { FullStackContent } from './types';
import { words } from './words';

export const fullStackContent: FullStackContent = {
  name: 'Stellan Virta',
  role: 'DevOps engineer',
  headline: ['I keep software running,', 'so that you can sleep.'],
  intro:
    'I’m Stellan, a DevOps engineer in Tampere. I look after servers, releases and alerts for small teams. My best work is a night when nothing happens.',
  email: 'stellan@example.com',
  trip: {
    job: {
      icon: <Rocket />,
      id: 'Version 214',
      name: 'Faster seat plan',
      checks: ['All tests passed', 'Our own phones first', 'The way back is ready'],
      before: '213',
      after: '214',
      next: [
        ['web-2', 'Ticket shop', '213'],
        ['web-3', 'Ticket shop', '213'],
      ],
    },
    steps: [
      { at: 0, text: 'Milla lets version 214 out' },
      { at: 40, text: 'One machine gets it first' },
      { at: 90, text: 'It is asked if it is well' },
      { at: 120, text: 'The first visitors go through' },
      { at: 300, text: 'Ticket sales are still normal' },
    ],
    file: 'door/open.ts',
    lines: [
      'export async function open(version: Version) {',
      '  for (const share of [1, 10, 25, 100]) {',
      '    await route(version, { share });',
      '',
      '    const sales = await watch("tickets", "5m");',
      '    if (sales.now < sales.usual * 0.8) {',
      '      return back(version, sales);',
      '    }',
      '  }',
      '  await tell(version.author, "It is out.");',
      '}',
    ],
    lit: [[], [0, 1], [2], [4, 5], [9]],
  },
  wall,
  crafts: [
    {
      layer: 'front',
      title: 'Status pages that people can read',
      text: 'They say if you can buy a ticket, not how the processor feels. They fit on any screen, too.',
    },
    {
      layer: 'back',
      title: 'Servers that pick themselves up',
      text: 'When one falls over, it gets up and tries again, and I read about it in the morning. Push a few.',
    },
    {
      layer: 'mobile',
      title: 'Alerts for one open eye',
      text: 'Large letters, few words and the next step. Most of them wait until nine.',
    },
  ],
  projects: [
    {
      slug: 'quiet-night',
      detail: details['quiet-night'],
      name: 'Quiet Night',
      year: '2026',
      who: 'Lakeside Clinics',
      line: 'From eleven calls a night to almost none.',
      about:
        'Lakeside runs bookings for forty clinics. Four people took turns to be woken up. I rebuilt the alerts, so that the phone only rings when a patient would notice.',
      picture: (
        <Showcase tone="quiet" pieces={layers(details['quiet-night'], code['quiet-night'])} />
      ),
      built: [
        { layer: 'mobile', text: 'An alert that wakes one person and tells them what to do' },
        { layer: 'back', text: 'Checks that book a pretend appointment every minute' },
        { layer: 'front', text: 'A page with four questions instead of sixty graphs' },
      ],
      code: {
        title: 'Ask the question that a patient would ask',
        text: 'This check books a time with a doctor who does not exist, and then cancels it. If it works, the rest does not matter until morning.',
        file: 'checks/book.ts',
        lines: [
          'export const canBook = every("1m", async () => {',
          '  const time = await find("Dr Nobody");',
          '  const visit = await book(time);',
          '  await cancel(visit);',
          '',
          '  return { ok: true, wake: false };',
          '});',
        ],
      },
      story: [
        {
          title: 'I read every alert',
          text: [
            'I printed a month of them, 340 in all. We sat down with a pen and asked of each one: what did you do? For 311 of them, the answer was “nothing”.',
            'We deleted those the same afternoon. Two people were nervous. Nothing happened, which was the point.',
          ],
        },
        {
          title: 'Nine words',
          text: [
            'The ones that were left woke you with a sentence from a machine. It was true, and it was no help at all.',
            'Now each alert says what people cannot do, and what worked the last time. Oona wrote most of them, because she is the worst at waking up.',
          ],
        },
      ],
      after: 'The four of them still take turns. They have started to forget whose week it is.',
    },
    {
      slug: 'green-door',
      detail: details['green-door'],
      name: 'Green Door',
      year: '2025',
      who: 'Kulma Tickets',
      line: 'Six small releases a day, instead of one frightening Thursday.',
      about:
        'Kulma sells concert tickets. New software went out once a month, all at once, and often came back. I built a way to open the door slowly.',
      picture: <Showcase tone="tint" pieces={layers(details['green-door'], code['green-door'])} />,
      built: [
        { layer: 'back', text: 'Releases that reach 1, 10, 25 and then 100 visitors in a hundred' },
        { layer: 'front', text: 'One page where everybody sees how far the door is open' },
        { layer: 'mobile', text: 'A button on the phone that closes it' },
      ],
      code: {
        title: 'Going back is a normal thing to do',
        text: 'The last version stays warm for an hour. To go back is to point people at it again. There is nothing to build and nothing to download.',
        file: 'door/back.ts',
        lines: [
          'export async function back(from: Version) {',
          '  const last = await warm(from.before);',
          '  await route(last, { share: 100 });',
          '',
          '  await tell(from.author, "Closed. Have a look.");',
          '}',
        ],
      },
      story: [
        {
          title: 'The Thursday list',
          text: [
            'The release had a list with 46 steps and a person for each. Step 31 was “wait for Jukka”. Jukka had left.',
            'I did it by hand with them twice, and wrote a small program for each step that hurt. In the end the list had one line.',
          ],
        },
        {
          title: 'We broke it on purpose',
          text: [
            'Nobody believed in the button to go back. So we put a real mistake in, at eleven in the morning, with everyone watching.',
            'Ninety people saw it for forty seconds. Then somebody asked if we could do it again.',
          ],
        },
      ],
      after: 'They still have pizza on Thursdays. They eat it at lunch.',
    },
    {
      slug: 'small-bill',
      detail: details['small-bill'],
      name: 'Small Bill',
      year: '2024',
      who: 'Ruutu, school software',
      line: 'Servers that go home when the children do.',
      about:
        'Ruutu makes timetables for schools. Its servers ran all night, all weekend and all summer. I taught them the school bell.',
      picture: <Showcase tone="main" pieces={layers(details['small-bill'], code['small-bill'])} />,
      built: [
        {
          layer: 'back',
          text: 'Machines that wake before the first lesson and sleep after the last',
        },
        { layer: 'front', text: 'A bill that a founder can read' },
        { layer: 'mobile', text: 'A message when something costs more than it should' },
      ],
      code: {
        title: 'Never turn off what you do not understand',
        text: 'Old machines are stopped for two weeks before they are deleted. If somebody calls, they are back in two minutes.',
        file: 'infra/goodbye.ts',
        lines: [
          'export async function goodbye(machine: Machine) {',
          '  await stop(machine);',
          '  await tell(machine.owner ?? "everyone", {',
          '    what: machine.name,',
          '    until: in_("14d"),',
          '  });',
          '}',
        ],
      },
      story: [
        {
          title: 'The machine called do-not-delete',
          text: [
            'It cost twelve euros a month, and five people were afraid of it. One of them knew somebody who might know.',
            'It was printing the founder’s calendar, for a printer that had been sold. We turned it off together and had a cake.',
          ],
        },
        {
          title: 'The first bell',
          text: [
            'On the first Monday the machines woke up at eight, like the pupils. Nine hundred teachers were already there.',
            'Now they wake at ten to seven. I should have asked a teacher.',
          ],
        },
      ],
      after:
        'The founder opens the page on Mondays, with coffee. In July there is almost nothing on it.',
    },
  ],
  ship: [
    {
      id: 'listen',
      title: 'Listen to the phone',
      text: 'I take a week of your alerts. I get woken up, and I write down why.',
      lines: [
        '$ cat notes/week-one.md',
        '02:10 disk, was fine',
        '02:40 disk, still fine',
        '04:05 disk. Hello again.',
      ],
    },
    {
      id: 'map',
      title: 'Draw what is there',
      text: 'Every machine, who owns it and what happens without it. There is always one that nobody knows.',
      lines: ['$ machines --without-owner', 'test-old-2', 'do-not-delete', 'do-not-delete-2'],
    },
    {
      id: 'write',
      title: 'Write it down as code',
      text: 'So that it can be built again on a bad day, by someone who is not me.',
      lines: ['$ terraform plan', 'No changes.', 'What you wrote is', 'what you have.'],
    },
    {
      id: 'break',
      title: 'Break it together',
      text: 'In daylight, with everyone there. We turn something off and see who notices.',
      lines: [
        '$ stop web-2',
        'web-1 and web-3 carry on.',
        'Visitors who noticed: 0',
        '$ start web-2',
      ],
    },
    {
      id: 'leave',
      title: 'Leave quietly',
      text: 'I hand over the keys and the notes. For three months I am the second person to be woken.',
      lines: ['$ tail -f night.log', '', '', 'Good morning.'],
    },
  ],
  timing: [
    {
      name: 'The press',
      from: 0,
      long: 10,
      text: 'One button. It has the name of the person who wrote the change.',
    },
    {
      name: 'One machine',
      from: 10,
      long: 30,
      text: 'It gets the new version while the others keep working. Nobody is sent there yet.',
    },
    {
      name: 'Is it well?',
      from: 40,
      long: 50,
      text: 'It buys a ticket from itself. If that fails, the story ends here and nobody hears of it.',
    },
    {
      name: 'The first visitors',
      from: 90,
      long: 90,
      text: 'One in a hundred goes through the door. They do not know that they are brave.',
    },
    {
      name: 'Watching the sales',
      from: 120,
      long: 160,
      text: 'The longest part, and I like it that way. Most bad releases are found here.',
    },
    {
      name: 'Everyone',
      from: 270,
      long: 30,
      text: 'The door is fully open. The old version stays warm for an hour, in case.',
    },
  ],
  tools: [
    { name: 'Running things', items: ['Linux', 'Kubernetes', 'Docker', 'PostgreSQL', 'Nginx'] },
    { name: 'Building them', items: ['Terraform', 'Ansible', 'Go', 'Bash, carefully'] },
    { name: 'Letting code out', items: ['GitHub Actions', 'Argo CD', 'Feature flags'] },
    { name: 'Knowing early', items: ['Prometheus', 'Grafana', 'OpenTelemetry'] },
  ],
  about: {
    headline: 'I used to work in a harbour. It was the same job, with more rain.',
    story: [
      'I planned cranes. Ships arrive when they like, something is always broken, and nobody ashore is supposed to notice. I learned to love a boring day.',
      'Then a friend’s website fell over on its busiest night, and I drove there because I did not know what else to do. We fixed it by turning off the thing that checked if it was working.',
      'I work with teams that are too small for a person like me. I come for a few months, make things calmer, and try not to be needed.',
    ],
    photo: {
      src: 'photo-1714076493217-6ee69f1f0e54',
      about: 'Orange harbour cranes stand over a ship under a grey sky',
    },
    questions: [
      {
        id: 'small',
        question: 'We have two servers. Is that too small?',
        answer: 'No. Two is where most of my favourite problems live. You may not need more.',
      },
      {
        id: 'cloud',
        question: 'Do we have to move to the cloud?',
        answer:
          'Only if it solves something. I have also moved people out of it, and they were happy.',
      },
      {
        id: 'down',
        question: 'It is down right now. Can you help?',
        answer:
          'Write “down” in the subject. I look at those first. Do not turn anything off until I have answered.',
      },
      {
        id: 'team',
        question: 'Will our developers have to learn all this?',
        answer:
          'One button, and how to go back. The rest is written down, in case they are curious. They usually are.',
      },
      {
        id: 'promise',
        question: 'Can you promise that it never goes down?',
        answer:
          'No, and neither can anyone else. I can promise that it will be short, and that you will know why.',
      },
    ],
  },
  history: [
    {
      years: '2022 to now',
      role: 'DevOps engineer',
      place: 'Self-employed',
      about: 'Clinics, tickets and schools. Three teams a year.',
    },
    {
      years: '2018 to 2022',
      role: 'Site reliability engineer',
      place: 'Nordpay',
      about: 'Payments for a whole country. I learned to go back quickly.',
    },
    {
      years: '2012 to 2018',
      role: 'Harbour planner',
      place: 'Port of Rauma',
      about: 'Cranes, ships and a great deal of coffee.',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
  note: 'Stellan and these projects are made up. Put your own here.',
  words: {
    ...words,
    layers: { front: 'What people see', back: 'Servers', mobile: 'On the phone' },
    ticket: { from: 'From', to: 'To', you: 'You' },
    ask: 'What keeps waking you up?',
    askAbout: 'Tell me what runs, who looks after it and what broke last. A few lines are enough.',
    workTitle: ['Three teams', 'that sleep again.'],
    workAbout: 'Each of them called me after a bad night.',
    stack: 'How I work',
    stackTitle: ['Calm is', 'something you build.'],
    stackAbout:
      'What I do first, what I do it with, and what happens in the seconds after you press the button.',
    timing: ['One release,', 'in seconds.'],
    follow: 'Follow one release from a phone to the first visitors of Kulma Tickets',
    press: 'Let it out',
    queued: 'Waiting for signal. Nothing has changed',
    saved: 'It is out, and all is well',
    table: 'machines',
    customer: 'What a visitor sees',
    fixing: 'Version 213, as always',
    ready: 'It is out',
    readyAbout: 'The seat plan opens faster. Nobody noticed the change.',
    fixingAbout: 'Nothing flickers while the new one gets ready.',
    wall: ['Software that gets', 'little attention, happily.'],
    wallAbout: 'Alerts, doors, bills and a log full of nothing.',
    crafts: ['Three places', 'to look after.'],
    send: 'Push five over',
    sent: '{count} of 5 up again',
    order: 'server',
    notice: [
      'Disk is 91% full',
      'The ticket archive. It can wait until the morning.',
      'Remind me at nine',
    ],
    ship: ['How a team', 'gets its nights back.'],
    shipAbout: 'The same five steps for two machines or two hundred.',
    tools: ['What I', 'trust at 3 am.'],
    toolsAbout:
      'Old, well known tools. When they break, somebody has already written down how to fix them.',
    built: 'What I built',
    history: 'Where I have worked',
    questions: 'Before you write',
    end: ['And nothing', 'went wrong.'],
  },
};
