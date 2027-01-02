<p align="center">
  <a href="https://onekitui.com">
    <img src="https://onekitui.com/onekit-3d.png" alt="OneKit logo" width="120">
  </a>
</p>

<h1 align="center">OneKit</h1>

<p align="center">
  <strong>One kit. Beautiful on every screen.</strong>
</p>

<p align="center">
  A design system of React components, page blocks, liquid glass controls and React Native UI.
</p>

<p align="center">
  <a href="https://onekitui.com"><b>Website</b></a> ·
  <a href="https://onekitui.com/docs"><b>Documentation</b></a> ·
  <a href="https://onekitui.com/docs/components"><b>Components</b></a> ·
  <a href="https://onekitui.com/docs/blocks"><b>Blocks</b></a> ·
  <a href="https://onekitui.com/docs/liquid-glass"><b>Liquid glass</b></a> ·
  <a href="https://onekitui.com/docs/native"><b>React Native</b></a>
</p>

OneKit is a UI kit for building websites and mobile apps that look and behave like one product. It brings together a web component library, ready-made page sections, a React Native collection, a shared colour system and a documentation website where every piece can be seen working.

It was made to solve a common problem. Every new project starts by rebuilding the same buttons, forms and screens, and the results slowly drift apart. OneKit builds those parts once, to one standard, and keeps them consistent on every screen.

<p align="center">
  <a href="https://onekitui.com/docs/components">
    <img src="https://onekitui.com/npm/parts.png" alt="Nine OneKit components: buttons, charts, switches, an upload box, a colour picker and an animated ribbon." width="100%">
  </a>
</p>

## Add a component

```bash
npx onekit-ui add button
```

The component's source goes into your project, so it is yours to read and change. The [installation guide](https://onekitui.com/docs/installation) covers what your project needs first.

## Contents

- [Add a component](#add-a-component)
- [At a glance](#at-a-glance)
- [What this repository covers](#what-this-repository-covers)
- [Core product value](#core-product-value)
- [The library](#the-library)
- [Theming](#theming)
- [Documentation website](#documentation-website)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Tech stack](#tech-stack)
- [Accessibility](#accessibility)
- [Quality and testing](#quality-and-testing)
- [Design principles](#design-principles)
- [Contributing](#contributing)
- [Vision](#vision)
- [Name and logo](#name-and-logo)
- [Credits and licence](#credits-and-licence)

## At a glance

| Part            | What it includes                                         |
| --------------- | -------------------------------------------------------- |
| Web components  | 151 components in 15 families                            |
| Blocks          | 48 larger pieces in 12 families, from sign in to pricing |
| Liquid glass    | 23 controls that bend what is behind them                |
| React Native    | 184 components and variations in 12 groups               |
| Colour palettes | 12, plus any colour you choose                           |
| Visual styles   | 12, from Paper and Clay to Glass and Sketch              |
| Modes           | Light and dark, for every palette and style              |

## What this repository covers

- The source of every component and block, for web and React Native, in [`registry/`](registry)
- The `onekit-ui` package, with its command and class name helper
- The colour tokens, palettes and visual styles
- Unit tests for the package
- Guides for [contributing](CONTRIBUTING.md), [conduct](CODE_OF_CONDUCT.md) and [security](SECURITY.md)
- The licence and the credits for work OneKit builds on

You can copy a file from here, or let the command add it to your project with everything it needs. The website is developed separately.

## Core product value

OneKit helps developers and product teams move from an idea to a finished interface with less repeated work. It gives them:

- **Consistency:** shared names, colours and behaviour across web and mobile
- **Easy rebranding:** a few colour choices restyle the whole interface
- **Ownership:** components are readable source, not a locked package
- **Finished details:** states, motion and keyboard use are part of the design
- **Clear documentation:** each piece has its own page with a working preview

## The library

### Web components

| Family              | Count | Examples                                       |
| ------------------- | ----: | ---------------------------------------------- |
| Actions             |    19 | Pill button, Magnetic button, Add to cart      |
| Backgrounds         |    15 | Ember wave, Light rays, Twisting ribbon        |
| Cards               |     4 | Tilt card, Swipe deck, Spotlight cards         |
| Carousels           |     4 | Cylinder, Perspective, Diagonal, Flex reel     |
| Charts              |     3 | Line chart, Donut chart, Sparkline             |
| Cursors             |     2 | Glide cursor, Live pointer                     |
| Devices             |     5 | iPhone, Android, Laptop                        |
| Feedback            |    10 | Alert, Toast stack, Voice orb                  |
| Forms               |    22 | Input, Select, Date range picker, OTP input    |
| Lists and layout    |     8 | Table, Sortable list, Bouncy accordion         |
| Media and showcases |     8 | Before and after, Image trail, Avatar group    |
| Menus and overlays  |     9 | Dropdown menu, Drawer, Tooltip, Morphing modal |
| Motion effects      |     7 | Beam hub, Border beam, Particle morph          |
| Navigation          |    16 | Tabs, Dock, Mega menu, Notch navbar            |
| Text and numbers    |    15 | Animated number, Split flap, Text scramble     |

### Blocks

Blocks are larger pieces that combine components into a complete part of a screen.

| Family               | Count | Examples                                           |
| -------------------- | ----: | -------------------------------------------------- |
| Authentication       |     2 | Sign in, Sign up form                              |
| Booking and events   |     3 | Availability scheduler, Seat map, Knockout bracket |
| Cards and folders    |     5 | Card dealer, Project folder, Field passport        |
| Feedback and notices |     2 | Feedback widget, Notification stack                |
| Maps                 |     1 | Globe                                              |
| Media and showcases  |    11 | Music player, Model viewer, 3D books, Timeline     |
| Menus and actions    |     7 | Dynamic island, Bloom menu, Search modal           |
| Money screens        |     3 | Wallet card, Token swap, Prediction market         |
| Not found            |     3 | Terminal, Spotlight and Glitch missing pages       |
| Page sections        |     7 | Bento grid, Voice testimonials, Animated footer    |
| Pricing              |     1 | Pricing plans                                      |
| Settings and files   |     2 | Settings panel, Upload                             |

### Liquid glass

A family of 23 controls made of layered glass that bends what sits behind it. It covers everyday needs, including buttons, tabs, sliders, switches, inputs, menus, dialogs and toasts, so a whole screen can share the same material.

### React Native

The mobile collection uses the same design language as the web library. Its 184 components and variations cover:

| Area                 | Count | Area                    | Count |
| -------------------- | ----: | ----------------------- | ----: |
| Actions              |    14 | AI agents               |    16 |
| Forms                |    24 | Carousels               |    11 |
| Micro-interactions   |    23 | Text effects            |    14 |
| Navigation and lists |    20 | Effects and backgrounds |    23 |
| Charts               |     7 | Cards and pieces        |     8 |
| Motion               |    12 | Screens and blocks      |    12 |

An interactive showcase presents the collection inside the documentation. Where a component exists on both platforms, its web and mobile pages link to each other.

## Theming

Components never use a fixed colour. They use roles, such as `primary`, `muted` and `border`, and the theme decides what each role looks like. Change the theme and every component follows.

| Choice        | Options                                                                                      |
| ------------- | -------------------------------------------------------------------------------------------- |
| Palette       | Cobalt, Rose, Navy, Teal, Forest, Ocean, Emerald, Slate, Espresso, Olive, Onyx, Graphite     |
| Visual style  | Paper, Neumorph, Glass, Clay, Brutal, Skeuo, Flat, Material, Outline, Retro, Minimal, Sketch |
| Mode          | Light and dark                                                                               |
| Custom colour | One or two chosen colours become a full theme, adjusted so text stays readable               |

A finished look can be shared as a link, so other people see the same colours and style.

## Documentation website

The website at [onekitui.com](https://onekitui.com) is built with OneKit's own components and tokens. It is both the documentation and a working example of the system.

### Discovering components

- Galleries for components, blocks, liquid glass and React Native
- Search across components, blocks, guides and mobile pages
- Sorting and grouping, so large collections stay easy to scan
- New badges and release notices for recent work

### Understanding a component

- A live preview on each component's page
- Usage examples and property tables
- Links to related components and to the matching mobile version
- Controls for colour, style and light or dark mode

### Taking part

- A requests page for asking for new components
- A showcase of sites built with OneKit, and a weekly challenge
- A What's new page with an RSS feed
- A feedback button on public pages and a helpfulness check on the docs

### Reach and performance

- Page titles, descriptions, share images, a sitemap and structured data for search engines
- Plain-text versions of the documentation for AI tools
- Heavier content loaded only when a visitor opens it
- Fallbacks for visual effects on devices without WebGL

## Architecture

OneKit is made of several connected parts. Its most important rule is that **component source lives in one place only**. The previews, the documentation and the published items all come from that same source, so they cannot disagree.

```mermaid
flowchart LR
  T[Design tokens] --> R[Component registry]
  R --> W[Documentation website]
  R --> N[React Native showcase]
  R --> P[Published items]
  T --> K[onekit-ui package]
  N --> W
```

| Layer           | Responsibility                                                       |
| --------------- | -------------------------------------------------------------------- |
| Design tokens   | Define colour roles, palettes and visual styles for web and mobile   |
| Registry        | Holds all component source and describes how the pieces relate       |
| `onekit-ui`     | Provides the command, the tokens and the class name helper           |
| Website         | Presents, documents, previews and themes the library                 |
| Native showcase | Runs the React Native collection for the interactive mobile previews |

## Project structure

```text
onekit/
├── packages/
│   ├── onekit-ui/      Published package: command, tokens and helpers
│   └── config/         Shared TypeScript and formatting settings
├── registry/
│   ├── ui/             Web components, with liquid glass
│   ├── blocks/         Larger pieces made from components
│   ├── native/         React Native components
│   └── lib/            Helpers the components share
└── registry.json       Every item, its files and what it needs
```

## Tech stack

| Area          | Technology                                                    |
| ------------- | ------------------------------------------------------------- |
| Web           | React 19, Next.js 16, TypeScript, Tailwind CSS 4              |
| Behaviour     | Radix UI primitives, Floating UI                              |
| Motion        | Motion for the web, Reanimated and Gesture Handler for mobile |
| Mobile        | React Native, Expo, Uniwind, Skia                             |
| Documentation | Fumadocs and MDX                                              |
| Workspace     | pnpm workspaces and Turborepo                                 |
| Quality       | Biome, Vitest, Testing Library, Playwright and axe            |

## Accessibility

Accessibility is part of the standard each item is built to, not a later addition. The standard asks for:

- full use with a keyboard and a focus ring that is always visible
- labels and states that screen readers can announce
- respect for the reduced motion setting
- readable text contrast in light and dark
- layouts that work on narrow screens and at 200% zoom

## Quality and testing

OneKit is checked automatically as it is developed, together with its website. The checks cover:

- **Formatting and types:** one code style, with strict TypeScript
- **Behaviour:** unit and component tests for how each piece responds
- **Real browsers:** end-to-end tests in Chromium, Firefox and WebKit
- **Accessibility:** automated scans of component pages
- **Registry:** validation of every published item and its relationships
- **Package:** checks on the published package and its type definitions

## Design principles

1. **Content first.** The interface stays quiet until it is needed.
2. **Every state is designed.** Hover, focus, loading, error, disabled and empty states all count.
3. **Motion explains.** It shows where something came from or that an action worked. It never delays people.
4. **One system.** Web and mobile share the same names, colours and character.
5. **Real content.** Examples use believable names, long text and missing data.

## Contributing

Bug reports, fixes and new components are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to set up, what each component needs and how to open a pull request. Everyone follows the [code of conduct](CODE_OF_CONDUCT.md).

- [Report a bug](https://github.com/BiodunDevv/OneKit/issues/new?template=bug.yml)
- [Ask for a component](https://onekitui.com/docs/requests)
- [Show what you built](https://onekitui.com/docs/showcase)
- [Report a security problem](SECURITY.md)

## Vision

OneKit is more than a set of components. It is a foundation for building interfaces that feel considered from the first screen, on any device. The goal is simple: spend less time rebuilding the basics, and more time on what makes a product worth using.

## Name and logo

The MIT licence covers the code. It does not cover the OneKit name or logo, which belong to Muhammed Abiodun.

- You may say that your work uses OneKit.
- Please do not use the name or logo for another UI kit, or in a way that suggests it is OneKit or is approved by its maker.
- If you share the code or a large part of it, the licence requires you to keep its copyright notice.

## Credits and licence

OneKit is designed and built by [Muhammed Abiodun](https://github.com/BiodunDevv).

It is released under the [MIT licence](LICENSE). Some parts are adapted from other open-source projects. Their authors and licences are listed in [CREDITS.md](CREDITS.md) and [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md), and those notices must stay with the work.

<p align="center">
  <a href="https://onekitui.com"><b>Explore OneKit at onekitui.com</b></a>
</p>
