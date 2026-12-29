<p align="center">
  <a href="https://onekitui.com">
    <img src="https://onekitui.com/npm/cover.png" alt="OneKit. Everything you build with, in one kit." width="100%">
  </a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/onekit-ui"><img src="https://img.shields.io/npm/v/onekit-ui?label=npm&color=1f46b8" alt="Latest version on npm"></a>
  <a href="https://github.com/BiodunDevv/OneKit/blob/main/LICENSE"><img src="https://img.shields.io/badge/licence-MIT-1f46b8" alt="MIT licence"></a>
  <img src="https://img.shields.io/badge/types-included-1f46b8" alt="TypeScript types included">
</p>

<p align="center">
  <a href="https://onekitui.com"><b>Website</b></a> ·
  <a href="https://onekitui.com/docs/installation"><b>Get started</b></a> ·
  <a href="https://onekitui.com/docs/components"><b>Components</b></a> ·
  <a href="https://onekitui.com/docs/blocks"><b>Blocks</b></a> ·
  <a href="https://onekitui.com/docs/native"><b>React Native</b></a> ·
  <a href="https://github.com/BiodunDevv/OneKit"><b>GitHub</b></a>
</p>

# OneKit

React components, blocks and React Native UI that are copied into your
project, so the code is yours to read and change.

## Add a component

```bash
npx onekit-ui init
```

```bash
npx onekit-ui add button
```

`npx onekit-ui list` shows everything you can add.

## What is here

- `registry/`: the component source.
- `packages/onekit-ui/`: the `onekit-ui` command and the colour tokens.
- `apps/native/`: the React Native showcase.

## Work on the kit

You need Node.js 24 and pnpm.

```bash
pnpm install
pnpm typecheck
pnpm test
```

The website is not part of this repository.

## Licence

MIT. See [LICENSE](LICENSE), [CREDITS.md](CREDITS.md) and
[THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
