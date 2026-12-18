# Warcraft Forever, combined artifact

Live: https://claude.ai/artifact/FgJQuJ8iTzfLbDgw9ngF8w (open a page directly with `#slug`, for example `#roster` or `#la-fogata`).

Eleven pages in one artifact, each in its original style, for the Future Divorced Committee roster and the guild **Almost a Guild** (planned as La Fogata). The shell (`shell.html`) is a top bar with a Pages menu and a home page of cards; each page runs in its own frame from `pages/<slug>.html`.

## How it works
- `src/<slug>.html` are the live page copies from 2026-12-02 (never edited by hand).
- `patches/<slug>.mjs` hold every content change, as find-and-replace entries or functions; `build.mjs` applies them, swaps `window.claude` for `window.WFC`, injects `shim.js` and writes `out/`. A patch that no longer matches stops the build.
- `shim.js` is the bridge: framed pages reach the shell's saved data, user and download capabilities through it. It blocks self-republishing, stores the guild guide's shared state in `fogata/shared`, hides each page's own wordmark, and turns links to the old standalone artifacts into page switches.
- Capabilities on the artifact: db, user (profile scope), downloads. Republish without `capabilities` to keep them.

## Rebuild and publish
1. `node build.mjs`
2. Publish `out/index.html` to the URL above with every `out/pages/*.html` as files.

## Post-launch audit (2026-12-02)
- Retired: Beta Lab Notebook, Reservation Day, Launch Night Playbook, Forja del Gremio (their standalone artifacts still exist).
- Patch Notes: changes later renamed or removed are marked superseded and stop counting; wording is live, not beta; Blizzard's Nov 25 and Dec 1 hotfixes were added (`hotfixes-nov25-dec1.mjs` → `s2/`).
- Guild guide: renamed to Almost a Guild; pre-launch sections removed; the pre-beta class deep dive replaced with a current summary per class; overview, professions, Legacy and campfire facts updated.
- Roster: name cards, Legacy points, profession costs, supply web and rulesets hidden (covered by their own pages, linked from a small panel); stale spec blurbs and racials fixed; "coming up" list from Blizzard's roadmap.
- Legacy Optimizer, Profession Ledger, Addon Codex, Noches de Raid, Class Card Vault: launch facts replace beta assumptions.

## Data
`s/` holds the Patch Notes changes copied from the old artifact; `s2/` the Nov 25 and Dec 1 additions. Browser-only storage (themes, roster UI preferences) stays with the old artifacts.

## Patch Notes rewrite (2026-12-17)
- New "Latest notes" section at the top (`patches/patch-notes-digest.html`, injected by `patches/patch-notes.mjs`): Blizzard hotfixes Dec 3–16 written as patch notes in EN/ES, with a line per character and Analyst's Notes. New hero copy; footer now says "through Dec 16".
- `hotfixes-dec3-dec16.mjs` wrote 34 class/system changes to `s2/`; they were also written to the artifact's `pna_changes` collection so the impact map counts them.
- Only `pages/patch-notes.html` was republished (other pages untouched).

## Other pages refresh (2026-12-17)
- Legacy Optimizer rebuilt (`patches/legacy-optimizer.mjs`): the account earns up to 65 (one per challenge) and every character spends up to 16 independently. All 65 challenges by group, all 21 perks with 5/10-point gates and prerequisites, presets (Leveler, Crafter, Gatherer, Raider). New store key `legacy2`; class-level ticks migrate from `legacy` once.
- Guild guide: new Raids section (sizes, bosses, entrances, Tuesday 11:00 AM AST reset, Onyxia attunement, Conqueror Legacy points), class notes through Dec 15 hotfixes, December profession callout, reset countdown, Hardcore/Extras leftovers fixed.
- Noches de Raid: reset countdown and a raids panel against responses. Profession Ledger: Legacy thresholds only for the six crafting professions, December hotfix panel. Reclutamiento, Discord, Estatutos (soft reserve option, Dec 7 BoP rule), Addon Codex and Card Vault: launch-era wording replaced.
- Published only those 9 pages plus two home-card lines (edited in place in the live index.html, which other threads also changed; `pages.json` carries the same lines).
