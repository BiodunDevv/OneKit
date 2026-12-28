import { describe, expect, test } from 'vitest';
import { addArgs, installer, managerFrom, parse, similar } from './cli-core.ts';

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

test('builds the full addresses', () => {
  const options = parse(['add', 'button', '--look', 'clay-cobalt', '--dry-run']);
  expect(addArgs('https://oneekit.vercel.app', options)).toEqual([
    'add',
    'https://oneekit.vercel.app/r/button.json',
    'https://oneekit.vercel.app/r/look/clay-cobalt.json',
    '--dry-run',
  ]);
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
