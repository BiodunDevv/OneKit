import type { DevTerminalContent, DevTerminalProject } from './types';

export type Answer =
  | { kind: 'run' | 'open'; project: DevTerminalProject }
  | {
      kind:
        | 'projects'
        | 'manual'
        | 'about'
        | 'contact'
        | 'today'
        | 'help'
        | 'home'
        | 'dark'
        | 'light';
    }
  | { kind: 'unknown'; typed: string; near: string };

const pages = [
  'projects',
  'manual',
  'about',
  'contact',
  'today',
  'help',
  'home',
  'dark',
  'light',
] as const;

export const tidy = (text: string) => text.trim().toLowerCase().replace(/\s+/g, ' ');

export function commandsOf({ projects }: DevTerminalContent) {
  return [
    ...projects.map(({ slug }) => `run ${slug}`),
    ...projects.map(({ slug }) => `open ${slug}`),
    ...pages,
  ];
}

function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(
        (next[j - 1] ?? 0) + 1,
        (row[j] ?? 0) + 1,
        (row[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    row = next;
  }
  return row[b.length] ?? 0;
}

export function answer(text: string, content: DevTerminalContent): Answer {
  const typed = tidy(text);
  const page = pages.find((name) => name === typed);
  if (page) return { kind: page };
  const [verb = '', name = ''] = typed.includes(' ') ? typed.split(' ') : ['run', typed];
  const project = content.projects.find(({ slug }) => slug === name);
  if (project && (verb === 'run' || verb === 'open')) return { kind: verb, project };
  const near = commandsOf(content)
    .map((command) => {
      const plain = command.replace(/^(run|open) /, '');
      return { command, far: Math.min(distance(typed, command), distance(typed, plain)) };
    })
    .sort((a, b) => a.far - b.far)[0]?.command;
  return { kind: 'unknown', typed: text.trim(), near: near ?? 'help' };
}

export function suggest(text: string, content: DevTerminalContent) {
  const typed = tidy(text);
  if (!typed) return [];
  return commandsOf(content)
    .filter(
      (command) =>
        command.split(' ').some((word) => word.startsWith(typed)) || command.startsWith(typed),
    )
    .slice(0, 6);
}
