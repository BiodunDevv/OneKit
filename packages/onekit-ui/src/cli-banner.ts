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

/** The nearest of the 256 colours, for terminals without the full range. */
const plainShades = [69, 111, 146, 181, 179, 214];

export type Ink = {
  bold: (text: string) => string;
  dim: (text: string) => string;
  green: (text: string) => string;
  red: (text: string) => string;
  amber: (text: string) => string;
  shade: (text: string, line: number) => string;
};

/** Whether the terminal shows the full colour range. Others draw it as stray blocks. */
export const fullColour = (env: Record<string, string | undefined>): boolean =>
  /^(truecolor|24bit)$/.test(env.COLORTERM ?? '') || Boolean(env.WT_SESSION);

export function ink(colour: boolean, full = true): Ink {
  const wrap = (code: string) => (text: string) =>
    colour ? `\u001b[${code}m${text}\u001b[0m` : text;
  return {
    bold: wrap('1'),
    dim: wrap('2'),
    green: wrap('32'),
    red: wrap('31'),
    amber: wrap('33'),
    shade: (text, line) =>
      wrap(
        full
          ? `38;2;${(shades[line] ?? [255, 255, 255]).join(';')}`
          : `38;5;${plainShades[line] ?? 15}`,
      )(text),
  };
}

export function banner(version: string, columns: number, paint: Ink): string {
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
