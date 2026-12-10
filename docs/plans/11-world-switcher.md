# Plan 11 - World Switcher: the whole site wears the world

**Status:** done, with the follow-ups listed under Later
**Roadmap phase:** pulls plan 00's "Later" item forward - proposed 2026-12-10, not yet slotted into ROADMAP.md
**Depends on:** 00 (world schema - this plan builds its token layer first), all 41 components x 11 styles (done, commit `09cb6cd`)
**Prototype:** https://claude.ai/artifact/WkLoWfoJNZaFKhj6JnQb8U (private to the owner) - shows every phase below working in a single HTML file

---

## Goal

Pick a world once, in the header, and the entire site changes with it.
That covers the header, sidebar, buttons, fonts, preview canvases, and the components inside them.
The choice survives navigation and reloads, and a shared link opens in the same world.

## Why

The home page already says "One component. Multiple visual worlds."
But on the real site a style is item 6 of 9 in the header and a chip row on each component page.
The site describes worlds but never lets you stand inside one.

The site also already uses shadcn tokens everywhere (`bg-card`, `border-border`, `text-muted-foreground`, `--radius`, `--font-sans` in `app/globals.css`).
So most of the site re-themes with **one block of CSS variables per world**, not a rewrite.
The 451 component style files are already done, and they hardcode their own colors, so components look right no matter what the chrome does.

Plan 00 kept the full-site switcher in "Later" and planned a one-page demo instead.
This plan reverses that on purpose: the prototype showed that the token layer is small, and the whole site is the demo.

## Decisions already made

- **World and mode are separate.** Mode stays light/dark via `next-themes` (`.dark` class). World is a new `data-world` attribute on `<html>`.
- **The URL wins, then the saved choice.** `/components/button/terminal` sets the world to Terminal. Otherwise read `localStorage`. The default is `default`, which is today's look.
- **Tokens live in the registry**, as plan 00 already says: `registry/styles.json` -> `world.tokens.light` / `world.tokens.dark`, using the exact variable names in `globals.css`.
- **No generated CSS file.** `app/layout.tsx` (a server component) builds one `<style>` block from the registry. There is one source of truth and no build step to forget.
- **Dark-only worlds** (aurora, pixel) force dark through `next-themes`' `forcedTheme`. The theme toggle shows as disabled, with a reason.
- **World fonts load lazily.** Each world font goes through `next/font` with `preload: false`, so a browser only downloads the font of the world in use.

## Scope

### Phase 1 - World is site state (pilot: Terminal + Glass)

The smallest version that proves the whole idea end to end.

- [x] Rename the Space Grotesk `next/font` variable from `--font-sans` to `--font-space-grotesk`, and set `--font-sans: var(--font-space-grotesk)` in `:root`. Without this, a world cannot override the site font.
- [x] Add a `world.tokens` object (light + dark) for `terminal` and `glass` in `registry/styles.json`. Use the token values from the prototype's "Copy CSS" panel as a starting point.
- [x] `lib/worlds.ts`: `buildWorldCss(styles)` returns `:root[data-world="x"] { ... }` and `:root.dark[data-world="x"] { ... }` blocks. Render it once in `app/layout.tsx`.
- [x] `components/shared/WorldProvider.tsx`: React context with `world`, `setWorld`. Saves to `localStorage`, sets `data-world` on `<html>`.
- [x] Inline script in `<head>` that sets `data-world` before first paint, the same trick `next-themes` uses, so there is no flash of the default world.
- [x] World picker in `Header.tsx`, next to `ThemeToggle`: a swatch plus the world name, opening a list of the 11 worlds. Worlds without tokens yet still switch the component previews.
- [x] Component page: picking a world navigates `/components/[slug]/[variant]` to the new variant. Landing on `/components/x/terminal` sets the world to `terminal`.
- [x] `scripts/validate-registry.mjs`: if `world.tokens` exists, both `light` and `dark` must be present and have the same keys.

**Done when:** picking Terminal in the header turns the header, sidebar, page background, borders and font terminal-green, it survives a reload with no flash, and a link to `/components/button/glass` opens with the whole site in Glass.

### Phase 2 - Every world, every corner

- [x] Sweep hardcoded palette classes out of the site chrome so they read tokens instead. A grep on 2026-12-10 found 31 files. Fix the chrome ones: `app/page.tsx`, `HeroShowcase.tsx`, `Sidebar.tsx`, `PropExplorer.tsx`, `PropsTable.tsx`, `DesignViewer.tsx`, `StyleNav.tsx`, `app/documents/page.tsx`. Leave `StyleDemo.tsx` and the color panels alone, because they show colors on purpose. Done: all eight chrome files plus `MotionViewer`, `StyleCard`, `ComponentPanel` and the default Badge style (its dark-only zinc colors were unreadable in light worlds).
- [x] Add world extras that shadcn tokens cannot express, wired through `@theme inline` so they become utilities: Done: library cards (`DesignCardPreview`, `StyleComponentCard`, `ComponentPanel`) now use `shadow-card` and `--preview-bg`.
  - `--world-card-shadow` (as `shadow-card`), for neobrutalism offsets and neumorphism double shadows
  - `--world-btn-shadow`
  - `--world-display-font` (as `font-display`), for headings only
  - `--world-bg-fx`, for the aurora glow, glass blobs and pixel grid behind the page
  - `--preview-bg`, next to the existing `--preview-dot` and `--preview-vignette`
- [x] Fonts: pick a pairing per world (table below), add missing fonts to `registry/fonts.json`, and load them with `next/font` and `preload: false`. Done: 7 fonts added, 12 loaders in `lib/world/fonts.ts`.
- [x] Dark-only worlds: `forcedTheme="dark"` while aurora or pixel is active, and a disabled toggle with the label "Aurora is dark-only".
- [x] Write `world.tokens` for the remaining 9 worlds. `default` is today's `:root` and `.dark` values, moved into the registry. Done for all 10 non-default worlds.
- [x] `scripts/audit-world-chrome.mjs` screenshots home, component page, `/components`, World page and Cadence in every world x light/dark, and reports page errors, wrong `data-world` or `dark` class, and horizontal overflow. Run on 2026-12-10: 11 worlds, 100 screenshots, no problems. `audit-style-screenshots.mjs` now honours `BASE`.

**Done when:** all 11 worlds, in light and dark, pass the screenshot audit with no unreadable text, no default-gray chrome left over, and no layout shift when switching.

### Phase 3 - The pages the prototype redesigned

Each item ships on its own.
None of them blocks another.

- [x] Header: 4 main links (Components, World, Templates, Docs) plus a "More" menu for Colors, Typography, Motion and Demo. This also fixes the bug where Search covers "Demo" at 1200px.
- [x] Sidebar: filter input at the top, item count per group, and only the current group open.
- [x] Component page:
  - PropExplorer moves to a right-hand column and drives the main preview, instead of rendering its own separate demo below. Done in `DesignViewer`: enum props are button groups, booleans are switches, and only changed props are passed on. `PropExplorer` itself stays for the World page component view.
  - Replay and Code move to the corner of the preview canvas. Done.
  - A "Take it" bar under the canvas, with Copy for AI as the primary action and Copy code next to it. Done.
  - [x] The `StyleVariantSwitcher` chip row is removed, because the header picker replaces it.
- [x] `/components` grid renders every card in the current world, by loading `styles/{world}.ts` in `DesignCardPreview`. Section components (navbar, hero, pricing) span the full row. Done through `useWorldStyleConfig`, which also drives `ComponentPanel`.
- [x] `/style/[style]` becomes the World page from plan 00 (palette, font pairing, motion, components, ZIP). "World" in the header links to the current world's page. Done: palette, font pairing and radius from the registry above the component grid. "World" in the header follows the picked world. Motion is not shown, because the registry has no per-world motion data yet.

**Done when:** the real site matches the prototype's "Site ui-store" view in every world.

### Phase 4 - Cadence, the world-agnostic demo

- [x] `/demo/cadence`: the landing page from the prototype (async standup app), built only from library components and following the current world. Pages: nav, hero with a check-in card, stats, features, how-it-works tabs, pricing with a monthly/yearly switch, FAQ, signup form, footer. Follows the world through tokens only, so structural looks (neobrutalism hard shadows) come with the world extras above, not from the page.
- [x] Add it to the `/demo` list next to Ember Audio. Ember Audio stays locked to Glass, while Cadence is the one that changes.
- [x] Use the same rules as plan 08: library components plus Tailwind layout only, responsive, no backend, form submit shows a sample-only message.

**Done when:** Cadence renders correctly in all 11 worlds, light and dark, and switching worlds while on the page re-themes it live.

## Font pairing per world (draft, decide in Phase 2)

These are the prototype's picks.
`in fonts.json` means the slug already exists in the registry.

| World | Display | Body | In fonts.json |
|---|---|---|---|
| default | Space Grotesk (today) | Space Grotesk | no - add, it is already the site font |
| glass | Plus Jakarta Sans | Plus Jakarta Sans | no |
| minimal | IBM Plex Sans 300 | IBM Plex Sans | no (only `ibm-plex-mono`) |
| neobrutalism | Archivo Black | Archivo | display yes (`archivo-black`), body no |
| neumorphism | Nunito | Nunito | yes |
| gradient | Outfit | Outfit | no |
| retro | Fraunces | Work Sans | body yes (`work-sans`) |
| terminal | JetBrains Mono | JetBrains Mono | yes |
| aurora | Sora | Sora | no |
| pixel | Press Start 2P (headings only) | JetBrains Mono | body yes |
| material | Roboto | Roboto | yes |

Rule from plan 00 still applies: `world.typography` values are slugs from `fonts.json`, checked by the validator.

## Risks

- **Flash of the wrong world** on first paint, if the inline script is skipped. Phase 1 covers it.
- **Static pages.** Component pages are built with `generateStaticParams`. World is client state plus the URL, never a cookie, so pages stay static.
- **Font weight on first switch.** The first switch into a world downloads its font. `preload: false` and `display: swap` keep the cost to that moment.
- **Readability in loud worlds.** Press Start 2P and uppercase neobrutalism headings are hard to read in long docs pages. `--world-display-font` applies to headings only, and body text always uses the body font.
- **Scope creep.** Phase 3 touches the most visible pages. Ship it item by item, never as one large redesign branch.

## Done when

A visitor picks any of the 11 worlds in the header and the whole site, every page and every component, wears that world in light and dark.
A shared link opens in the same world.
Cadence shows the same thing in a full product page.

## Later

- World transition animation (fade between worlds), as the prototype hints at with the EMS MCP theme fade
- "Build your own world" from the Theme Configurator (plan 03), saved under a custom id in `localStorage`
- `?world=` on every route, not just component pages
- Per-world motion personality from plan 00 applied to site chrome (button press, page enter)
- Structural looks that tokens cannot carry (glass blur on library cards, neobrutalism borders on every control) come from each component's `styles/{world}.ts`. Cadence only wears the tokens, so it is a little flatter than the same section built with the world's styleConfig
- Remove the `companions` field from `registry/designs.json` and the validator once the World page also drops `PropExplorer`
- Fix the 19 ESLint errors that were already in the repo before this plan (mostly "components created during render" in `MotionPanel`, `MotionViewer`, `FontSpecimen` and similar)
