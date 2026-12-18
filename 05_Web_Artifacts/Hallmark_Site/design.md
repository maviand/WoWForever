# Design: WoW Forever Resources

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: atmospheric
- Shape: the hub is Index-First; every other page is an app screen (tools, planners, guild pages)
- Theme: custom, the game's own interface (user rejected Kiln as "not authentic Blizzard" on 2026-12-02): night navy panels with gold frames and corner brackets, Cinzel title capitals, Marcellus interface text, gilded primary buttons, parchment as the light colourway
- Palette sampled from 02_Artwork (name card ground #070B14/#0C152D, frame gold #F2C14E, deep gold #AC8D46, emblem bronze #A86008); no Blizzard logo, font or asset; every footer says fan-made, not affiliated with Blizzard Entertainment
- Axes: dark/roman-serif/chromatic-gold · posture: full-palette
- Voice: the wow-blizzard-style skill governs new copy only (patch-note grammar, digits for game values); existing words stay; La Fogata pages stay in Spanish

## Tokens
`site/site.css` (assembled from `tokens-head.css`, the base rules and `skin.css`) is the source of truth, inlined into every page by `site/build.mjs` at `/*@SITE*/`. Roles:
- Ground `--color-paper`, wells `--color-paper-2`, raised `--color-paper-3`; ink `--color-ink`, `--color-ink-2`, `--color-muted`; rules `--color-rule`, `--color-rule-2`
- Gold: `--color-gold` (frames, gilded primary), `--color-gold-deep` (frame lines), `--color-heading` (all h1/h2/h3 and names; bronze-red on parchment)
- Ramp `--heat-1` to `--heat-6`: bronze to pale gold, marks a climb (skill thresholds), never behind text
- Class colours `--cls-<class>`: the game's identifiers, swatches only
- Faces: Cinzel 600/700 (h1, h2, big figures), Marcellus (everything else). No mono labels
- Radius: 6px frames, 4px inputs and buttons; panels, tables, menus and readout tiles carry the gold frame (`.panel`, `.framed`)
- Legacy names (`--void`, `--panel`, `--gold`, `--goldfill`…) alias the roles so page scripts keep working

## Chrome
- Site bar: wordmark to the hub, a Pages menu (both groups, current page marked), the page's own section links, sync status, theme button
- Page head: crumb to the hub, the page's h1 in gold Cinzel, its lede, a gold flourish divider, figures in framed tiles. No eyebrows
- Footer: the page's own line and a link to all pages
- Links between artifacts: `target="_blank" rel="noopener"`

## Controls
- Primary: gilded gradient plate, dark ink text, 4px radius
- Secondary: dark navy plate with a deep-gold edge that turns gold on hover

## Motion
- Calm: `--dur-short` for controls, `--dur-long` for colour; nothing pulses; reduced motion ends everything at once

## Keeps
Every id, data-* attribute, storage key (`wf_*`, `forever-roster-*`, `la-fogata-*`, `forjaGremio*`), `window.claude.use` call and capability declaration. Republish without `capabilities` so the stored declaration carries forward.

## Pages
`site/pages.json` lists every page, its artifact URL and its group. Hub: https://claude.ai/artifact/FgJQuJ8iTzfLbDgw9ngF8w
