import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { registryCssVars, themeCss } from './theme-css.ts';
import { type Mode, presets, surfaces, type Theme, type TokenName, themes } from './tokens.ts';

/** Relative luminance of an oklch() colour, after clipping to sRGB. */
function luminance(colour: string): number {
  const [L = 0, C = 0, H = 0] = colour.match(/[\d.]+/g)?.map(Number) ?? [];
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clip = (value: number) => Math.min(1, Math.max(0, value));
  return (
    0.2126 * clip(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s) +
    0.7152 * clip(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s) +
    0.0722 * clip(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)
  );
}

function contrast(one: string, two: string): number {
  const [high = 0, low = 0] = [luminance(one), luminance(two)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

const textPairs: [TokenName, TokenName][] = [
  ['foreground', 'background'],
  ['foreground', 'card'],
  ['secondary-foreground', 'secondary'],
  ['muted-foreground', 'background'],
  ['muted-foreground', 'muted'],
  ['primary-foreground', 'primary'],
  ['destructive-foreground', 'destructive'],
  ['success-foreground', 'success'],
  ['info-foreground', 'info'],
  ['warning-foreground', 'warning'],
  ['ring', 'background'],
  ['ring', 'card'],
  ['destructive', 'background'],
];

const shapePairs: [TokenName, TokenName][] = [
  ['input', 'background'],
  ['input', 'card'],
  ['ember-foreground', 'ember-from'],
  ['ember-foreground', 'ember-via'],
  ['ember-foreground', 'ember-to'],
];

describe.each(Object.keys(presets) as (keyof typeof presets)[])('%s preset', (preset) => {
  describe.each(['light', 'dark'] as Mode[])('%s', (mode) => {
    const theme: Theme = { ...themes[mode], ...presets[preset][mode] };

    it.each(textPairs)('%s on %s reaches 4.5:1', (front, back) => {
      expect(contrast(theme[front], theme[back])).toBeGreaterThanOrEqual(4.5);
    });

    it.each(shapePairs)('%s on %s reaches 3:1', (front, back) => {
      expect(contrast(theme[front], theme[back])).toBeGreaterThanOrEqual(3);
    });
  });
});

describe('generated files', () => {
  it('styles.css matches the tokens', () => {
    expect(readFileSync(new URL('./styles.css', import.meta.url), 'utf8')).toBe(themeCss());
  });

  it('the registry theme matches the tokens', () => {
    const registry = JSON.parse(
      readFileSync(new URL('../../../registry.json', import.meta.url), 'utf8'),
    );
    const theme = registry.items.find((item: { name: string }) => item.name === 'theme');
    expect(theme.cssVars).toEqual(registryCssVars());
  });
});

describe.each(Object.keys(surfaces) as (keyof typeof surfaces)[])('%s surface', (name) => {
  describe.each(Object.keys(presets) as (keyof typeof presets)[])('with %s', (preset) => {
    describe.each(['light', 'dark'] as Mode[])('%s', (mode) => {
      const theme: Theme = { ...themes[mode], ...presets[preset][mode], ...surfaces[name][mode] };

      it.each(textPairs)('%s on %s reaches 4.5:1', (front, back) => {
        expect(contrast(theme[front], theme[back])).toBeGreaterThanOrEqual(4.5);
      });

      it.each(shapePairs)('%s on %s reaches 3:1', (front, back) => {
        expect(contrast(theme[front], theme[back])).toBeGreaterThanOrEqual(3);
      });
    });
  });
});
