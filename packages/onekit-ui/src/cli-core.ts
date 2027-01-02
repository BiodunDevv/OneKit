export const site = 'https://onekitui.com';

export type Manager = 'npm' | 'pnpm' | 'yarn' | 'bun';

const commands = ['init', 'add', 'update', 'undo', 'ai', 'list'] as const;
type Command = (typeof commands)[number];

export type Options = {
  command: Command | 'help' | 'version';
  names: string[];
  yes: boolean;
  overwrite: boolean;
  dryRun: boolean;
  look?: string;
  cwd?: string;
};

const itemName = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const lookName = /^[a-z]+-[a-z]+$/;

export function parse(args: string[]): Options {
  const options: Options = {
    command: 'help',
    names: [],
    yes: false,
    overwrite: false,
    dryRun: false,
  };
  const words: string[] = [];
  let asked: 'help' | 'version' | undefined;

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i] as string;
    const value = () => {
      const next = args[++i];
      if (!next || next.startsWith('-')) throw new Error(`${arg} needs a value.`);
      return next;
    };
    if (arg === '-y' || arg === '--yes') options.yes = true;
    else if (arg === '-o' || arg === '--overwrite') options.overwrite = true;
    else if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--look') options.look = value();
    else if (arg === '-c' || arg === '--cwd') options.cwd = value();
    else if (arg === '-h' || arg === '--help') asked = 'help';
    else if (arg === '-v' || arg === '--version') asked = 'version';
    else if (arg.startsWith('-'))
      throw new Error(`There is no option ${arg}.\nSee them all: npx onekit-ui --help`);
    else words.push(arg);
  }

  const [command, ...names] = words;
  if (asked) return { ...options, command: asked };
  if (!command || command === 'help') return options;
  if (!commands.includes(command as Command)) {
    throw new Error(`There is no command called "${command}".\nSee them all: npx onekit-ui --help`);
  }
  if (command === 'add' && names.length === 0) {
    throw new Error('Say what to add.\nFor example: npx onekit-ui add button');
  }
  for (const name of names) {
    if (!itemName.test(name))
      throw new Error(`"${name}" is not a name OneKit uses.\nSee every name: npx onekit-ui list`);
  }
  if (names.length && ['init', 'undo', 'ai'].includes(command)) {
    throw new Error(`"${command}" does not take a name.\nRun it alone: npx onekit-ui ${command}`);
  }
  if (options.look && !lookName.test(options.look)) {
    throw new Error(
      `"${options.look}" is not a look.\nA look is a style and a colour, such as clay-cobalt.`,
    );
  }
  return { ...options, command: command as Command, names };
}

/** The package manager that started this command. */
export function managerFrom(agent = ''): Manager {
  if (agent.startsWith('pnpm/')) return 'pnpm';
  if (agent.startsWith('bun/')) return 'bun';
  if (agent.startsWith('yarn/') && !agent.startsWith('yarn/1.')) return 'yarn';
  return 'npm';
}

/** The registry tool does the file copying. */
export function installer(manager: Manager): [string, ...string[]] {
  const tool = 'shadcn@latest';
  if (manager === 'pnpm') return ['pnpm', 'dlx', tool];
  if (manager === 'yarn') return ['yarn', 'dlx', tool];
  if (manager === 'bun') return ['bunx', tool];
  return ['npx', '--yes', tool];
}

/** How a project runs a command once, as its owner would type it. */
export const runner: Record<Manager, string> = {
  npm: 'npx',
  pnpm: 'pnpm dlx',
  yarn: 'yarn dlx',
  bun: 'bunx',
};

export const itemUrl = (base: string, name: string): string => `${base}/r/${name}.json`;

/**
 * One set of arguments for each name. Added together, files that share a name
 * can be wired to each other.
 */
export function addArgs(base: string, options: Options): string[][] {
  const urls = options.names.map((name) => itemUrl(base, name));
  if (options.look) urls.push(`${base}/r/look/${options.look}.json`);
  return urls.map((url) => [
    'add',
    url,
    ...(options.yes ? ['--yes'] : []),
    ...(options.overwrite ? ['--overwrite'] : []),
    ...(options.dryRun ? ['--dry-run'] : []),
  ]);
}

const stylesheets = [
  'app/globals.css',
  'src/app/globals.css',
  'src/index.css',
  'src/styles.css',
  'src/style.css',
  'styles/globals.css',
  'app/app.css',
  'src/global.css',
];

/** The config file for a web project, or the reason one cannot be written. */
export function webConfig(
  has: (path: string) => boolean,
  read: (path: string) => string,
): Record<string, unknown> {
  const css = stylesheets.find((path) => has(path) && /tailwindcss/.test(read(path)));
  if (!css) {
    throw new Error(
      'Tailwind CSS 4 is not set up here.\nNo stylesheet imports "tailwindcss". Guide: https://tailwindcss.com/docs/installation',
    );
  }
  const settings = ['tsconfig.json', 'tsconfig.app.json', 'jsconfig.json'].filter(has);
  if (!settings.some((path) => read(path).includes('"@/*"'))) {
    throw new Error(
      'The "@/*" path alias is missing.\nAdd it to tsconfig.json or jsconfig.json, then run this again.',
    );
  }
  return {
    $schema: 'https://ui.shadcn.com/schema.json',
    style: 'new-york',
    rsc: /"next"\s*:/.test(read('package.json')),
    tsx: has('tsconfig.json'),
    tailwind: { config: '', css, baseColor: 'neutral', cssVariables: true },
    iconLibrary: 'lucide',
    aliases: {
      components: '@/components',
      utils: '@/lib/utils',
      ui: '@/components/ui',
      lib: '@/lib',
      hooks: '@/hooks',
    },
  };
}

/** What one registry item is made of. */
export type Part = {
  name: string;
  registryDependencies?: string[];
  dependencies?: string[];
  devDependencies?: string[];
  files?: { path: string; content?: string; target?: string }[];
  cssVars?: unknown;
  css?: unknown;
};

/** The parts of an item that reach a project, so a new title is not an update. */
export const contents = (part: Part): string =>
  JSON.stringify([
    part.dependencies,
    part.devDependencies,
    part.registryDependencies,
    part.files?.map(({ path, content, target }) => [path, content, target]),
    part.cssVars,
    part.css,
  ]);

/** An item and everything it brings with it, each fetched once. */
export async function tree(
  name: string,
  get: (name: string) => Promise<Part>,
  found: Map<string, Part> = new Map(),
): Promise<Map<string, Part>> {
  if (found.has(name)) return found;
  const part = await get(name);
  found.set(name, part);
  for (const other of part.registryDependencies ?? []) {
    if (other.startsWith('@onekit/')) await tree(other.slice(8), get, found);
  }
  return found;
}

export type Item = { name: string; type?: string; title?: string; description?: string };

/** How many letters differ between two words. */
function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) {
      next[j] = Math.min(
        (row[j] ?? 0) + 1,
        (next[j - 1] ?? 0) + 1,
        (row[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    row = next;
  }
  return row[b.length] ?? 0;
}

/** Names close enough to be what was meant: a typing slip first, then a shared word. */
export function similar(name: string, items: Item[]): string[] {
  const words = name.split('-').filter((word) => word.length > 2);
  const slip = Math.min(2, Math.floor(name.length / 3));
  const score = (known: string) => {
    const off = distance(name, known);
    return (off <= slip ? 10 - off : 0) + words.filter((word) => known.includes(word)).length;
  };
  return items
    .map((item) => item.name)
    .filter((known) => score(known) > 0)
    .sort((a, b) => score(b) - score(a) || a.length - b.length)
    .slice(0, 3);
}

/** Today's names for the ones asked for. Stops with a suggestion when one is not OneKit's. */
export async function today(
  names: string[],
  items: Item[],
  ask: (name: string) => Promise<{ name: string }>,
): Promise<string[]> {
  const known = new Set(items.map((item) => item.name));
  const found: string[] = [];
  for (const name of names) {
    // The website sends an old name on to the new one.
    const now = known.has(name) ? name : (await ask(name).catch(() => undefined))?.name;
    if (!now || !known.has(now)) {
      const near = similar(name, items);
      throw new Error(
        `There is nothing called "${name}".\n${
          near.length ? `Did you mean ${near.join(', ')}?` : 'See every name: npx onekit-ui list'
        }`,
      );
    }
    found.push(now);
  }
  return found;
}
