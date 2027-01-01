#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync, lstatSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { guide, place } from './cli-ai.ts';
import { banner, fullColour, ink } from './cli-banner.ts';
import {
  addArgs,
  contents,
  type Item,
  installer,
  itemUrl,
  managerFrom,
  type Options,
  type Part,
  parse,
  runner,
  similar,
  site,
  tree,
  webConfig,
} from './cli-core.ts';
import { failure, help, listing, report, sentence } from './cli-text.ts';
import {
  forget,
  hash,
  load,
  type Result,
  record,
  refresh,
  snapshot,
  undo,
  undoable,
} from './cli-track.ts';

const base = new URL(process.env.ONEKIT_REGISTRY ?? site).origin;
const manager = managerFrom(process.env.npm_config_user_agent);
const runs = runner[manager];

const inkFor = (stream: { isTTY?: boolean }) =>
  ink(Boolean(stream.isTTY) && !process.env.NO_COLOR, fullColour(process.env));
const paint = inkFor(process.stdout);
const columns = process.stdout.columns ?? 80;
const say = (text = '') => console.log(text ? `  ${text}` : '');
// Marks sit at the edge, as the installer's do, so all the text lines up.
const mark = (sign: string, text: string) => console.log(`${sign} ${text}`);
const step = (text: string) => mark(paint.amber('›'), text);
const done = (text: string) => mark(paint.green('✔'), paint.bold(text));

function version(): string {
  return JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
}

function welcome(): void {
  console.log(banner(version(), columns, paint));
}

async function catalogue(): Promise<Item[]> {
  const response = await fetch(`${base}/r/registry.json`).catch(() => undefined);
  if (!response?.ok) {
    throw new Error(`Could not reach ${base}.\nCheck your connection, then run this again.`);
  }
  const { items } = (await response.json()) as { items: Item[] };
  return items;
}

class Stopped extends Error {}

/** Copies one item. `what` names it if that does not work. `quiet` shows the output only then. */
function run(folder: string, args: string[], what: string, quiet = false): void {
  const [command, ...first] = installer(manager);
  // Lets the files be tidied up when someone presses Ctrl and C.
  const wait = () => {};
  process.on('SIGINT', wait);
  const result = spawnSync(command, [...first, ...args], {
    cwd: folder,
    stdio: quiet ? 'pipe' : 'inherit',
    encoding: 'utf8',
    // Keeps npm's own notices out of the way.
    env: { ...process.env, npm_config_loglevel: 'warn' },
    // Windows starts these tools through a script file, which needs a shell.
    shell: process.platform === 'win32',
  });
  process.off('SIGINT', wait);
  if (result.error) throw new Error(`Could not start ${command}: ${result.error.message}`);
  // Stopped by the person at the keyboard, who knows.
  if (result.signal || result.status === 130) throw new Stopped();
  if (result.status !== 0) {
    if (quiet) console.log(`${result.stdout}${result.stderr}`);
    throw new Error(`${what} was not ${quiet ? 'updated' : 'added'}.\nThe message above says why.`);
  }
}

const fetched = new Map<string, Promise<Part>>();

/** One item as the website has it now. */
function part(name: string): Promise<Part> {
  const known = fetched.get(name);
  if (known) return known;
  const asked = fetch(itemUrl(base, name))
    .catch(() => undefined)
    .then((response) => {
      if (!response?.ok)
        throw new Error(`Could not read "${name}" from ${base}.\nTry again in a moment.`);
      return response.json() as Promise<Part>;
    });
  fetched.set(name, asked);
  return asked;
}

/** The version of an item and of everything it brings. */
async function versionsOf(name: string): Promise<Record<string, string>> {
  const parts = await tree(name, part);
  return Object.fromEntries([...parts].map(([key, value]) => [key, hash(contents(value))]));
}

/** Stops with a suggestion when a name is not one of OneKit's. */
async function check(names: string[], items: Item[]): Promise<void> {
  const known = new Set(items.map((item) => item.name));
  for (const name of names) {
    if (known.has(name)) continue;
    // The website sends an old name on to the new one.
    const moved = await part(name).catch(() => undefined);
    if (moved && known.has(moved.name))
      throw new Error(`"${name}" is now called "${moved.name}".\nUse that name instead.`);
    const near = similar(name, items);
    throw new Error(
      `There is nothing called "${name}".\n${
        near.length ? `Did you mean ${near.join(', ')}?` : 'See every name: npx onekit-ui list'
      }`,
    );
  }
}

async function add(folder: string, options: Options): Promise<void> {
  const items = await catalogue();
  const known = new Map(items.map((item) => [item.name, item]));
  await check(options.names, items);
  const config = join(folder, 'components.json');
  if (existsSync(config) && /"style"\s*:\s*"base-/.test(readFileSync(config, 'utf8'))) {
    mark(paint.amber('!'), `OneKit is made for the "new-york" style in components.json.\n`);
  }
  const titles = options.names.map((name) => known.get(name)?.title ?? name);
  if (options.look) titles.push(`The ${options.look} look`);
  // A new project is set up on the way, so one command is enough.
  const fresh =
    !existsSync(config) && existsSync(join(folder, 'package.json')) && !isNative(folder);
  const work = async () => {
    if (fresh && !options.dryRun) configure(folder);
    for (const [index, args] of addArgs(base, options).entries()) {
      const title = titles[index] ?? '';
      const name = options.names[index];
      const about = known.get(name ?? '')?.description;
      const count = titles.length > 1 ? paint.dim(` ${index + 1} of ${titles.length}`) : '';
      step(`${paint.bold(title)}${count}`);
      if (about) say(`${paint.dim(about)}`);
      say();
      if (options.dryRun || !name) run(folder, args, title);
      else {
        const versions = await versionsOf(name);
        const before = snapshot(folder);
        run(folder, args, title);
        record(folder, name, versions, before, snapshot(folder));
      }
      say();
    }
  };
  if (options.dryRun) await work();
  else await undoable(folder, `add ${options.names.join(' ')}`, work);
  if (options.dryRun) {
    done('Nothing was changed.');
    say(`${paint.dim('Run it again without --dry-run to add the files.')}\n`);
    return;
  }
  done(`Added ${sentence(titles)}.`);
  say('The code is in your project. Change anything you like.');
  say(`${paint.dim('Changed your mind?')} ${paint.amber(`${runs} onekit-ui undo`)}\n`);
  say(`${paint.dim(`Docs: ${base}/docs`)}\n`);
}

function isNative(folder: string): boolean {
  const file = join(folder, 'package.json');
  if (!existsSync(file)) return false;
  const { dependencies = {} } = JSON.parse(readFileSync(file, 'utf8'));
  return 'expo' in dependencies || 'react-native' in dependencies;
}

/** Writes components.json, or adds the OneKit address to the one there is. */
function configure(folder: string): void {
  const file = join(folder, 'components.json');
  const config = existsSync(file)
    ? JSON.parse(readFileSync(file, 'utf8'))
    : webConfig(
        (path) => existsSync(join(folder, path)),
        (path) => readFileSync(join(folder, path), 'utf8'),
      );
  config.registries = { ...config.registries, '@onekit': `${base}/r/{name}.json` };
  writeFileSync(file, `${JSON.stringify(config, null, 2)}\n`);
}

async function init(folder: string, options: Options): Promise<void> {
  if (!existsSync(join(folder, 'package.json'))) {
    throw new Error(
      'There is no package.json here.\nRun this inside your project, or name its folder with --cwd.',
    );
  }
  const native = isNative(folder);
  const configured = existsSync(join(folder, 'components.json'));
  if (native && !configured) {
    throw new Error(
      `This React Native project is not set up yet.\nFollow these steps first: ${base}/docs/native/setup`,
    );
  }
  const theme = native ? 'native-theme' : 'theme';
  if (options.dryRun) {
    step(paint.bold('This would'));
    if (!configured) say('- create components.json');
    say('- save the OneKit address in components.json');
    say(`- add the OneKit theme${native ? ' for React Native' : ''}\n`);
    done('Nothing was changed.');
    say();
    return;
  }
  step(paint.bold('Setting up your project'));
  say(`${paint.dim('Saves the OneKit address in components.json and adds the theme.')}\n`);
  await undoable(folder, 'init', async () => {
    configure(folder);
    const versions = await versionsOf(theme);
    const before = snapshot(folder);
    for (const args of addArgs(base, { ...options, names: [theme] }))
      run(folder, args, 'The theme');
    record(folder, theme, versions, before, snapshot(folder));
  });
  say();
  done('OneKit is ready.\n');
  say('Add your first component:');
  say(`${paint.amber(`${runs} onekit-ui add ${native ? 'native-button' : 'button'}`)}\n`);
  say('Using a coding assistant? Teach it OneKit:');
  say(`${paint.amber(`${runs} onekit-ui ai`)}\n`);
}

const stem = (path: string) => basename(path).replace(/\.[^.]+$/, '');

/** Components here that look like OneKit's, for projects older than the update command. */
function guesses(folder: string, items: Item[]): string[] {
  const names = new Set(
    items.filter(({ type }) => type !== 'registry:lib').map((item) => item.name),
  );
  return [...snapshot(folder).keys()]
    .filter((path) => /(^|\/)components\//.test(path))
    .map(stem)
    .filter((name) => names.has(name));
}

async function update(folder: string, options: Options): Promise<void> {
  if (!existsSync(join(folder, 'components.json'))) {
    throw new Error('OneKit is not set up here.\nRun this first: npx onekit-ui init');
  }
  const items = await catalogue();
  await check(options.names, items);
  const titles = new Map(items.map((item) => [item.name, item.title ?? item.name]));
  const { items: added } = load(folder);
  const names = options.names.length ? options.names : Object.keys(added);
  if (!names.length) {
    const near = guesses(folder, items);
    throw new Error(
      near.length
        ? `These were added before OneKit kept track of versions.\nName them once, and later you will not have to:\nnpx onekit-ui update ${near.join(' ')}`
        : 'Nothing from OneKit has been added here yet.\nFor example: npx onekit-ui add button',
    );
  }

  const here = snapshot(folder);
  const due: string[] = [];
  const gone: string[] = [];
  for (const name of names) {
    const asked = options.names.includes(name);
    if (!titles.has(name)) {
      const moved = await part(name).catch(() => undefined);
      say(
        paint.dim(
          moved && titles.has(moved.name)
            ? `${name} is now called ${moved.name}. Your copy still works.`
            : `${name} is no longer in OneKit. Your copy still works.`,
        ),
      );
      continue;
    }
    // Deleted by hand, so it should stay deleted.
    const own = new Set((await part(name)).files?.map(({ path }) => stem(path)));
    const mine = added[name]?.files.filter((path) => own.has(stem(path))) ?? [];
    if (!asked && mine.length && !mine.some((path) => here.has(path))) {
      gone.push(name);
      continue;
    }
    const { versions } = load(folder);
    const latest = Object.entries(await versionsOf(name));
    const behind = latest.some(([key, version]) => versions[key] !== version);
    if (behind || (asked && (options.overwrite || !added[name]))) due.push(name);
  }

  if (options.dryRun) {
    if (due.length) {
      step(paint.bold('Newer versions'));
      for (const name of due) say(`- ${titles.get(name)}`);
      say();
      done('Nothing was changed.');
      say(`${paint.dim('Run it again without --dry-run to update.')}\n`);
    } else {
      done('Everything is up to date.');
      say();
    }
    return;
  }

  const all: Result[] = [];
  let count = 0;
  await undoable(folder, `update ${options.names.join(' ')}`.trim(), async () => {
    for (const name of gone) forget(folder, name);
    for (const [index, name] of due.entries()) {
      // One before this may have brought it up to date already.
      const { versions } = load(folder);
      const latest = await versionsOf(name);
      const behind = Object.entries(latest).some(([key, value]) => versions[key] !== value);
      if (!behind && !options.names.includes(name)) continue;
      const title = titles.get(name) ?? name;
      step(
        `${paint.bold(title)}${due.length > 1 ? paint.dim(` ${index + 1} of ${due.length}`) : ''}`,
      );
      const [args = []] = addArgs(base, { ...options, names: [name], look: undefined });
      const flags = ['--yes', '--overwrite'].filter((flag) => !args.includes(flag));
      const results = refresh(folder, name, latest, options.overwrite, () =>
        run(folder, [...args, ...flags], title, true),
      );
      count += 1;
      all.push(...results);
      console.log(results.length ? report(results, paint) : `  ${paint.dim('No files to change')}`);
      say();
    }
  });
  if (!count) {
    done('Everything is up to date.');
    say();
    return;
  }
  const held = all.filter(({ outcome }) => outcome === 'kept');
  if (held.length) {
    mark(
      paint.amber('!'),
      paint.bold(`${held.length === 1 ? 'One file needs' : `${held.length} files need`} a look.`),
    );
    say('Your version was kept. The new one is here to compare:');
    for (const { copy } of held) say(`- ${copy}`);
    say('Copy across what you want, or take the new version whole:');
    say(`${paint.amber(`${runs} onekit-ui update <name> --overwrite`)}\n`);
  } else {
    done('OneKit is up to date.');
  }
  say(`${paint.dim('Not what you wanted?')} ${paint.amber(`${runs} onekit-ui undo`)}\n`);
}

function goBack(folder: string, options: Options): void {
  const { label, removed, restored, packages } = undo(folder, options);
  const files = [
    ...removed.map((path) => `    ${paint.dim('Remove')}    ${path}`),
    ...restored.map((path) => `    ${paint.dim('Put back')}  ${path}`),
  ];
  if (options.dryRun) {
    step(paint.bold(`This would undo "${label}"`));
    console.log(`${files.join('\n')}\n`);
    done('Nothing was changed.');
    say();
    return;
  }
  step(paint.bold(`Undoing "${label}"`));
  console.log(`${files.join('\n')}\n`);
  done('Done.');
  if (packages)
    say(`To remove the packages it added too, run: ${paint.amber(`${manager} install`)}`);
  say();
}

async function assist(folder: string, options: Options): Promise<void> {
  if (!existsSync(join(folder, 'package.json'))) {
    throw new Error(
      'There is no package.json here.\nRun this inside your project, or name its folder with --cwd.',
    );
  }
  const config = join(folder, 'components.json');
  const aliases = existsSync(config) ? JSON.parse(readFileSync(config, 'utf8')).aliases : undefined;
  const text = guide(base, {
    run: runs,
    ui: aliases?.ui ?? `${aliases?.components ?? '@/components'}/ui`,
    native: isNative(folder),
  });
  // Most assistants read AGENTS.md. Claude reads CLAUDE.md instead when there is one.
  const claude = join(folder, 'CLAUDE.md');
  const apart =
    existsSync(claude) &&
    !lstatSync(claude).isSymbolicLink() &&
    !readFileSync(claude, 'utf8').includes('@AGENTS.md');
  const targets = ['AGENTS.md', ...(apart ? ['CLAUDE.md'] : [])].map((name) => {
    const file = join(folder, name);
    const now = existsSync(file) ? readFileSync(file, 'utf8') : '';
    return { name, file, now, next: place(now, text) };
  });
  const stale = targets.filter(({ now, next }) => now !== next);
  if (options.dryRun) {
    for (const { name, now } of stale) step(`Would ${now ? 'add to' : 'create'} ${name}`);
    done('Nothing was changed.');
    say();
    return;
  }
  await undoable(folder, 'ai', () => {
    for (const { file, next } of stale) writeFileSync(file, next);
  });
  if (!stale.length) {
    done('Your assistant already has the latest instructions.');
    say();
    return;
  }
  done(`Your coding assistant now knows OneKit.`);
  say(`The instructions are in ${sentence(stale.map(({ name }) => name))}.`);
  say(`Now you can ask for things such as: "Build a settings page with OneKit."\n`);
}

async function list(word = ''): Promise<void> {
  const items = await catalogue();
  const found = items.filter((item) => item.name.includes(word));
  if (!found.length) {
    const near = similar(word, items);
    throw new Error(
      `Nothing matches "${word}".\n${
        near.length ? `Did you mean ${near.join(', ')}?` : 'See every name: npx onekit-ui list'
      }`,
    );
  }
  // Bare names when piped, so other tools can read them.
  if (process.stdout.isTTY) console.log(listing(found, columns, paint));
  else for (const item of found) console.log(item.name);
}

async function main(): Promise<void> {
  const options = parse(process.argv.slice(2));
  const folder = resolve(options.cwd ?? '.');
  if (!existsSync(folder))
    throw new Error(`There is no folder at ${folder}.\nCheck the path after --cwd.`);

  if (options.command === 'version') {
    console.log(version());
    return;
  }
  if (options.command !== 'list') welcome();

  if (options.command === 'add') await add(folder, options);
  else if (options.command === 'init') await init(folder, options);
  else if (options.command === 'update') await update(folder, options);
  else if (options.command === 'undo') goBack(folder, options);
  else if (options.command === 'ai') await assist(folder, options);
  else if (options.command === 'list') await list(options.names[0]);
  else console.log(help(base, paint));
}

main().catch((error: Error) => {
  if (error instanceof Stopped) process.exit(130);
  console.error(failure(error.message, inkFor(process.stderr)));
  process.exit(1);
});
