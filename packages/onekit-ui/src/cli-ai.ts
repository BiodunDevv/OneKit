const start = '<!-- onekit:start -->';
const end = '<!-- onekit:end -->';

export type Project = {
  /** How this project runs a command, such as `npx` or `pnpm dlx`. */
  run: string;
  /** Where components are imported from, such as `@/components/ui`. */
  ui: string;
  native: boolean;
};

/** What a coding assistant needs to know to use OneKit well. */
export function guide(site: string, { run, ui, native }: Project): string {
  const example = native ? 'native-button' : 'button';
  return [
    '## OneKit',
    '',
    `This project's interface is built with OneKit. Its ${
      native ? 'React Native ' : ''
    }components are copied into this repository, so read and edit them here.`,
    '',
    '### Before you build any interface',
    '',
    `1. Look in \`${ui}\` for a component that already does the job.`,
    `2. If there is none, search: \`${run} onekit-ui list <word>\`. Every page is listed at ${site}/llms.txt.`,
    `3. Read its docs before using it. Each page is plain text when you add \`.md\` to its address.`,
    `4. Add it: \`${run} onekit-ui add ${example} --yes\`. Do not write a OneKit component from memory.`,
    '',
    '### Rules',
    '',
    ...(native
      ? ['- Mobile components have names that start with `native-`. The others are for the web.']
      : []),
    `- Import from \`${ui}/<file>\`, as the docs show.`,
    '- Use role colours such as `bg-primary`, `text-muted-foreground` and `border-border`. Never use raw colours.',
    '- Every control needs a name a screen reader can say, and must work without a mouse.',
    '- Keep the focus ring, and respect the reduced motion setting.',
    '- Write short, plain interface text. Do not invent numbers or quotes.',
    '',
    '### Keeping up to date',
    '',
    `- \`${run} onekit-ui update\` brings newer versions and keeps local edits.`,
    `- \`${run} onekit-ui undo\` reverses the last OneKit command.`,
    '- Do not edit the `.onekit` folder. It is how updates tell local edits apart.',
  ].join('\n');
}

/** Puts the guide in a file, leaving every other line alone. Run again, it replaces its own part. */
export function place(file: string, text: string): string {
  const windows = file.includes('\r\n');
  const block = `${start}\n${text}\n${end}`;
  const part = windows ? block.replaceAll('\n', '\r\n') : block;
  const from = file.indexOf(start);
  const to = file.indexOf(end, from);
  if (from >= 0 && to >= 0) return file.slice(0, from) + part + file.slice(to + end.length);
  if (from >= 0 || file.includes(end)) {
    throw new Error(
      `One of the OneKit marks is missing.\nDelete the leftover "${from >= 0 ? start : end}" line, then run this again.`,
    );
  }
  const line = windows ? '\r\n' : '\n';
  return `${file.trim() ? `${file.trimEnd()}${line}${line}` : ''}${part}${line}`;
}
