# Lepidus — Blank State Illustration Library

A developer-friendly library of **136 original, editable-vector illustrations** for
data security, identity & access, permission analysis,  compliance, audit, reporting and everyday
enterprise SaaS empty/error states.

Every illustration is a **true SVG vector** (paths, shapes and gradients) — not a wrapper around an
embedded PNG — drawn from one shared design system so the whole set reads as a single, calm visual
family. Browse, search, preview, and export any asset as **SVG or PNG at any size**, or download the
whole set (or a category pack) as a ZIP.

![A sample of the soft, lavender blank-state illustrations in a unified family](docs/preview.png)

---

## Highlights

- **136 illustrations**, 10 categories, 8 filterable state types.
- **One visual language** — shared composition, palette, depth and shadow logic; a distinct metaphor per state.
- **No text and no faces inside the artwork** — meaning is carried entirely by object metaphor, so assets drop into any product/locale.
- **Export studio** — SVG download, PNG download, custom width/height, aspect-ratio lock, preset sizes (128 / 256 / 512 / 1024 / 2048), transparent or light-canvas background, slug-based filenames.
- **Bulk** — download all SVGs as a ZIP, per-category packs, and a JSON manifest.
- **Zero dependencies, fully offline** — plain HTML/CSS/JS. The gallery, search, and every export work with no build step and no network calls (SVG source is embedded in a data bundle).
- **Accessible & responsive** — semantic HTML, keyboard navigation, visible focus, reduced-motion support, light/dark themes.

---

## Quick start

The site is fully static. Because it reads a local data bundle, serve it over HTTP (opening
`index.html` directly via `file://` works for most features, but a static server is recommended):

```bash
# from the project root
python3 -m http.server 4178
# then open http://localhost:4178
```

Any static server works equally well:

```bash
npx serve .
# or
npx http-server -p 4178
```

There is **nothing to install and nothing to build** to run the site — the illustrations and manifest
are already generated and committed under `public/` and `assets/`.

---

## Regenerating the illustrations

All SVGs and data files are produced by a small generator (Node 18+, no dependencies):

```bash
node scripts/generate.mjs
```

This (re)writes:

- `public/illustrations/<slug>.svg` — the 136 individual, editable SVG files
- `src/data/illustrations.json` — the machine-readable manifest (metadata only)
- `assets/illustrations-data.js` — the offline bundle the site loads (manifest **+** embedded SVG source)

---

## How the illustration system works

Consistency is enforced in code rather than by hand. Two files define everything:

### `scripts/primitives.mjs` — the shared system

- **Palette** (`C`) and **gradient `defs()`** — one soft lavender/periwinkle palette with muted sage-green
  supporting accents, reused in every file.
- **`scene(metaphor)`** — the shared stage every illustration sits in: soft clouds, light scattered decor
  (dots, rings, plus marks), flanking sage foliage and pebbles, and a soft blurred contact shadow beneath
  the object. One top-left light source (diagonal gradients + a `sheen` highlight and `gOcc` occlusion)
  gives every form the same clay depth. This is why all 136 share the same composition, lighting and atmosphere.
- **Metaphor primitives** — ~55 reusable clay-style objects (folder, file, shield, lock, key, magnifier,
  bell, browser window, dashboard, database, server, cloud, user card/grid, charts, link/chain, node
  graph, waveform, timeline, clipboard, gate, vault, tray, gear, warning, connector, matrix, badge,
  funnel, droplet, and more) plus **state cues** (empty dashed placeholder, faded rows, a clean "all-clear"
  check badge, a soft "none/blocked" ring).

### `scripts/catalog.mjs` — 136 compositions

Each entry maps a use case to a **distinct** central metaphor built from the primitives, and carries all
metadata (title, category, state type, tags, description, recommended use). Depth, shadow, stroke strategy
and palette come from the shared system; only the metaphor and its arrangement change per state.

**Style contract (non-negotiable):** soft pastel lavender base, subtle clay-like 3D, rounded forms,
centered composition, calm mood — **no text, no faces, no harsh contrast, no clutter**. Meaning is always
communicated by object metaphor (e.g. *No Alerts* = a bell with a clean check; *Access Denied* = a locked
gate; *No Risky Permissions* = a permission matrix behind a shield with a clean check).

---

## Adding a new illustration

1. **Reuse or add a primitive** in `scripts/primitives.mjs`. New primitives should be drawn centred near
   local `(0,0)` and use the shared gradients (`url(#gLav)`, `url(#gPearl)`, …) so they match the family.
2. **Add a catalog entry** in `scripts/catalog.mjs`:

   ```js
   { id:'no-widgets', title:'No Widgets', category:'General', type:'empty',
     tags:['widgets','dashboard','empty','tiles'],
     desc:'Use when a dashboard has no widgets added.',
     use:['Widget boards','Customizable layouts','Home tiles'],
     build:()=> M(1.35, P.browserWindow(300,224, /* …metaphor… */ )) },
   ```

   `M(scale, inner)` places a metaphor in the centre of the shared scene; `acc(...)`, `check(...)` and the
   other helpers add secondary objects and state cues.
3. **Regenerate**: `node scripts/generate.mjs`. The new asset, its metadata and its embedded source are
   picked up automatically — the website needs no further changes.

Keep the state type as one of: `empty`, `error`, `security`, `identity`, `compliance`, `reports`, `workflow`, `action`.

---

## Exporting assets

From any illustration's detail panel:

- **Download SVG** — the crisp, editable vector.
- **Download PNG** — rasterized from the SVG on a `<canvas>`, so it is sharp at any resolution.
- **Custom size** — type an exact width/height, or pick a preset (128–2048). Toggle **aspect-ratio lock**
  to keep the 1024×800 ratio.
- **Background** — export a **transparent** PNG, or bake in a **light canvas** background.
- **Copy** — filename (`slug.svg`), full SVG code, or the JSON metadata block.

Bulk options live under **Downloads** (header) and the footer: **All SVGs (.zip)**, **category packs**, and
the **JSON manifest**. The ZIP is built client-side with a small, dependency-free store-only ZIP writer.

---

## Project structure

```
illustration/
├── index.html                     # the website
├── assets/
│   ├── styles.css                 # UI styles (light/dark, responsive)
│   ├── app.js                     # gallery, search, filters, modal, export, zip
│   └── illustrations-data.js      # generated offline bundle (manifest + embedded SVG)
├── public/
│   └── illustrations/             # 136 individual editable .svg files
│       ├── no-data.svg
│       ├── access-denied.svg
│       └── …
├── src/
│   └── data/
│       └── illustrations.json     # generated metadata manifest
├── scripts/
│   ├── primitives.mjs             # shared palette, scene + vector primitive system
│   ├── catalog.mjs                # 136 use-case → metaphor compositions + metadata
│   └── generate.mjs               # generator (writes svg, json, bundle)
├── reference/                     # original style-reference art (PNG-wrapped SVGs, input only)
└── README.md
```

---

## Metadata shape

Each illustration in `src/data/illustrations.json`:

```json
{
  "id": "no-alerts-triggered",
  "title": "No Alerts Triggered",
  "category": "Monitoring",
  "type": "security",
  "tags": ["alerts", "clean", "none", "notifications"],
  "description": "Use when no alerts have been triggered.",
  "useCases": ["Alert centers", "Monitoring rules", "On-call views"],
  "file": "public/illustrations/no-alerts-triggered.svg",
  "slug": "no-alerts-triggered"
}
```

---

## Categories & state types

| Category | Focus |
| --- | --- |
| General | Everyday empty states (no data, results, items, folders, dashboards…) |
| Error | Failures & unavailability (page/desktop error, sync/import/export failed…) |
| Monitoring | Search / discovery / detection (no anomalies, suspicious activity, threats…) |
| Identity | Users, groups, roles, accounts, authentication |
| Access | Permissions, access requests, entitlements, denials |
| Data Security | Sensitive data, exposed/shared files, leaks, vault, quarantine |
| Compliance | Policies, audit, controls, findings, attestations, approvals |
| Reports | Charts, analytics, trends, metrics, summaries |
| Workflow | Tasks, reviews, comments, tickets, jobs, escalations |
| File Actions | Interaction states — drag-and-drop, upload, upload CSV, copy, file deleted |

Filterable **state types**: `empty`, `error`, `security`, `identity`, `compliance`, `reports`, `workflow`, `action`.

---

## Accessibility

- Semantic landmarks, `role="img"` + `<title>`/`<desc>` on every SVG, and screen-reader labels on cards.
- Full keyboard support: `/` focuses search, `Enter`/`Space` opens a card, `←`/`→` navigate the modal, `Esc` closes.
- Visible focus rings, adequate contrast in the UI, and `prefers-reduced-motion` respected.

---

## Deploying

It's a static site — deploy the whole folder to any static host:

- **Netlify / Vercel / Cloudflare Pages** — drag-and-drop or connect the repo; no build command needed
  (or set the build command to `node scripts/generate.mjs` if you want assets regenerated on deploy).
- **GitHub Pages** — push and serve from the root.
- **S3 / any bucket / CDN** — upload as-is.

No server runtime, environment variables, or database required.

---

## Style provenance

The visual direction was extracted from a set of reference empty/error-state illustrations (kept in
`reference/` as input only). Those references embed raster PNGs; this library deliberately does **not**
reuse them — it recreates the same soft, clay-like lavender family as clean, editable SVG vectors, and
extends it to a comprehensive enterprise data-security catalog. Per the style contract, the new artwork
omits the faces present in some references.
