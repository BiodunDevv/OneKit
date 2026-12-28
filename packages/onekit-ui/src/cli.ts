#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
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
} from './cli-core.ts';

const base = new URL(process.env.ONEKIT_REGISTRY ?? site).origin;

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
  run(folder, addArgs(base, options));
}

function isNative(folder: string): boolean {
  const file = join(folder, 'package.json');
  if (!existsSync(file)) return false;
  const { dependencies = {} } = JSON.parse(readFileSync(file, 'utf8'));
  return 'expo' in dependencies || 'react-native' in dependencies;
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
    console.log('This would:');
    if (!configured) console.log('  - create components.json');
    console.log(`  - add the OneKit address and the ${theme} item`);
    console.log('Nothing was changed.');
    return;
  }
  if (!configured) run(folder, ['init', ...(options.yes ? ['--yes', '--defaults'] : [])]);
  run(folder, ['registry', 'add', `@onekit=${base}/r/{name}.json`]);
  run(folder, addArgs(base, { ...options, names: [theme] }));
  console.log('\nOneKit is ready. Try: npx onekit-ui add button');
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

  if (options.command === 'add') await add(folder, options);
  else if (options.command === 'init') init(folder, options);
  else if (options.command === 'list') await list(options.names[0]);
  else if (options.command === 'version') {
    const own = new URL('../package.json', import.meta.url);
    console.log(JSON.parse(readFileSync(own, 'utf8')).version);
  } else console.log(help);
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exit(1);
});
