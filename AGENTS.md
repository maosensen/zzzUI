# AGENTS.md

## What this project is

**zzzUI** — a public, dark-only component library with a strong game-UI look, built on shadcn
and Base UI and installed from a shadcn registry. One Next app with three faces: `/` the
showcase, `/docs` the documentation, `/studio` the local-only workbench. The plan, the phases and
their exit tests, and every dated decision: **[docs/plan.md](docs/plan.md) — read it first.**

Rules that hold on every change:

- **Dark only.** There is no light theme; the provider forces `dark`. Never add `dark:` variants
  or a theme toggle.
- **Base UI underneath** (shadcn style `base-maia`). Do not add Radix.
- **`src/components/ui/` is shadcn's neutral set, a starting point, not the product.** zzzUI's
  own components, tokens, motion and icons are what the registry ships; they never import from
  the neutral set once forked.
- **Rotate only short display lettering.** `tilt` (rotation by `--zero-tilt`) is for lettering
  whose length is known (a logo, a hero line, a game's name, a cut-in). Any heading that carries
  content (dialog, sheet, page, block titles) stays level: black italic, no rotation.
- **Foundation first.** Colours, sizes, outlines, the slant, durations and easings come from the
  token and motion modules; a component that needs a value they lack adds it there, never inline.
- **A fan work, and the look is ours.** zzzUI's name tips its hat to Zenless Zone Zero; that is
  all it takes from it. No logos, fonts, icons, art, screenshots or text from the game or its
  publisher (HoYoverse / miHoYo), and the game's name appears only in the disclaimer ("fan-made,
  unofficial, not affiliated with HoYoverse or Zenless Zone Zero"), which stays in the README, the
  site footer and llms.txt. Every glyph and sample string is newly made. The project stays
  non-commercial, and the name is never registered as a trademark (decision of 2026-10-26 in
  docs/plan.md).
- Dev server on port **4374**, run through the workspace manager:
  `~/github/catforest/dev start zzzUI` (never a second `pnpm dev`).
- Feature ledger: `.roadmap/features.yaml` (yPulse `docs/feature-ledger.md`); finishing a feature
  marks it done in the same commit. `CHANGELOG.md` keeps an `[Unreleased]` section.
- Workspace rules (commit by default, release only when asked, identity `maosensen`):
  `~/github/catforest/CLAUDE.md`.

Project conventions for AI coding agents (Claude Code, Cursor, etc.). Read this before making changes.

## Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui (components live in-repo under `src/components/ui/`, edit them freely)
- **Lint & format:** Biome — single tool, do not add ESLint or Prettier
- **Package manager:** pnpm — do not generate `package-lock.json` or `yarn.lock`; delete them if they appear
- **Dev server:** Turbopack (default via `next dev`) — do not fall back to webpack unless there is a concrete incompatibility
- **Path alias:** `@/*` → `src/*`

## Standard libraries

Use these for their respective domains. Do not introduce alternatives without explicit approval.

| Domain | Library |
|---|---|
| Logging | `pino` (+ `pino-pretty` in dev) — import from `@/lib/logger` |
| Client state | `zustand` — stores under `src/lib/stores/` |
| IDs | `nanoid` |
| Animation | `motion` (the package formerly known as framer-motion) |
| Date / time | `date-fns` |
| Server state / fetching | `@tanstack/react-query` — `QueryClient` factory at `@/lib/get-query-client` |
| Theme | `next-themes` — wrapped in `@/components/theme-provider` |
| Forms | `react-hook-form` + `zod` + `@hookform/resolvers` |

**Explicitly out of scope:**
- ❌ `axios` — use native `fetch` (react-query handles caching)
- ❌ ESLint / Prettier — Biome covers both
- ❌ `npm` / `yarn` commands — always `pnpm`
- ❌ `moment` / `dayjs` — `date-fns` only

## Conventions

### File layout

```
src/
├── app/                  # App Router routes, layouts, route handlers
├── components/
│   ├── ui/               # shadcn's neutral set — a starting point, never imported by zero/
│   ├── zero/             # zzzUI components (registry targets @components/zero/…)
│   │   └── icons/        # icon.tsx (createIcon) and one file per icon
│   ├── providers.tsx     # Root provider stack (QueryClient + Theme)
│   └── theme-provider.tsx
├── lib/
│   ├── zero/             # cn.ts (aware of the zero type scale), motion.ts (pairs motion.css)
│   │                     # lattice.ts and lattice-motions.ts (the Lattice's engine and its motions)
│   ├── logger.ts
│   ├── get-query-client.ts
│   ├── stores/           # zustand stores, one file per store
│   └── utils.ts          # shadcn-generated `cn()` for the neutral set
└── styles/zero/          # the foundation's CSS: zero.css imports tokens, motion, slab
```

The paths are shadcn's on purpose: on install, shadcn rewrites `@/components/…` and `@/lib/…`
imports to the host's aliases, so zzzUI files import each other only through
`@/components/zero/…`, `@/lib/zero/…`, or `./` within a folder. Never `@/lib/utils` (it is swapped
for the host's plain `cn`) and never a path ending in `/lib/utils`.

`src/app/studio` is the workbench (dials for the slant and outline, the icon sheet, every
component in every state); it 404s in production builds.

### Site

`/` is the showcase (src/app/[lang]/page.tsx, pieces in `_showcase/`), laid out as a game's loadout
screen: the first screen picks a block and shows it working (`stage.tsx`, over a Lattice that
follows the pointer), one dial re-cuts the
whole page (`slant-band.tsx`, on `[data-slant-root]`), a masonry wall of working app cards
(`app-wall.tsx`, English like every demo; some drop out on a phone), the install on a band of the
accent, and the codex (`codex.tsx`, read from the docs nav, which also gives the counts the
page quotes). No eyebrow labels over headings. `_site/site-header.tsx` is
the bar shared by the showcase and the docs, with the language switch. Everything written into the
showcase is invented for it.

### Languages

The site speaks English and Chinese. Every public page lives in `src/app/[lang]/` and is built for
both; English keeps its bare addresses (a rewrite in next.config serves them from `/en/…`), Chinese
is under `/zh`. The studio, llms.txt, robots and the sitemap stay outside `[lang]`.

- Every page and layout under `[lang]` starts with `await enter(params)`; below it, server
  components read the language with `pick({ en, zh })` and site links with `link("/docs/…")`
  (`@/lib/i18n/server`), client components with `usePick()` (`@/lib/i18n/client`). Never a bare
  `href="/docs/…"`: it would lose the language.
- **Every visible string is written in both languages, in place**: `pick({ en: "…", zh: "…" })`,
  a Prose block as one `pick` of two fragments. A page's title, description and crumb in Chinese
  are its `zh` entry in `src/seo/site.ts` (required). Changing a page's English means changing its
  Chinese in the same commit.
- The Chinese is written, not translated: the user-level `i18n-copy` skill, with the project's
  terms in [docs/i18n-glossary.md](docs/i18n-glossary.md). Component and block names, code, keys,
  the example apps and the demos stay English.
- Chinese pages load Noto Sans SC (`app/_root/shell.tsx`, appended to the zero faces in
  `globals.css` for `:lang(zh-CN)` only); the registry's foundation does not change.

### Docs

`/docs` (src/app/[lang]/docs): one page per component — install commands, live demos, behaviour, a
props table per part. A demo is its own file in `_demos/`; the page renders it and shows that same
file's source, so demo and code cannot drift. Code is highlighted on the server
(`_lib/highlight.ts`, cached with `"use cache"`) in zzzUI's own colours. A new component gets demos,
a page in both languages, and an entry in `_nav.ts`.
A component whose props are few and enumerable can also get a playground
(`_playgrounds/<slug>.tsx` on the shared `_components/playground.tsx`). Every page ends with its
source on GitHub and the pages before and after it (`_components/page-footer.tsx`, from `_nav.ts`).

**For agents.** Every docs page is also Markdown at its address plus `.md`, and `llms-full.txt` holds
them all: `pnpm llms:build` (`scripts/build-llms.mts`, run by `pnpm build`) writes them into
`public/` from each page's source, reading the doc parts (DocHeader, DocSection, Prose, Install,
Demo, Block, PropsTable, A11ySection, CodeBlock) and the English side of `pick`. So write docs with
those parts; text drawn from an array inside a component will not reach the Markdown. The header of
each page offers it (`_components/page-actions.tsx`). The one setup prompt is
`src/lib/agent-prompt.ts`; the README copies it verbatim in all three languages, so change them
together.

### Deploy

Cloudflare Workers through OpenNext: `pnpm cf:build`, `pnpm cf:preview` (port 4378),
`pnpm cf:deploy`. The domain lives in `wrangler.jsonc` and `src/lib/site.ts` together. Deploying
is going live — only when the user says so. Details and the first-launch checklist:
[docs/deploy.md](docs/deploy.md).

### SEO

Rules: yPulse `docs/seo-geo.md` (the user-level `seo-geo` skill is the way in). `src/lib/seo/` is
the matrix module, written by yPulse `pnpm matrix:seo --write` — never edit it here.
zzzUI's own part is `src/seo/`: `site.ts` (every public page with its title and description:
metadata, sitemap, llms.txt and JSON-LD all read it), `graph.ts`, `keywords.ts`. A new public
page gets an entry there, `metadata = pageMetadata(path)` and a `<JsonLd>`. The share card is
`public/og.png`, remade from `/studio/og` with `pnpm og:capture`. Gate: `pnpm seo:audit`
(L0 and L1 all green).

### Registry

`pnpm registry:build` runs `scripts/build-registry.mts` (writes `registry.json`, converting the
foundation CSS into the item's `css` and `cssVars`) and then `shadcn build` (writes `public/r/`).
Both outputs are generated and ignored by git; `pnpm build` runs it first (and then
`pnpm llms:build`, see Docs). A new component gets an
entry in the script. The script's header lists the CSS shapes shadcn can merge — the foundation
CSS must stay within them.

### Logging

- Always import the shared logger: `import { logger } from "@/lib/logger"`
- Don't `console.log` in committed code — use `logger.debug` / `logger.info` / `logger.warn` / `logger.error`
- Log structured objects, not concatenated strings: `logger.info({ userId, action }, "user logged in")`

### State

- **Client-only ephemeral state:** `useState` / `useReducer`
- **Cross-component client state:** zustand store under `src/lib/stores/`
- **Server data:** `@tanstack/react-query` — never put server response data into zustand

### Forms

- Schema first: define a `zod` schema, infer the TS type from it
- Wire to `react-hook-form` via `@hookform/resolvers/zod`
- Don't write manual validation logic alongside zod

### shadcn components

- Run `pnpm dlx shadcn@latest add <component>` to add new ones — don't hand-write equivalents
- Edit generated components in `src/components/ui/` freely; they're owned by this repo
- For new themes / token changes, prefer `pnpm dlx shadcn@latest init --preset <id> --pointer` over manual CSS variable edits

### Provider stack

Root layout wraps children in `<Providers>` from `@/components/providers`. The order is `QueryClientProvider` → `ThemeProvider`. Don't change the order without a reason — `next-themes` reads from `localStorage` and needs to be inside any client-only context.

`<html>` must carry `suppressHydrationWarning` for `next-themes` to work without console noise.

## Common commands

```bash
pnpm dev              # Turbopack dev server
pnpm build            # Production build
pnpm start            # Run production build
pnpm test             # Unit tests (the lattice engine), Node 24
pnpm biome check      # Lint + format check
pnpm biome check --write  # Apply fixes
```

## Before committing

1. `pnpm biome check` passes
2. `pnpm build` passes (catches type errors that dev mode tolerates)
3. No `console.log` in committed code
4. No new top-level dependencies introduced without justification

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
