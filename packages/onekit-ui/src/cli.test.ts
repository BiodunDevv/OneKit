import { describe, expect, test } from 'vitest';
import { banner } from './cli-banner.ts';
import { addArgs, installer, managerFrom, parse, similar, webConfig } from './cli-core.ts';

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
  expect(addArgs('https://oneekit.vercel.app', options)).toEqual([
    ['add', 'https://oneekit.vercel.app/r/button.json', '--dry-run'],
    ['add', 'https://oneekit.vercel.app/r/look/clay-cobalt.json', '--dry-run'],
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

describe('banner', () => {
  test('welcomes with big letters where there is room', () => {
    const text = banner('1.0.0', 80, false);
    expect(text).toContain('Welcome to OneKit UI v1.0.0');
    expect(text).toContain('██████╗');
    expect(Math.max(...text.split('\n').map((line) => line.length))).toBeLessThanOrEqual(66);
  });

  test('stays small in a narrow window, and plain without colour', () => {
    const text = banner('1.0.0', 40, false);
    expect(text).not.toContain('██');
    expect(text).not.toContain('\u001b[');
  });
});
