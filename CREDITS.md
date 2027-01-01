# Credits

| What                                                         | Source                                                       | Author | Licence |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------ | ------- |
| Starting files for the website in `apps/www`                 | [create-fumadocs-app](https://github.com/fuma-nama/fumadocs) | Fuma   | MIT     |
| Variant and `asChild` pattern of Button, and the `cn` helper | [shadcn/ui](https://github.com/shadcn-ui/ui)                 | shadcn | MIT     |

Full licence texts are in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

## Path carousel

`registry/ui/path-carousel.tsx` is adapted from
[3D path carousel](https://github.com/danielpetho/3d-path-carousel) by Daniel Petho,
MIT. It was rewritten on plain Three.js.

## Framework icons

The Next.js, Vite and Expo icons on the website's project page are from
[Simple Icons](https://simpleicons.org) (CC0). The names and marks belong to their
owners. They are website artwork, not part of any component.

## Illustrations

The 3D art in `apps/www/public/art/` is from the Metallic style on
[Icons8 Illustrations](https://icons8.com/illustrations), resized for the site.
The two React Native page pictures in `apps/www/public/art/native/` are from the
3D Casual Life style. It is site artwork, not part of any component.

The seven pictures in `apps/www/public/art/empty/`, for lists with nothing in them
and the small 3D icons, are from the 3D Fluency style on
[Icons8 Illustrations](https://icons8.com/illustrations), resized.

The three pictures in `apps/www/public/kit/` (browser window, phone screen and
servers) are from the Bouncy style on
[Icons8 Illustrations](https://icons8.com/illustrations), resized for the
installation page.

The sample photos in `apps/native/public/art/` were generated with Figma AI for
this project.

The silver objects and marks in `apps/www/public/art/objects/` and
`art/marks/` were made for this project in Blender (`design/kit/objects.py`).

The hand-drawn pictures in `apps/www/public/art/not-found/` are "Sitting and
reading" and "Reading side" from the Open Doodles style on
[Icons8 Illustrations](https://icons8.com/illustrations), with the accent colour
changed. The 3D "404" beside them was made for this project in Blender.

## Ideas only

No code was copied from these.

- [BoardUI](https://boardui.com): the docs sidebar.

## beUI

Form, feedback, layout and text components, plus the metallic, stateful and magnetic
buttons are adapted from
[beUI](https://github.com/starc007/ui-components) (MIT).

## React Bits background

The home page background is Antigravity from
[React Bits](https://reactbits.dev) (MIT + Commons Clause), in
`apps/www/components/home`. It is part of the website only. It is not a OneKit
component and is never added to the registry.

## beUI Native

The React Native components in `registry/native/` are adapted from
[beUI Native](https://github.com/starc007/beui-native) (MIT).

## Magic UI

The iPhone frame is adapted from [Magic UI](https://magicui.design) (MIT).

## Added with the second batch of components and blocks

- The newer components and blocks are written for OneKit. Ideas came from
  [Magic UI](https://magicui.design), [beUI](https://beui.dev) (both MIT),
  React Bits and [efferd](https://efferd.com) (ideas only, no code).
- The motion timings in `registry/lib/spring-tiers.ts` follow
  [Fluid Functionalism](https://www.fluidfunctionalism.com/docs/motion).
- Sample photographs in `apps/www/public/art/photos` were generated with Figma
  AI. The people in them are not real.

## beUI blocks

- The booking, menu, card, feedback, money and not found blocks in
  `registry/blocks`, with their helpers, are copied from
  [beUI](https://github.com/starc007/ui-components) (MIT, Saurabh Chauhan) with
  import paths changed. Their demos are the examples.

## beUI motion components

- Message, Message bubble, Message scroller, Prompt input, Center morph modal, Adaptive stepper, Arc picker, Color picker, Date range picker, Animated sidebar, Bounce sidebar, Breadcrumb, File tree, Preview rail, Context menu, Toast stack, Aspect ratio, Bookshelf, Marquee, Pull to refresh, Shared highlight, Timeline, DialMenu, Particle morph, Split flap, Wave reveal and their helpers in `registry/` are copied from
  [beUI](https://github.com/starc007/ui-components) (MIT, Saurabh Chauhan) with
  import paths and colours changed. Their demos are the examples.

## Vengeance UI

- Pop button, Border beam, Keyboard key, Text area, Skeleton, Kinetic loader, Flip text, Line links, Image reveal list, Stacked logos, Team grid, Tap to reveal, Interactive keyboard, Typing keyboard, Mega menu, Light lines, Table are adapted from
  [Vengeance UI](https://github.com/Ashutoshx11/VengeanceUI) (MIT, Ashutoshx7)
  with import paths and colours changed. Sounds in `apps/www/public/art/audio`
  were generated for OneKit.
- Light rays, Fluid shapes, Twisting ribbon, Glass dock, Notch navbar, Expanding nav
  (called Awwwards Nav there), Search modal, Animated tooltip, Animated footer,
  Diagonal carousel, Perspective carousel, Cylinder carousel, Perspective grid,
  Aurora hero and Highlight grid are adapted from the same
  source: theme colours, no extra libraries and a still picture for reduced
  motion.
- Peek button, Flip links, Image collage, Image trail, Flip book
  and Bento grid are based on ideas from the same source and written again for
  OneKit. Gooey reveal, Image scatter and Magnetic marquee are too, with Motion in
  place of GSAP. Music player and Rising grid are OneKit's own
  designs.
- Wave grid, Liquid ocean, Liquid text, Model viewer, Ripple slider, Scroll
  dissolve, 3D books, Voice testimonials and Share sheet are based on ideas from
  the same source and written again for OneKit. The 3D ones share one drawing
  stage, use Three.js on its own and take their colours from the theme.
- The three voice samples in `apps/www/public/art/audio` (`sample-*.mp3`) are cut
  from the same source. They are computer voices made with
  [Piper](https://github.com/OHF-Voice/piper1-gpl) and a voice trained on
  LibriTTS-R (CC BY 4.0). No real person said these words.

## 3D

- The 3D pieces use [Three.js](https://github.com/mrdoob/three.js) (MIT).
- The car in `apps/www/public/models/car.glb` is
  ["[FREE] BMW M3 E30"](https://sketchfab.com/3d-models/none-ac3c7013434e403e8faff87948caf422)
  by Martin Trafas, under
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). It was changed: simpler
  materials, smaller pictures and fewer triangles. It is website artwork, not part of
  any component.
- Share sheet makes its codes with
  [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT,
  Kazuhiko Arase).

## SmoothUI

- Ember wave, Peak halo, Silk loom, Signal dunes, Velvet orbit, Radar terrain,
  Pixel flow field, Rocker switch, Hover expand, Flex reel, Perforated pass and
  Field passport are adapted from [SmoothUI](https://smoothui.dev) (MIT, Eduardo
  Calvo): strict types, theme colours and our own tooltip. Flex reel uses Motion
  in place of GSAP.

- Knob, Notched option, Ripple logo, Shape pile, Particle sculpture, Cloth
  shirt, Card pocket, Caffeine chart, Orb face, Agent avatar, Meadow text,
  Holographic pass, Swinging badge, Parcel stack, Signal wires and Gel type are
  adapted from SmoothUI (MIT, Eduardo Calvo): new names, theme colours, our own artwork and words,
  and a still view for reduced motion where 3D is used.
- Agent avatar's drink cup is our own drawing.
- Swinging badge and Parcel stack use [Rapier](https://rapier.rs)
  (`@dimforge/rapier3d-compat`, Apache-2.0, Dimforge) for physics. It is
  installed as a package, not copied.

## Liquid Glass

- The Liquid glass pieces in `registry/ui/liquid-glass` are adapted from
  [Liquid Glass](https://liquidglass.onemorethink.dev) (MIT, Bilal Abdullah
  Gürşen): theme colours, strict types and no comments. It builds on UI SDK
  (Apache-2.0, Vercel). Its sweep wave is ported from glimm (MIT, Noman Ijaz)
  and its surface adaptation from moerat's Liquid Glass (MIT).

## Libraries.dev

- Liquid gooey and Distortion wave are adapted from
  [Libraries.dev](https://github.com/Jakubantalik/Libraries.dev) (MIT, Jakub
  Antalik): strict types and theme colours. Only the free, open-source packages
  are used; none of the paid presets or the on-device models.

## Reacticx

- The React Native pieces whose first line says "Adapted from Reacticx" are
  adapted from [Reacticx](https://github.com/rit3zh/reacticx) (MIT, rit3zh):
  theme colours, our own icons and masked view, strict types and no comments.
  Sample photos, names and brand text are replaced.

## Geist

- The web previews of the native app draw Skia text with
  [Geist](https://github.com/vercel/geist-font) (SIL Open Font License 1.1,
  Vercel). The file is `apps/native/public/art/Geist-Regular.ttf`.

## Illustrations

The web, mobile and Node pictures on the installation page are from
[Icons8](https://icons8.com/illustrations) (free licence, used with a link).

## Cult UI

- Ideas for the kanban board, the dithering, colour panels, heatmap, liquid metal and radial
  gradient heroes, the live and launch globes, the circuit board, the slim keyboard, the
  desktop display and the squiggle arrow:
  [Cult UI](https://github.com/nolly-studio/cult-ui) (MIT, Jordan Gilliam). The code and
  shaders are written for OneKit and use none of its packages.

## Everyday parts, sidebars and sign in

- Ideas for the calendar, date picker, searchable select, data table, form, sidebars, settings
  dialog and Auth: [shadcn/ui](https://github.com/shadcn-ui/ui) and its blocks (MIT, shadcn).
  The code is written for OneKit.
- These libraries are installed beside the pieces that need them, each with its own licence:
  [TanStack Table](https://github.com/TanStack/table) (MIT, Tanner Linsley) for the data table,
  [React Day Picker](https://github.com/gpbl/react-day-picker) (MIT, Giampaolo Bellavite) for the
  calendar, [React Hook Form](https://github.com/react-hook-form/react-hook-form) (MIT, Bill Luo)
  for forms, [libphonenumber-js](https://gitlab.com/catamphetamine/libphonenumber-js) (MIT,
  catamphetamine, with number data from Google's libphonenumber, Apache-2.0) for phone numbers,
  and [Tiptap](https://github.com/ueberdosis/tiptap) (MIT, Tiptap GmbH) for the text editor.

## 3D kit

The kit pictures on the home page were modelled and rendered for OneKit in
Blender.

## OrbUI

Two eyes, face slices, fur ball, jellyfish, nebula orb, thought morph, liquid tiles, context paths
and the compare card are adapted from [OrbUI](https://github.com/designeraashish/orbui)
(MIT, OrbUI). Their colours come from the OneKit theme.

## Smooth scrolling in the portfolios

The portfolios install [Lenis](https://github.com/darkroomengineering/lenis) (MIT, darkroom.engineering) beside
them for the glide of the wheel and the keys.

## Photos in the portfolios

The sample photos in the portfolios are linked from [Unsplash](https://unsplash.com) and are not stored
here. They are used under the [Unsplash License](https://unsplash.com/license).

| Portfolio     | Photographers on Unsplash                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Casebook      | navymedicine, irfansimsar, mediamodifier, julianhochgesang                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Console       | scottrodgerson, dkomow, angelicahasbon, paicooficial                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Daybreak      | brina_blum, purzlbaum, intrepidfilm, maartenzaanen, amayli, kumpan_electric, kellysikkema, boinkers, byfortytwo, brandsandpeople, gomi_design, glencarrie, sidequestar                                                                                                                                                                                                                                                                                                                                                  |
| Pixel Yard    | niceyem, emilep, teddy0110, zhuzhutrain, tashakostyuk, julia_fiander                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Fifty-two     | fumirin, thlt_lcx, artemioz, taylorheeryphoto, eugenezhyvchik, louishansel, crissyjarvis, jannerboy62, erol, christina_92, soumeya, danielsessler, anniespratt, megwagener, khloephoto, folkmade, babumonkandan, austris_a, tirzavandijk, idelamaza, bubble144, peter_beke, nicotitto, cavespider, greg_rosenke, jamesq, randyfath, hendrikmorkel, leon_bublitz, aron_snowsill, johannekek, ferhat, earl_plannerzone, foodiesfeed, sickhews, nmitev, actionvance, lukechesser, noach, pbernardon, easonjojo, sinigersky |
| Contact Sheet | jannerboy62, pauleinerhand, stefanobg, quangpraha, awbraga, redevo, hvlck, lindapz, fredrikohlander, christopher__burns, benjawede, kameeru322813, hansenhouse, cmrcn_, thisisralston, prairiepilgrim, berkankucukgul, sjaunzeme, anniespratt, kenge96, yohanmarion, jovanvasiljevic, alienwannabe, kylejwagnr, olesia_bahrii, sixstreetunder, mroz, borkography, madseneqvist, matthiasmullie, kimibmoon, mosdesign, hooman_r, thing2196, mattdreamsneon, barnikakovacs                                                |
| Round Trip    | tonchik, frontrowsociety_net, allvar, lukec1778, anna_voss, cesttse, dylancalluy, kadunchick, ula_kuzma, skoncommunication, whoistaylorsmith, soujest                                                                                                                                                                                                                                                                                                                                                                   |
| Night Shift   | birleylii, jimmynilssonmasth, chiabra, joannakosinska, yuriii_liang, denmirov                                                                                                                                                                                                                                                                                                                                                                                                                                           |
