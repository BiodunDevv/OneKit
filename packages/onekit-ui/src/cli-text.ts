import type { Ink } from './cli-banner.ts';
import type { Item } from './cli-core.ts';
import type { Outcome } from './cli-merge.ts';
import type { Result } from './cli-track.ts';

/** One line for each entry, with the second part lined up. */
function table(rows: [string, string][], paint: Ink): string[] {
  const width = Math.max(...rows.map(([name]) => name.length));
  return rows.map(([name, about]) => `    ${name.padEnd(width)}   ${paint.dim(about)}`);
}

export function help(site: string, paint: Ink): string {
  return [
    `  ${paint.bold('Commands')}`,
    ...table(
      [
        ['init', 'Set up your project with OneKit'],
        ['add <name...>', 'Copy components into your project'],
        ['update [name...]', 'Bring newer versions, and keep your changes'],
        ['undo', 'Put back what the last command changed'],
        ['ai', 'Teach your coding assistant to use OneKit'],
        ['list [word]', 'Show what you can add'],
      ],
      paint,
    ),
    '',
    `  ${paint.bold('Options')}`,
    ...table(
      [
        ['-y, --yes', 'Do not ask before continuing'],
        ['-o, --overwrite', 'Replace files you already have'],
        ['    --dry-run', 'Show what would change, and change nothing'],
        ['    --look <name>', 'Add a page style and colour, such as clay-cobalt'],
        ['-c, --cwd <folder>', 'Work in another folder'],
        ['-h, --help', 'Show this help'],
        ['-v, --version', 'Show the version'],
      ],
      paint,
    ),
    '',
    `  ${paint.bold('Try')}`,
    `    ${paint.amber('npx onekit-ui add button')}`,
    '',
    `  ${paint.dim(`Docs: ${site}/docs`)}`,
    '',
  ].join('\n');
}

/** What went wrong, then what to do about it on the lines after. */
export function failure(message: string, paint: Ink): string {
  const [problem, ...advice] = message.split('\n');
  return [
    '',
    `${paint.red('✖')} ${paint.bold(problem ?? '')}`,
    ...advice.map((line) => `  ${line}`),
    '',
  ].join('\n');
}

const outcomes: Record<Exclude<Outcome, 'same'>, string> = {
  new: 'New file',
  updated: 'Updated',
  merged: 'Updated, with your changes kept',
  kept: 'Not updated. You changed the same lines',
};

/** What happened to each file, worst news last so it is read. */
export function report(results: Result[], paint: Ink): string {
  const order = ['new', 'updated', 'merged', 'kept'] as const;
  return order
    .flatMap((outcome) => {
      const found = results.filter((result) => result.outcome === outcome);
      if (!found.length) return [];
      return [
        `  ${outcome === 'kept' ? paint.amber(outcomes[outcome]) : paint.dim(outcomes[outcome])}`,
        ...found.map(({ path }) => `    ${path}`),
      ];
    })
    .join('\n');
}

const groups: [string, (item: Item) => boolean][] = [
  ['React Native', (item) => item.name.startsWith('native-')],
  ['Blocks', (item) => item.type === 'registry:block'],
  ['Themes and helpers', (item) => /^registry:(lib|theme|hook|style)$/.test(item.type ?? '')],
  ['Components', () => true],
];

const order = ['Components', 'Blocks', 'React Native', 'Themes and helpers'];

/** Names in as many columns as fit. */
function columnsOf(names: string[], room: number): string[] {
  const width = Math.max(...names.map((name) => name.length)) + 3;
  const across = Math.max(1, Math.floor((room - 4) / width));
  const down = Math.ceil(names.length / across);
  return Array.from({ length: down }, (_, row) =>
    `    ${names
      .filter((_, index) => index % down === row)
      .map((name) => name.padEnd(width))
      .join('')}`.trimEnd(),
  );
}

/** The list as a person reads it. A short one says what each item is. */
export function listing(items: Item[], columns: number, paint: Ink): string {
  const sorted = new Map<string, Item[]>();
  for (const item of items) {
    const group = groups.find(([, belongs]) => belongs(item))?.[0] ?? 'Components';
    sorted.set(group, [...(sorted.get(group) ?? []), item]);
  }
  const brief = items.length > 40;
  const width = Math.max(...items.map((item) => item.name.length));
  const room = columns - width - 7;
  const lines = [''];
  for (const group of order) {
    const found = sorted.get(group);
    if (!found) continue;
    lines.push(`  ${paint.bold(group)} ${paint.dim(String(found.length))}`);
    if (brief) {
      lines.push(
        ...columnsOf(
          found.map((item) => item.name),
          columns,
        ),
      );
    } else {
      for (const { name, description = '' } of found) {
        const about =
          description.length > room
            ? `${description.slice(0, Math.max(0, room - 1))}…`
            : description;
        lines.push(`    ${name.padEnd(width)}   ${room > 12 ? paint.dim(about) : ''}`.trimEnd());
      }
    }
    lines.push('');
  }
  lines.push(
    `  ${paint.dim('Add one with')} ${paint.amber(`npx onekit-ui add ${items[0]?.name}`)}`,
    ...(brief
      ? [`  ${paint.dim('Narrow the list with a word, such as: onekit-ui list chart')}`]
      : []),
    '',
  );
  return lines.join('\n');
}

/** Names as a sentence has them: "Button, Input and Switch". */
export function sentence(names: string[]): string {
  return names.length < 2
    ? (names[0] ?? '')
    : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
}
