# Contributing to OneKit

Thank you for helping. Small fixes are as welcome as new components.

## Ways to help

- **Report a bug.** [Open a bug report](https://github.com/BiodunDevv/OneKit/issues/new?template=bug.yml). A short example makes it much quicker to fix.
- **Ask for a component.** Use the [Requests page](https://onekitui.com/docs/requests), where other people can vote for it too.
- **Fix something.** Pick an issue, or open one first if the change is large, so nobody does the same work twice.
- **Show what you built.** Send it to the [Showcase](https://onekitui.com/docs/showcase).

## Set up

You need [Node.js 24](https://nodejs.org) or later and [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/BiodunDevv/OneKit.git
cd OneKit
pnpm install
```

This repository holds the components, not the website. To see a component running, copy its file into any React project with Tailwind CSS that already has the OneKit theme:

```bash
npx onekit-ui init
```

## Where things are

| Folder               | What is in it                            |
| -------------------- | ---------------------------------------- |
| `registry/ui`        | Web components                           |
| `registry/blocks`    | Larger pieces made from components       |
| `registry/native`    | React Native components                  |
| `registry/lib`       | Helpers the components share             |
| `registry.json`      | Every item, its files and what it needs  |
| `packages/onekit-ui` | The command, the colours and the helpers |

## Rules for a component

1. **Use colour roles only**, such as `bg-primary` and `text-muted-foreground`. A fixed colour fails the tests.
2. **Type every prop**, without `any`. Pass `className` and other HTML attributes through.
3. **Make it work with a keyboard**, with a focus ring that is always visible.
4. **Respect reduced motion.** Nothing should slide or spin for someone who turned it off.
5. **Design every state** that applies: hover, focus, disabled, loading, error and empty.
6. **Check it in light and dark**, and at 320 pixels wide.
7. **Write plain, short text** in labels and messages.
8. **Ask before adding a package.** Everyone who installs the component has to download it.

A new component also needs an entry in `registry.json` with a title, a one line description, its files and the packages it uses.

## Using someone else's work

Only adapt code whose licence allows it, such as MIT or Apache 2.0. Say where it came from in the pull request, so it can be added to [CREDITS.md](CREDITS.md) and [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md). Code with a “Commons Clause” or a non-commercial licence cannot be accepted.

## Before you open a pull request

Run the same checks that GitHub runs:

```bash
pnpm lint
pnpm typecheck
pnpm test
```

`pnpm format` fixes most formatting by itself.

Then open the pull request with one change in it, and a picture or short video if it changes how something looks. Your work is released under the [MIT licence](LICENSE), like the rest of the kit.

## Being kind

Everyone here follows the [code of conduct](CODE_OF_CONDUCT.md). To report a security problem, read [SECURITY.md](SECURITY.md) instead of opening an issue.
