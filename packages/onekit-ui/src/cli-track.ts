import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, posix, relative, resolve, sep } from 'node:path';
import { type Outcome, settle, settleStyles } from './cli-merge.ts';

/** Where OneKit remembers what it added. Everything but `undo` and `new` belongs in Git. */
const home = '.onekit';
const ledger = `${home}/installed.json`;

const code = /\.(tsx?|jsx?|mjs|css)$/;
const locks = ['package-lock.json', 'pnpm-lock.yaml', 'yarn.lock', 'bun.lock'];
const named = new Set(['package.json', 'components.json', 'AGENTS.md', 'CLAUDE.md', ...locks]);
const skipped = new Set(['node_modules', 'dist', 'build', 'out', 'coverage', 'ios', 'android']);
const texts = /^onekit.*\.txt$/;
const largest = 2_000_000;
const kept = 10;

export type Files = Map<string, string>;

/** Every version is a short code of one registry item's contents. */
export type State = {
  items: Record<string, { files: string[] }>;
  versions: Record<string, string>;
};

export const hash = (text: string): string =>
  createHash('sha256').update(text).digest('hex').slice(0, 16);

const slashes = (path: string) => (sep === '\\' ? path.replaceAll('\\', '/') : path);

/** This project, and any package beside it that components are shared from. */
function places(folder: string): string[] {
  let root = folder;
  for (let up = folder; ; ) {
    const file = join(up, 'package.json');
    if (
      existsSync(join(up, 'pnpm-workspace.yaml')) ||
      (existsSync(file) && /"workspaces"\s*:/.test(readFileSync(file, 'utf8')))
    ) {
      root = up;
      break;
    }
    const next = dirname(up);
    if (next === up) break;
    up = next;
  }
  if (root === folder) return [folder];
  const found = new Set([folder]);
  const look = (at: string, depth: number) => {
    if (existsSync(join(at, 'components.json'))) found.add(at);
    if (depth === 0) return;
    for (const entry of readdirSync(at, { withFileTypes: true })) {
      if (entry.isDirectory() && !entry.name.startsWith('.') && !skipped.has(entry.name))
        look(join(at, entry.name), depth - 1);
    }
  };
  look(root, 3);
  // A package inside another is read with it.
  return [...found].filter(
    (place) => ![...found].some((other) => other !== place && place.startsWith(other + sep)),
  );
}

/** Every file a command could change, by its path from the project's folder. */
export function snapshot(folder: string): Files {
  const files: Files = new Map();
  const read = (path: string) => {
    if (statSync(path).size > largest && !locks.some((lock) => path.endsWith(lock))) return;
    files.set(slashes(relative(folder, path)), readFileSync(path, 'utf8'));
  };
  const walk = (at: string, all: boolean) => {
    for (const entry of readdirSync(at, { withFileTypes: true })) {
      const path = join(at, entry.name);
      if (entry.isDirectory()) {
        if (all || (!entry.name.startsWith('.') && !skipped.has(entry.name))) walk(path, all);
      } else if (
        entry.isFile() &&
        (all || code.test(entry.name) || named.has(entry.name) || texts.test(entry.name))
      )
        read(path);
    }
  };
  for (const place of places(folder)) walk(place, false);
  if (existsSync(join(folder, home, 'base'))) walk(join(folder, home, 'base'), true);
  if (existsSync(join(folder, ledger))) read(join(folder, ledger));
  for (let up = dirname(folder); up !== dirname(up); up = dirname(up)) {
    for (const lock of locks) if (existsSync(join(up, lock))) read(join(up, lock));
    if (existsSync(join(up, '.git'))) break;
  }
  return files;
}

function write(folder: string, path: string, text: string | undefined): void {
  const file = resolve(folder, path);
  if (text === undefined) {
    rmSync(file, { force: true });
    return;
  }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}

/** Paths that differ between two moments. */
export function changed(before: Files, after: Files): string[] {
  return [...new Set([...before.keys(), ...after.keys()])]
    .filter((path) => before.get(path) !== after.get(path))
    .sort();
}

export function restore(folder: string, before: Files): void {
  for (const path of changed(before, snapshot(folder))) write(folder, path, before.get(path));
}

const owned = (path: string) => path.startsWith(`${home}/`);
const isCode = (path: string) =>
  !owned(path) && (code.test(path) || texts.test(posix.basename(path)));

// Paths may lead out of the folder, and a stored copy must not be compiled.
const copyOf = (part: string, path: string) =>
  `${home}/${part}/${path.replaceAll('../', '_up_/')}.txt`;

export function load(folder: string): State {
  const file = join(folder, ledger);
  if (!existsSync(file)) return { items: {}, versions: {} };
  try {
    const { items = {}, versions = {} } = JSON.parse(readFileSync(file, 'utf8'));
    return { items, versions };
  } catch {
    throw new Error(
      `${ledger} cannot be read.\nPut back an earlier copy from Git, or delete it to start again.`,
    );
  }
}

function save(folder: string, state: State): void {
  const sorted = <T>(record: Record<string, T>) =>
    Object.fromEntries(Object.entries(record).sort(([a], [b]) => (a < b ? -1 : 1)));
  const text = { items: sorted(state.items), versions: sorted(state.versions) };
  write(folder, ledger, `${JSON.stringify(text, null, 2)}\n`);
  write(folder, `${home}/.gitignore`, 'undo/\nnew/\n');
}

/** Remembers what one item brought, so a later update can tell your edits from its own. */
export function record(
  folder: string,
  name: string,
  versions: Record<string, string>,
  before: Files,
  after: Files,
): void {
  const state = load(folder);
  const files = changed(before, after).filter((path) => isCode(path) && after.has(path));
  for (const path of files)
    if (!path.endsWith('.css')) write(folder, copyOf('base', path), after.get(path));
  const known = state.items[name]?.files ?? [];
  state.items[name] = { files: [...new Set([...known, ...files])].sort() };
  Object.assign(state.versions, versions);
  save(folder, state);
}

export function forget(folder: string, name: string): void {
  const state = load(folder);
  delete state.items[name];
  save(folder, state);
}

export type Result = { path: string; outcome: Outcome; copy?: string };

/**
 * Runs `fetch`, which writes the newest files over the ones here, then puts the person's own
 * edits back into them. If it fails, every file is as it was.
 */
export function refresh(
  folder: string,
  name: string,
  versions: Record<string, string>,
  overwrite: boolean,
  fetch: () => void,
): Result[] {
  const before = snapshot(folder);
  try {
    fetch();
    const after = snapshot(folder);
    const results: Result[] = [];
    for (const path of changed(before, after)) {
      const theirs = after.get(path);
      if (!isCode(path) || theirs === undefined) continue;
      const ours = before.get(path);
      const styles = path.endsWith('.css');
      const settled = overwrite
        ? { outcome: ours === undefined ? ('new' as const) : ('updated' as const), text: theirs }
        : styles
          ? settleStyles(ours, theirs)
          : settle(before.get(copyOf('base', path)), ours, theirs);
      write(folder, path, settled.text);
      const result: Result = { path, outcome: settled.outcome };
      if (settled.outcome === 'kept') {
        result.copy = copyOf('new', path);
        write(folder, result.copy, theirs);
      }
      results.push(result);
    }
    record(folder, name, versions, before, after);
    return results.filter(({ outcome }) => outcome !== 'same');
  } catch (error) {
    restore(folder, before);
    throw error;
  }
}

type Entry = { label: string; files: { path: string; was: string | null; now: string | null }[] };

const entries = (folder: string) => {
  const at = join(folder, home, 'undo');
  return existsSync(at)
    ? readdirSync(at)
        .filter((file) => file.endsWith('.json'))
        .sort()
    : [];
};

/** Runs one command and keeps what it takes to undo it, even if it stops half way. */
export async function undoable(
  folder: string,
  label: string,
  work: () => void | Promise<void>,
): Promise<void> {
  const before = snapshot(folder);
  try {
    await work();
  } finally {
    const after = snapshot(folder);
    const files = changed(before, after).map((path) => {
      const now = after.get(path);
      return { path, was: before.get(path) ?? null, now: now === undefined ? null : hash(now) };
    });
    if (files.some(({ path }) => !owned(path))) {
      const entry: Entry = { label, files };
      write(folder, `${home}/.gitignore`, 'undo/\nnew/\n');
      write(folder, `${home}/undo/${Date.now()}.json`, JSON.stringify(entry));
      for (const old of entries(folder).slice(0, -kept))
        write(folder, `${home}/undo/${old}`, undefined);
    }
  }
}

export type Undone = { label: string; removed: string[]; restored: string[]; packages: boolean };

/** Puts back what the last command changed. */
export function undo(folder: string, options: { overwrite: boolean; dryRun: boolean }): Undone {
  const last = entries(folder).at(-1);
  if (!last) throw new Error('There is nothing to undo here.');
  const file = `${home}/undo/${last}`;
  const { label, files } = JSON.parse(readFileSync(join(folder, file), 'utf8')) as Entry;
  const mine = files.filter(({ path }) => !owned(path));
  const edited = mine.filter(({ path, now }) => {
    const at = resolve(folder, path);
    return (existsSync(at) ? hash(readFileSync(at, 'utf8')) : null) !== now;
  });
  if (edited.length && !options.overwrite) {
    throw new Error(
      [
        `You have changed ${edited.length === 1 ? 'a file' : 'files'} since "${label}".`,
        ...edited.map(({ path }) => `- ${path}`),
        'Nothing was undone. To lose those changes and undo anyway, add --overwrite.',
      ].join('\n'),
    );
  }
  if (!options.dryRun) {
    for (const { path, was } of files) write(folder, path, was ?? undefined);
    write(folder, file, undefined);
  }
  return {
    label,
    removed: mine.filter(({ was }) => was === null).map(({ path }) => path),
    restored: mine.filter(({ was }) => was !== null).map(({ path }) => path),
    packages: mine.some(({ path }) => posix.basename(path) === 'package.json'),
  };
}
