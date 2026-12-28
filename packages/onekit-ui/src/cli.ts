#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { banner, ink } from './cli-banner.ts';
import {
  addArgs,
  help,
  type Item,
  installer,
  managerFrom,
  type Options,
  parse,
  similar,
  site,
  webConfig,
} from './cli-core.ts';

const base = new URL(process.env.ONEKIT_REGISTRY ?? site).origin;

const colour = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR;
const paint = ink(colour);
const step = (text: string) => console.log(`  ${paint.amber('›')} ${text}`);
const done = (text: string) => console.log(`\n  ${paint.green('✔')} ${paint.bold(text)}`);

function version(): string {
  return JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
}

function welcome(): void {
  console.log(banner(version(), process.stdout.columns ?? 80, colour));
}

async function catalogue(): Promise<Item[]> {
  const response = await fetch(`${base}/r/registry.json`).catch(() => undefined);
  if (!response?.ok) throw new Error(`Could not reach ${base}. Check your connection and retry.`);
  const { items } = (await response.json()) as { items: Item[] };
  return items;
}

function run(folder: string, args: string[]): void {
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
  if (result.status !== 0) process.exit(result.status ?? 1);
}

async function add(folder: string, options: Options): Promise<void> {
  const items = await catalogue();
  const known = new Set(items.map((item) => item.name));
  for (const name of options.names) {
    if (known.has(name)) continue;
    const near = similar(name, items);
    throw new Error(
      `There is nothing called "${name}". ${
        near.length ? `Did you mean: ${near.join(', ')}?` : 'Run: onekit-ui list'
      }`,
    );
  }
  step(`Adding ${options.names.join(', ')}\n`);
  const config = join(folder, 'components.json');
  if (existsSync(config) && /"style"\s*:\s*"base-/.test(readFileSync(config, 'utf8'))) {
    console.log('  Note: OneKit is made for the "new-york" style in components.json.\n');
  }
  for (const args of addArgs(base, options)) run(folder, args);
  if (options.dryRun) return;
  done(`Added ${options.names.join(', ')}. The code is yours.`);
  console.log(`  ${paint.dim(`Docs: ${base}/docs`)}\n`);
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
    throw new Error('There is no package.json here. Run this inside your project.');
  }
  const native = isNative(folder);
  const configured = existsSync(join(folder, 'components.json'));
  if (native && !configured) {
    throw new Error(`This is a React Native project. Set it up first: ${base}/docs/native/setup`);
  }
  const theme = native ? 'native-theme' : 'theme';
  if (options.dryRun) {
    step('This would:');
    if (!configured) console.log('  - create components.json');
    console.log(`  - add the OneKit address and the ${theme} item`);
    console.log('Nothing was changed.');
    return;
  }
  step('Setting up your project\n');
  configure(folder);
  for (const args of addArgs(base, { ...options, names: [theme] })) run(folder, args);
  done('OneKit is ready.');
  console.log('\n  Next, add your first component:');
  console.log(`  ${paint.bold('npx onekit-ui add button')}\n`);
}

async function list(word = ''): Promise<void> {
  const items = await catalogue();
  const found = items.filter((item) => item.name.includes(word));
  if (!found.length) {
    console.log(`Nothing matches "${word}".`);
    return;
  }
  for (const item of found) console.log(item.name);
  console.log(`\n${found.length} to add, for example: npx onekit-ui add ${found[0]?.name}`);
}

async function main(): Promise<void> {
  const options = parse(process.argv.slice(2));
  const folder = resolve(options.cwd ?? '.');
  if (!existsSync(folder)) throw new Error(`There is no folder at ${folder}.`);

  if (options.command === 'version') {
    console.log(version());
    return;
  }
  // The list is left bare, so it can be piped into other tools.
  if (options.command !== 'list') welcome();

  if (options.command === 'add') await add(folder, options);
  else if (options.command === 'init') init(folder, options);
  else if (options.command === 'list') await list(options.names[0]);
  else console.log(help);
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exit(1);
});
