# OneKit

Everything you build with, in one kit.

React components, blocks and React Native UI that you copy into your project
and change as you like.

Website and docs: https://oneekit.vercel.app

## Add a component

In a project set up for shadcn:

```bash
npx shadcn@latest add https://oneekit.vercel.app/r/button.json
```

## What is here

- `registry/`: the component source.
- `packages/onekit-ui/`: the colour and shape tokens.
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
