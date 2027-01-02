import { describe, expect, test } from 'vitest';
import { banner, fullColour, ink } from './cli-banner.ts';
import { addArgs, installer, managerFrom, parse, similar, today, webConfig } from './cli-core.ts';
import { failure, help, listing, sentence } from './cli-text.ts';

describe('parse', () => {
  test('reads names and options', () => {
    const options = parse(['add', 'button', 'switch', '--yes', '--look', 'clay-cobalt']);
    expect(options).toMatchObject({ command: 'add', names: ['button', 'switch'], yes: true });
    expect(options.look).toBe('clay-cobalt');
  });

  test('shows help with nothing to do', () => {
    expect(parse([]).command).toBe('help');
    expect(parse(['add', '--help']).command).toBe('help');
  });

  test.each([
    [['add']],
    [['remove', 'button']],
    [['add', 'button;rm']],
    [['add', 'https://example.com/x.json']],
    [['add', '../button']],
    [['add', 'button', '--look', 'a b']],
    [['add', 'button', '--cwd']],
    [['add', 'button', '--unknown']],
  ])('refuses %j', (args) => {
    expect(() => parse(args)).toThrow();
  });
});

test('adds one name at a time, with the full addresses', () => {
  const options = parse(['add', 'button', '--look', 'clay-cobalt', '--dry-run']);
  expect(addArgs('https://onekitui.com', options)).toEqual([
    ['add', 'https://onekitui.com/r/button.json', '--dry-run'],
    ['add', 'https://onekitui.com/r/look/clay-cobalt.json', '--dry-run'],
  ]);
});

describe('webConfig', () => {
  const project = (files: Record<string, string>) =>
    webConfig(
      (path) => path in files,
      (path) => files[path] ?? '',
    );
  const files = {
    'package.json': '{"dependencies":{"next":"16"}}',
    'tsconfig.json': '{"compilerOptions":{"paths":{"@/*":["./*"]}}}',
    'app/globals.css': '@import "tailwindcss";',
  };

  test('finds the stylesheet and the framework', () => {
    expect(project(files)).toMatchObject({
      style: 'new-york',
      rsc: true,
      tsx: true,
      tailwind: { css: 'app/globals.css' },
    });
  });

  test('says what is missing', () => {
    expect(() => project({ ...files, 'app/globals.css': '' })).toThrow('Tailwind');
    expect(() => project({ ...files, 'tsconfig.json': '{}' })).toThrow('@/*');
  });
});

test('follows the package manager that was used', () => {
  expect(managerFrom('pnpm/12.0.0 node/v24')).toBe('pnpm');
  expect(managerFrom('yarn/1.22.0 node/v24')).toBe('npm');
  expect(managerFrom('yarn/4.5.0 node/v24')).toBe('yarn');
  expect(managerFrom('bun/1.2.0')).toBe('bun');
  expect(managerFrom(undefined)).toBe('npm');
  expect(installer('pnpm')).toEqual(['pnpm', 'dlx', 'shadcn@latest']);
});

test('suggests close names', () => {
  expect(similar('date-pick', [{ name: 'date-picker' }, { name: 'switch' }])).toEqual([
    'date-picker',
  ]);
});

test('finds a name with a typing slip', () => {
  const items = ['button', 'button-group', 'switch', 'input'].map((name) => ({ name }));
  expect(similar('buton', items)[0]).toBe('button');
  expect(similar('swich', items)).toEqual(['switch']);
  expect(similar('zzzz', items)).toEqual([]);
});

describe('names that changed', () => {
  const items = [{ name: 'button' }, { name: 'dev-terminal-next' }];
  const ask = async (name: string) => {
    if (name === 'console-next') return { name: 'dev-terminal-next' };
    throw new Error('Not found');
  };

  test('follows an old name to the new one', async () => {
    expect(await today(['button', 'console-next'], items, ask)).toEqual([
      'button',
      'dev-terminal-next',
    ]);
  });

  test('stops at a name that was never used, with a suggestion', async () => {
    await expect(today(['buton'], items, ask)).rejects.toThrow('Did you mean button?');
  });
});

describe('what the command prints', () => {
  const plain = ink(false);
  const items = [
    { name: 'button', type: 'registry:ui', description: 'A pill button.' },
    { name: 'sign-in', type: 'registry:block', description: 'Email and password.' },
    { name: 'native-button', type: 'registry:component', description: 'Spring press.' },
    { name: 'utils', type: 'registry:lib', description: 'Joins class names.' },
  ];

  test('groups the list and says what each item is', () => {
    const text = listing(items, 80, plain);
    const places = ['Components 1', 'Blocks 1', 'React Native 1', 'Themes and helpers 1'].map(
      (group) => text.indexOf(group),
    );
    expect(places).toEqual([...places].sort((a, b) => a - b));
    expect(places[0]).toBeGreaterThan(0);
    expect(text).toContain('A pill button.');
  });

  test.each([40, 80, 120])('keeps a long list inside %i columns', (columns) => {
    const many = Array.from({ length: 90 }, (_, i) => ({ name: `component-${i}` }));
    for (const list of [items, many]) {
      const rows = listing(list, columns, plain).split('\n').slice(0, -4);
      expect(Math.max(...rows.map((row) => row.length))).toBeLessThanOrEqual(columns);
    }
    for (const { name } of many) expect(listing(many, columns, plain)).toContain(name);
  });

  test('says what went wrong, then what to do', () => {
    expect(failure('It broke.\nTry again.', plain)).toBe('\n✖ It broke.\n  Try again.\n');
  });

  test('has no colour codes without colour', () => {
    expect(help('https://onekitui.com', plain)).not.toContain('\u001b[');
  });

  test('writes names as a sentence', () => {
    expect(sentence(['Button'])).toBe('Button');
    expect(sentence(['Button', 'Input', 'Switch'])).toBe('Button, Input and Switch');
  });
});

test('uses the full colour range only where the terminal has it', () => {
  expect(fullColour({ COLORTERM: 'truecolor' })).toBe(true);
  expect(fullColour({ TERM: 'xterm-256color' })).toBe(false);
  expect(ink(true, false).shade('x', 0)).toContain('38;5;');
});

describe('banner', () => {
  test('welcomes with big letters where there is room', () => {
    const text = banner('1.0.0', 80, ink(false));
    expect(text).toContain('Welcome to OneKit UI v1.0.0');
    expect(text).toContain('██████╗');
    expect(Math.max(...text.split('\n').map((line) => line.length))).toBeLessThanOrEqual(66);
  });

  test('stays small in a narrow window, and plain without colour', () => {
    const text = banner('1.0.0', 40, ink(false));
    expect(text).not.toContain('██');
    expect(text).not.toContain('\u001b[');
  });
});
