import { appendFileSync, readFileSync } from 'node:fs';
import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts', 'src/tokens.ts', 'src/cli.ts'],
  copy: ['src/styles.css'],
  format: 'esm',
  dts: true,
  clean: true,
  fixedExtension: false,
  // One stylesheet: the colours, then the page styles.
  hooks: {
    'build:done': () => {
      appendFileSync('dist/styles.css', `\n${readFileSync('src/surfaces.css', 'utf8')}`);
    },
  },
});
