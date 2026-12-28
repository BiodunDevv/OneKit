const art = [
  ' ██████╗ ███╗   ██╗███████╗██╗  ██╗██╗████████╗',
  '██╔═══██╗████╗  ██║██╔════╝██║ ██╔╝██║╚══██╔══╝',
  '██║   ██║██╔██╗ ██║█████╗  █████╔╝ ██║   ██║   ',
  '██║   ██║██║╚██╗██║██╔══╝  ██╔═██╗ ██║   ██║   ',
  '╚██████╔╝██║ ╚████║███████╗██║  ██╗██║   ██║   ',
  ' ╚═════╝ ╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝╚═╝   ╚═╝   ',
];

const ui = [
  '██╗   ██╗██╗',
  '██║   ██║██║',
  '██║   ██║██║',
  '██║   ██║██║',
  '╚██████╔╝██║',
  ' ╚═════╝ ╚═╝',
];

/** Cobalt into amber, one colour for each line of the letters. */
const shades = [
  [72, 120, 255],
  [96, 140, 245],
  [140, 160, 220],
  [196, 170, 160],
  [232, 172, 90],
  [246, 168, 36],
];

export type Ink = {
  bold: (text: string) => string;
  dim: (text: string) => string;
  green: (text: string) => string;
  amber: (text: string) => string;
  shade: (text: string, line: number) => string;
};

export function ink(colour: boolean): Ink {
  const wrap = (code: string) => (text: string) =>
    colour ? `\u001b[${code}m${text}\u001b[0m` : text;
  return {
    bold: wrap('1'),
    dim: wrap('2'),
    green: wrap('32'),
    amber: wrap('33'),
    shade: (text, line) => wrap(`38;2;${(shades[line] ?? [255, 255, 255]).join(';')}`)(text),
  };
}

export function banner(version: string, columns: number, colour: boolean): string {
  const paint = ink(colour);
  const paintLines = (lines: string[]) =>
    lines.map((line, index) => `  ${paint.shade(line.trimEnd(), index)}`);
  // One row where it fits, two where it does not, and plain words when narrow.
  const letters =
    columns >= 66
      ? paintLines(art.map((line, index) => `${line}  ${ui[index]}`))
      : columns >= 52
        ? [...paintLines(art), ...paintLines(ui)]
        : [`  ${paint.shade('◧ ', 0)}${paint.bold('OneKit UI')}`];
  return [
    '',
    ...letters,
    '',
    `  ${paint.bold('Welcome to OneKit UI')} ${paint.dim(`v${version}`)}`,
    `  ${paint.dim('Everything you build with, in one kit.')}`,
    '',
  ].join('\n');
}
