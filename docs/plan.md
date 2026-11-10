# zzzUI — product plan

zeroUI is a public, dark-only component library with a strong game-UI look: black bars,
charcoal ground, a fluorescent lime accent, slabs with one edge cut on the slant, thick black
outlines, big tilted lettering. It is built on shadcn and Base UI and installed the shadcn way,
from a registry: `pnpm dlx shadcn@latest add https://<site>/r/<component>.json`.

Decisions land here with their date, in the commit that acts on them.

## Decisions

- **2026-10-24 — the library exists.** Working codename zzzUI, public name **zeroUI**. Public from
  the start (track `oss`).
- **2026-10-24 — a clean shadcn project, not yTemplate.** yTemplate is a dashboard starter: Appica
  controls on the matrix's neutral size ladder, light and dark themes with presets, data-view,
  kanban and grid kits. zeroUI builds its own Select and has one theme, so all of that would have
  to be removed and could leak into what the registry ships. Matrix plumbing (ledger, release card,
  analytics, favicon, SEO) is added piece by piece when it is needed.
- **2026-10-24 — Base UI underneath** (`shadcn init --base base`, style `base-maia`), the matrix's
  behaviour engine. Radix is not used.
- **2026-10-24 — dark only.** One set of tokens; the theme provider forces `dark`. Contrast is
  still checked: lime on black, grey on charcoal.
- **2026-10-24 — one app, three faces.** `/` the showcase, `/docs` the documentation (a live demo,
  the props, the install command per component), `/studio` the workbench for tuning tokens and
  motion, which only runs locally and is never deployed.

- **2026-10-24 — zeroUI lives in `src/zero/`.** `foundation/` (tokens.css; motion.css and
  motion.ts, a pair holding the same numbers; slab.css), `components/`, and `lib/utils.ts`, its own
  `cn` that knows the zero type scale (a host project's `cn` would read `text-zero-md` as a colour).
  The registry ships this folder; the app only consumes it. Tokens are namespaced `zero` so they sit
  beside shadcn's variables in a host project.
- **2026-10-24 — one typeface: Montserrat** (variable weight, true italic) behind `--font-zero`.
  Labels are 800–900 and italic; display lettering is also rotated by `--zero-tilt`.
- **2026-10-24 — the slab is three clipped layers, not a border.** The element is the outer shape
  in the outline colour, `::before` the gap, `::after` the fill (with the hatching and the sheen as
  background layers). A border would be cut away on the slanted edges. One angle, `--zero-slant`
  (14°), drives every cut: a slab's cut is its height × tan(slant), and each inner layer is the
  outer shape moved inward exactly, so the outline stays even at any slant and weight.
- **2026-10-24 — focus is the selection frame:** the outline turns yellow and an ink gap opens
  inside it. Yellow on the lime accent is 1.1 : 1, so a yellow outline alone vanishes on the
  primary button; the gap makes the frame read against any fill.

- **2026-10-24 — slab inputs do not inherit** (`@property … inherits: false`); the layers read
  them through copies resolved on the element. A tab inside its track would otherwise take the
  track's fill and outline. Came out of Tabs, the second component, while the foundation was still
  allowed to move. Tabs also added one token, `--zero-inset`: the space between a track and the
  slab that moves inside it.
- **2026-10-24 — Tabs: a parallelogram track, a parallelogram slab.** Both are cut on both sides,
  so the slab sits parallel to the track's cut at either end with no first-or-last special case,
  exactly `--zero-inset` away. The slab springs (`transition.slide`) to the active tab. Each tab
  carries an ink copy of its label clipped to where the slab is that frame, so a label is ink
  exactly where it lies over the accent, never ink on the dark track mid-slide.

- **2026-10-24 — the foundation is settled; cut-in and glitch wait for a component that needs
  them.** Input and Select, the third and fourth components, changed no token, no motion function
  and no slab rule, which is phase 1's exit test. None of the four needed the cut-in or the glitch
  the plan listed among the motion functions, so they are not defined yet: the first component
  family that needs one adds it here with a dated decision, like any other new token.
- **2026-10-24 — popups are rectangles lifted by outline.** A slab's cut follows from a known
  height and a popup's height is whatever its content needs, so popups (Select now; dialogs,
  menus, popovers later) are square-cornered boxes: a thick ink border, a thin quiet line outside
  it, the surface with the hatching. They grow from their trigger on the reveal timing and leave on
  the dismiss timing.

- **2026-10-24 — icons: solid, drawn in code, by the spec in [icons.md](icons.md).** Filled
  shapes on a 24-unit grid; horizontal strokes end in the 1 : 4 slant, diagonals are 45°, corners
  are cut, curves only for things round by nature. Nineteen icons cover what the four components
  and their next uses need. zeroUI draws its own interface icons; yIcon (the matrix's icon
  producer) stays with logos and illustration, because a 16 px glyph has to sit on the pixel grid
  and on the exact slant, which generated images do not control.
- **2026-10-24 — Input holds things beside its text.** `start` and `end` take an icon or an
  `InputAction` (clear, show the password). The input now stretches across the slab and carries
  the padding instead of lying over it, so the slots have room; a click almost anywhere on the
  slab still lands in it.

- **2026-10-24 — zeroUI moves to shadcn's paths** (supersedes "zeroUI lives in `src/zero/`"):
  components and icons in `src/components/zero/`, `cn` and motion in `src/lib/zero/`, the
  foundation CSS in `src/styles/zero/`. On install shadcn rewrites `@/components/…` and `@/lib/…`
  imports to the host's aliases, but would turn `@/zero/lib/utils` into the host's own `cn` and
  flatten `@/zero/components/x` to `@/components/x`; on these paths every import lands where its
  file does.
- **2026-10-24 — the registry is the `@zeroui` namespace.** Install is two commands: once
  `pnpm dlx shadcn@latest registry add @zeroui=https://zeroui.catforest.dev/r/{name}.json`, then
  `pnpm dlx shadcn@latest add @zeroui/button`. Items name each other `@zeroui/…`, so no host is
  baked into the registry (pointing the namespace at localhost tests it). Items: `font`
  (Montserrat), `foundation` (cn, motion, all the CSS), `theme` (the host's shadcn variables drawn
  from zeroUI's tokens: the host goes dark), `icon` and one item per icon plus `icons`, and the
  five components.
- **2026-10-24 — the foundation CSS reaches the host through the item, not an @import.** shadcn
  merges an item's `css` into the host stylesheet but cannot know the path from that stylesheet to
  a file it wrote. `scripts/build-registry.mts` converts `src/styles/zero/*.css`: `@theme`
  declarations go to `cssVars.theme` (shadcn writes them into `@theme inline`; colours as a raw
  `--zero-*` on `:root` plus `--color-zero-*` pointing at it, shadcn's own pattern), everything
  else to `css`. The sheen lost its nested `@media` for this: no hover or reduced motion now set
  its duration to zero.
- **2026-10-24 — installing into a fresh shadcn project works.** `shadcn init -d -b base` (Next,
  no `src/`), the namespace pointed at the local registry, all five components plus theme and
  icons added in one command: imports resolved, the project builds with type checks, and the page
  looks and behaves as the studio does (tabs slide, select opens, clear clears, sheen keyframes
  present). Known gap: shadcn's font item cannot ask for italics, so Montserrat's italic is
  synthesised until the user adds `style: ["normal", "italic"]`; the install message says so.

- **2026-10-24 — SEO through the matrix module, levels 0 and 1.** `src/lib/seo/` came from yPulse
  `matrix:seo --write`; zeroUI's own `src/seo/` lists every public page once (title,
  description, breadcrumb), and the metadata, sitemap, llms.txt and JSON-LD all read it. The
  home page is a product landing page (`SoftwareApplication`, no offers); the docs pages are
  `WebPage`s about it with breadcrumbs; every page embeds the catforest `Organization`. robots
  allows every crawler and names each AI crawler. The share card is drawn with the components
  (`/studio/og`, captured by `pnpm og:capture`, since Chrome's `--screenshot` fires before the
  tab slab hydrates). The audit (`pnpm seo:audit`) is the gate. Live the same day: L0 10/10 and
  L1 21/21 against zeroui.catforest.dev, the sitemap pushed to IndexNow (202), and yPulse switched
  to `seo: public`. Submitting the sitemap in Search Console and Bing is the author's step.

- **2026-10-25 — `tilt`, the foundation's way to lean big lettering** (found by the author: a
  long post title in the board's sheet rose out of the sheet's top). Rotating on the left end
  lifts the right end by width × sin(tilt), so a wide or wrapping heading leaves its box. The
  `tilt` utility (type.css) rotates, makes the heading as wide as its text, and keeps that much
  room above it in a `::before` (a block's percentage padding is a share of its width), rounded
  up to whole pixels so what follows does not land between pixels. Dialog, Sheet and Alert dialog
  titles, the docs' page headings and every block's title use it; the nine block baselines grew
  by their title's room.
- **2026-10-25 — rotation only for short display lettering** (the author: leaning a heading is
  risky, a long one makes the page unpredictable; amends "display lettering is also rotated by
  `--zero-tilt`"). `tilt` stays for lettering whose length is known: the logo, the home page's
  own headings, the share card, a game's name on the title screen, the cut-in. Headings that
  carry content are level, black and italic: Dialog, Sheet and Alert dialog titles, docs and
  guide headings, the examples page, every block's title. The lean of the italic stays.

- **2026-10-25 — SEO level 2: guides.** The docs leads already put the conclusion first and
  `src/seo/keywords.ts` is the keyword map; what level 2 lacked was deep content at its own
  address. Three guides under `/docs/guides` (a settings menu, the damage trail, theming), each an
  `Article` by the brand about the library, breadcrumb through Guides, linking to the components
  and blocks they use. Writing the theming guide showed that the studio's "Copy CSS" exported
  `--color-zero-*`, which a host's Tailwind utilities never read (its theme is `inline` and
  points at the raw `--zero-*`); it now exports the raw names. Level 2 is accepted by the author's
  review.

- **2026-10-26 — accent presets and a switch** (the author asked whether the accent and the
  corners could be switched). Three presets in the foundation, set by `data-zero-accent` on
  `<html>` or any element: lime (the default), cyan, magenta. Chosen for meaning as much as
  contrast: amber sits on the focus yellow and the legendary orange, mint on uncommon, violet on
  epic, coral on danger, ice on rare. A preset sets both names a colour goes by (`--zero-accent`
  for a host's inline-theme utilities, `--color-zero-accent` for components). `AccentSwitch` is a
  radio group of swatches that writes the attribute and remembers only a choice someone made;
  `AccentScript` in `<head>` applies it before paint. The site header carries one. Corners stay
  cut, not rounded: `--zero-slant: 0deg` is the square-corner knob (until the corner presets of
  2026-11-02).

- **2026-10-26 — pages never go stale.** With Cache Components, the docs' cached highlighter gave
  98 of 110 pages Next's default 15-minute revalidate. On the Worker the static-assets cache
  cannot regenerate, so stale pages logged "Dummy queue is not implemented" and, under load, came
  back incomplete (found when a release's checks failed on a long-running preview). The highlighter
  now has a one-year `cacheLife`; deploys rebuild the pages. The check scripts also wait for a page
  to load instead of a fixed 2.5 s, and a page that never loads is reported, not a crash.

- **2026-10-26 — renamed zzzUI** (supersedes "public name zeroUI"). zeroUI was already taken
  several times over. The author chose zzzUI, after Zenless Zone Zero, as an open-source fan work:
  non-commercial, never registered as a trademark, and saying plainly that it is fan-made,
  unofficial and not affiliated with HoYoverse or the game (README, the site's footer, llms.txt).
  Still nothing from the game itself: no logos, fonts, icons, art, screenshots or text. The brand,
  the registry namespace (`@zzzui`) and the domain (zzzui.catforest.dev; zeroui.catforest.dev
  redirects to it, so installs set up with the old namespace keep working) change; the `zero`
  prefix in the code (tokens, classes, `components/zero/`) does not, so installed components and
  the classes written against them stay valid. Risk taken knowingly: the guideline relied on is
  HoYoverse's fan-work guideline for another game; MIT lets others use zzzUI commercially; the
  worst likely outcome is a request to rename. The GitHub repo and the local folder follow last.

- **2026-10-25 — MIT license.** The author chose MIT: GitHub's standard text, copyright
  maosensen. Tags up to v0.1.1 were cut before `LICENSE` existed.

- **2026-10-24 — two faces** (amends "one typeface: Montserrat"). The author likes Outfit's
  compact, orderly letters, but Outfit has no italic, and zeroUI's labels are 800–900 italics. So
  each face sets what it is good at: Montserrat (`--font-zero`, the display face) everything that
  leans — labels, buttons, tabs, Select rows, headings; Outfit (`--font-zero-text`, the text face)
  what is read or typed — running text, descriptions, the values in Input and the Select trigger,
  job titles on the showcase. The text face is never italic (no browser-drawn obliques), so
  placeholders became upright. The registry ships Outfit as `@zeroui/font-text`, a dependency of
  the foundation; `@zeroui/font` stays Montserrat, so v0.1.0 installs keep working. The docs'
  code is Martian Mono, a site choice outside the library.

## Phases

Each phase has an exit test; the next one does not start until it passes.

### Phase 0 — skeleton (2026-10-24, done)

Next 16, React 19, Tailwind v4, Biome, React Compiler, pnpm; shadcn on Base UI with every
component pulled in as a starting point; dark only; port 4374; registered in the matrix (yPulse).

### Phase 1 — the foundation: tokens, motion, icons (2026-10-24, done)

Build four components and distil the foundation out of them, rather than designing the
foundation in the abstract and fitting components to it:

| Component | What it settles |
|---|---|
| Button | press and release, hover, the cut-corner slab, outline weight |
| Input | focus, typing, error, the inset well |
| Select | the popup: open and close, the list, the highlighted row |
| Tabs | the sliding slab with a slanted inner edge, the signature motion |

Out of it come:

- **Tokens** — colour (ground, surface, line, text, accent, danger, rarity), type scale, radius
  (mostly none: corners are cut, not rounded), outline weights, the slant angle, spacing,
  elevation by outline rather than shadow, z-layers.
- **Motion** — a small set of named functions (durations, easings and the transitions built from
  them: press, slide the slab, reveal, the cut-in, the glitch), used by every component and nothing
  ad hoc.
- **Icons** — a specification (grid, stroke, cut corner, black outline) and the twenty or so icons
  these four components need. The full set comes in later phases.

References for the look: yLookbook's Inter-Knot and Band Tuner sections, which were rebuilt from
screenshots with everything newly drawn.

Progress: Button done (2026-10-24): four variants, three sizes, four cuts; tokens, motion and
the slab came out of it, plus the workbench at `/studio`. Tabs done (2026-10-24), second, so the
foundation could still move: it made slab inputs non-inheriting and added `--zero-inset`. Input
and Select are the exit test: they must change no token and no motion function. Input done
(2026-10-24) with no change to tokens, motion or the slab — the first half of the exit test
passed. It brought the Field parts with it (label, description, error) to show its error state.
Select done (2026-10-24), again with no foundation change: **the exit test passed.** Icons done
(2026-10-24): the specification and nineteen icons, replacing the one-off chevrons. **Phase 1 is
complete.**

**Exit:** the four components are done, and building the third and fourth changed no token and no
motion function. If they still change, the foundation is not settled yet.

### Phase 2 — registry and site (2026-10-24, done: v0.1.0)

Progress: the registry is done and installs into a fresh shadcn project (2026-10-24). The docs
are done (2026-10-24): getting started, a page per component and one for the icons, each with the
install commands per package manager, live demos whose shown code is the demo file itself, the
behaviour in words, and a props table per part pointing at the Base UI part underneath. The
showcase is done (2026-10-24): the home page puts the components to work in a job board you can
search, filter, take jobs from and hand them in, lets a dial turn `--zero-slant` under a button,
tabs and a well, and lists every component. The deploy is prepared (2026-10-24): OpenNext on
Cloudflare Workers, the domain in `wrangler.jsonc` and `src/lib/site.ts`, the bundle checked in a
local Workers preview (pages, `/studio` a 404, the registry serving JSON and installing into a
fresh project). **Live since 2026-10-24** at https://zeroui.catforest.dev (Worker version
`bdfd755c`): every route checked, the zone's analytics beacon present once and reporting 204,
and the documented install commands, run against the live registry in a fresh shadcn project,
install all five components, the theme and the icons into a project that builds and renders.
Registered in yPulse; public for SEO the same day (see the SEO decision). Left: v0.1.0.

`registry.json` → `shadcn build` → `public/r/*.json`; installing a component into a fresh shadcn
project works. A docs page per component and the showcase. Deployed on Cloudflare Workers
(`zeroui.catforest.dev` until it earns its own domain). First release v0.1.0.

### Phase 3 onward — the rest of shadcn, by family

Progress: forms done (2026-10-24) — Checkbox, Radio group, Switch, Textarea, Slider. No token or
motion function changed: the small controls reuse the slab, the Tabs nesting geometry
(`--zero-inset` all round, parallel at both ends) and the release timing, and are sized in em so
they follow their label. Textarea is a square box, like popups, since its height is not known.

Overlays done (2026-10-24) — Dialog, Sheet, Popover, Tooltip, Dropdown menu. The family added to
the foundation (allowed for a family, recorded here): `panel` (panel.css), the popup look Select
had written out by hand, and `pop` / `fade` (motion.css), opening and closing on the reveal and
dismiss timings with `--zero-pop-from` / `--zero-pop-to` dropping to no stretch under reduced
motion. Select now uses them. Tooltip is the one overlay that is a slab: a single line has a known
height. No submenus yet.

Feedback done (2026-10-24) — Alert, Progress, Skeleton, Toast. Added to the foundation: the
`--zero-dur-loop` timing (1.6 s; `duration.loop` in motion.ts) for anything that repeats while
waiting, the `zero-sweep` animation (a block carried end to end and back, for Progress with no
value) and the `glint` utility (a faint band dragged along the slant, for Skeleton). Under reduced
motion the loop drops to zero: the sweep's block is drawn as a still dim fill and the glint stays
out of sight. One icon, `done` (a check knocked out of the badge), so each Alert tone has its own
badge. No new colours: the tones are text-2, the accent, the focus yellow and danger. The utility
is `glint`, not `shimmer`: shadcn's stylesheet already has a `shimmer` (a text effect with
`background-clip: text`) that would blank a placeholder in any shadcn project.

Data display done (2026-10-24) — Card, Table, Badge, Avatar (Progress went with feedback). No
foundation change. Card and Table are square-cornered boxes with Alert's border and surface, their
headers on the Dialog's black bar; Badge is the one slab of the family. A slab cannot be hollow
(its outline is painted under the fill), so Badge's `outline` variant is a black well with a quiet
outline, like Input's. Avatar is round, the radius tokens.css keeps for things round by nature,
sized to the three control heights. The docs' sample portraits (`public/samples/`) are drawn for
zeroUI.

Navigation done (2026-10-24) — Breadcrumb, Pagination, Sidebar. No foundation change; two icons,
`more` (three small leaning slabs, for ellipses) and `sidebar`. Breadcrumb's separator is the
slab's slanted edge on its own. Pagination's pages are Button slabs cut on both sides, so they nest
like the tabs. Sidebar keeps shadcn's parts and behaviour (offcanvas or icon rail on wide screens,
a Sheet below 768 px, ⌘B) on a black hatched strip with the Dropdown menu's rows; left out for now:
the floating and inset variants, the drag rail, menu actions and skeletons, and the cookie that
remembers the state (a host can control `open` itself). With navigation, the families planned for
phase 3 are all in.

The rest of shadcn follows in the same way, family by family (2026-10-25): disclosure and
toggles, then commands (Command, Combobox, Context menu, Menubar, Hover card), then what is left.

Disclosure and toggles done (2026-10-25) — Accordion, Collapsible, Toggle, Toggle group,
Separator. No foundation change. Toggle is a Button that stays down (the accent while pressed);
Toggle group's items are cut on both sides so the row nests. Collapsible and Accordion share one
unfolding (`unfold` in collapsible.tsx): Base UI's measured panel height on the reveal and dismiss
timings, instant under reduced motion. Accordion's headings lean, led by a slanted sliver that
lights with the accent while open.

Commands done (2026-10-25) — Command, Combobox, Context menu, Menubar, Hover card. No foundation
change. Command is built on Base UI's Autocomplete (inline, always open, the first match always
highlighted), not on cmdk as shadcn's is: no new dependency, and its items are data, filtered by
their `label`. Combobox is Input's well over Select's panel and rows; chips for several values are
left for later. Context menu and Menubar reuse the Dropdown menu's parts, which gained submenus.

More inputs done (2026-10-25) — Input OTP, Input group, Button group, Native select, Kbd, Label.
No foundation change. Every field here is Input's well: Input OTP's cells (Base UI's OTPField,
each input wrapped in a slab frame through `render`, since an input cannot carry the slab's
layers), Input group (the well with any number of addons), Native select. Button group forces the
both-sides cut on whatever slabs it holds, so the row nests. Kbd is a small raised slab sized in em.

More overlays done (2026-10-25) — Alert dialog, Drawer, Navigation menu. No foundation change.
Alert dialog is the Dialog without its corner close and outside dismissal. Drawer is Base UI's
swipeable drawer in the Sheet's look, with a slanted grip; it moves on the slow timing (a longer
throw than a popup) and returns on the base one. Navigation menu's shared panel resizes on the base
timing and its contents slide in the direction of travel.

Layout and the rest done (2026-10-25) — Item, Empty, Scroll area, Aspect ratio, Spinner. No
foundation change. The scroll thumb leans like a slab; the spinner turns once per half waiting loop
and so stops with the loop under reduced motion.

The last four (2026-10-25), on the libraries shadcn's own use, which the author approved:
Calendar (react-day-picker), Carousel (Embla), Chart (Recharts), Resizable
(react-resizable-panels); the app already had them, the registry items now depend on them. No
foundation change. Calendar's days are slabs cut on both sides, so a week nests and a range is one
slanted band; it reads today's date, so under cacheComponents it renders inside Suspense. Chart's
five series colours are aliases of tokens (`--zero-chart-1…5`), set on the container, not new
colours. A slab cannot be hollow, so today is marked by its number (accent, underlined), not by an
outline. Two names to avoid in data attributes: shadcn's stylesheet defines `data-selected`,
`data-open` and others as custom variants, so an attribute such as `data-selected-single` is never
generated; the calendar uses `data-single`.

The remainder (2026-10-25): Form (Base UI's Form and Fieldset; server errors show in a plain
FieldError, and a Field's own `validate` gives its message, rather than the browser's), Combobox
chips (the field wraps, so it is Textarea's square well, the chips small raised slabs), and the
Sidebar's floating (the strip as a panel) and inset (the strip on the void, SidebarInset a panel)
variants. With these, shadcn's core set has zeroUI counterparts.

Chat done (2026-10-25) — Message, Bubble, Marker, Attachment, Code block, Trace, Message scroller,
Questionnaire. No foundation change; two icons, `arrow-down` and `copy`. A bubble is a
square box (its height is its text) with the one corner toward the speaker cut off at 45°, the
corner rule the icons follow; outlined bubbles keep their corners, since the cut would take the
border. Message scroller and Questionnaire sit on @shadcn/react, as shadcn's own do. Code block
uses the host's monospace face, not Martian Mono, which is the docs' choice. Left: the Direction
provider, which a host can take from Base UI directly.

### Quality (2026-10-25)

- **Accessibility gate.** `pnpm a11y` opens every page in the sitemap in headless Chrome and runs
  axe-core; `--focus` also Tabs through each page and lists any stop that shows no yellow frame.
  It is a release gate (against the Workers preview). The first run found, and these were fixed:
  - `--color-zero-text-3` was #707070, 3.7 : 1 on the ground, under WCAG AA for the small text it
    sets (labels, times, captions). Now #8c8c8c: 5.4 : 1 on the ground, 4.9 : 1 on a panel, still a
    step below text-2. `--color-zero-danger` #e5432c was 4.05 : 1 on a panel; now #f2543a (4.8 : 1,
    and ink on it 5.8 : 1). Both are foundation changes, recorded here.
  - In Tailwind v4, `outline-none` sets the outline style to none, and `focus-visible:outline-(…)`
    only sets the width: such frames never showed. Every outline frame now also says
    `focus-visible:outline-solid`.
  - The Slider styled `focus-visible` on the thumb, but the range input inside it takes focus:
    now `has-focus-visible`. Checked Checkbox, Radio and Switch set their line to ink after the
    focus rule set it to yellow: a checked control now keeps the yellow while focused.
  - Missing names: Select triggers and sliders in demos, the first OTP cell (Base UI hands it the
    Field's label, so an OTP is named through a Field), a native select in a Field (now the Field's
    Control), the calendar's days (read by their number first) and its two navs on one page.
- **Screenshot regression.** `pnpm snapshots` photographs every docs demo (`[data-demo]`) with
  motion held still and compares it, pixel by pixel, with its baseline in `tests/snapshots/`
  (0.1% tolerance for anti-aliasing); `--update` rewrites the baselines after a change that was
  meant. A token change shows up as the demos it moved: changing the accent marks the primary
  button. Two demos move by themselves and are left out (the timed progress bar, the calendar that
  marks today). It is a release gate beside `pnpm a11y`.

- **Phone width** (2026-10-25). `pnpm a11y --mobile` runs the same checks at 375 × 812 with
  mobile emulation, and adds one: a page must not scroll sideways (it names what sticks out, past
  any box that scrolls or clips it). `pnpm snapshots --mobile` keeps a second set of baselines at
  375 px in `tests/snapshots/375/`. The first run found no page wider than the phone, but the
  props tables, which scroll inside their box there, could not be reached from the keyboard: they
  are now a named, focusable region with the focus frame. Both are release gates.

### zeroUI's own (2026-10-25)

- **Rarity** (the phase 1 token list named it; now built). Five tiers, common `#a6a6a6`, uncommon
  `#4fcf6a`, rare `#4a9eff`, epic `#b67cff`, legendary `#ff9b2f`: hues kept clear of the accent,
  the focus yellow and danger, each at least 6.3 : 1 on the ground and 5 : 1 on raised, ink on each
  at least 6.8 : 1. Badge takes a `rarity` fill, Card a top edge, Item a title colour and start
  edge. Card and Item spell the tier type out themselves, so neither depends on Badge.
- **The cut-in and the glitch** (phase 1 named both and waited for a component that needed them;
  the Cut-in is that component). `glitch`: three stepped jumps over `--zero-dur-glitch` (320 ms),
  the heading thrown sideways, sliced, and split into a danger-red and a rare-blue ghost, then
  still; stepped so it reads as a signal breaking up. `cut-in`: a wipe whose edge leans on the
  slant, in on `--zero-dur-cut` (the slow timing) and out at 0.6 of it. Both drop to nothing under
  reduced motion; `--zero-dur-cut` is its own token so that does not also stop what uses slow.
- **The studio** (done): dials for the slant, the outline, motion speed (every timing scaled) and
  four accent presets (hover and pressed shades mixed from the accent), written on the root so
  portalled popups follow; "Copy CSS" exports what changed as a `:root` override to paste into a
  project. Its dials are the zeroUI Slider.
- **Direction**: Base UI's provider re-exported. The slant does not mirror in right-to-left: the
  lean is part of the look, like the italic.

Forms (checkbox, radio, switch, slider, textarea), overlays (dialog, sheet, popover, tooltip,
dropdown menu), navigation (breadcrumb, pagination, sidebar), data display (card, table, badge,
avatar, progress), feedback (toast, alert, skeleton). Each family may add tokens; it does not
change the ones phase 1 settled without a dated decision here.

### Game pieces (2026-10-25)

What shadcn has no counterpart for, and the reason to pick zeroUI over a re-skin: a group of its
own in the docs ("Game"), the nav and llms.txt.

- **Gauge** (Base UI Meter). A drop leaves a pale trail where the fill was, which waits and then
  catches up; a rise sends a faint trail ahead and the fill climbs after. Which layer waits is
  decided by the direction of the last change (React's previous-render pattern). Added to the
  foundation: `--zero-dur-hold` (480 ms, `duration.hold`), the wait, zero under reduced motion;
  the `pulse` animation (opacity dips once a loop) for a gauge under its `low` mark.
- **Inventory.** Slots are square boxes, not slabs: item art needs a square, and a cut corner
  would lose its line on the diagonal. The size is `--zero-slot` (4 rem, new); in the grid the
  columns are `minmax(0, --zero-slot)` so a bag narrows on a phone. One Tab stop with roving focus
  written in the component (Base UI's composite is not public): arrows move in two dimensions,
  Home and End within the row, with Ctrl to the ends. Selected is the accent frame; focus replaces
  it with the yellow.
- **Hold button.** The fill is the slab's hatch layer, a gradient whose stop is `--hold-p`, a
  registered percentage (slab.css) so it can animate. It is run with the Web Animations API, not a
  transition, because Button's press transitions own `transition-duration`. Its pace does not
  change under reduced motion: it says how long to hold.
- **Counter.** Rolls on the new `roll` transition and throws its change on `float` (motion.ts).
  It writes the new value in render and puts the old one back in a layout effect before paint,
  then rolls, so there is no flash of the end value. Numbers default to `en-US`.
- **Objectives.** A mark per state, a strike drawn with a background line growing from the start.
- **Item icons.** crate, cell, flare, key, chip, kit, to the icon spec: thirty icons in all.

### Game pieces, second batch (2026-10-25)

- **Dialogue.** The typing is a reveal of a string (`DialogueText` takes a string, a new `key`
  per line); the box holds a polite live region with the whole current line, since a region that
  remounts with each line may not be announced. Enter or Space anywhere in the box, a click on the
  line, or Continue shows the rest; replies are hidden until the line is whole, and the number
  keys pick them.
- **Compass.** It draws, it does not animate: the game feeds `heading` every frame. Ticks are keyed
  by their unwrapped bearing so they slide instead of jumping at north. Off-view markers wait at
  the nearer edge with zeroUI's chevrons. Its name for screen readers is the heading and each
  marker's turn in words.
- **Floating text.** A hook keeps the list, a layer draws it; each removes itself when its
  animation ends. Decoration, hidden from screen readers. Uses the `float` and `release`
  transitions.
- **Feed.** motion's presence and layout animations: in on `reveal`, out on `dismiss`, the rest
  closing up. Expiry is the caller's (`onExpire`), so the list stays theirs.
- **Stats.** A description list; better or worse depends on `better`, and is said in words.
- **Radial menu.** Pointer direction, not reach, picks an item; arrow keys go round; focus stays
  on the wheel with the picked item as its active descendant. The wheel is round (things round by
  nature may be), its items are slanted squares.

### The board pieces (2026-10-25)

The author asked whether yLookbook's Inter-Knot replica could come in. Not as it is: it is a
replica of the game's forum, measured from screenshots, with the game's name and a logo after
the game's, which "the look is ours" rules out. Its patterns are generic and zeroUI lacked them,
so they are rebuilt here in zeroUI's own language, names and art: components first, then blocks,
then an example app. The lookbook replica stays as it is.

- **Post card.** A square-cornered card (its height is the picture's plus the text's). The title
  holds the one link or button, stretched over the card, so the card is one Tab stop named by its
  title. Covers in the docs are posters made from tokens, item icons and leaning type.
- **Masonry.** CSS columns, not measured in the browser: no layout shift. Reading order is down
  each column, which is stated in the docs.
- **Profile chip.** Fixed height, so a slab; one hidden sentence instead of its parts.
- **Reward track.** Rows with a hidden lead-in ("Level 5, ready to claim") rather than an
  `aria-label` on the list item, which some readers would read instead of its contents.
- **Blocks.** A community feed (the post opens in a Sheet that keeps its content while it
  leaves, and focus returns to the post), level rewards (a `header` switch so an app can show the
  profile once, and a milestone `note` on RewardTier that is never dimmed, after a locked note
  failed contrast at 40% opacity), a daily schedule (the current shift is the list's current item).
- **The example app.** `/examples/board`: the three blocks, unchanged, under one app bar (back,
  profile chip, tabs paged with Q and E). The bar sticks only from `sm` up: on a phone it would
  take a quarter of the screen. `/examples` lists apps; the site header links to it.
- **Tab hotkeys.** On TabsList: two keys that step through the tabs from anywhere outside a
  text field, shown at the track's ends; Tabs now depends on Kbd.

### Composite examples (2026-10-26)

The author asked for examples that combine many components into one working screen, the first
modelled on yLookbook's signal-board (a tech-news aggregator, its made-up data reused).

- **Signal board.** `/examples/signal-board`: a ticker of the latest reports, readings, a board
  ranked by heat (a segmented Gauge per row) with a sticky preview on wide screens, topics with
  their own sparklines, and a Sheet with the story's coverage and thread. It is a page to scan, so
  the keyboard is first-class: J / K and the arrows move the selection, Enter opens it, "/"
  focuses the filter; the keys are on the window and stand aside in text fields and in radio and
  toggle groups, where the arrows already mean something. Rows scroll into view only when keys
  moved them, never on a click.
- **Ops console.** `/examples/ops-console`: an afternoon on call under one bar, three tabs paged
  with Q and E. The wall is a tile per service (error budget on a quiet Gauge that turns red and
  breathes under a quarter, p95 with a Sparkline) that takes a reading every 2.5 s, from a
  wobble that is the same on every load, started after hydration so the server's render and the
  first client render agree. The alert queue acknowledges, and opens the incident. The incident is
  the chat components put to work: a war room (markers for what happened, a runbook bot whose
  Trace follows the incident, a diff, a log file and its lines) with a composer, beside the
  runbook in Objectives, its impact in Stats and a Gauge, and a HoldButton to resolve. The
  runbook is the thread: each step done moves the planner's latency, budget, status, alerts and
  the timeline. Focus follows a control that goes away: an acknowledged alert's button to the
  next one, the last step to the hold, the hold to the composer.
- **What the examples found in the components.** A disabled Send button in an InputGroup
  disabled the whole field (`has-disabled` matched any descendant; now only the input control).
  Tabs' key hints pushed a phone page sideways; they are not shown on a coarse pointer. A grid
  with one implicit column sizes it `auto`, which grows to the widest unbreakable child (a log
  line, a long name): panels that hold such things get `grid-cols-1`.
- **New pieces the signal board needed.** Ticker (written twice and moved by half, the copy hidden and inert;
  still under reduced motion) and Sparkline (sized in em, quiet unless `hot`, said in words to
  screen readers), each with a docs page; Gauge gained a `quiet` grey tone, since a board where
  every row wears the accent says nothing about which matter.

### Blocks (2026-10-25)

Whole screens built from the components, for what a game needs most often: a settings menu, a
mission briefing, a loadout, a leaderboard, a HUD.

- **Registry shape.** `registry:block` items, each one file, `src/components/blocks/<name>.tsx`,
  installed to `@components/blocks/`. Its registry dependencies are read from its imports, so
  installing a block brings exactly the components and icons it uses; blocks import icons file by
  file for that reason. The state is written out in the file (local state, made-up data) so the
  wiring between pieces is visible and easy to replace.
- **Layout follows the block's own box** (container queries, `@container` / `@3xl:` / `@4xl:`),
  not the viewport: the same block sits in a narrow docs column and a wide app.
- **Docs.** `/docs/blocks` lists them; each has its page with the install command, the block live
  (`Block`, which reads the block file like `Demo` reads a demo and marks its box
  `data-demo="block-<name>"` for the screenshot gate) and what it is built from. The breadcrumb
  goes through Blocks. The header links to them, and the home page runs the HUD.
- **Second batch** (same day): a title screen, a pause menu and a character select. The title
  screen's menu is buttons with the arrow keys moving focus between them (not an active
  descendant), so mouse, Tab and keys agree; its title sizes by container units. The pause panel
  is a labelled section, not a dialog, since it is drawn inline and does not manage focus; in a
  game, put it in a Dialog. The roster's cards are toggle buttons with the focus frame on the
  button itself.
- **A HUD's key numbers** are drawn from `data-key` in CSS and given as `aria-keyshortcuts`, so
  they are announced as shortcuts and do not clash with the slot's name.

### More accents (2026-10-26)

The author asked for the accent switch to become a component with more colours, and chose to open
the palette (it had been held to hues that mean nothing else) and to allow a colour of one's own.

- **Twelve presets.** Lime, cyan, magenta, amber, mint, sky, violet, mono, then a third row the
  author asked for: yellow (#ffdc43, the author's), leaf, iris and orchid, the last three from the
  widest gaps left on the hue wheel. Ink on each at 7 : 1 or more. Red (danger) stays out; coral
  too, beside it. Yellow sits near the focus frame's yellow, as lime already did (1.1 : 1): the
  frame's ink gap keeps it visible on an accent fill. Several sit near a rarity tier's hue; the
  docs say to prefer lime, cyan, magenta, leaf or mono on a screen that shows rarity.
- **One rule mixes the shades.** `:where([data-zero-accent])` derives hover and pressed from
  `--zero-accent` with `color-mix`; its zero specificity lets any preset (lime keeps its tuned
  shades) win whatever order the host's stylesheet ends up in. A colour of one's own is then just
  `data-zero-accent="custom"` and the two names inline.
- **A guard, not a promise.** A colour of one's own is applied only if ink text reads on it at the
  presets' floor; the picker says why it refused one, with the ratio, in a polite live note.
- **Two components, one keeper.** `useAccent` reads storage after hydration, writes the target and
  remembers what someone chose; AccentSwitch (a row) and AccentPicker (a swatch button opening a
  popover with the grid and "Your own") both use it. On the whole page the picker's swatch reads
  the accent from CSS, so it is right from the first paint. The site header uses the picker at
  every width; on a phone it drops its chevron to fit.

### Motion on the first screen (2026-10-26)

The author found the home page still. Its first screen now has the hatching drifting sideways, as
a game's waiting screen keeps moving; only there, since a texture moving under text to be read
tires the eye.

- **Drift, in the foundation.** `animate-zero-drift` slides a layer left by one hatch period
  measured along a row (the 6px pitch × √2) and starts again, so the loop has no seam; it moves by
  transform, so nothing is repainted. About 33 px a second. The layer must be one
  `--zero-drift-step` wider than its box. Still under reduced motion.
- **Settling.** The home page's hatching is two layers: the drifting one over the first screen,
  fading out downward, and the still one fading in over the same stretch, so the drift dies away
  where the content begins and the two never stack.

### Two languages (2026-10-27)

The author asked for the site in Chinese as well as English, the whole site at once, the example
apps and demos staying English, and no redirect by browser language.

- **Addresses.** Pages live in `app/[lang]/`. English keeps its bare addresses through an
  afterFiles rewrite to `/en/…` (one rule for a single segment, one for more: a parameter across
  slashes is encoded as `%2F` on Workers, as yIso found the same day); `/en/…` redirects back.
  Static files and routes (the registry, llms.txt, the studio) match before the rewrite.
  `cacheComponents` forbids `dynamicParams`; the layout's `notFound()` for an unknown language
  does the same job.
- **The language in the tree.** Read once per page and layout into React's request cache
  (`enter`), then `pick` and `link` anywhere below on the server, `usePick` in client components.
  Copy is written in place, both languages side by side, so a change to one shows the other.
- **The writing.** Chinese is rewritten, not translated (the i18n-copy skill): the home page and
  getting started by hand, the rest in eight batches by writers, each batch then read by a reviewer
  who saw only the Chinese first, then checked intent against the English. The reviews found the
  same faults across batches (keys as the subject of verbs, 「两侧斜切的斜切块」, 「低调」 for quiet,
  invented timing words); they are rules in docs/i18n-glossary.md now.
- **The face.** Montserrat and Outfit carry no CJK, and the systems' faces stop short of the black
  weight the headings are set in, so Chinese pages load Noto Sans SC (500, 700, 900) in
  unicode-range slices, on their `<html>` only. The registry's foundation is untouched.

### The components' own words (2026-10-27)

Writing the Chinese docs turned up the text the components write by themselves: screen-reader
sentences, button names, the compass's points. Every one of those is now a prop with its English
default, so output is unchanged unless it is passed.

- **Props, not a provider.** Eleven of the twenty-six components that write text are server
  components; a context would make them client components. A component with one string takes a
  `label` (or `closeLabel`, `removeLabel`, `viewsLabel`); one with several takes `labels`, any part
  of a type whose English default is exported (`statLabels`, `compassLabels`…), with functions for
  sentences that carry numbers. Strings already reachable through `children`, `aria-label`,
  `aria-description` or `title` were left as they were; Calendar has DayPicker's own `labels`.
- **Blocks are not in it.** A block is a whole screen with its data written in, made to be edited.
- **The site uses it** where the component is part of the site rather than a demo: the header's
  accent picker speaks the page's language.

### Charts on their own (2026-10-27)

The author asked for Chart to be taken out and made complete. Chosen: a section like shadcn's
charts, every standard type covered, every chart a registry item, and an entrance.

- **A chart is a file, not a component.** Fifty-nine of them in `components/charts/`, each a Card
  holding a Chart with its data written in: copied, then edited, like a block. One catalog
  (`docs/charts/_catalog.ts`) feeds the pages and the registry script, so they cannot disagree.
- **Drawn where it is seen.** ChartContainer mounts the chart when a quarter of it is first on
  screen, and `chartMotion` gives each series zzzUI's timing: no delay, `--zero-dur-draw`, the
  arriving ease. Under reduced motion it is drawn at once and Recharts skips the growing.
- **Plain marks.** Bars stay square-cut rectangles: a slanted end would make a value harder to
  read. The look comes from the colours, the panel tooltip, the slanted swatches and the cards.
- **No game charts this time.** Character stats sit in the radar charts; charts made for game
  screens (drop rates, damage over a fight) were offered and not taken.

### Corner presets (2026-11-02)

The author, comparing with the game the name nods to, where nearly every corner is round, asked
for the corners to be adjustable in steps, as other libraries allow. Decided by the author: a
rounded step replaces the cut rather than adding to it, and the default stays cut. This reverses
the note of 2026-10-26 that corners stay cut.

- **Five steps on one attribute.** `data-zero-radius` on `<html>` or any element: `none` (the
  default, cut on the slant), `sm`, `md`, `lg`, `full`. A rounded step sets `--zero-slant` to 0
  and two radii: `--zero-radius` for slabs (`full` makes capsules) and `--zero-radius-box` for
  panels, cards, tables and alerts, which round less steeply and never become capsules. Like the
  accent presets, a step sets both names a value goes by.
- **The slab keeps its outer box.** Each layer wears a transparent border as wide as its inset,
  with its background clipped inside it and positioned from the outer box, so the inner curve is
  the outer radius less the inset and the outline stays even round a corner, while the default
  draws the same pixels as before. A slab nested in a track (Tabs, Switch) takes `--slab-r`, the
  outer radius less the track's outline and inset, so the two curves are concentric.
- **What stays.** Things round by nature stay round; icons keep their cut corners, being drawn
  paths; the speech bubble keeps its cut corner toward the speaker.

### A pattern that flows, and the active thing alive (2026-11-04)

The author, again from the game the name nods to: a faint grey pattern moves slowly over much of
its dark ground, and an active control keeps a little motion. Decided by the author: the pattern
goes on large dark areas only, and the active motion goes into the components, off by default,
in the style picked from four tried in the studio (the sheen).

- **The pattern.** Small shapes of zzzUI's own, at a few percent, flowing down and to the right
  about 4 px a second, in five presets (`data-zero-pattern`: shapes, dots, cross, slant, grid;
  none). A first cut moved the background a pixel at a time, four times a second, to spare
  repaints; the author found it juddering. It now moves a layer one tile larger than its box by
  transform, smooth and never repainted, so the box clips it (`overflow: clip`): every box that
  wears it was checked at 1280 and 375 for content reaching outside it. The 2026-10-26 rule still
  holds where it was about: nothing flows under text to be read.
- **Live.** `data-zero-live` on any element starts a sheen on the active part of each group,
  once every 3.2 s; "off" stops it inside. It is switched by an inherited animation name, so off
  means no animation at all rather than one paused halfway with a band showing. Flow, beat and
  hatch were tried and dropped: one way of moving, as one slant.

### Finding things in the docs (2026-11-04)

- **Search.** ⌘K or the header's button opens a palette over every docs page, built from the
  docs nav and the page list in src/seo/site.ts: titles and descriptions in the reader's language,
  each word typed required. It is zzzUI's own Command, so the docs use what they document.
- **The nav scrolls on its own** beside the page, which scrolls the content.
- **AI agents** get a page: llms.txt, shadcn's MCP server reading `@zzzui` from components.json,
  and rules for AGENTS.md. No MCP server of zzzUI's own: shadcn's already serves any registry.
- **What mature libraries have and we lacked** (compared with appica.dev/ui, shadcn and Base UI;
  the author took the first of three batches): a changelog page and the version in the header;
  on a wide screen a third column with the page's sections and Copy as Markdown, made from the
  page itself so it never drifts; reference pages for the utilities and the hooks; an
  accessibility guide; and a Keyboard and accessibility section on each interactive component's
  page, from one table (`docs/_lib/a11y.ts`) written against each component's source and the
  Base UI part it wraps. Writing it found four accessibility bugs (fixed) and five places where
  the docs said what the code does not (corrected).
- **The second batch** (2026-11-04): guides for motion, forms, localization and composition, and
  references for colours and typography. Drafted by three writers in parallel
  against the source, after the pages were registered once by the main session so no two writers
  touched a shared file. Drafting found: magenta short of 7 : 1 (now #ff5daf), the focus-yellow
  advice contradicting the code (the ink gap makes the frame read on any fill), the home page's
  link buttons read as buttons (links styled with buttonVariants now, as Base UI advises), the
  studio's speed dial scaling the wrong way and overriding reduced motion, and Compass's sentence
  joined with English punctuation (labels.marker).
- **No right-to-left for now** (decided by the author, 2026-11-04): zzzUI is not aimed at
  right-to-left markets. A drafted RTL guide found a dozen places that do not mirror (the corner
  close button, Drawer's sides, the padding on a slab's cut side, Carousel's and Inventory's
  arrow keys, text-left); it was withdrawn rather than published as a list of gaps, and the
  mirroring is not done. The Direction page (Base UI's provider) stays as it was.
- **The third batch** (2026-11-04): other frameworks, an FAQ, playgrounds, and every page's
  footer (prev / next, its source on GitHub). The frameworks page is written from installs that
  were actually run: shadcn's own templates (vite, start, react-router, astro with `-b base`), the
  registry from the dev server, a production build and a look in the browser for each. They found
  that installing outside Next failed outright (shadcn names the Fontsource package after the font
  item, `font`, unless the item gives a `dependency`) and that, once installed, the fonts did not
  apply (Fontsource's faces are "Montserrat Variable", which the token stack did not list); both
  fixed. Astro needs `client:load` on the island, or a select does not open and the tab slab, which
  is measured in the browser, never appears. A playground writes its code from tokens it builds
  itself rather than highlighting on the client; six component pages have one.
- **The home page as a loadout screen** (2026-11-05): the author found the old home page a
  template (the same grey boxes down the page, no lead and no rhythm). The visitor it is for builds
  game-related sites; the first screen now picks a block and runs it, so they see their own site
  in it before reading a word. The slant dial acts on the whole page, the install sits on a field
  of the accent, and the sixty cards became a codex read from the docs nav. Eyebrow labels over
  headings are gone. Product facts for design work are in PRODUCT.md.
- **AI first, and a README in three languages** (2026-11-05): the author asked how to make
  "built for coding agents, quick to start" stand out. It now runs through every entry point: one
  setup prompt (`src/lib/agent-prompt.ts`) on the home page's first screen and install band, at the
  top of Getting started and the AI page, and in the README; every docs page as Markdown at its
  address plus `.md`, with `llms-full.txt` holding them all, both written at build by
  `scripts/build-llms.mts` from each page's own source (the TypeScript compiler walks the JSX and
  takes the English side of every `pick`), so they cannot drift from the pages; and on each page,
  Copy as Markdown and Open in Claude / ChatGPT. The outline column's own Copy as Markdown, made
  from the page in the browser, went: one Markdown, the same for people and agents (English, like
  llms.txt). The README was rewritten for a public library (what it is, quick start for agents and
  by hand, what is in the box, theming, the five rules, FAQ, develop) in English, Chinese and
  Japanese; the site itself stays English and Chinese.
- **The lattice, a prototype** (2026-11-10): the author wants zzzUI to go past a tribute, with
  motion that surprises, and asked whether shader cards were the way in. Decided against a set of
  unrelated shader cards (every effects library has them, they do not belong to the slab system,
  and WebGL costs a dependency and a context each). Instead one engine in zzzUI's own grammar: a
  grid of cells sheared by `--zero-slant`, each cell a small slab, lit by a field that depends only
  on time (so it pauses, stands still for reduced motion and scrubs), Canvas 2D, one loop for the
  page, nothing glowing. It takes the text colour like an icon. Tried in `/studio/lattice` as ten
  motions, loaders, a backdrop that follows the pointer and card surfaces in rarity colours. The
  technique (a fixed grid, a shape that slides under it) comes from three private lookbook
  sections that replicate other people's work; none of their designs is used. Next, if the feel
  is right: move it to `lib/zero` and `components/zero`, a registry item, docs, the home page's
  first screen, and one timeline-driven block.
- **The lattice ships** (2026-11-10, the author's go-ahead the same day): the engine and the
  motions in `lib/zero`, Lattice and Loader as components with registry items and docs, a `time`
  prop that hands the clock to the caller, and the Loading screen block, whose whole screen is
  worked out from one number so its timeline pauses and scrubs. The home page's first slot is that
  block and the first screen's backdrop is a lattice that follows the pointer. A new family of
  effects, if it grows, builds on this engine rather than beside it.
- **Four accents, not twelve** (2026-11-10): the author kept lime, amber, mono and yellow and
  dropped cyan, magenta, mint, sky, violet, leaf, iris and orchid from the foundation, the Accent
  switch and the Accent picker. Any other colour is still a custom accent (the picker, or
  `data-zero-accent="custom"`), held to 7 : 1 against ink; the four presets are all above 12 : 1.
  Amber and yellow sit near the legendary tier, so a screen that shows rarity uses lime or mono. A
  remembered choice of a removed preset falls back to the default. The first screen quotes the
  number of charts where it quoted the number of accents.

## The look is ours

(Since 2026-10-26 the library is zzzUI, named in tribute to the game; see that decision. What
follows still holds for everything but the name and the disclaimer.)

zeroUI takes its mood from a game UI; it takes nothing else. No logos, fonts, icons, character art
or screenshots from the game or its publisher, and no game name in the product, the package or
the site. Every glyph, illustration and sample string is newly made.
