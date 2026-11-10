<p align="center">
  <a href="https://zzzui.catforest.dev">
    <img src="public/og.png" alt="zzzUI: a dark, game-UI component library for shadcn, on Base UI" width="100%">
  </a>
</p>

<p align="center">
  <b>English</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://github.com/maosensen/zzzUI/releases"><img alt="Release" src="https://img.shields.io/github/v/release/maosensen/zzzUI?style=flat-square&label=release&color=cde31c&labelColor=161616"></a>
  <a href="LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-cde31c?style=flat-square&labelColor=161616"></a>
  <a href="https://zzzui.catforest.dev/docs"><img alt="shadcn registry" src="https://img.shields.io/badge/shadcn-registry-f4f4ef?style=flat-square&labelColor=161616"></a>
  <a href="https://zzzui.catforest.dev/docs/ai"><img alt="Made for coding agents" src="https://img.shields.io/badge/AI-llms.txt%20%C2%B7%20Markdown%20%C2%B7%20MCP-f4f4ef?style=flat-square&labelColor=161616"></a>
</p>

# zzzUI

**A dark-only React component library with a game-UI look**: slabs cut on one slant, thick ink
outlines, one fluorescent accent. Built on [shadcn](https://ui.shadcn.com) and
[Base UI](https://base-ui.com), installed from a shadcn registry, and made to be set up and used
through a coding agent.

**[Docs](https://zzzui.catforest.dev/docs)** ·
[Blocks](https://zzzui.catforest.dev/docs/blocks) ·
[Charts](https://zzzui.catforest.dev/docs/charts) ·
[Example apps](https://zzzui.catforest.dev/examples) ·
[AI agents](https://zzzui.catforest.dev/docs/ai) ·
[Changelog](https://zzzui.catforest.dev/docs/changelog)

- **83 components, 12 blocks, 59 charts, 30 icons.** The usual parts (forms, overlays, tables,
  menus, chat) and the parts only a game needs: gauges that leave a damage trail, a hotbar,
  cut-ins, objectives, a reward track, a radial menu, and a lattice of slant-cut cells that
  follows the pointer.
- **Code you own.** shadcn copies each file into your project. Change anything; nothing updates
  it behind your back.
- **One angle runs the whole look.** Every cut comes from one token, `--zero-slant`. Change it
  and every button, tab, input and badge re-cuts, with its outline still even.
- **Made for agents.** One prompt sets it up. Every docs page is also Markdown. shadcn's MCP
  server can browse and install it, and a few lines in `AGENTS.md` keep the agent on zzzUI's
  tokens.
- **Accessible underneath.** Base UI handles focus, keyboard and ARIA. Every interactive
  component documents its keys, and everything holds still under reduced motion.

## Quick start

zzzUI needs a project set up for shadcn (`components.json`) on **React 19** and
**Tailwind CSS v4**.

### With a coding agent

Paste this into Claude Code, Cursor, Codex or any agent that can run commands in your project:

```text
Set up zzzUI in this project. zzzUI is a dark, game-UI React component library installed from a shadcn registry. Its docs for agents: https://zzzui.catforest.dev/llms.txt (every docs page is also Markdown at its address plus .md).

1. If there is no components.json, set up shadcn first (zzzUI needs Tailwind CSS v4 and React 19): pnpm dlx shadcn@latest init
2. Add the registry: pnpm dlx shadcn@latest registry add @zzzui=https://zzzui.catforest.dev/r/{name}.json
3. Install the theme and a first component: pnpm dlx shadcn@latest add @zzzui/theme @zzzui/button
4. Load Montserrat's true italic as https://zzzui.catforest.dev/docs.md says (outside Next.js: https://zzzui.catforest.dev/docs/frameworks.md).
5. Copy the rules from https://zzzui.catforest.dev/docs/ai.md (the AGENTS.md block) into this project's AGENTS.md or CLAUDE.md.

Use this project's package manager in place of pnpm dlx. Before using a component, read its page, such as https://zzzui.catforest.dev/docs/button.md.
```

### By hand

Add the `@zzzui` namespace once per project, then add whatever you need:

```bash
pnpm dlx shadcn@latest registry add @zzzui=https://zzzui.catforest.dev/r/{name}.json
pnpm dlx shadcn@latest add @zzzui/button @zzzui/gauge @zzzui/hold-button
```

The first component also brings the **foundation**: the tokens, the motion and the slab shape are
written into your stylesheet, and the fonts are loaded in your layout. Components land in
`components/zero/`.

```tsx
import { Button } from "@/components/zero/button";
import { Gauge, GaugeLabel, GaugeValue } from "@/components/zero/gauge";
import { HoldButton } from "@/components/zero/hold-button";

export function Launch() {
  return (
    <div className="grid gap-4 bg-zero-ground p-6">
      <Gauge value={68} segments={5} tone="rare">
        <GaugeLabel>Shield</GaugeLabel>
        <GaugeValue />
      </Gauge>
      <div className="flex gap-3">
        <Button>Deploy</Button>
        <HoldButton variant="danger" onConfirm={() => {}}>
          Hold to abort
        </HoldButton>
      </div>
    </div>
  );
}
```

Next.js is covered step by step in [Getting started](https://zzzui.catforest.dev/docs). For Vite,
TanStack Start, React Router or Astro, see
[Other frameworks](https://zzzui.catforest.dev/docs/frameworks).

## Built for coding agents

An agent working alone tends to use raw colours, hand-set heights and a light theme. zzzUI
gives it what it needs to use the library as intended:

| What | Where | What it gives the agent |
| --- | --- | --- |
| A setup prompt | [Quick start](#with-a-coding-agent) | Installs the registry, the theme and the rules in one go |
| llms.txt | [`/llms.txt`](https://zzzui.catforest.dev/llms.txt) | Every docs page with one line on what it covers |
| Markdown pages | `/docs/<page>.md`, e.g. [`/docs/button.md`](https://zzzui.catforest.dev/docs/button.md) | The install command, each example's source, the keys and the props |
| The full docs | [`/llms-full.txt`](https://zzzui.catforest.dev/llms-full.txt) | Every page in one file |
| shadcn's MCP server | `pnpm dlx shadcn@latest mcp init --client claude` | Searches `@zzzui` items and installs them by name |
| Rules for `AGENTS.md` | [AI agents](https://zzzui.catforest.dev/docs/ai#agents) | Keeps it on zzzUI's tokens, size presets and dark ground |

Every docs page also has **Copy as Markdown** and **Open in Claude / ChatGPT** at the top.

## What's in the box

| Group | Count | Includes |
| --- | ---: | --- |
| Components | 11 | Button, Input, Field, Form, Select, Checkbox, Radio group, Switch, Slider, Tabs… |
| Overlays | 8 | Dialog, Alert dialog, Sheet, Drawer, Cut-in, Popover, Tooltip, Dropdown menu |
| Feedback | 4 | Alert, Progress, Skeleton, Toast |
| Data display | 8 | Card, Table, Badge, Avatar, Chart, Sparkline, Ticker, Carousel |
| Navigation | 4 | Breadcrumb, Pagination, Sidebar, Navigation menu |
| Disclosure and toggles | 5 | Accordion, Collapsible, Toggle, Toggle group, Separator |
| Commands | 5 | Command, Combobox, Context menu, Menubar, Hover card |
| More inputs | 7 | Input OTP, Input group, Button group, Native select, Kbd, Label, Calendar |
| Layout and the rest | 8 | Item, Empty, Scroll area, Aspect ratio, Spinner, Loader, Resizable, Masonry |
| Chat | 8 | Message, Bubble, Marker, Attachment, Code block, Trace, Message scroller, Questionnaire |
| Game | 15 | Lattice, Gauge, Inventory, Hold button, Counter, Objectives, Dialogue, Compass, Radial menu, Reward track… |

**Blocks**, whole screens in one file each, installed with one command: title screen, settings
menu, loading screen, pause menu, mission briefing, character select, loadout, leaderboard, HUD, community feed,
level rewards and daily schedule.

**Charts**: 59 Recharts charts in zzzUI's look, in seven kinds (area, bar, line, pie, radar,
radial, and tooltips), each its own registry item.

**Foundation**: the tokens, the motion timings, 30 icons drawn for zzzUI, four accent presets,
five rarity tiers, corner presets, right-to-left support and the hooks the components share.

**Guides**: a game settings menu, a health bar with a damage trail, theming, accessibility, motion,
forms, localization and composition.

## Make it yours

Everything is a token on `:root`. Set one again in your own stylesheet and every component
follows:

```css
:root {
  --zero-slant: 8deg; /* a gentler cut than the default 14deg */
}
```

```tsx
// corners: none (cut on the slant, the default), sm, md, lg or full
// accents: lime, amber, mono or yellow, or "custom" with your own colour
<html lang="en" data-zero-radius="md" data-zero-accent="amber">
```

See [Theming](https://zzzui.catforest.dev/docs/guides/theme-tokens),
[Colours](https://zzzui.catforest.dev/docs/colors) and
[Accent switch](https://zzzui.catforest.dev/docs/accent-switch).

## The look, in five rules

1. **Cut, never rounded.** Every block is a slab with its edges cut on one slant; slabs set side
   by side nest into each other.
2. **Lifted by outline, not shadow.** Thick ink outlines and a quiet second line separate the
   layers.
3. **One accent marks what is active**, and one yellow frame marks what has focus.
4. **Motion has a job.** A fast press and a springing release, popups that grow and fold, all of
   it still under reduced motion.
5. **Dark only.** There is no light theme to fall back to; `@zzzui/theme` points shadcn's own
   variables at zzzUI's colours so the rest of the page matches.

## FAQ

**Can it live next to shadcn/ui's components?** Yes. zzzUI's files land in `components/zero/`
and `lib/zero/` and import only each other. They are built on Base UI, while shadcn/ui's may be
built on Radix; both can be in one project, and only what you use is bundled.

**Is it only for games?** No. The same slabs make an ordinary product, such as a shop, a ledger
or a team page. The [home page](https://zzzui.catforest.dev) and the
[example apps](https://zzzui.catforest.dev/examples) show both.

**How do I update?** Install again: `shadcn add` overwrites the files you choose. What changed
is in the [changelog](CHANGELOG.md).

More in the [FAQ](https://zzzui.catforest.dev/docs/faq). The docs site is in English and
[Chinese](https://zzzui.catforest.dev/zh).

## Develop

```bash
pnpm install
~/github/catforest/dev start zzzUI   # the author's process manager; otherwise: pnpm dev
pnpm build          # builds the registry (public/r) and the Markdown docs first
pnpm lint           # Biome
pnpm a11y           # axe over every page, desktop and mobile
pnpm snapshots      # visual snapshots of every demo
pnpm seo:audit      # metadata, sitemap, llms.txt and JSON-LD
```

The dev server runs on port 4374. The site is one Next.js app with three faces: `/` the showcase,
`/docs` the documentation and `/studio` a local-only workbench. The registry is built from
`scripts/build-registry.mts`, and the Markdown docs from `scripts/build-llms.mts`, which reads
each docs page's source. The plan, the phases and every dated decision are in
[docs/plan.md](docs/plan.md); conventions for contributors and agents are in
[AGENTS.md](AGENTS.md).

## A fan work

zzzUI is fan-made and unofficial. Its name is a tribute to Zenless Zone Zero; it is not affiliated
with, endorsed by or connected to HoYoverse (miHoYo) or the game. It uses none of the game's
logos, fonts, icons, art or text: every shape, glyph and sample in it was made for it. It is a
non-commercial open-source project.

## Licence

[MIT](LICENSE) © maosensen, under the [catforest](https://catforest.dev) name.
