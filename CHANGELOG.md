# Changelog

All notable changes to zzzUI are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/); this project uses
[semantic versioning](https://semver.org/).

## [Unreleased]

## [0.3.2] - 2026-12-27

### Changed

- The site runs on Next.js 16.5.3, with its December 2026 security fixes, and on
  OpenNext 1.21.2. The components are unchanged.

## [0.3.1] - 2026-12-25

### Added

- A GitHub link in the site's header, on every page and screen size.

### Changed

- The site has a mark of its own, a Z with a dot in the accent colour: before the name in the header
  (from 390 px up) and in the browser tab.

### Fixed

- Lattice and Loader, `charge`: the last column lights up, and the five segments are even, with a
  gap between each two, at any width from 12 columns up.
- Lattice and Loader, `levels`: every column has exactly one bright cap, whatever the number of
  rows.

## [0.3.0] - 2026-12-11

Something that moves: a lattice of slant-cut cells, a loader and a loading
screen built on it, and four accent presets in place of twelve.

### Added

- **Lattice**, a canvas of small cells cut on the slant and lit by a motion:
  a backdrop that follows the pointer and rings where it has been, a card's
  surface in a rarity's colour, or a motion of your own. Canvas 2D, no
  dependencies, one animation loop for the page, one still frame under
  reduced motion. `time` drives its clock from outside, to scrub it.
- **Loader**, a small lattice that says something is loading: ten motions
  drawn from zzzUI's own parts (the sheen, a hold button's fill, a gauge
  charging), three sizes, the colour of the text.
- **Loading screen**, a block that plays like a scene: four stages, each with
  its own motion on the lattice behind, a progress bar that stalls and jumps,
  and a timeline to pause and scrub.

### Changed

- **Breaking: four accent presets, not twelve**: lime, amber, mono and yellow stay.
  Cyan, magenta, mint, sky, violet, leaf, iris and orchid are gone from the
  foundation, the Accent switch and the Accent picker. To keep one, set it as
  a custom accent (`data-zero-accent="custom"` with `--zero-accent` and
  `--color-zero-accent`), or pick it in the Accent picker: cyan `#2ee6d6`,
  magenta `#ff5daf`, mint `#5ff0a8`, sky `#6cc8ff`, violet `#c8a2ff`, leaf
  `#9cee5c`, iris `#9eacff`, orchid `#f08cff`. A remembered choice of a
  removed preset falls back to the default.
- The home page opens on the Loading screen, and a lattice follows the
  pointer behind the first screen.

### Fixed

- **Input** no longer pushes out what holds it: without a width, the browser
  sized it to twenty characters, so in the Accent picker the custom colour
  field and the last column of swatches ran past the popover's edge
  ([#2](https://github.com/maosensen/zzzUI/issues/2)).
- **Sidebar** folded to icons no longer shows a sliver of each row's label at
  its right edge ([#3](https://github.com/maosensen/zzzUI/issues/3)).

## [0.2.7] - 2026-11-05

Made for coding agents, and quick to start: one prompt sets zzzUI up, every
docs page reads as Markdown, and the README is in three languages.

### Added

- **Every docs page as Markdown**, at its address plus `.md`
  (`/docs/button.md`): the install command, each example's source, the keys
  and the props. `llms-full.txt` holds all of them in one file, and llms.txt
  points to both. They are built from the pages' own source, so they stay in
  step with the site.
- **Copy as Markdown, Open in Claude and Open in ChatGPT** at the top of every
  docs page, on every screen size.
- **One prompt that sets zzzUI up through a coding agent**: on the home page,
  in Getting started, on the AI agents page and in the README.

### Changed

- The README, rewritten, and now in English, Chinese and Japanese.
- The home page's install band offers the prompt and the commands side by side.
- The share card counts the components from the docs (81).

## [0.2.6] - 2026-11-05

A new home page: laid out as a game's loadout screen, where you pick a block
and it runs, with the same slabs shown again as an ordinary product. The two
layouts it was weighed against are examples now.

### Added

- **Two landing page examples**, the home page's other two layouts:
  One-angle landing (a slider re-cuts the page, then three blocks each on a
  screen of their own) and Code-and-screen landing (tabs pick a block, its
  source file beside it running).

### Changed

- **A new home page**, laid out as a game's loadout screen: pick a block (title
  screen, HUD, pause menu, settings, leaderboard) and it runs on the stage, with
  what it is built from and the command that installs it; one dial re-cuts
  every slab on the page; a wall of ten working app cards (a shop, earnings, a
  ledger, a run being tracked, a crew, ratings, a channel and more) to show the
  same slabs in an ordinary product; the install on a band of the accent; and
  every part in a codex by family instead of a wall of cards.

## [0.2.5] - 2026-11-05

zzzUI outside Next: installing in Vite, TanStack Start, React Router or Astro
works now (it failed on the fonts) and has its own page. Also an FAQ,
playgrounds on six component pages, and every docs page ends with its source
on GitHub and the pages around it.

### Added

- **Other frameworks** — installing in Vite, TanStack Start, React Router and
  Astro, each tried with a production build: creating the project with
  shadcn's template, the fonts from Fontsource and Montserrat's italic, the
  dark class, and hydrating an Astro island with `client:load`.
- **FAQ and troubleshooting** — the true italic, a light page, living next
  to shadcn/ui's own components, the versions needed, Server Components,
  corners, calming the motion, updating an installed component, the language
  of what components say, the licence.
- **Playgrounds** on the Button, Badge, Input, Toggle, Tabs and Progress
  pages: dials for each prop and the corner preset (and live, where there is an
  active part), the component as set, and its JSX to copy.
- **Every docs page ends** with links to its source on GitHub (and to the
  component's or block's) and to the pages before and after it.

### Fixed

- **Installing outside Next** failed: shadcn guessed the font packages from
  the font items' names (`@fontsource-variable/font`). The items now name
  Fontsource's packages, and the font tokens list Fontsource's face names
  ("Montserrat Variable", "Outfit Variable"), which the fonts would otherwise
  not have matched.

## [0.2.4] - 2026-11-04

The rest of what a component library's docs are expected to have: guides for
motion, forms, localization and composition, and references for every colour
and the type scale. Magenta now holds ink at 7 : 1 like the other presets.

### Added

- **Four guides and two references** — Motion (every duration and easing,
  what each named move is for, what reduced motion does to it, timing your
  own), Forms (Field and Form with react-hook-form and zod, errors from the
  server, focus on the first one), Localization (every component prop that
  carries words, sentences with numbers, CJK fonts) and Composition (the
  render prop, links styled as buttons, router links in a Sidebar or a
  Breadcrumb, your own component with useRender); Colours and Typography show
  every token with its contrast and the type scale live.
- **Compass** takes `labels.marker`: one marker's sentence, so a language with
  its own punctuation reads naturally.

### Changed

- **Magenta** is `#ff5daf`, so ink on it is 7 : 1 like every other preset, and
  the picker no longer refuses magenta typed as a colour of your own.
- **The home page's buttons** that go to another page are links styled as
  buttons, read as links.

### Fixed

- **The studio's speed dial** plays at the speed it shows (2× is twice as
  fast) and leaves the waiting loops still under reduced motion.

## [0.2.3] - 2026-11-04

Corners from cut to round, a pattern that flows, the active thing alive, and
docs that are easier to find your way in: search with ⌘K, a page for AI
agents, the keys of every interactive component, an accessibility guide,
the changelog, and references for the utilities and hooks. Round the whole
site with `<html data-zero-radius="md">`.

### Added

- **Live** — set `data-zero-live` on `<html>` (or any element) and the one
  active thing in each group keeps a little motion: a band of light crosses
  the selected tab, a pressed toggle, a switch turned on, a checked box and
  the highlighted row of a select along the slant every few seconds. Off by
  default; `data-zero-live="off"` turns it off inside, and it never runs under
  reduced motion. Components mark their active part with the new `live`
  utility.
- **Pattern** — the `pattern` utility tiles small shapes of zzzUI's own over
  a large dark area at a few percent and lets them flow slowly and smoothly
  without end. Five presets with `data-zero-pattern`: `shapes` (the default),
  `dots`, `cross`, `slant` and `grid`, or `none`; `--zero-pattern-alpha` sets
  the strength. Card headers, empty states, the blocks' backdrops and header
  bars, the examples' bars and the home page's first screen wear it. Still
  under reduced motion.
- **Search the docs** — a search in the site header, and ⌘K anywhere: every
  docs page by its title and description, in the page's language (a Chinese
  page also answers to its English name).
- **AI agents** — a docs page on using zzzUI with coding agents: llms.txt,
  installing through shadcn's MCP server, and rules to paste into AGENTS.md.
- **Keyboard and accessibility** on every interactive component's page (52 of
  them): the keys and what they do, the roles and focus it provides, and what
  is left to you; written from each component's source and the Base UI part it
  wraps. An accessibility guide gathers the rest: the focus frame, contrast,
  reduced motion, the words for screen readers, and how every page is checked.
- **Changelog on the site**, with the version beside the logo, and two
  reference pages: **Utilities** (the slab and its inputs, the panel, the
  pattern, the tilt, the motion utilities) and **Hooks and helpers** (`cn`,
  the motion timings, `useAccent`, `AccentScript`, `chartMotion`).
- **On this page and Copy as Markdown** — beside a docs page on a wide screen,
  its sections with the one being read marked, and a button that copies the
  page as Markdown, made from the page itself.
- **Slider** takes `labels`: a range's thumb names in another language
  (`sliderLabels` holds the English).

- **Corner presets** — set `data-zero-radius` on `<html>` (or on any element
  for what is inside it) to go from cut to round in five steps: `none`, the
  default, keeps the corners cut on the slant; `sm`, `md` and `lg` round them
  instead; `full` turns buttons, inputs, tabs and badges into capsules. A
  rounded preset replaces the cut (it sets the slant to 0); panels, cards,
  tables and alerts round with it, less steeply, through
  `--zero-radius-box`, and outlines and focus frames follow the curve. New
  utilities `rounded-zero-control` and `rounded-zero-box`, and a `--slab-r`
  input for a slab nested in another. Nothing changes unless a preset is set.

### Fixed

- **Pagination and Breadcrumb ellipses** are read as their `label`; the whole
  ellipsis was hidden from screen readers, label and all.
- **A folded Sidebar** (`collapsible="offcanvas"`) is inert, so Tab no longer
  reaches links off the screen; an active `SidebarMenuButton` and
  `SidebarMenuSubButton` carry `aria-current="page"`.
- **Dates and chart totals** render the same on the server and in a browser in
  another language (the calendar's days, seven charts' totals), so the page no
  longer hydrates a different string.
- **No script warning** when the browser renders the head again (switching
  language, a hot reload): AccentScript and the theme script are data blocks
  there; what they do is unchanged.
- **Docs that disagreed with the code**: Accordion's headings are reached with
  Tab, not the arrows; a Tooltip opens at once on keyboard focus and closes on
  Escape; Space chooses in a Radial menu; Input OTP's cells say their place,
  not their character; Accent switch no longer says corners cannot switch.

### Changed

- **Docs navigation** stays in view beside the page and scrolls on its own,
  with the current page brought into it. On a phone the header's Components
  link gives way to the search.

## [0.2.2] - 2026-10-27

Charts, and the site in Chinese: fifty-nine charts in a section of their own,
each installed on its own, every string a component says replaceable, twelve
accent presets with a picker, and hatching that drifts. Install a chart with
`pnpm dlx shadcn@latest add @zzzui/chart-area-gradient`.

### Added

- **Charts** — a section of its own: fifty-nine charts in zzzUI's look, built
  on Recharts — area, bar, line, pie, radar and radial charts and the tooltips
  they share, from the plain ones to stacked, labelled, negative, gradient and
  interactive ones with a select or toggles. Each is a Card holding a Chart,
  one file, installed on its own: `shadcn add @zzzui/chart-bar-stacked`.
  A chart now draws itself when it first comes into view, its marks growing on
  zzzUI's timing (`chartMotion`, a new `--zero-dur-draw`), and at once with
  reduced motion. ChartSwatch is exported, polar axes get the quiet grey, and
  a pie's legend no longer repeats a key.
- **Every built-in string can be replaced** — what the components say by
  themselves (screen-reader sentences, close and copy buttons, the compass's
  points, Claim / Claimed, the accent picker's notes…) now comes from a prop
  with its English default, so an app in another language can say it in its
  own: `labels` where there are several strings (with functions for sentences
  that carry numbers, and the English defaults exported, e.g. `statLabels`,
  `compassLabels`), `label` / `closeLabel` / `removeLabel` / `viewsLabel` where
  there is one. Nothing changes unless you pass them. The site's own accent
  picker speaks Chinese on the Chinese pages.
- **The site in Chinese** — every page of zzzUI's site, docs and guides now
  has a Chinese version under `/zh` (https://zzzui.catforest.dev/zh), written
  for Chinese developers rather than translated, with a language switch in the
  header. English addresses do not change. Code, component names and the
  example apps stay in English.
- **Nine more accent presets** — `amber`, `mint`, `sky`, `violet`, `mono`,
  `yellow`, `leaf`, `iris` and `orchid` join lime, cyan and magenta: twelve in
  all, each keeping ink text on it at 7 : 1 or more. Hover and pressed shades are now mixed from the colour by one
  foundation rule, so `data-zero-accent="custom"` with `--zero-accent` and
  `--color-zero-accent` set inline takes a colour of your own.
- **Accent picker** — the accent from a small button: the colour in use as a
  swatch, opening on the twelve presets and a colour of your own (a colour well
  or hex). A colour too dark for ink text is refused, with its ratio. It keeps
  and remembers the accent as the Accent switch does; the site's header now has
  one at every width.
- **Drift** — `animate-zero-drift` carries the hatching sideways at an even
  pace, by transform (no repaint), one hatch period at a time so the loop has no
  seam; put it on a layer one `--zero-drift-step` wider than its box. The home
  page's first screen drifts and settles into still hatching where the content
  begins; under reduced motion it does not move.

### Changed

- **Accent switch** offers all twelve presets; `accents` picks which, and its
  value may be a colour of your own (`"#rrggbb"`). `AccentScript` restores a
  remembered colour of your own before the page paints. The hook it is built on,
  `useAccent`, is exported, with `accentContrast` and `MIN_CONTRAST`.

## [0.2.1] - 2026-10-26

Composite examples: whole screens that put many components to work, with two
new components and an accent you can switch. Install the new pieces with
`pnpm dlx shadcn@latest add @zzzui/ticker @zzzui/sparkline @zzzui/accent-switch`.

### Added

- **Accent presets and the Accent switch** — `data-zero-accent="cyan"` (or
  `lime`, `magenta`) on `<html>` or any element recolours zzzUI; the switch lets
  visitors choose and remembers it, and `AccentScript` applies a remembered
  choice before the page paints. The site's header has one.
- **Ticker** — a band of short news that scrolls across a screen without end,
  stops while pointed at or focused, and stands still under reduced motion.
- **Sparkline** — a trend the size of a word: a line through a run of numbers,
  quiet grey or, with `hot`, in the accent; screen readers hear the run in words.
- **Gauge `tone="quiet"`** — a grey fill, for a reading among many where only the
  notable ones should wear a colour.
- **Signal board example** (`/examples/signal-board`) — a news aggregator built
  from the components: a live ticker, readings, a heat-ranked board walked with
  J and K beside a preview, topics, and each story's coverage and thread in a
  sheet. It answers to the accent switch.
- **Ops console example** (`/examples/ops-console`) — an afternoon on call: a
  live wall of services (error-budget gauges, latency sparklines), an alert
  queue to acknowledge, and an incident whose war room is built from the chat
  components beside its runbook, resolved by holding. What happens is reported
  in a Feed in the corner.

### Changed

- **Tabs' hotkey hints** are no longer shown on a touch screen, where there is
  no keyboard to press them; the keys still work wherever there is one.

### Fixed

- **Input group with a disabled button** — a disabled button in the well (a
  Send button, with nothing written yet) no longer disables the whole field: the
  disabled look and the blocked pointer now follow the input alone.

## [0.2.0] - 2026-10-26

zeroUI is now zzzUI: a new name, a new registry namespace (`@zzzui`) and a new
home at https://zzzui.catforest.dev. The old domain redirects, and the code
installed in your project does not change.

### Changed

- **zeroUI is now zzzUI**, a fan-made tribute to Zenless Zone Zero (unofficial,
  not affiliated with HoYoverse or the game). The site moves to
  https://zzzui.catforest.dev and the registry namespace to `@zzzui`:
  `pnpm dlx shadcn@latest registry add @zzzui=https://zzzui.catforest.dev/r/{name}.json`.
  Pages on the old domain redirect to the new one and its registry files still
  answer; a project set up with `@zeroui` needs `@zzzui` added once, since items
  now name their dependencies under it. The `zero` prefix in the code (tokens,
  classes, `components/zero/`) is unchanged, so installed components keep
  working.

### Fixed

- Pages that show code went stale on the Worker after fifteen minutes and tried
  to regenerate, which the site's static cache cannot do; under load some came
  back incomplete. Their cached code now lasts a year (every deploy rebuilds
  them anyway).

## [0.1.7] - 2026-10-25

Pieces for a game's community screens (a post card and a masonry wall, a
profile chip, a reward track, tab hotkeys), three blocks built from them, and
a new Examples section whose first app, the Courier board, puts the blocks
together under one top bar.

### Added

- **Post card** and **Masonry** — a community post with its cover, view count,
  author and a leaning title, packed into a wall of columns.
- **Profile chip** — avatar, name, an experience bar and the level on one
  slanted slab.
- **Reward track** — a season-pass page: rewards per level, claimed, ready or
  locked.
- **Tab hotkeys** — `TabsList` takes two keys that step through the tabs from
  anywhere, like a game's shoulder buttons.
- **Three more blocks** — a community feed with a post sheet, level rewards
  with claim and claim all, and a daily schedule of shifts.
- **Examples** — a new section of the site with whole apps; the first is the
  Courier board, built from the blocks under one top bar.

### Fixed

- A long title in a Dialog, Sheet or Alert dialog, rotated by the tilt, could
  rise out of the top of its panel. Titles that carry content (dialogs, sheets,
  docs pages, blocks) are now level, black and italic; rotation is kept for
  short display lettering, through the new `tilt` utility, which keeps room
  above for the rise.

## [0.1.6] - 2026-10-25

Six more game pieces (a dialogue box, a compass, floating damage numbers, an
event feed, stat comparison and a radial menu) and three more blocks: a title
screen, a pause menu and a character select.

### Added

- **Dialogue** — a speaker on a slab, a line typed out, a blinking mark to
  continue, and replies picked with the number keys.
- **Compass** — a heading strip with the eight points, and markers for
  objectives at their bearings that wait at the edge when out of view.
- **Floating text** — damage numbers, crits and heals that pop, rise and fade
  where something happened.
- **Feed** — what just happened, as bands sliding in at the edge of the
  screen.
- **Stats** — an item's numbers and how they compare with what you have.
- **Radial menu** — a wheel of choices picked by the pointer's direction or
  the arrow keys.
- **Three more blocks** — a title screen with an arrow-key menu, a pause menu
  toggled with Escape, and a character select with a roster, ratings and a
  held deploy.

## [0.1.5] - 2026-10-25

Game pieces and whole game screens: a health bar with a damage trail, an
inventory, a hold-to-confirm button, a rolling counter, an objective tracker,
and five blocks (settings, a mission briefing, a loadout, a leaderboard, a HUD)
installed with one command. Guides, and checks at phone width.

### Added

- **Gauge** — a health bar on the slanted well: when it drops, a pale trail
  stays where it was and catches up after a beat, so the size of a hit stays
  readable. Segments, tones, and a `low` mark under which it turns red and
  breathes.
- **Inventory** — square slots with a rarity glow, a count in the corner, a
  cooldown sweep and the hatching when empty; the grid is one Tab stop and the
  arrow keys move through it.
- **Hold button** — a button that has to be held until a fill runs across it,
  with an optional hotkey, for what should not happen by accident.
- **Counter** — a number that rolls to each new value and throws the change
  off it.
- **Objectives** — an objective tracker with a slanted mark per state and a
  strike drawn through what is done.
- **Six item icons** — crate, cell, flare, key, chip and kit, for slots.
- **Blocks** — whole game screens installed with one command, each one file
  in `components/blocks/` that brings the components it uses: a settings menu,
  a mission briefing, a loadout, a leaderboard and a HUD. The home page now
  has a working HUD.
- **Guides** — longer reads in the docs: building a game settings menu, a
  health bar with a damage trail (with the Gauge or from scratch), and theming
  zeroUI with its tokens.
- **Phone-width checks** — the accessibility check and the screenshot
  regression also run at 375 px, and a page that scrolls sideways fails.
- Foundation: `--zero-dur-hold`, the `pulse` animation, `--zero-slot`, and the
  `roll` and `float` transitions in `motion.ts`.

### Fixed

- On a phone, the docs' props tables scroll inside their box; they can now be
  reached and scrolled from the keyboard too.
- The studio's "Copy CSS" wrote colours under their theme names
  (`--color-zero-accent`), which a host project's Tailwind utilities do not
  read; it now writes the names the registry declares (`--zero-accent`).

## [0.1.4] - 2026-10-25

Rarity tiers, the Cut-in with the glitch and cut-in motions, right-to-left
support, and a pass for accessibility: brighter quiet text and red, and focus
frames that now always show. The home page puts the later components to work.

### Added

- **Rarity** — five tiers of worth, common to legendary, as colour tokens and as
  a `rarity` on Badge (its fill), Card (a top edge) and Item (its title and
  start edge), the way a game grades its loot.
- **Cut-in** — a band thrown across the screen for a moment that matters: it
  wipes in on the slant, its title glitches as it lands, and it wipes out.
- **Glitch and cut-in motion** — the `glitch` utility (a few stepped jumps
  with a red and a blue ghost) and the `cut-in` wipe, on two new timings,
  `--zero-dur-glitch` and `--zero-dur-cut`; both are still under reduced
  motion.
- **Direction** — Base UI's direction provider under zeroUI's name, for
  right-to-left pages. The slant does not mirror.

### Changed

- **The home page puts the later components to work** — a dispatch console
  with a command palette that raises toasts, a channel you can type into, and
  the week in a chart. The share card and the README count all 63 components.
- **Quiet text and red are brighter** — `--color-zero-text-3` is now #8c8c8c
  and `--color-zero-danger` #f2543a, so small labels and error text pass WCAG AA
  contrast on the ground and on panels.
- **Slider names its thumbs** — an `aria-label` on the Slider reaches each
  thumb's input (with "from" and "to" on a range).
- **SidebarInset takes `render`**, for a page that already has a `<main>`.
- **Calendar reads days by their number first** ("27 October 2026, Tuesday").

### Fixed

- **Focus frames that never showed** — a focused Slider thumb, a checked
  Checkbox, Radio or Switch, and every outline frame (links, accordion
  headings, bubbles, items, the calendar's menus) now show the yellow frame
  when reached from the keyboard.
- **Native select inside a Field** is named by its FieldLabel.

## [0.1.3] - 2026-10-25

The chat pieces (messages, bubbles, attachments, code blocks, agent traces, a
message scroller and a questionnaire), a Form, several values in the Combobox,
and floating and inset sidebars.

### Added

- **Form** — Base UI's form around Fields: validation on submit, a server's
  errors shown in each field, and fieldsets under leaning legends.
- **Several values in the Combobox** — with `multiple`, chosen items sit in the
  field as small slabs, each with a button that takes it out.
- **Floating and inset sidebars** — the Sidebar as a panel standing off the
  edge, or on the black ground with the page set in beside it.
- **Chat pieces** — Message, Bubble (a square box with the corner toward the
  speaker cut off), Marker, Attachment, Code block (line numbers, copy, added
  and removed lines), Trace (an agent's steps), Message scroller (keeps to the
  newest turn) and Questionnaire (one question at a time).
- **Arrow down and copy icons.**

## [0.1.2] - 2026-10-25

Twenty-eight more components: disclosure and toggles, commands, more inputs
and overlays, layout pieces, and the calendar, carousel, chart and resizable
panels. zeroUI is now MIT-licensed.

### Added

- **MIT license** — zeroUI can be used, changed and shared freely, with the
  copyright notice kept.
- **Accordion** — sections that open one at a time, divided by quiet lines,
  each heading led by a slanted sliver that lights with the accent while open.
- **Collapsible** — a panel that unfolds to its own height in place and folds
  back faster.
- **Toggle** — a Button that stays down, filled with the accent while on.
- **Toggle group** — toggles cut on both sides, nesting in a row, for one value
  or several.
- **Separator** — a quiet line, across or upright.
- **Command** — a search over a list of actions, always open: type to narrow
  it, Enter to run the highlighted one; inline, or floating as a ⌘K palette.
- **Combobox** — Input's well that suggests as you type, over Select's panel
  and rows.
- **Context menu** — the Dropdown menu, opened where you right-click.
- **Menubar** — a black bar of menus that open one after another.
- **Hover card** — a preview panel that opens while a link is pointed at.
- **Submenus in the Dropdown menu** — a row that opens another menu beside it.
- **Input OTP** — a one-time code in slanted cells, a tall leaning character
  to each, filled by typing or pasting.
- **Input group** — Input's well with text, icons, keys or small buttons at
  either end.
- **Button group** — buttons set close and cut on both sides so they nest.
- **Native select** — the browser's own select in Input's well.
- **Kbd** — a key to press, as a small raised slab.
- **Label** — a control's name in leaning type, outside a Field.
- **Alert dialog** — a Dialog that asks before something that cannot be
  undone and waits for an answer.
- **Drawer** — a panel that comes up from the bottom with a slanted grip,
  follows the finger and swipes away.
- **Navigation menu** — a row of menus sharing one panel of links that
  resizes and slides between them.
- **Item** — one thing in a list: a mark, a leaning title with a line
  beneath it, and actions.
- **Empty** — what a place shows when it has nothing in it yet.
- **Scroll area** — scrollbars with a thin track and a slanted thumb.
- **Aspect ratio** — a box that keeps a ratio of width to height.
- **Spinner** — the spinner icon, turning, still under reduced motion.
- **Calendar** — a month of slanted day cells for one day or a range, with
  month and year menus.
- **Carousel** — slides to drag or swipe, raised slab arrows, and a row of
  slanted pips.
- **Chart** — Recharts in zeroUI's colours: quiet axes, slanted swatches and a
  panel tooltip, with five series colours taken from the tokens.
- **Resizable** — panels with a draggable edge and a slanted grip.

## [0.1.1] - 2026-10-24

Twenty-one more components, in five families: forms, overlays, feedback, data
display and navigation. Running text now has its own typeface.

### Added

- **Checkbox** — a small slanted well that fills with the accent when checked,
  an ink check springing in; an indeterminate minus for a box that stands for
  several others. It sizes with the label beside it.
- **Radio group** — the same well for one choice of several; the chosen one
  holds a slab of the accent, nested like the Tabs slab in its track.
- **Switch** — a slanted track and a slab that springs across to the other end
  when turned on, the track filling with the accent.
- **Textarea** — several lines in the same sunken well as Input, growing with
  what is typed, and the Field's control inside a Field.
- **Slider** — a slanted track with an accent fill and slab thumbs that lift to
  the accent while dragged; one value, or two for a range.
- **Dialog** — a panel over a dimmed page, with a black header bar holding a
  tilted title and a close button in its corner; it opens out of its centre and
  folds back faster.
- **Sheet** — a dialog that slides in from any edge of the screen and holds on
  to it.
- **Popover** — a panel beside its trigger for a few lines or a small form.
- **Tooltip** — a one-line label on a light slab cut on both sides, opening on
  hover and on keyboard focus.
- **Dropdown menu** — actions in Select's rows, filled with the accent while
  highlighted, with icons, shortcuts, checkbox and radio rows, and a red row
  for destructive actions.
- **Alert** — a message set into the page in four tones (info, success,
  warning, danger), each with its own slanted badge and its start edge in the
  tone's colour.
- **Progress** — a thin slanted track filling with the accent, a segmented
  gauge whose cells light up one by one, and a block sweeping back and forth
  when the amount is unknown.
- **Skeleton** — loading placeholders as blocks, slanted text lines and
  control-sized slabs, with a faint glint passing along the slant.
- **Toast** — messages that slide into the bottom-right corner in Alert's
  tones, stack three high, swipe away to the right and leave on their own,
  with an optional action button.
- **Done icon** — a check knocked out of the badge, beside alert and info.
- **Card** — a square-cornered box with a black header bar for the title and
  an action, the content and a footer; an interactive card lights its outline
  in the accent when pointed at.
- **Table** — column heads on a black bar in small leaning capitals, quiet
  lines between rows, a row that lights under the pointer and a selected row
  with the accent on its edge.
- **Badge** — a small slab cut on both sides in four variants, with an icon or
  as a link.
- **Avatar** — a round picture or initials in an ink ring, in the three
  control heights, with a status dot and overlapping groups.
- **Breadcrumb** — the pages above this one in leaning type, set apart by
  short slanted bars; the current page is the brightest.
- **Pagination** — pages as small slabs cut on both sides, nesting like the
  tabs, the current one filled with the accent.
- **Sidebar** — a black, hatched strip of rows for an app's side, the current
  page in the accent; it folds away or down to an icon rail with tooltips,
  opens as a sheet on phones, and toggles with ⌘B / Ctrl+B.
- **More and sidebar icons** — three small leaning slabs for what is left
  out, and a frame with its side column filled.
- **Waiting motion** — a loop timing for things that repeat while something
  loads: a sweep for an unknown amount and a glint across placeholders, both
  still under reduced motion.

### Changed

- **Two typefaces** — what you read or type (running text, descriptions, the
  values in Input and Select) is now set in Outfit, compact and orderly, while
  labels, buttons and tabs keep Montserrat's heavy italics. Installing any
  component brings both fonts; placeholders are now upright.
- **Code in Martian Mono** — the docs' code blocks and install commands are
  set in a wide, geometric monospace that sits with the heavy italic labels,
  instead of a thin, neutral one.
- **Select's list holds still under reduced motion** — it now only fades, like
  every other popup.

## [0.1.0] - 2026-10-24

The first release: a dark-only component library with a game-UI look, built on
shadcn and Base UI, at https://zeroui.catforest.dev.

### Added

- **Install from a shadcn registry** — add the `@zeroui` namespace to a shadcn
  project once, then `shadcn add @zeroui/button` (or input, field, select,
  tabs, icons). The code lands in your project, yours to change; the first
  component also writes the foundation into your stylesheet and loads
  Montserrat in your layout.
- **Go dark in one command** — `@zeroui/theme` points your project's shadcn
  variables at zeroUI's colours, so the rest of the page matches.
- **Button** — a slab cut on the slant and outlined in ink: primary, secondary,
  danger and ghost; three sizes; the cut on the end, the start, both sides or
  neither. It drops when pressed, springs back past its rest, and sends a band
  of light across when pointed at.
- **Input** — a sunken well with an accent caret, an icon or an action at
  either end (a search glass, a clear button, a show-password toggle), and a
  red outline when the value is invalid.
- **Field** — label, help text and an error that slides in under a small
  slanted mark, with Base UI's validation.
- **Select** — the same sunken well as a trigger, and a list that grows out of
  it in a box lifted by a double outline; the highlighted row fills with the
  accent and the chosen one carries a slanted mark.
- **Tabs** — an accent slab that springs along a slanted track to the active
  tab; while it slides, the part of each label over it turns dark.
- **Nineteen icons** — solid glyphs drawn for zeroUI on one grid, their strokes
  ending on the same slant as the slabs: chevrons and arrows, check, close,
  alert, info, lock, plus, minus, search, clear, eye, eye-off, external and a
  spinner. They size with the text beside them and take its colour.
- **One foundation under everything** — colours, type, control heights,
  outline weights and a single slant angle as tokens; named timings for every
  motion; the slab, the cut block every component is drawn from. Keyboard focus
  is a yellow frame everywhere, and motion holds still when the system asks for
  reduced motion.
- **Docs for every component** — install commands for pnpm, npm, yarn and bun,
  live demos with their code, how each component behaves, and every prop.
- **A showcase** — the home page puts the components to work in a job board you
  can search, filter, take jobs from and hand them in, and a dial that turns
  the slant under a button, tabs and a field.

[Unreleased]: https://github.com/maosensen/zzzUI/compare/v0.3.2...HEAD
[0.3.2]: https://github.com/maosensen/zzzUI/compare/v0.3.1...v0.3.2
[0.3.1]: https://github.com/maosensen/zzzUI/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/maosensen/zzzUI/compare/v0.2.7...v0.3.0
[0.2.7]: https://github.com/maosensen/zzzUI/compare/v0.2.6...v0.2.7
[0.2.6]: https://github.com/maosensen/zzzUI/compare/v0.2.5...v0.2.6
[0.2.5]: https://github.com/maosensen/zzzUI/compare/v0.2.4...v0.2.5
[0.2.4]: https://github.com/maosensen/zzzUI/compare/v0.2.3...v0.2.4
[0.2.3]: https://github.com/maosensen/zzzUI/compare/v0.2.2...v0.2.3
[0.2.2]: https://github.com/maosensen/zzzUI/compare/v0.2.1...v0.2.2
[0.2.1]: https://github.com/maosensen/zzzUI/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/maosensen/zzzUI/compare/v0.1.7...v0.2.0
[0.1.7]: https://github.com/maosensen/zzzUI/compare/v0.1.6...v0.1.7
[0.1.6]: https://github.com/maosensen/zzzUI/compare/v0.1.5...v0.1.6
[0.1.5]: https://github.com/maosensen/zzzUI/compare/v0.1.4...v0.1.5
[0.1.4]: https://github.com/maosensen/zzzUI/compare/v0.1.3...v0.1.4
[0.1.3]: https://github.com/maosensen/zzzUI/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/maosensen/zzzUI/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/maosensen/zzzUI/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/maosensen/zzzUI/releases/tag/v0.1.0
