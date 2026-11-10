# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: front-end developers building game-related sites (a game's official site, a community
or wiki, a companion tool, an event page) who want the interface itself to look like a game menu,
not a dashboard. They arrive from search, a shadcn registry directory or a shared link, decide in
the first screen whether this look belongs on their project, and then install it.

Secondary: developers already on shadcn browsing for a registry with a distinct look; designers who
look and share.

## Product Purpose

zzzUI is a public, dark-only component library with a strong game-UI look, built on shadcn and
Base UI and installed from a shadcn registry. The code lands in the user's project and is theirs.
Success: a visitor who builds game-flavoured sites leaves the home page with the install commands
run, or with a component page open.

## Positioning

One slant angle (`--zero-slant`, 14°) drives every cut in the library, and slabs are drawn as three
clipped layers so the outline stays even at any angle. Besides general UI it ships game-specific
parts no general library has: HUD gauges, hotbar inventory, cut-ins, reward tracks, radial menus,
dialogue, objectives, and whole blocks (title screen, pause menu, loadout, character select).

## Operating Context

The site has three faces: `/` the showcase, `/docs` the documentation, `/studio` a local-only
workbench. English and Chinese, every visible string written in both. Install is two shadcn CLI
commands. Works in Next, Vite, TanStack Start, React Router and Astro.

## Capabilities and Constraints

- Dark only; no light theme, no theme toggle. Base UI underneath, never Radix.
- Colours, sizes, outlines, the slant and motion come from the token and motion modules.
- Rotate only short display lettering whose length is known; content headings stay level.
- Everything on the showcase is invented for it; demos are real working components.
- Twelve accents the visitor can switch (accent picker), corner presets (`data-zero-radius`).
- Reduced motion is honoured throughout.

## Brand Commitments

- A fan work: the name tips its hat to Zenless Zone Zero and takes nothing else from it. No logos,
  fonts, icons, art, screenshots or text from the game or HoYoverse. The game's name appears only in
  the disclaimer (README, site footer, llms.txt). Non-commercial; MIT licensed.
- Typefaces: Montserrat (display, labels, italic 800–900) and Outfit (text).
- A catforest project.

## Evidence on Hand

Real: about 85 components, 12 blocks, 12 accents, solid icon set drawn in code, MIT licence, the
GitHub repository, versioned changelog. No users, testimonials, download counts or adopters exist;
none may be invented.

## Product Principles

1. Show the components working, never pictures of them.
2. The look is one system: one angle, one outline, one accent at a time.
3. Installing should feel as short as it is: two commands, then the code is yours.
4. Bilingual by writing, not by translating.

## Accessibility & Inclusion

Zero axe violations at desktop and mobile widths is a release gate; focus is always visible;
reduced motion stops everything that travels on its own.
