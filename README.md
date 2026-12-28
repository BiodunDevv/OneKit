# OneKit

Everything you build with, in one kit.

React components, blocks and React Native UI that you copy into your project
and change as you like.

Website and docs: https://oneekit.vercel.app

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
