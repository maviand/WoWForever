# WoWForever

Mario's Warcraft Forever project: the combined guild/roster site, artwork, planners, guides and reference notes.

| Folder | What's in it |
|---|---|
| `00_Start_Here/` | Links and an index of every file |
| `01_Live_Page/` | The standalone Forever roster page and its changelog |
| `02_Artwork/` | Class emblems, name cards (dark/light), portraits, profession icons |
| `03_Planners_and_Logs/` | Roster, profession, Legacy points and guild-name planners (.xlsx), rested-XP calendar (.ics) |
| `04_PDFs/` | Class guides, name reservation cheat sheet, roster one-pager |
| `05_Web_Artifacts/` | Source for the web artifacts. `Combined_Site/` holds the 11-page site: edit `patches/<slug>.mjs`, then run `node build.mjs`; output lands in `out/` |
| `06_Reference_Docs/` | Addon shortlist, sources archive, class expansion notes |

The site is served with GitHub Pages from the repository root: `index.html` forwards to `05_Web_Artifacts/Combined_Site/out/index.html` (also openable locally). `.nojekyll` keeps Pages from hiding files and folders that start with `_`.
