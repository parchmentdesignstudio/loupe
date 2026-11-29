# Plan: brands, flat tokens and Loupe as the host

Loupe is the front of Parchment's design system. It holds the base: tokens, components and blocks. Each brand (Parchment, mcknny, iamsteve) takes Loupe as its basis and looks like itself, by setting its own values rather than changing Loupe. Each site can feed its own components into Loupe's app, as a section of the navigation, as Storybook's composition does. Loupe never imports from a site.

This is a re-architecture, which is what alpha is for. Each phase ends in a release, and Loupe looks the same after every phase until a brand chooses otherwise.

## The rule: one hop

Editing a value should mean finding it, not following it. Today 110 of the 437 custom properties in `packages/ui/styles/theme.css` and `components.css` are two or more hops from a value, and the worst is seven: `--shadow-raised` → `--shadow-light` → `--shadow-toplight` → `--toplight` → `--bleed` → `--ground-bleed` → `--color-linen-30`.

> Every token is set to a value: a literal, or one token that is itself a literal. Roles never read other roles, and palette colours never read other palette colours. The one exception is `--bleed`, which a layer sets for what sits on it. A component reads its own token with a role as the inline fallback, so the place you edit is the place the value lives.

What that means in practice:

- **Roles** are set straight to a value: `--color-ink: light-dark(var(--color-pine-26), var(--color-cream-95))`, or literals. `--color-inverse: var(--color-ink)` becomes its own line.
- **A palette** is optional in a brand file, and the only hop allowed. A colour used once is written raw in its role.
- **Component colours** are left unset and read with a fallback where they're used: `var(--button-primary-fill, var(--color-primary))`. That is a default, not a chain.
- **Component shape and space** may point at one scale step: `--button-radius: var(--radius-lg)`.
- **Shadows** are written out in full, reading only `--bleed` and the colours a brand feeds in. `--shadow-light`, `--shadow-rim`, `--toplight`, `--sheen`, `--glow`, `--shade` and `--edge` go. Related shadows sit together in one block, such as every button variant's, so they can be compared at a glance. Repetition is accepted: change one recipe, say the marigold button's, then ask an agent to port the change to quiet and danger. That's quicker than following a chain, and each recipe stays readable where it lives.
- **`--bleed`** stays, as context: each layer re-sets it so the edges and tints on it suit its surface. The four `--*-bleed` roles are literals.
- **Spacing and logic** follow the same rule. A value isn't derived from a value derived from a value.

A lint check fails on any token more than one hop from a value, exempting `--bleed` and Tailwind's `@theme inline` bindings. It sits beside `packages/ui/lint/misuse.mjs`, and the rule goes into `skills/loupe/SKILL.md` so agents follow it.

## Phase 1: Parchment as a brand file, flattened

1. Move Parchment's palette and role values out of `styles/theme.css` into `styles/brands/parchment.css`. `theme.css` keeps only what's brand-neutral: the scales and the Tailwind bindings.
2. Flatten as it moves: roles to values, shadows written out, the chains above removed.
3. Add the one-hop lint, and run it in `pnpm lint`.
4. Stop Parchment's palette leaking into sites. `@theme static` gives every site `bg-pine-26` and the rest, and Loupe's olive names already clash with mcknny's own olive scale. Parchment's palette is registered only by Parchment's brand file.

Done when: Loupe's preview looks identical (compare screenshots before and after), the lint passes with no exemptions beyond `--bleed`, and `parchment.css` reads as the template for another brand.

## Phase 2: what a brand can reach

Today a brand can set colour roles, fonts, type sizes and corners. It can't set these, so they become tokens:

1. **Motion:** `--duration-fast`, `--duration-base` and `--ease-standard`. Components hard-code `duration-150` 29 times and `ease-out` 33 times, and the `--animate-*` timings are literal.
2. **Button's depth:** a shadow token per variant, so a brand can have a flat button. Today the recipes are in `src/Button.tsx`.
3. **Font weights:** a token wherever a weight is hard-coded (19 places).
4. **Type on its own:** components carry the brand's body font, so sites stop adding `font-body` to every demo. Done: the brand sets `--typeface-body`, `--typeface-mono` and `--typeface-quote`, and every element that sets a Loupe text size sets `font-(family-name:--typeface-body)` beside it. Loupe no longer sets `--font-sans`, `--font-mono` or `--font-serif`, so a site's own stay its own.
5. **Loupe's own scale names.** `--radius-*`, `--spacing` and `--text-*` are also each site's Tailwind utilities. Decided: they stay on Tailwind's names, as Loupe's values are Tailwind's defaults and its text names (body, control, label, title) don't clash with Tailwind's. A brand changes its corners through component tokens such as `--button-radius`. Revisit if a site needs its own corners or spacing to differ from Loupe's.

Done when: `parchment.css` lists every token a brand can set, and nothing a brand would want is hard-coded in `src/`.

## Phase 3: mcknny as a brand

1. Replace mcknny's `src/styles/loupe.css` with a brand file built from `parchment.css`. It sets every role, including those it leaves at Parchment's values today: primary, on-primary, quiet, accent, highlight, chosen-tint, scrim, danger and the code colours. That's why a primary button on mcknny is still marigold.
2. Make it stand alone: plain custom properties, its palette inlined, its fonts declared, no dependence on the site's Tailwind setup. Loupe's host can then load it.
3. Where mcknny needs more than tokens, the line is:
   - **Looks** (colour, type, corners, depth, pace) are tokens.
   - **A variant in Loupe** when a second brand needs the same thing and it's general, such as a flat button.
   - **Composition** when a brand arranges Loupe's parts differently.
   - **Its own component, in its own section,** when it needs new elements, states or behaviour, as `ActionButton` and `RayText` do. These read the same roles, so they follow the brand.

Done when: mcknny's components page shows Loupe's components looking like mcknny, with no Parchment colour left.

Status: built on mcknny's `claude/mcknny-brand` branch as `src/styles/brands/mcknny.css`. It sets every token Parchment's brand sets, and a sweep of mcknny's Loupe stories in both themes finds no Parchment colour. Primary is avocado lifted to 0.66 lightness with ink on it (5.8:1), quiet is harp, the tones, tints and ray come from the site's palette, and the reds are Parchment's, as the site has none. To get there, Loupe's tones, danger fill, avatar tints and ray became brand roles, as components read Parchment's palette for them.

Left: release Loupe so mcknny can install it, then merge mcknny's branch. The brand's palette steps repeat values from mcknny's `properties.css`, so a change to one is a change to both, until the site's Tailwind theme reads them from the brand.

## Phase 4: Loupe as the host

The host is the existing preview app, `packages/ui/preview`, deployed at loupe.parchment.studio. The navigation has a root per area:

- **Loupe:** foundations, icons, brand, skills. Prose pages.
- **Components:** only what's installable from `@parchment/ui`.
- **Blocks:** Loupe's own compositions.
- **One root per site,** such as mcknny, with its own groups. Site entries aren't merged into Components, which keeps Components meaning "in `@parchment/ui`" and avoids clashes, as mcknny has its own Card, Drawer, Navigation and Switch.

How a site feeds in:

1. **A published index.** `@parchment/ui/docs` exports the type, roughly `LoupeSource { name; version; origin; theme; groups: { name; entries: { id; name; kind: 'component' | 'block' | 'prose'; summary; description; frame; thumbnail?: { light; dark }; code?; props?; slots?; notes? }[] }[] }`. mcknny emits it from `src/pages/components/index.json.ts`, from the plain data already in `src/stories/groups/`.
2. **The site renders its own stories,** in its frames at `/components/frame/{slug}`, which is how Astro stories show in a React app. Frames post their height to Loupe with `postMessage`, since Loupe can't measure across origins. The site allows Loupe to read the index and embed the frames.
3. **Which sites appear.** The deployed Loupe lists only sites committed in `preview/sources.ts`. A local Loupe also reads a git-ignored list, so unreleased work shows only locally. A site that's unreachable shows as unavailable rather than breaking the page.
4. **Each site's root has a cards list,** using a released `DocsCard` and `DocsCardGrid` in `@parchment/ui/docs`, moved from `preview/blocks/card.tsx` without its preview-only imports. Loupe's own index uses the same card.
5. **One page for a site's entry,** which frames it and carries the width, theme and "Open on its own" toolbar. A `prose` entry has no toolbar, which is how the site's overview stops sitting in a component frame.
6. **A brand switcher.** The index's `theme` is the brand file from phase 3. Loupe loads it at `:root`, so Components and Blocks show in that brand.
7. **Routes and search.** `preview/routes.ts` builds its pages when it loads, so it gains a layer for sections that arrive later, and names such as `ui`, `blocks` and `skills` are reserved. `DocsSearch` includes the site's entries, and its placeholder no longer says "components" only.

First step, to prove it, run both locally: mcknny publishes its index, and Loupe shows a mcknny root with one group (Actions, 12 cards) and one framed entry. None of Loupe's own pages change.

Done when: every mcknny story is reachable from Loupe, framed in mcknny's look, with a cards list per group.

## Phase 5: previews and mcknny's page

1. **Card previews.** First try rendering each story's first state straight into its card, scaled down, on the Actions group: it never goes stale and loads no frames. If the stories don't read at card size, the site generates light and dark thumbnails at build time and lists them in its index. A card with neither shows its name, as Loupe's do today.
2. **mcknny's `/components`.** It becomes the frame host and the index. `StoryViewer.astro`, `ViewerShell.tsx` and `src/scripts/viewer.ts` retire once Loupe shows the section.

## Open decisions

- Does mcknny.com/components redirect to Loupe's mcknny section, or keep its own page beside it? Redirecting moves the site's design system onto Loupe's domain.
- Does the deployed Loupe list mcknny, or does mcknny show only when Loupe runs locally?
- After phase 2, does iamsteve get a brand file next, as the test that the contract works for a third brand?

## Also noted

- mcknny pins `tailwind-variants` ^3 and Loupe uses ^4. It works as a nested dependency, but installs twice.
