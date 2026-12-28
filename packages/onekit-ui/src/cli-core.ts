export const site = 'https://oneekit.vercel.app';

export type Manager = 'npm' | 'pnpm' | 'yarn' | 'bun';

export type Options = {
  command: 'add' | 'init' | 'list' | 'help' | 'version';
  names: string[];
  yes: boolean;
  overwrite: boolean;
  dryRun: boolean;
  look?: string;
  cwd?: string;
};

export const help: string = `OneKit. Everything you build with, in one kit.

Usage
  npx onekit-ui init                 Set up your project with OneKit
  npx onekit-ui add <name...>        Copy components into your project
  npx onekit-ui list [word]          Show what you can add

Options
  -y, --yes            Do not ask before continuing
  -o, --overwrite      Replace files you already have
      --dry-run        Show what would change, and change nothing
      --look <name>    Add a page style and colour, such as clay-cobalt
  -c, --cwd <folder>   Work in another folder
  -h, --help           Show this help
  -v, --version        Show the version

Docs: ${site}/docs
`;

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
    else if (arg.startsWith('-')) throw new Error(`Unknown option ${arg}. Run: onekit-ui --help`);
    else words.push(arg);
  }

  const [command, ...names] = words;
  if (asked) return { ...options, command: asked };
  if (!command || command === 'help') return options;
  if (command !== 'add' && command !== 'init' && command !== 'list') {
    throw new Error(`Unknown command ${command}. Run: onekit-ui --help`);
  }
  if (command === 'add' && names.length === 0) {
    throw new Error('Say what to add, for example: onekit-ui add button');
  }
  for (const name of names) {
    if (!itemName.test(name)) throw new Error(`"${name}" is not a name. Run: onekit-ui list`);
  }
  if (options.look && !lookName.test(options.look)) {
    throw new Error('A look is a style and a colour, such as clay-cobalt.');
  }
  return { ...options, command, names };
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

export const itemUrl = (base: string, name: string): string => `${base}/r/${name}.json`;

export function addArgs(base: string, options: Options): string[] {
  const urls = options.names.map((name) => itemUrl(base, name));
  if (options.look) urls.push(`${base}/r/look/${options.look}.json`);
  return [
    'add',
    ...urls,
    ...(options.yes ? ['--yes'] : []),
    ...(options.overwrite ? ['--overwrite'] : []),
    ...(options.dryRun ? ['--dry-run'] : []),
  ];
}

export type Item = { name: string; description?: string };

/** Names close enough to be what was meant. */
export function similar(name: string, items: Item[]): string[] {
  const words = name.split('-').filter((word) => word.length > 2);
  const score = (known: string) => words.filter((word) => known.includes(word)).length;
  return items
    .map((item) => item.name)
    .filter((known) => score(known) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 5);
}
