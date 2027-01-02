<p align="center">
  <a href="https://onekitui.com">
    <img src="https://onekitui.com/npm/cover.png" alt="OneKit. One kit. Beautiful on every screen." width="100%">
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
  <a href="https://onekitui.com/docs/portfolios"><b>Portfolios</b></a> ·
  <a href="https://onekitui.com/docs/native"><b>React Native</b></a> ·
  <a href="https://github.com/BiodunDevv/OneKit"><b>GitHub</b></a>
</p>

# OneKit

React components, blocks and React Native UI that are copied into your
project, so the code is yours to read and change. `onekit-ui` is the command
that copies them, plus the colour tokens they use.

- **Yours to change.** The source lands in your project. There is no locked package.
- **One look everywhere.** Change a few colours and every component follows.
- **Web and mobile.** The same names and colours in React and React Native.
- **Made for everyone.** Works with a keyboard, a screen reader and reduced motion.

<p align="center">
  <a href="https://onekitui.com/docs/components">
    <img src="https://onekitui.com/npm/parts.png" alt="Nine OneKit components: buttons, charts, switches, an upload box, a colour picker and an animated ribbon." width="100%">
  </a>
</p>

## Contents

- [Quick start](#quick-start)
- [What you need](#what-you-need)
- [Commands](#commands)
- [What gets added](#what-gets-added)
- [React Native](#react-native)
- [Colours and themes](#colours-and-themes)
- [Using the package in code](#using-the-package-in-code)
- [Accessibility](#accessibility)
- [Troubleshooting](#troubleshooting)
- [Licence](#licence)

## Quick start

In your project's folder:

```bash
npx onekit-ui add button
```

That is all. A new project is set up on the way.

<p align="center">
  <img src="https://onekitui.com/npm/terminal.png" alt="The onekit-ui command adding a button and a switch to a project." width="100%">
</p>

Then use it like any file you wrote:

```tsx
import { Button } from '@/components/ui/button';

export function Save() {
  return <Button>Save changes</Button>;
}
```

You do not need to install `onekit-ui` to run these commands. With other
package managers:

| Package manager | Command                         |
| --------------- | ------------------------------- |
| npm             | `npx onekit-ui add button`      |
| pnpm            | `pnpm dlx onekit-ui add button` |
| Yarn 2 or later | `yarn dlx onekit-ui add button` |
| Bun             | `bunx onekit-ui add button`     |

## What you need

- Node.js 20 or later, to run the command.
- For the web: React 19 and Tailwind CSS 4.
- For mobile: Expo with Uniwind.
- An `@/*` path alias in `tsconfig.json` or `jsconfig.json`.

TypeScript and JavaScript both work. Set `"tsx": false` in `components.json`
to get `.jsx` and `.js` files.

## Commands

### `init`

Sets a project up without adding anything. `add` does this for you in a new web
project. It creates `components.json` if there is none, saves
the OneKit address in it and adds the theme. Your project needs Tailwind CSS 4
and the `@/*` path alias first. If you write your own `components.json`, use
the `new-york` style. The theme replaces colour
variables of the same name that your project already has.

```bash
npx onekit-ui init
npx onekit-ui init --dry-run
```

### `add`

Copies one or more items and everything they depend on: other files, npm
packages and theme variables. It asks before replacing a file.

```bash
npx onekit-ui add button
npx onekit-ui add button switch input
npx onekit-ui add auth
npx onekit-ui add case-study-next
npx onekit-ui add button --look clay-cobalt
```

A name is the last part of a page's address on the website. A portfolio is a
whole website, so its name also says where it goes: `case-study-next` for Next.js,
`case-study-vite` for Vite. It replaces your home page, and asks first.

| Portfolio     | Made for                                  | Next.js              | Vite                 |
| ------------- | ----------------------------------------- | -------------------- | -------------------- |
| Case Study    | Designers, writers and researchers        | `case-study-next`    | `case-study-vite`    |
| Dev Terminal  | Engineers of every kind                   | `dev-terminal-next`  | `dev-terminal-vite`  |
| Design Studio | Designers, architects and makers          | `design-studio-next` | `design-studio-vite` |
| Web Builder   | Web designers and developers              | `web-builder-next`   | `web-builder-vite`   |
| App Maker     | App makers and founders                   | `app-maker-next`     | `app-maker-vite`     |
| Photo Studio  | Photographers and film makers             | `photo-studio-next`  | `photo-studio-vite`  |
| Full Stack    | Front end, back end and mobile developers | `full-stack-next`    | `full-stack-vite`    |
| Secure Dev    | Developers and security people            | `secure-dev-next`    | `secure-dev-vite`    |
| Dual Skill    | People with two jobs                      | `dual-skill-next`    | `dual-skill-vite`    |
| AI Lab        | AI engineers and designers                | `ai-lab-next`        | `ai-lab-vite`        |

### `list`

Shows every name you can add. Give it a word to narrow the list.

```bash
npx onekit-ui list
npx onekit-ui list chart
npx onekit-ui list native-
```

In a script, it prints one plain name on each line.

### Options

| Option           | Short | What it does                                 |
| ---------------- | ----- | -------------------------------------------- |
| `--yes`          | `-y`  | Does not ask before continuing               |
| `--overwrite`    | `-o`  | Replaces files you already have              |
| `--dry-run`      |       | Shows what would change, and changes nothing |
| `--look <name>`  |       | With `add`: brings a page style and colour   |
| `--cwd <folder>` | `-c`  | Works in another folder                      |
| `--help`         | `-h`  | Shows the help                               |
| `--version`      | `-v`  | Shows the version                            |

## What gets added

```text
your-app/
├─ components.json      where files go
├─ components/ui/       the components
├─ lib/utils.ts         the class name helper
├─ licenses/onekit.txt  the licence notices
└─ your stylesheet      the theme variables
```

Folders follow your `components.json`. The files never change by themselves.

### Update and undo

`update` brings the newest version of everything you added. It keeps your own
edits. If you and OneKit changed the same lines, your file stays as it is and
the new one is saved in `.onekit/new` to compare. Add `--dry-run` to look first,
or `--overwrite` to take the new version whole.

`undo` puts back what the last command changed. It remembers the last ten. It
stops if you have edited those files since.

Both use the `.onekit` folder in your project. Keep it in Git.

### Coding assistants

`ai` adds a short OneKit section to `AGENTS.md`, and to `CLAUDE.md` if you have
one. The rest of the file is left alone. Run it again to refresh the section.

The command uses the standard `shadcn` tool to copy files. Your package
manager downloads it on first use.

## React Native

Follow the [mobile setup](https://onekitui.com/docs/native/setup)
first. Mobile names start with `native-`.

```bash
npx onekit-ui add native-button
```

## Colours and themes

Every component uses role names, such as `primary` and `muted`, never a fixed
colour. Change a role and every component follows.

<p align="center">
  <a href="https://onekitui.com/docs/theming">
    <img src="https://onekitui.com/npm/themes.png" alt="The same page in cobalt, dark, emerald and wine." width="100%">
  </a>
</p>

### Stylesheet

If you want the colours without copying any component:

```bash
npm install onekit-ui
```

```css
@import "tailwindcss";
@import "onekit-ui/styles.css";
```

That gives you utilities such as `bg-primary`, `text-muted-foreground` and
`rounded-lg`.

### Light, dark, colour and page style

Set these on the `html` element:

```html
<html class="dark" data-preset="cobalt" data-surface="clay">
```

| Setting        | Values                                                                                                               |
| -------------- | -------------------------------------------------------------------------------------------------------------------- |
| Mode           | no class for light, `class="dark"` for dark                                                                          |
| `data-preset`  | `cobalt`, `rose`, `navy`, `teal`, `forest`, `ocean`, `emerald`, `slate`, `espresso`, `olive`, `onyx`, `graphite`     |
| `data-surface` | `paper`, `neumorph`, `glass`, `clay`, `brutal`, `skeuo`, `flat`, `material`, `outline`, `retro`, `minimal`, `sketch` |

Both attributes are optional.

### Roles

| Group   | Roles                                                                            |
| ------- | -------------------------------------------------------------------------------- |
| Page    | `background`, `foreground`, `card`, `popover`                                    |
| Actions | `primary`, `secondary`, `accent`, `muted`                                        |
| Status  | `destructive`, `success`, `warning`, `info`                                      |
| Lines   | `border`, `input`, `ring`                                                        |
| Charts  | `chart-1` to `chart-5`                                                           |
| Sidebar | `sidebar`, `sidebar-primary`, `sidebar-accent`, `sidebar-border`, `sidebar-ring` |

Filled roles have a matching text colour ending in `-foreground`.

## Using the package in code

### `onekit-ui`

`cn` joins class names and settles Tailwind conflicts. The last one wins.

```ts
import { cn } from 'onekit-ui';

cn('p-2', isOpen && 'bg-muted', 'p-4');
```

### `onekit-ui/tokens`

The colour values as JavaScript, for charts, canvas or native code.

```ts
import { presets, radius, surfaces, themes } from 'onekit-ui/tokens';

themes.light.primary;
themes.dark.background;
presets.cobalt.light;
surfaces.clay.dark;
radius;
```

`presets` and `surfaces` hold only the roles they change. Spread them over
`themes`:

```ts
const colours = { ...themes.dark, ...presets.cobalt.dark };
```

The package is ES modules only and includes type definitions.

## Accessibility

Components are built to work with a keyboard and a screen reader, show a
visible focus ring and respect the reduced motion setting. If something does
not, please [open an issue](https://github.com/BiodunDevv/OneKit/issues).

## Troubleshooting

| Message or problem                          | What to do                                                  |
| ------------------------------------------- | ----------------------------------------------------------- |
| There is no package.json here               | Move into your project's folder, or use `--cwd`             |
| There is nothing called that                | Use a suggested name, or run `npx onekit-ui list`           |
| Could not reach the website                 | Check your connection and run it again                      |
| Tailwind CSS 4 is not set up here           | Install Tailwind CSS 4, then run `init`                     |
| The `@/*` path alias is missing             | Add the `@/*` alias to your TypeScript and bundler settings |
| This React Native project is not set up yet | Follow the mobile setup, then run `init`                    |
| An old version runs                         | Use `npx onekit-ui@latest`                                  |

## Licence

MIT, © Muhammed Abiodun. Sources and their notices are listed in
[CREDITS.md](https://github.com/BiodunDevv/OneKit/blob/main/CREDITS.md) and
[THIRD_PARTY_LICENSES.md](https://github.com/BiodunDevv/OneKit/blob/main/THIRD_PARTY_LICENSES.md).
