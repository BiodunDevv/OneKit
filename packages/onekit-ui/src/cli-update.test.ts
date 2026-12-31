import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { guide, place } from './cli-ai.ts';
import { contents, parse, tree } from './cli-core.ts';
import { merge, settle, settleStyles } from './cli-merge.ts';
import { load, record, refresh, snapshot, undo, undoable } from './cli-track.ts';

const base = 'one\ntwo\nthree\nfour\nfive\nsix\n';

describe('merge', () => {
  test('keeps changes made in different places', () => {
    const ours = base.replace('two', 'TWO');
    const theirs = base.replace('five', 'FIVE\nand a half');
    expect(merge(base, ours, theirs)).toBe('one\nTWO\nthree\nfour\nFIVE\nand a half\nsix\n');
  });

  test('keeps lines added and removed on both sides', () => {
    expect(merge(base, `zero\n${base}`, base.replace('four\n', ''))).toBe(
      'zero\none\ntwo\nthree\nfive\nsix\n',
    );
  });

  test('takes a change both sides made once', () => {
    const same = base.replace('two', 'TWO');
    expect(merge(base, same, same)).toBe(same);
  });

  test('gives up when the same line changed in two ways', () => {
    expect(merge(base, base.replace('two', 'a'), base.replace('two', 'b'))).toBeUndefined();
    expect(merge(base, `${base}mine\n`, `${base}yours\n`)).toBeUndefined();
  });

  test('never loses a line, whatever changed', () => {
    let seed = 7;
    const random = (below: number) => {
      seed = (seed * 16807) % 2147483647;
      return seed % below;
    };
    const from = Array.from({ length: 40 }, (_, i) => `line ${i % 9}`);
    const edit = (tag: string) =>
      from.flatMap((line, i) => {
        const pick = random(12);
        if (pick === 0) return [];
        if (pick === 1) return [line, `${tag} ${i}`];
        return pick === 2 ? [`${tag} ${i}`] : [line];
      });
    let clean = 0;
    for (let turn = 0; turn < 300; turn += 1) {
      const ours = edit('mine');
      const theirs = edit('theirs');
      const both = merge(from.join('\n'), ours.join('\n'), theirs.join('\n'))?.split('\n');
      if (!both) continue;
      clean += 1;
      for (const line of [...ours, ...theirs])
        if (/^(mine|theirs)/.test(line)) expect(both).toContain(line);
    }
    expect(clean).toBeGreaterThan(0);
  });
});

describe('settle', () => {
  test('replaces a file nobody touched, and leaves one with nothing new', () => {
    expect(settle(base, base, 'next')).toEqual({ outcome: 'updated', text: 'next' });
    expect(settle(base, 'mine', base)).toEqual({ outcome: 'same', text: 'mine' });
    expect(settle(undefined, undefined, 'next')).toEqual({ outcome: 'new', text: 'next' });
  });

  test('keeps a file it knows nothing about', () => {
    expect(settle(undefined, 'mine', 'next')).toEqual({ outcome: 'kept', text: 'mine' });
  });

  test('keeps Windows line endings', () => {
    const ours = base.replace('two', 'TWO').replaceAll('\n', '\r\n');
    const { outcome, text } = settle(base, ours, base.replace('five', 'FIVE'));
    expect(outcome).toBe('merged');
    expect(text.replaceAll('\r\n', '')).not.toContain('\n');
  });

  test('lets a stylesheet gain lines but not lose any', () => {
    const css = ':root {\n  --primary: red;\n}\n';
    expect(settleStyles(css, css.replace('}', '  --new: blue;\n}')).outcome).toBe('updated');
    expect(settleStyles(css, css.replace('red', 'blue'))).toEqual({ outcome: 'kept', text: css });
  });
});

describe('in a project', () => {
  let folder = '';
  const file = 'components/ui/button.tsx';
  const at = (path: string) => join(folder, path);
  const read = (path: string) => readFileSync(at(path), 'utf8');
  const put = (path: string, text: string) => {
    mkdirSync(dirname(at(path)), { recursive: true });
    writeFileSync(at(path), text);
  };
  const add = () =>
    undoable(folder, 'add button', () => {
      const before = snapshot(folder);
      put(file, base);
      put('package.json', '{"dependencies":{"motion":"1"}}');
      record(folder, 'button', { button: 'v1' }, before, snapshot(folder));
    });
  const newer = base.replace('five', 'FIVE');

  beforeEach(() => {
    folder = mkdtempSync(join(tmpdir(), 'onekit-'));
    put('package.json', '{}');
    put('app/page.tsx', 'mine');
  });
  afterEach(() => rmSync(folder, { recursive: true, force: true }));

  test('remembers what an item brought', async () => {
    await add();
    expect(load(folder)).toEqual({
      items: { button: { files: [file] } },
      versions: { button: 'v1' },
    });
  });

  test('updates around an edit, then undoes only the update', async () => {
    await add();
    put(file, base.replace('two', 'TWO'));
    await undoable(folder, 'update', () => {
      const results = refresh(folder, 'button', { button: 'v2' }, false, () => put(file, newer));
      expect(results).toEqual([{ path: file, outcome: 'merged' }]);
    });
    expect(read(file)).toBe(newer.replace('two', 'TWO'));
    expect(load(folder).versions.button).toBe('v2');
    undo(folder, { overwrite: false, dryRun: false });
    expect(read(file)).toBe(base.replace('two', 'TWO'));
    expect(load(folder).versions.button).toBe('v1');
  });

  test('keeps the edited file on a clash, saves the new one, and does not ask twice', async () => {
    await add();
    const mine = base.replace('five', 'mine');
    put(file, mine);
    const [result] = refresh(folder, 'button', {}, false, () => put(file, newer));
    expect(result?.outcome).toBe('kept');
    expect(read(file)).toBe(mine);
    expect(read(result?.copy ?? '')).toBe(newer);
    expect(refresh(folder, 'button', {}, false, () => put(file, newer))).toEqual([]);
    expect(read(file)).toBe(mine);
    refresh(folder, 'button', {}, true, () => put(file, newer));
    expect(read(file)).toBe(newer);
  });

  test('changes nothing when an update fails half way', async () => {
    await add();
    expect(() =>
      refresh(folder, 'button', { button: 'v2' }, false, () => {
        put(file, 'half');
        put('lib/new.ts', 'half');
        throw new Error('no connection');
      }),
    ).toThrow('no connection');
    expect(read(file)).toBe(base);
    expect(existsSync(at('lib/new.ts'))).toBe(false);
    expect(load(folder).versions.button).toBe('v1');
  });

  test('undoes an add completely, and leaves other files alone', async () => {
    await add();
    put('app/page.tsx', 'edited since');
    const { removed, packages } = undo(folder, { overwrite: false, dryRun: false });
    expect(removed).toEqual([file]);
    expect(packages).toBe(true);
    expect(existsSync(at(file))).toBe(false);
    expect(read('package.json')).toBe('{}');
    expect(read('app/page.tsx')).toBe('edited since');
    expect(() => undo(folder, { overwrite: false, dryRun: false })).toThrow('nothing to undo');
  });

  test('will not undo over newer edits unless told to', async () => {
    await add();
    put(file, 'edited since');
    expect(() => undo(folder, { overwrite: false, dryRun: false })).toThrow(file);
    expect(read(file)).toBe('edited since');
    undo(folder, { overwrite: true, dryRun: false });
    expect(existsSync(at(file))).toBe(false);
  });

  test('only looks when asked to', async () => {
    await add();
    undo(folder, { overwrite: false, dryRun: true });
    expect(read(file)).toBe(base);
  });

  test('can undo a command that stopped half way', async () => {
    await expect(
      undoable(folder, 'add', () => {
        put(file, 'half');
        throw new Error('stopped');
      }),
    ).rejects.toThrow('stopped');
    undo(folder, { overwrite: false, dryRun: false });
    expect(existsSync(at(file))).toBe(false);
  });

  test('says what to do with a damaged record', () => {
    put('.onekit/installed.json', '{');
    expect(() => load(folder)).toThrow('cannot be read');
  });

  test('follows shared packages in a workspace', () => {
    put('package.json', '{"workspaces":["apps/*","packages/*"]}');
    put('apps/web/components.json', '{}');
    put('packages/ui/components.json', '{}');
    put('packages/ui/src/button.tsx', 'shared');
    const files = snapshot(at('apps/web'));
    expect(files.get('../../packages/ui/src/button.tsx')).toBe('shared');
    expect(files.has('../../app/page.tsx')).toBe(false);
  });
});

describe('versions', () => {
  const parts = {
    button: { name: 'button', title: 'Button', registryDependencies: ['@onekit/utils', 'other'] },
    utils: { name: 'utils', registryDependencies: ['@onekit/button'] },
  };

  test('covers everything an item brings, once each', async () => {
    const found = await tree('button', async (name) => parts[name as keyof typeof parts]);
    expect([...found.keys()]).toEqual(['button', 'utils']);
  });

  test('does not count a new title as an update', () => {
    expect(contents({ ...parts.button, title: 'Push button' } as never)).toBe(
      contents(parts.button),
    );
  });
});

describe('the assistant guide', () => {
  const text = guide('https://onekitui.com', { run: 'pnpm dlx', ui: '~/ui', native: false });

  test('uses the project’s own commands and folders', () => {
    expect(text).toContain('pnpm dlx onekit-ui add button');
    expect(text).toContain('`~/ui/<file>`');
    expect(text).not.toContain('native-');
  });

  test('leaves the rest of a file alone, and replaces only its own part', () => {
    const mine = '# My rules\n\nBe kind.\n';
    const once = place(mine, 'old');
    const after = place(`${once}\nMore rules.\n`, text);
    expect(after.startsWith(mine)).toBe(true);
    expect(after).toContain('More rules.');
    expect(after).not.toContain('old\n');
    expect(place(after, text)).toBe(after);
  });

  test('stops when a mark is missing', () => {
    expect(() => place('<!-- onekit:start -->\nhalf', text)).toThrow('missing');
  });
});

test.each([[['undo', 'button']], [['ai', 'x']], [['init', 'button']]])('refuses %j', (args) => {
  expect(() => parse(args)).toThrow('does not take a name');
});
