import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts', 'src/tokens.ts', 'src/cli.ts'],
  copy: ['src/styles.css'],
  format: 'esm',
  dts: true,
  clean: true,
  fixedExtension: false,
});
