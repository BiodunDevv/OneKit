#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { banner, fullColour, ink } from './cli-banner.ts';
import {
  addArgs,
  type Item,
  installer,
  managerFrom,
  type Options,
  parse,
  similar,
  site,
  webConfig,
} from './cli-core.ts';
import { failure, help, listing, sentence } from './cli-text.ts';

const base = new URL(process.env.ONEKIT_REGISTRY ?? site).origin;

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

/** Copies one item. `what` names it if that does not work. */
function run(folder: string, args: string[], what: string): void {
  const [command, ...first] = installer(managerFrom(process.env.npm_config_user_agent));
  const result = spawnSync(command, [...first, ...args], {
    cwd: folder,
    stdio: 'inherit',
    // Keeps npm's own notices out of the way.
    env: { ...process.env, npm_config_loglevel: 'warn' },
    // Windows starts these tools through a script file, which needs a shell.
    shell: process.platform === 'win32',
  });
  if (result.error) throw new Error(`Could not start ${command}: ${result.error.message}`);
  // Stopped by the person at the keyboard, who knows.
  if (result.signal) process.exit(130);
  if (result.status !== 0) {
    throw new Error(`${what} was not added.\nThe message above says why.`);
  }
}

async function add(folder: string, options: Options): Promise<void> {
  const items = await catalogue();
  const known = new Map(items.map((item) => [item.name, item]));
  for (const name of options.names) {
    if (known.has(name)) continue;
    const near = similar(name, items);
    throw new Error(
      `There is nothing called "${name}".\n${
        near.length ? `Did you mean ${near.join(', ')}?` : 'See every name: npx onekit-ui list'
      }`,
    );
  }
  const config = join(folder, 'components.json');
  if (existsSync(config) && /"style"\s*:\s*"base-/.test(readFileSync(config, 'utf8'))) {
    mark(paint.amber('!'), `OneKit is made for the "new-york" style in components.json.\n`);
  }
  const titles = options.names.map((name) => known.get(name)?.title ?? name);
  if (options.look) titles.push(`The ${options.look} look`);
  addArgs(base, options).forEach((args, index) => {
    const title = titles[index] ?? '';
    const about = known.get(options.names[index] ?? '')?.description;
    const count = titles.length > 1 ? paint.dim(` ${index + 1} of ${titles.length}`) : '';
    step(`${paint.bold(title)}${count}`);
    if (about) say(`${paint.dim(about)}`);
    say();
    run(folder, args, title);
    say();
  });
  if (options.dryRun) {
    done('Nothing was changed.');
    say(`${paint.dim('Run it again without --dry-run to add the files.')}\n`);
    return;
  }
  done(`Added ${sentence(titles)}.`);
  say(`The code is in your project. Change anything you like.\n`);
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

function init(folder: string, options: Options): void {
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
  configure(folder);
  for (const args of addArgs(base, { ...options, names: [theme] })) run(folder, args, 'The theme');
  say();
  done('OneKit is ready.\n');
  say('Add your first component:');
  say(`${paint.amber('npx onekit-ui add button')}\n`);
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
  else if (options.command === 'init') init(folder, options);
  else if (options.command === 'list') await list(options.names[0]);
  else console.log(help(base, paint));
}

main().catch((error: Error) => {
  console.error(failure(error.message, inkFor(process.stderr)));
  process.exit(1);
});
