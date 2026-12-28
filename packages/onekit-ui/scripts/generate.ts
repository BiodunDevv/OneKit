import { readFileSync, writeFileSync } from 'node:fs';
import { registryCssVars, themeCss } from '../src/theme-css.ts';

const css = new URL('../src/styles.css', import.meta.url);
const registry = new URL('../../../registry.json', import.meta.url);

writeFileSync(css, themeCss());

const index = JSON.parse(readFileSync(registry, 'utf8'));
const theme = index.items.find((item: { name: string }) => item.name === 'theme');
theme.cssVars = registryCssVars();
writeFileSync(registry, `${JSON.stringify(index, null, 2)}\n`);
