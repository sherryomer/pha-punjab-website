# Punjab Horticulture Authority (PHA) website

MVP public website for the Punjab Horticulture Authority. Built for handover to PITB.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Leaflet (OpenStreetMap tiles).

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static pages)
```
Needs Node 20+. There is no database, no environment variables and no secrets.

## Where things live
| Path | What |
|---|---|
| `app/` | Pages: home, about, leadership, agencies (+ `[slug]`), parks, projects, trees, services, careers, contact, basant, horse-cattle-show |
| `components/` | UI, interactive district map, park explorer, Basant kites, etc. |
| `lib/data.ts` | Agencies (41), leadership, projects, services, milestones: edit content here |
| `lib/basant.ts`, `lib/show.ts` | Basant 2027 and Horse and Cattle Show content |
| `lib/agencyStats.json`, `public/data/parks.json` | Generated from the PHA Parks and Green Belts data sheet (21 agencies, 1,580 parks) |
| `lib/mapLabels.json`, `public/img/coverage-map.png` | Coverage map image and district label positions |

## Things PITB should know
- **Content is from the PHA Content Brief (17 Nov 2026)**; items are labelled Approved / Proposed / Reported. Verify before launch.
- **Figures differ between sources:** the brief says 1,625 parks / 594 green belts / 2,596 km; the data sheet lists 1,580 / 617 / 1,209 km. The home page headline uses the brief; the park directory and agency pages use the sheet.
- **Only 21 of 41 agencies have park data**; the other 20 show "coming online".
- **Staff contact details** (names, phones, emails) from the data sheet were deliberately left out of the public data.
- **Photos:** `public/photos` and `public/basant` are placeholders (some stock). `public/show` are from the PHA website's Horse and Cattle Show 2025 gallery. Confirm usage rights.
- **Not built yet:** real complaint/NOC/tender submission (forms are UI only), Urdu version, CMS, per-park pages, analytics.
- **Map tiles** use OpenStreetMap; switch to a government/commercial tile provider before production traffic.
- Dates for Basant 2027 (12 to 14 March) follow the brief.
