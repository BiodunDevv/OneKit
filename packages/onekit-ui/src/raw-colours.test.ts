import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const registry = fileURLToPath(new URL('../../../registry', import.meta.url));

/** Hex and colour functions, and Tailwind's own palette such as `bg-red-500` or `text-white`. */
const rawColour =
  /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|oklch|oklab)\(|\b(bg|text|border|ring|outline|fill|stroke|from|via|to)-(white|black|(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3})\b/i;

const files = readdirSync(registry, { recursive: true, encoding: 'utf8' }).filter((file) =>
  /\.(tsx?|css)$/.test(file),
);

describe('components use role tokens only', () => {
  it('finds component files to check', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)('%s has no raw colour', (file) => {
    expect(readFileSync(join(registry, file), 'utf8').match(rawColour)?.[0]).toBeUndefined();
  });
});
