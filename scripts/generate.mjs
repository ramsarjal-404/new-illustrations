// ============================================================================
// Generator — writes public/illustrations/*.svg + src/data/illustrations.json
// Run:  node scripts/generate.mjs
// ============================================================================
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import * as P from './primitives.mjs';
import { CATALOG, buildFor } from './catalog.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const OUT_SVG = resolve(ROOT, 'public/illustrations');
const OUT_DATA = resolve(ROOT, 'src/data');
mkdirSync(OUT_SVG, { recursive: true });
mkdirSync(OUT_DATA, { recursive: true });

const CATEGORIES = [...new Set(CATALOG.map(e => e.category))];

function svgFor(entry) {
  const inner = buildFor(entry);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${P.VB.w} ${P.VB.h}" width="${P.VB.w}" height="${P.VB.h}" role="img" aria-label="${entry.title} blank state illustration">
<title>${entry.title}</title>
<desc>${entry.desc}</desc>
${P.defs()}
${P.scene(inner)}
</svg>`;
}

const manifest = [];
const seen = new Set();
for (const entry of CATALOG) {
  if (seen.has(entry.id)) throw new Error('Duplicate id: ' + entry.id);
  seen.add(entry.id);
  const svg = svgFor(entry);
  writeFileSync(resolve(OUT_SVG, entry.id + '.svg'), svg, 'utf8');
  manifest.push({
    id: entry.id,
    title: entry.title,
    category: entry.category,
    type: entry.type,
    tags: entry.tags,
    description: entry.desc,
    useCases: entry.use,
    file: `public/illustrations/${entry.id}.svg`,
    slug: entry.id,
  });
}

const data = {
  name: 'Lepidus Blank State Illustration Library',
  version: '1.0.0',
  generated: '2026-07-16',
  count: manifest.length,
  categories: CATEGORIES,
  stateTypes: ['empty', 'error', 'security', 'identity', 'compliance', 'reports', 'workflow', 'action'],
  illustrations: manifest,
};
writeFileSync(resolve(OUT_DATA, 'illustrations.json'), JSON.stringify(data, null, 2), 'utf8');

// Offline data bundle: manifest + raw SVG strings embedded, so the site works
// fully from file:// (preview, copy-code, SVG/PNG export, zip) with no server.
const withSvg = manifest.map(m => ({ ...m, svg: svgFor(CATALOG.find(c => c.id === m.id)) }));
const bundle = { ...data, illustrations: withSvg };
mkdirSync(resolve(ROOT, 'assets'), { recursive: true });
writeFileSync(
  resolve(ROOT, 'assets/illustrations-data.js'),
  'window.LEPIDUS_DATA = ' + JSON.stringify(bundle) + ';\n',
  'utf8'
);

console.log(`✓ Generated ${manifest.length} SVG illustrations`);
console.log(`✓ Categories: ${CATEGORIES.join(', ')}`);
console.log(`✓ Manifest: src/data/illustrations.json`);
console.log(`✓ Offline bundle: assets/illustrations-data.js`);
