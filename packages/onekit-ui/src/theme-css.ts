import { presets, radius, surfaces, type Theme, themes } from './tokens.ts';

const block = (selector: string, lines: string[]): string =>
  `${selector} {\n${lines.map((line) => `  ${line}`).join('\n')}\n}\n`;

const variables = (theme: Partial<Theme>): string[] =>
  Object.entries(theme).map(([name, value]) => `--${name}: ${value};`);

/** The text of styles.css. */
export function themeCss(): string {
  const mapping = [
    ...Object.keys(themes.light).map((name) => `--color-${name}: var(--${name});`),
    '--radius-sm: calc(var(--radius) - 4px);',
    '--radius-md: calc(var(--radius) - 2px);',
    '--radius-lg: var(--radius);',
    '--radius-xl: calc(var(--radius) + 4px);',
  ];
  const presetBlocks = Object.entries(presets)
    .filter(([name]) => name !== 'ember')
    .flatMap(([name, modes]) => [
      block(`[data-preset="${name}"]`, variables(modes.light)),
      block(
        `.dark [data-preset="${name}"],\n[data-preset="${name}"].dark,\n[data-preset="${name}"] .dark:not([data-preset])`,
        variables(modes.dark),
      ),
    ]);
  const surfaceBlocks = Object.entries(surfaces).flatMap(([name, modes]) => [
    block(`[data-surface="${name}"]`, variables(modes.light)),
    block(`.dark [data-surface="${name}"],\n[data-surface="${name}"].dark`, variables(modes.dark)),
  ]);
  return [
    '/* Generated from tokens.ts by `pnpm tokens`. Do not edit by hand. */\n',
    block(':root,\n.light', [`--radius: ${radius};`, ...variables(themes.light)]),
    block('.dark', variables(themes.dark)),
    ...presetBlocks,
    ...surfaceBlocks,
    block('@theme inline', mapping),
  ].join('\n');
}

/** The cssVars of the registry theme item. */
export function registryCssVars(): { light: Record<string, string>; dark: Record<string, string> } {
  return { light: { radius, ...themes.light }, dark: { ...themes.dark } };
}
