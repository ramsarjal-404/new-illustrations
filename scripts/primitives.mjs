// ============================================================================
// Lepidus Blank State Illustration Library — SVG PRIMITIVE SYSTEM  (v2)
// ----------------------------------------------------------------------------
// Every illustration is a TRUE editable vector composed from these primitives.
// v2 craft upgrades (palette unchanged):
//   • one light source (top-left): diagonal gradients + sheen highlight + bottom occlusion
//   • unified stroke language: solid forms are FILL-ONLY (no containment outlines);
//     only inherently-linear metaphors (rings, shackles, arrows) use strokes
//   • soft, blurred contact shadow instead of a hard flat ellipse
//   • desaturated "all-clear" check so it belongs to the muted family
//   • no text, no faces — per the library's style contract
// ============================================================================

export const VB = { w: 1024, h: 800 };

// ---- Palette ---------------------------------------------------------------
export const C = {
  white:    '#FFFFFF',
  paper:    '#FCFDFF',
  cloud:    '#E7E9F4',
  cloudHi:  '#F1F2F9',
  decor:    '#CBD0E6',
  decor2:   '#D6DBEE',
  pebble:   '#9096B0',
  pebbleHi: '#A7ADC6',
  shadow:   '#B7C0E0',
  stroke:   '#B7BEDA',   // used only for internal structure (grid lines, axes) + state cues
  dash:     '#C2C9E2',
  checkBg:  '#E2E9DE',   // desaturated sage
  checkFg:  '#95AC8D',
  ink:      '#3A4266',
  lavInk:   '#AAB2D6',
};

// ---- Shared gradient + defs block (identical in every file) ----------------
// Light comes from the top-left: gradients run TL(light) -> BR(shadow).
export function defs() {
  return `<defs>
  <linearGradient id="gTop" x1="0.15" y1="0" x2="0.7" y2="1">
    <stop offset="0%" stop-color="#F8F9FD"/><stop offset="100%" stop-color="#E1E5F1"/>
  </linearGradient>
  <linearGradient id="gFace" x1="0.15" y1="0" x2="0.7" y2="1">
    <stop offset="0%" stop-color="#EDF0F7"/><stop offset="100%" stop-color="#D5DAEB"/>
  </linearGradient>
  <linearGradient id="gLav" x1="0.15" y1="0" x2="0.7" y2="1">
    <stop offset="0%" stop-color="#DEE2F2"/><stop offset="100%" stop-color="#B8C0E2"/>
  </linearGradient>
  <linearGradient id="gLavDeep" x1="0.15" y1="0" x2="0.7" y2="1">
    <stop offset="0%" stop-color="#BEC6E4"/><stop offset="100%" stop-color="#97A0CE"/>
  </linearGradient>
  <linearGradient id="gGreen" x1="0.1" y1="0" x2="0.6" y2="1">
    <stop offset="0%" stop-color="#CEDEC7"/><stop offset="100%" stop-color="#A1C099"/>
  </linearGradient>
  <linearGradient id="gGreenDeep" x1="0.1" y1="0" x2="0.6" y2="1">
    <stop offset="0%" stop-color="#ABC8A3"/><stop offset="100%" stop-color="#86AE7E"/>
  </linearGradient>
  <linearGradient id="gPearl" x1="0.15" y1="0" x2="0.7" y2="1">
    <stop offset="0%" stop-color="#FEFEFF"/><stop offset="100%" stop-color="#EDEFF7"/>
  </linearGradient>
  <linearGradient id="gBlue" x1="0.15" y1="0" x2="0.7" y2="1">
    <stop offset="0%" stop-color="#D9E6F6"/><stop offset="100%" stop-color="#AFCBEA"/>
  </linearGradient>
  <linearGradient id="gMetal" x1="0.1" y1="0" x2="0.9" y2="1">
    <stop offset="0%" stop-color="#E3E7F1"/><stop offset="100%" stop-color="#BEC5DC"/>
  </linearGradient>
  <linearGradient id="gInner" x1="0.15" y1="0" x2="0.7" y2="1">
    <stop offset="0%" stop-color="#E8EBF4"/><stop offset="100%" stop-color="#D9DEEE"/>
  </linearGradient>
  <linearGradient id="gSheen" x1="0.1" y1="0" x2="0.35" y2="1">
    <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.6"/>
    <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="gOcc" x1="0.4" y1="0.35" x2="0.7" y2="1">
    <stop offset="0%" stop-color="#8892C6" stop-opacity="0"/>
    <stop offset="100%" stop-color="#8892C6" stop-opacity="0.22"/>
  </linearGradient>
  <filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>
</defs>`;
}

// ---- tiny SVG helpers ------------------------------------------------------
const n = (v) => (Math.round(v * 100) / 100);
export const g = (tx, ty, s, inner) =>
  `<g transform="translate(${n(tx)},${n(ty)})${s !== 1 ? ` scale(${n(s)})` : ''}">${inner}</g>`;
export const rot = (deg, cx, cy, inner) =>
  `<g transform="rotate(${n(deg)},${n(cx)},${n(cy)})">${inner}</g>`;
export const rrect = (x, y, w, h, r, fill, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${fill}" ${extra}/>`;
export const circle = (cx, cy, r, fill, extra = '') =>
  `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}" ${extra}/>`;
export const ellipse = (cx, cy, rx, ry, fill, extra = '') =>
  `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" ${extra}/>`;
export const path = (d, fill, extra = '') =>
  `<path d="${d}" fill="${fill}" ${extra}/>`;
export const line = (x1, y1, x2, y2, stroke, w = 3, extra = '') =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;

// depth overlays: highlight (top-left) + occlusion (bottom-right), clipped to form
export const depthRR = (x, y, w, h, r) =>
  `${rrect(x, y, w, h, r, 'url(#gSheen)')}${rrect(x, y, w, h, r, 'url(#gOcc)')}`;
export const depthPath = (d) => `${path(d, 'url(#gSheen)')}${path(d, 'url(#gOcc)')}`;

// ============================================================================
// BACKDROP  (clouds, light decor, foliage, soft contact shadow)
// ============================================================================
function cloud(cx, cy, s) {
  return g(cx, cy, s, `
    ${ellipse(0, 6, 46, 20, C.cloud)}
    ${circle(-22, 0, 20, C.cloud)}
    ${circle(4, -8, 26, C.cloud)}
    ${circle(30, 2, 18, C.cloud)}
    ${ellipse(-4, -7, 32, 13, C.cloudHi, 'opacity="0.55"')}`);
}
function leafSprig(flip) {
  const s = flip ? -1 : 1;
  const L = (ang, deep) =>
    rot(ang, 0, 0, path(`M0 0 C ${18*s} -6 ${30*s} -34 ${16*s} -64 C ${4*s} -40 ${-8*s} -20 0 0 Z`,
      deep ? 'url(#gGreenDeep)' : 'url(#gGreen)'));
  return `${L(-18*s,false)}${L(6*s,true)}${L(30*s,false)}
    ${line(0,2,2*s,-52,C.checkFg,2.4,'opacity="0.5"')}`;
}
function bush(flip) {
  const s = flip ? -1 : 1;
  return `
    ${path(`M-46 0 C -52 -30 -20 -46 0 -40 C 22 -50 52 -30 46 0 Z`,'url(#gGreen)')}
    ${path(`M0 -40 C 18 -44 40 -28 40 -2 L 0 -2 Z`,'url(#gGreenDeep)','opacity="0.5"')}
    ${line(0,-4,0,-34,C.checkFg,2,'opacity="0.4"')}
    ${line(0,-16,14*s,-26,C.checkFg,1.8,'opacity="0.35"')}
    ${line(0,-22,-12*s,-32,C.checkFg,1.8,'opacity="0.35"')}`;
}
function pottedPlant() {
  return `
    ${path('M-16 0 L16 0 L12 26 L-12 26 Z','url(#gPearl)')}
    ${rrect(-19,-6,38,10,3,'#E4E7F1')}
    ${rot(-16,0,0, path('M0 -2 C 14 -8 20 -34 8 -56 C 2 -34 -2 -16 0 -2 Z','url(#gGreen)'))}
    ${rot(14,0,0, path('M0 -2 C -14 -10 -20 -34 -6 -54 C -2 -32 2 -16 0 -2 Z','url(#gGreenDeep)'))}
    ${path('M0 -2 C 6 -12 4 -34 0 -50 C -4 -34 -6 -12 0 -2 Z','url(#gGreen)')}`;
}
function pebbles(cx, cy, s) {
  return g(cx, cy, s, `
    ${ellipse(0, 0, 18, 11, 'url(#gLavDeep)')}
    ${ellipse(-4, -3, 10, 6, C.pebbleHi, 'opacity="0.55"')}
    ${ellipse(26, 3, 11, 7, C.pebble)}`);
}
export function decor() {
  const plus = (x, y, r) => `${line(x-r,y,x+r,y,C.decor,3)}${line(x,y-r,x,y+r,C.decor,3)}`;
  const ring = (x, y, r) => circle(x, y, r, 'none', `stroke="${C.decor}" stroke-width="3"`);
  const dot  = (x, y, r) => circle(x, y, r, C.decor);
  return `<g opacity="0.85">
    ${plus(292, 262, 7)} ${plus(742, 292, 6)} ${plus(690, 508, 6)}
    ${ring(268, 372, 7)} ${ring(756, 430, 7)} ${ring(330, 182, 6)}
    ${dot(250, 306, 4)} ${dot(786, 356, 4)} ${dot(392, 200, 3.5)} ${dot(654, 176, 3.5)} ${dot(300, 520, 4)}
  </g>`;
}
export function dashedTrail() { // retained for compatibility; no longer placed by scene
  return '';
}

// Assemble the full scene around a central metaphor `inner`.
export function scene(inner) {
  return `${rrect(0, 0, VB.w, VB.h, 0, C.white)}
  ${cloud(302, 238, 0.92)} ${cloud(742, 288, 0.8)} ${cloud(224, 338, 0.56)} ${cloud(812, 232, 0.54)}
  ${decor()}
  ${ellipse(512, 578, 156, 25, C.shadow, 'opacity="0.5" filter="url(#soft)"')}
  <g>${inner}</g>
  ${g(300, 588, 1.0, leafSprig(false))}
  ${pebbles(340, 598, 0.85)}
  ${g(726, 596, 1.0, bush(false))}
  ${g(800, 598, 0.8, pottedPlant())}
  ${g(236, 602, 0.66, leafSprig(true))}`;
}

// ============================================================================
// STATE CUES
// ============================================================================
export function dashedRegion(x, y, w, h, r = 14) {
  return rrect(x, y, w, h, r, 'none',
    `stroke="${C.stroke}" stroke-width="3" stroke-dasharray="8 9" opacity="0.8"`);
}
export function listRows(x, y, w, count = 3, gap = 26) {
  let s = '';
  for (let i = 0; i < count; i++) {
    s += circle(x + 8, y + i * gap, 6, C.decor2);
    s += rrect(x + 24, y + i * gap - 5, w, 10, 5, C.decor2);
  }
  return s;
}
export function checkBadge(x, y, s = 1) {
  return g(x, y, s, `
    ${circle(0, 0, 30, C.checkBg)}
    ${circle(0, 0, 30, 'none', `stroke="${C.checkFg}" stroke-width="2" opacity="0.4"`)}
    <path d="M-13 1 L-4 11 L15 -12" fill="none" stroke="${C.checkFg}" stroke-width="5"
      stroke-linecap="round" stroke-linejoin="round"/>`);
}
export function noRing(x, y, s = 1, col = C.lavInk) {
  return g(x, y, s, `
    ${circle(0, 0, 28, 'none', `stroke="${col}" stroke-width="6"`)}
    ${line(-19, -19, 19, 19, col, 6)}`);
}

// ============================================================================
// CENTRAL METAPHOR PRIMITIVES  (drawn near local (0,0); place with g())
// Solid forms: FILL-ONLY + depth overlay. No containment outlines.
// ============================================================================

export function card(w, h, r = 22, fill = 'url(#gTop)') {
  return `${rrect(-w/2, -h/2, w, h, r, fill)}
    ${depthRR(-w/2, -h/2, w, h, r)}`;
}

export function folder(open = false) {
  if (!open) {
    return `${path('M-96 -44 L-30 -44 L-14 -60 L96 -60 L96 40 L-96 40 Z', 'url(#gLavDeep)')}
      ${path('M-96 -30 L96 -30 L96 44 A6 6 0 0 1 90 50 L-90 50 A6 6 0 0 1 -96 44 Z','url(#gLav)')}
      ${depthPath('M-96 -30 L96 -30 L96 44 A6 6 0 0 1 90 50 L-90 50 A6 6 0 0 1 -96 44 Z')}`;
  }
  return `${path('M-96 -44 L-30 -44 L-14 -60 L96 -60 L96 40 L-96 40 Z', 'url(#gLavDeep)')}
    ${path('M-108 46 L-84 -22 L112 -22 L88 46 Z','url(#gLav)')}
    ${depthPath('M-108 46 L-84 -22 L112 -22 L88 46 Z')}`;
}

export function fileDoc(w = 120, h = 150, tone = 'url(#gPearl)') {
  const c = 34;
  const d = `M${-w/2} ${-h/2} L${w/2-c} ${-h/2} L${w/2} ${-h/2+c} L${w/2} ${h/2} L${-w/2} ${h/2} Z`;
  return `${path(d, tone)}
    ${path(`M${w/2-c} ${-h/2} L${w/2-c} ${-h/2+c} L${w/2} ${-h/2+c} Z`, 'url(#gInner)')}
    ${depthPath(d)}`;
}
export function docLines(cx, top, w, rows = 4, col = C.decor2) {
  let s = '';
  for (let i = 0; i < rows; i++) {
    const ww = i === rows - 1 ? w * 0.6 : w;
    s += rrect(cx - w/2, top + i * 18, ww, 8, 4, col);
  }
  return s;
}
export function docStack() {
  return `${g(14, 18, 1, fileDoc(120, 150, 'url(#gLav)'))}
    ${g(-4, 4, 1, fileDoc(120, 150, 'url(#gInner)'))}
    ${g(-20, -12, 1, fileDoc(120, 150, 'url(#gPearl)'))}
    ${g(-20, -12, 1, docLines(0, -34, 66, 3))}`;
}
export function reportSheet() {
  return `${fileDoc(140, 168, 'url(#gPearl)')}
    ${docLines(0, -66, 84, 2)}
    ${rrect(-52, -18, 104, 62, 8, 'url(#gInner)')}
    ${rrect(-40, 14, 14, 20, 3, 'url(#gLav)')}
    ${rrect(-18, 2, 14, 32, 3, 'url(#gLavDeep)')}
    ${rrect(4, 18, 14, 16, 3, 'url(#gLav)')}
    ${rrect(26, 8, 14, 26, 3, 'url(#gBlue)')}`;
}

export function browserWindow(w = 260, h = 210, bodyInner = '') {
  return `${rrect(-w/2, -h/2, w, h, 20, 'url(#gTop)')}
    ${path(`M${-w/2} ${-h/2+34} L${-w/2} ${-h/2+20} A20 20 0 0 1 ${-w/2+20} ${-h/2} L${w/2-20} ${-h/2} A20 20 0 0 1 ${w/2} ${-h/2+20} L${w/2} ${-h/2+34} Z`,'url(#gInner)')}
    ${circle(-w/2+22, -h/2+17, 5, C.decor)}${circle(-w/2+40, -h/2+17, 5, C.decor2)}${circle(-w/2+58, -h/2+17, 5, C.decor2)}
    ${g(0, 12, 1, bodyInner)}
    ${depthRR(-w/2, -h/2, w, h, 20)}`;
}

export function dashboard() {
  return browserWindow(280, 216, `
    ${rrect(-118, -78, 118, 44, 8, 'url(#gInner)')}
    ${rrect(8, -78, 110, 44, 8, 'url(#gInner)')}
    ${rrect(-118, -24, 236, 70, 8, 'url(#gInner)')}
    ${rrect(-104, 22, 60, 14, 4, C.decor2)}
    ${rrect(-104, -14, 40, 8, 4, C.decor2)}
    ${rrect(24, -14, 40, 8, 4, C.decor2)}`);
}

export function database(fill = 'url(#gLav)') {
  const w = 96, top = -70, bot = 70, ry = 22;
  const band = (y) => `${path(`M${-w} ${y} A${w} ${ry} 0 0 0 ${w} ${y}`,'none',`stroke="${C.white}" stroke-width="2.5" opacity="0.4"`)}`;
  const body = `M${-w} ${top} L${-w} ${bot} A${w} ${ry} 0 0 0 ${w} ${bot} L${w} ${top} Z`;
  return `${path(body, fill)}
    ${depthPath(body)}
    ${ellipse(0, top, w, ry, 'url(#gTop)')}
    ${band(top + 46)} ${band(top + 92)}`;
}

export function server() {
  const unit = (y, on) => `${rrect(-84, y, 168, 34, 8, 'url(#gTop)')}
    ${depthRR(-84, y, 168, 34, 8)}
    ${circle(-66, y + 17, 5, on ? C.checkFg : C.decor)}
    ${circle(-50, y + 17, 5, C.decor2)}
    ${rrect(30, y + 12, 40, 10, 5, C.decor2)}`;
  return `${unit(-78, true)}${unit(-36, false)}${unit(6, false)}${unit(48, true)}`;
}

export function cloudObj(fill = 'url(#gLav)') {
  const d = 'M-92 34 A46 46 0 0 1 -70 -50 A58 58 0 0 1 44 -58 A44 44 0 0 1 92 6 A34 34 0 0 1 78 34 Z';
  return `${path(d, fill)}${depthPath(d)}`;
}

export function shield(fill = 'url(#gLav)', inner = '') {
  const d = 'M0 -92 C 40 -70 74 -66 96 -60 C 96 20 60 76 0 104 C -60 76 -96 20 -96 -60 C -74 -66 -40 -70 0 -92 Z';
  return `${path(d, fill)}${depthPath(d)}${g(0, -2, 1, inner)}`;
}

export function lock(fill = 'url(#gLav)') {
  return `${path('M-40 -10 L-40 -44 A40 40 0 0 1 40 -44 L40 -10','none',`stroke="url(#gLavDeep)" stroke-width="16" stroke-linecap="round"`)}
    ${rrect(-56, -12, 112, 96, 18, fill)}
    ${depthRR(-56, -12, 112, 96, 18)}
    ${circle(0, 30, 13, 'url(#gLavDeep)')}
    ${rrect(-5, 30, 10, 30, 5, 'url(#gLavDeep)')}`;
}

export function keyObj() {
  return `${circle(-48, 0, 30, 'none', `stroke="url(#gLavDeep)" stroke-width="16"`)}
    ${circle(-48, 0, 9, 'url(#gLav)')}
    ${rrect(-18, -8, 84, 16, 8, 'url(#gLavDeep)')}
    ${rrect(48, 0, 12, 22, 4, 'url(#gLavDeep)')}
    ${rrect(28, 0, 10, 18, 4, 'url(#gLavDeep)')}`;
}

export function magnifier(lensInner = '') {
  return `${rot(45, 44, 44, rrect(38, 44, 60, 20, 10, 'url(#gLavDeep)'))}
    ${circle(0, 0, 54, 'url(#gLavDeep)')}
    ${circle(0, 0, 44, 'url(#gPearl)')}
    ${depthPath('M0 -44 A44 44 0 0 1 0 44 A44 44 0 0 1 0 -44 Z')}
    ${g(0, 0, 1, lensInner)}
    ${path('M-18 -28 A40 40 0 0 0 -30 -12','none',`stroke="${C.white}" stroke-width="5" stroke-linecap="round" opacity="0.7"`)}`;
}

export function bell(fill = 'url(#gLav)') {
  const d = 'M-52 40 C -52 -6 -40 -58 0 -64 C 40 -58 52 -6 52 40 Z';
  return `${path(d, fill)}${depthPath(d)}
    ${path('M-52 40 L52 40 L60 54 L-60 54 Z','url(#gLavDeep)')}
    ${circle(0, -70, 9, 'url(#gLavDeep)')}
    ${circle(0, 66, 9, 'url(#gLavDeep)')}
    ${path('M-40 30 C -36 -6 -26 -44 0 -50','none',`stroke="${C.white}" stroke-width="4" stroke-linecap="round" opacity="0.5"`)}`;
}

export function envelope(fill = 'url(#gPearl)') {
  return `${rrect(-90, -58, 180, 118, 14, fill)}
    ${path('M-90 60 L-6 -4 L6 -4 L90 60','url(#gInner)','opacity="0.7"')}
    ${path('M-90 -50 L0 16 L90 -50','none',`stroke="${C.stroke}" stroke-width="3"`)}
    ${depthRR(-90, -58, 180, 118, 14)}`;
}

export function tray() {
  return `${path('M-96 -20 L-70 -60 L70 -60 L96 -20 L96 56 L-96 56 Z','url(#gLav)')}
    ${path('M-96 -20 L-40 -20 A8 8 0 0 1 -32 -12 A32 32 0 0 0 32 -12 A8 8 0 0 1 40 -20 L96 -20 L96 56 L-96 56 Z','url(#gLavDeep)')}
    ${depthPath('M-96 -20 L-70 -60 L70 -60 L96 -20 L96 56 L-96 56 Z')}`;
}

export function boxOpen() {
  return `${path('M-96 -6 L0 -44 L96 -6 L0 34 Z','url(#gInner)')}
    ${path('M-96 -6 L-96 70 L0 108 L0 34 Z','url(#gLavDeep)')}
    ${path('M96 -6 L96 70 L0 108 L0 34 Z','url(#gLav)')}
    ${path('M-96 -6 L-70 -16 L26 -54 L0 -44 Z','url(#gTop)')}
    ${path('M96 -6 L70 -16 L-26 -54 L0 -44 Z','url(#gFace)')}`;
}

export function trash() {
  return `${rrect(-52, -46, 104, 20, 8, 'url(#gLavDeep)')}
    ${rrect(-14, -60, 28, 12, 6, 'url(#gLavDeep)')}
    ${path('M-44 -26 L-38 74 A8 8 0 0 0 -30 82 L30 82 A8 8 0 0 0 38 74 L44 -26 Z','url(#gLav)')}
    ${depthPath('M-44 -26 L-38 74 A8 8 0 0 0 -30 82 L30 82 A8 8 0 0 0 38 74 L44 -26 Z')}
    ${line(-18, -12, -14, 66, C.white, 4, 'opacity="0.45"')}
    ${line(0, -12, 0, 66, C.white, 4, 'opacity="0.45"')}
    ${line(18, -12, 14, 66, C.white, 4, 'opacity="0.45"')}`;
}

export function gear(r = 60, fill = 'url(#gMetal)') {
  const teeth = 9; let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const a2 = a + Math.PI / teeth;
    const ro = r + 16, ri = r;
    const p = (ang, rr) => `${n(Math.cos(ang)*rr)} ${n(Math.sin(ang)*rr)}`;
    d += (i === 0 ? 'M' : 'L') + p(a - 0.18, ri) + ' L' + p(a - 0.1, ro) + ' L' + p(a + 0.1, ro) + ' L' + p(a + 0.18, ri) + ' L' + p(a2, ri) + ' ';
  }
  d += 'Z';
  return `${path(d, fill)}${circle(0, 0, r - 20, 'url(#gInner)')}`;
}

export function warning() {
  const d = 'M0 -96 A18 18 0 0 1 15 -87 L104 66 A18 18 0 0 1 89 92 L-89 92 A18 18 0 0 1 -104 66 L-15 -87 A18 18 0 0 1 0 -96 Z';
  return `${path(d, 'url(#gLav)')}${depthPath(d)}
    ${rrect(-10, -46, 20, 66, 10, C.white)}
    ${circle(0, 46, 12, C.white)}`;
}

export function connector(broken = false) {
  const left = `${rrect(-96, -20, 54, 40, 12, 'url(#gLav)')}${rrect(-104, -12, 12, 10, 4, 'url(#gLavDeep)')}${rrect(-104, 2, 12, 10, 4, 'url(#gLavDeep)')}`;
  const right = `${rrect(42, -20, 54, 40, 12, 'url(#gLavDeep)')}${rrect(92, -12, 12, 10, 4, 'url(#gLavDeep)')}${rrect(92, 2, 12, 10, 4, 'url(#gLavDeep)')}`;
  const mid = broken
    ? `${rrect(-42, -7, 26, 14, 7, 'url(#gLav)')}${rrect(16, -7, 26, 14, 7, 'url(#gLavDeep)')}
       ${line(-12, -22, -4, -10, C.lavInk, 3)}${line(6, 10, 14, 22, C.lavInk, 3)}`
    : `${rrect(-42, -7, 84, 14, 7, 'url(#gLav)')}`;
  return `${left}${right}${mid}`;
}

export function syncArrows(active = true) {
  const col = 'url(#gLavDeep)';
  return `${path('M-58 -14 A58 58 0 0 1 44 -40','none',`stroke="${col}" stroke-width="14" stroke-linecap="round"`)}
    ${path('M44 -58 L58 -34 L30 -30 Z', 'url(#gLavDeep)')}
    ${path('M58 14 A58 58 0 0 1 -44 40','none',`stroke="${col}" stroke-width="14" stroke-linecap="round"`)}
    ${path('M-44 58 L-58 34 L-30 30 Z', 'url(#gLavDeep)')}
    ${active ? '' : `${line(-34, -34, 34, 34, C.white, 12)}${line(-34, -34, 34, 34, C.lavInk, 6)}`}`;
}

export function userCard() {
  return `${rrect(-96, -64, 192, 128, 16, 'url(#gPearl)')}
    ${circle(-46, -12, 26, 'url(#gLav)')}
    ${path('M-80 52 A34 34 0 0 1 -12 52 Z','url(#gLav)')}
    ${rrect(6, -32, 74, 12, 6, C.decor2)}
    ${rrect(6, -8, 74, 10, 5, C.decor2)}
    ${rrect(6, 14, 50, 10, 5, C.decor2)}
    ${depthRR(-96, -64, 192, 128, 16)}`;
}

export function userGrid(faded = false) {
  const op = faded ? '0.5' : '1';
  const tile = (x, y) => g(x, y, 1, `${rrect(-34, -34, 68, 68, 12, 'url(#gInner)', `opacity="${op}"`)}
    ${circle(0, -8, 13, C.decor2, `opacity="${op}"`)}
    ${path('M-18 26 A18 18 0 0 1 18 26 Z', C.decor2, `opacity="${op}"`)}`);
  return `${tile(-78, -44)}${tile(0, -44)}${tile(78, -44)}${tile(-78, 44)}${tile(0, 44)}${tile(78, 44)}`;
}

export function barChart(empty = false) {
  const axis = `${line(-96, 70, 96, 70, C.stroke, 3)}${line(-96, 70, -96, -70, C.stroke, 3)}`;
  if (empty) return `${axis}${dashedRegion(-80, -50, 160, 110, 12)}`;
  return `${axis}
    ${rrect(-72, 10, 26, 60, 5, 'url(#gLav)')}
    ${rrect(-34, -22, 26, 92, 5, 'url(#gLavDeep)')}
    ${rrect(4, -6, 26, 76, 5, 'url(#gLav)')}
    ${rrect(42, 24, 26, 46, 5, 'url(#gBlue)')}`;
}

export function lineChart(empty = false) {
  const axis = `${line(-96, 70, 96, 70, C.stroke, 3)}${line(-96, 70, -96, -70, C.stroke, 3)}`;
  if (empty) return `${axis}${line(-96, 40, 96, 40, C.dash, 3, 'stroke-dasharray="8 9"')}`;
  return `${axis}
    ${path('M-90 46 L-52 8 L-14 30 L24 -28 L62 -6 L90 -44','none',`stroke="url(#gLavDeep)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`)}
    ${circle(-52, 8, 6, 'url(#gLavDeep)')}${circle(24, -28, 6, 'url(#gLavDeep)')}${circle(90, -44, 6, 'url(#gLavDeep)')}`;
}

export function donut(empty = false) {
  if (empty) return `${circle(0, 0, 72, 'none', `stroke="${C.stroke}" stroke-width="26" stroke-dasharray="10 12" opacity="0.8"`)}`;
  return `${circle(0, 0, 72, 'none', `stroke="url(#gInner)" stroke-width="30"`)}
    ${path('M0 -72 A72 72 0 0 1 62 36','none',`stroke="url(#gLavDeep)" stroke-width="30"`)}
    ${path('M62 36 A72 72 0 0 1 -30 66','none',`stroke="url(#gLav)" stroke-width="30"`)}`;
}

export function chain(broken = false) {
  const linkA = rot(45, -34, 0, `${rrect(-58, -20, 60, 40, 20, 'none', `stroke='url(#gLavDeep)' stroke-width='14'`)}`);
  const linkB = rot(45, 34, 0, `${rrect(-2, -20, 60, 40, 20, 'none', `stroke='url(#gLav)' stroke-width='14'`)}`);
  if (broken) return `${g(-16,0,1,linkA)}${g(16,0,1,linkB)}${line(-7,-16,7,-3,C.lavInk,3)}${line(-7,3,7,16,C.lavInk,3)}`;
  return `${linkA}${linkB}`;
}

export function nodeGraph(flagged = false) {
  const nd = (x, y, r, fill) => `${circle(x, y, r, fill)}${circle(x-r*0.35, y-r*0.35, r*0.4, C.white, 'opacity="0.4"')}`;
  const edge = (x1, y1, x2, y2) => line(x1, y1, x2, y2, C.stroke, 3);
  return `${edge(-70,-30,0,0)}${edge(0,0,70,-40)}${edge(0,0,50,50)}${edge(0,0,-56,46)}${edge(-70,-30,-56,46)}
    ${nd(-70,-30,15,'url(#gLav)')}${nd(70,-40,15,'url(#gLav)')}
    ${nd(50,50,15,'url(#gBlue)')}${nd(-56,46,15,'url(#gLav)')}
    ${nd(0,0,20,'url(#gLavDeep)')}
    ${flagged ? g(70,-40,1, noRing(0,0,0.5)) : ''}`;
}

export function waveform(clean = true) {
  const box = card(220, 120, 16, 'url(#gPearl)');
  const wave = clean
    ? `${line(-92, 0, 92, 0, C.checkFg, 4, 'opacity="0.6"')}${line(-40,0,-24,0,C.checkFg,4)}`
    : `${path('M-92 0 L-60 0 L-48 -34 L-32 30 L-16 0 L92 0','none',`stroke='url(#gLavDeep)' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'`)}`;
  return `${box}${wave}`;
}

export function timeline(faded = false) {
  const op = faded ? '0.45' : '1';
  const node = (y, fill) => `${circle(-70, y, 9, fill, `opacity="${op}"`)}`;
  const cardR = (y) => `${rrect(-48, y - 16, 116, 32, 8, 'url(#gInner)', `opacity="${op}"`)}${rrect(-36, y-6, 60, 8, 4, C.decor2, `opacity="${op}"`)}`;
  return `${line(-70, -70, -70, 70, C.stroke, 3, `opacity="${op}"`)}
    ${node(-56, 'url(#gLavDeep)')}${cardR(-56)}
    ${node(0, 'url(#gLav)')}${cardR(0)}
    ${node(56, 'url(#gLav)')}${cardR(56)}`;
}

export function clipboard(empty = false) {
  const rowsC = empty
    ? dashedRegion(-58, -46, 116, 96, 10)
    : `${[-40,-8,24].map(y => `${rrect(-54,y-10,20,20,5,'url(#gInner)')}${rrect(-26,y-6,70,12,6,C.decor2)}`).join('')}
       ${[-40,-8].map(y => `<path d="M-50 ${y} L-44 ${y+6} L-36 ${y-6}" fill="none" stroke="${C.checkFg}" stroke-width="3.5" stroke-linecap="round"/>`).join('')}`;
  return `${rrect(-72, -76, 144, 176, 16, 'url(#gPearl)')}
    ${rrect(-26, -86, 52, 22, 8, 'url(#gLavDeep)')}
    ${g(0, 14, 1, rowsC)}
    ${depthRR(-72, -76, 144, 176, 16)}`;
}

export function policyDoc() {
  return `${fileDoc(130, 160, 'url(#gPearl)')}
    ${docLines(0, -58, 80, 3)}
    ${circle(-30, 40, 22, 'url(#gLav)')}
    ${path('M-42 56 L-42 90 L-30 78 L-18 90 L-18 56 Z','url(#gLavDeep)')}
    ${path('M-40 40 L-34 47 L-20 32','none',`stroke="${C.white}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`)}
    ${rrect(6, 24, 60, 8, 4, C.decor2)}${rrect(6, 44, 40, 8, 4, C.decor2)}`;
}

export function badge() {
  return `${path('M-30 34 L-42 92 L-16 76 L-8 40 Z','url(#gLavDeep)')}
    ${path('M30 34 L42 92 L16 76 L8 40 Z','url(#gLav)')}
    ${circle(0, -14, 58, 'url(#gLav)')}${depthPath('M0 -72 A58 58 0 0 1 0 44 A58 58 0 0 1 0 -72 Z')}
    ${circle(0, -14, 40, 'url(#gTop)')}
    ${path('M-16 -18 L-6 -6 L18 -32','none',`stroke="${C.checkFg}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`)}`;
}

export function matrix(clean = false) {
  let s = rrect(-96, -70, 192, 148, 14, 'url(#gPearl)');
  s += line(-96, -34, 96, -34, C.stroke, 2, 'opacity="0.6"');
  for (let c = 0; c < 3; c++) s += line(-32 + c * 42, -34, -32 + c * 42, 78, C.stroke, 2, 'opacity="0.5"');
  const marks = [[-64,4],[-22,4],[20,4],[62,4],[-64,44],[-22,44],[20,44],[62,44]];
  marks.forEach(([x, y], i) => {
    if (clean) s += `<path d="M${x-8} ${y} L${x-2} ${y+6} L${x+8} ${y-6}" fill="none" stroke="${C.checkFg}" stroke-width="3.5" stroke-linecap="round"/>`;
    else s += circle(x, y, 7, i % 3 === 0 ? 'url(#gLavDeep)' : C.decor2);
  });
  s += rrect(-84, -58, 30, 14, 4, C.decor2) + rrect(-42, -58, 30, 14, 4, C.decor2) + rrect(0, -58, 30, 14, 4, C.decor2);
  s += depthRR(-96, -70, 192, 148, 14);
  return s;
}

export function calendar(empty = false) {
  const body = `${rrect(-84, -72, 168, 156, 16, 'url(#gPearl)')}
    ${path('M-84 -40 L84 -40','none',`stroke="${C.stroke}" stroke-width="2" opacity="0.6"`)}
    ${rrect(-84, -72, 168, 32, 16, 'url(#gLav)')}
    ${rrect(-56, -84, 14, 26, 6, 'url(#gLavDeep)')}${rrect(42, -84, 14, 26, 6, 'url(#gLavDeep)')}`;
  let dots = '';
  if (empty) dots = dashedRegion(-64, -22, 128, 88, 10);
  else for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++)
    dots += circle(-54 + c * 36, -8 + r * 32, 6, (r + c) % 4 === 0 ? 'url(#gLav)' : C.decor2);
  return `${body}${g(0,0,1,dots)}${depthRR(-84, -72, 168, 156, 16)}`;
}

export function ticket() {
  const d = 'M-96 -44 L96 -44 A14 14 0 0 0 96 -16 A14 14 0 0 1 96 12 A14 14 0 0 0 96 40 L96 44 L-96 44 A14 14 0 0 0 -96 16 A14 14 0 0 1 -96 -12 A14 14 0 0 0 -96 -40 Z';
  return `${path(d,'url(#gLav)')}${depthPath(d)}
    ${line(-40, -44, -40, 44, C.white, 3, 'stroke-dasharray="4 6" opacity="0.7"')}
    ${circle(-64, 0, 16, 'url(#gLavDeep)')}
    ${rrect(-24, -18, 96, 12, 6, C.decor2)}${rrect(-24, 6, 70, 10, 5, C.decor2)}`;
}

export function flag(clean = false) {
  return `${line(-52, -80, -52, 90, 'url(#gLavDeep)', 12)}
    ${path('M-46 -74 L64 -74 L44 -36 L64 2 L-46 2 Z', clean ? 'url(#gGreen)' : 'url(#gLav)')}
    ${depthPath('M-46 -74 L64 -74 L44 -36 L64 2 L-46 2 Z')}
    ${circle(-52, 90, 10, 'url(#gLavDeep)')}`;
}

export function fingerprint() {
  const arc = (r, a1, a2) => {
    const p = (a) => `${n(Math.cos(a)*r)} ${n(Math.sin(a)*r)}`;
    return `<path d="M${p(a1)} A${r} ${r} 0 0 1 ${p(a2)}" fill="none" stroke="url(#gLavDeep)" stroke-width="6" stroke-linecap="round"/>`;
  };
  let s = '';
  for (let i = 1; i <= 5; i++) s += arc(i * 12, -2.4, 2.4);
  return `${circle(0,0,78,'url(#gPearl)')}${depthPath('M0 -78 A78 78 0 0 1 0 78 A78 78 0 0 1 0 -78 Z')}${g(6,0,1,s)}`;
}

export function funnel(empty = false) {
  return `${path('M-80 -60 L80 -60 L24 4 L24 70 L-24 50 L-24 4 Z','url(#gLav)')}
    ${depthPath('M-80 -60 L80 -60 L24 4 L24 70 L-24 50 L-24 4 Z')}
    ${path('M-80 -60 L80 -60 L48 -24 L-48 -24 Z','url(#gLavDeep)')}
    ${empty ? '' : `${circle(0,-42,7,C.white,'opacity="0.6"')}${circle(-20,-42,7,C.white,'opacity="0.5"')}${circle(20,-42,7,C.white,'opacity="0.5"')}`}`;
}

export function bookmark() {
  return `${path('M-46 -80 L46 -80 L46 92 L0 56 L-46 92 Z','url(#gLav)')}
    ${depthPath('M-46 -80 L46 -80 L46 92 L0 56 L-46 92 Z')}
    ${path('M-46 -80 L46 -80 L46 -60 L-46 -60 Z','url(#gLavDeep)')}`;
}

export function gate() {
  return `${rrect(-96, 60, 192, 20, 6, 'url(#gLavDeep)')}
    ${rrect(-86, -80, 26, 148, 8, 'url(#gLav)')}${rrect(60, -80, 26, 148, 8, 'url(#gLav)')}
    ${depthRR(-86, -80, 26, 148, 8)}${depthRR(60, -80, 26, 148, 8)}
    ${path('M-60 -66 L60 -66 L60 -30 L-60 -30 Z','url(#gLavDeep)')}
    ${[-40,-8,24].map(x => rrect(x, -62, 12, 28, 3, C.white, 'opacity="0.3"')).join('')}
    ${g(0, 16, 1, lock('url(#gPearl)'))}`;
}

export function vault(open = false) {
  if (open) {
    // safe with the door swung open, revealing an empty interior
    return `${rrect(-96, -84, 192, 176, 18, 'url(#gLavDeep)')}
      ${rrect(-78, -66, 150, 140, 12, '#EBEDF6')}
      ${dashedRegion(-54, -44, 108, 96, 10)}
      ${rot(-26, 78, 4, `${rrect(78, -80, 96, 168, 16, 'url(#gLav)')}${depthRR(78, -80, 96, 168, 16)}
        ${circle(150, 4, 20, 'url(#gLavDeep)')}${[0,45,90,135].map(a => rot(a,150,4, rrect(146, -30, 8, 20, 3, 'url(#gLavDeep)'))).join('')}`)}`;
  }
  return `${rrect(-96, -84, 192, 176, 18, 'url(#gLav)')}
    ${depthRR(-96, -84, 192, 176, 18)}
    ${circle(0, 4, 58, 'url(#gTop)')}
    ${circle(0, 4, 22, 'url(#gLavDeep)')}
    ${[0,45,90,135].map(a => rot(a,0,4, rrect(-4, -66, 8, 26, 3, 'url(#gLavDeep)'))).join('')}`;
}

export function broadcast() {
  const arc = (r, col) => `<path d="M${-r} 20 A${r} ${r} 0 0 1 ${r} 20" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round"/>`;
  return `${arc(78, 'url(#gLav)')}${arc(52, 'url(#gLav)')}${arc(28, 'url(#gLavDeep)')}
    ${circle(0, 26, 12, 'url(#gLavDeep)')}`;
}

export function transferArrow(up = false) {
  const arrow = up
    ? `${rrect(-9, -50, 18, 60, 6, 'url(#gLavDeep)')}${path('M0 -74 L26 -44 L-26 -44 Z','url(#gLavDeep)')}`
    : `${rrect(-9, -74, 18, 60, 6, 'url(#gLavDeep)')}${path('M0 10 L26 -20 L-26 -20 Z','url(#gLavDeep)')}`;
  return `${arrow}${path('M-60 20 L-60 56 L60 56 L60 20','none',`stroke="url(#gLav)" stroke-width="14" stroke-linecap="round"`)}`;
}

export function eyeScan(clean = true) {
  const d = 'M-90 0 C -50 -52 50 -52 90 0 C 50 52 -50 52 -90 0 Z';
  return `${path(d,'url(#gPearl)')}${depthPath(d)}
    ${circle(0, 0, 30, 'url(#gLav)')}${circle(0, 0, 14, 'url(#gLavDeep)')}${circle(-6, -6, 5, C.white, 'opacity="0.6"')}
    ${clean ? checkBadge(58, 34, 0.5) : g(58,34,0.5, noRing(0,0,1))}`;
}

export function puzzle(fill = 'url(#gLav)') {
  const d = 'M-60 -60 L-8 -60 A16 16 0 1 1 8 -60 L60 -60 L60 -8 A16 16 0 1 0 60 8 L60 60 L8 60 A16 16 0 1 1 -8 60 L-60 60 L-60 8 A16 16 0 1 0 -60 -8 Z';
  return `${path(d, fill)}${fill !== 'none' ? depthPath(d) : ''}`;
}

export function queue(empty = false) {
  if (empty) return `${[-48,0,48].map(y => rrect(-90, y-14, 180, 28, 8, 'none', `stroke="${C.stroke}" stroke-width="2.5" stroke-dasharray="8 9" opacity="0.8"`)).join('')}`;
  return `${[[-48,'url(#gLav)'],[0,'url(#gInner)'],[48,'url(#gLav)']].map(([y,f]) =>
    `${rrect(-90, y-14, 180, 28, 8, f)}${circle(-72, y, 7, 'url(#gLavDeep)')}${rrect(-56, y-4, 90, 8, 4, C.decor2)}`).join('')}`;
}

export function bubbles(empty = false) {
  const b = (x, y, w, h, f) => `${rrect(x-w/2, y-h/2, w, h, 14, f)}${path(`M${x-14} ${y+h/2-2} L${x-26} ${y+h/2+16} L${x} ${y+h/2-2} Z`, f)}${depthRR(x-w/2, y-h/2, w, h, 14)}`;
  if (empty) return `${rrect(-75, -52, 150, 84, 14, 'url(#gInner)')}${path('M-89 30 L-75 14 L-75 30 Z','url(#gInner)')}${dashedRegion(-56, -34, 112, 44, 8)}`;
  return `${b(-18, -18, 150, 80, 'url(#gLav)')}${rrect(-70, -30, 90, 9, 4, C.white, 'opacity="0.6"')}${rrect(-70, -12, 60, 9, 4, C.white, 'opacity="0.5"')}
    ${b(40, 44, 90, 52, 'url(#gLavDeep)')}`;
}

export function droplet(fill = 'url(#gLav)') {
  const d = 'M0 -80 C 40 -20 60 6 60 34 A60 60 0 1 1 -60 34 C -60 6 -40 -20 0 -80 Z';
  return `${path(d, fill)}${depthPath(d)}
    ${path('M-30 30 A34 34 0 0 0 6 60','none',`stroke="${C.white}" stroke-width="6" stroke-linecap="round" opacity="0.5"`)}`;
}

export function clock(faded = false) {
  const op = faded ? '0.5' : '1';
  return `${circle(0, 0, 78, 'url(#gPearl)', `opacity="${op}"`)}${circle(0,0,78,'none',`stroke="url(#gLavDeep)" stroke-width="6" opacity="${op}"`)}
    ${[0,30,60,90,120,150].map(a => rot(a,0,0, line(0,-66,0,-58,C.stroke,3,`opacity="${op}"`))).join('')}
    ${line(0, 0, 0, -44, 'url(#gLavDeep)', 7, `opacity="${op}"`)}${line(0, 0, 34, 10, 'url(#gLavDeep)', 6, `opacity="${op}"`)}
    ${circle(0, 0, 8, 'url(#gLavDeep)', `opacity="${op}"`)}`;
}

export function paperclip() {
  return rot(30, 0, 0, `${path('M-24 -70 L-24 60 A34 34 0 0 0 44 60 L44 -50 A22 22 0 0 0 0 -50 L0 66','none',`stroke="url(#gLavDeep)" stroke-width="16" stroke-linecap="round"`)}`);
}

export function template(empty = false) {
  const frame = `${rrect(-96, -72, 192, 152, 14, 'url(#gPearl)')}`;
  const inner = empty
    ? `${dashedRegion(-80, -56, 76, 120, 10)}${dashedRegion(4, -56, 76, 54, 10)}${dashedRegion(4, 10, 76, 54, 10)}`
    : `${rrect(-80, -56, 76, 120, 10, 'url(#gLav)')}${rrect(4, -56, 76, 54, 10, 'url(#gInner)')}${rrect(4, 10, 76, 54, 10, 'url(#gInner)')}`;
  return `${frame}${inner}${depthRR(-96, -72, 192, 152, 14)}`;
}

export function bug() {
  return `${ellipse(0, 6, 40, 50, 'url(#gLavDeep)')}
    ${circle(0, -34, 24, 'url(#gLav)')}
    ${line(-14, -52, -26, -68, C.lavInk, 4)}${line(14, -52, 26, -68, C.lavInk, 4)}
    ${[-1,1].map(s => [ -18, 6, 30].map(y => line(38*s, y, 62*s, y-14, C.lavInk, 4)).join('')).join('')}
    ${ellipse(-12, -12, 8, 12, C.white, 'opacity="0.35"')}`;
}

// -- mouse cursor / pointer (for drag-and-drop)
export function cursor() {
  const d = 'M0 0 L0 42 L11 31 L18 47 L27 43 L20 27 L34 27 Z';
  return `${path(d, 'url(#gLavDeep)')}
    ${path(d, 'none', `stroke="${C.white}" stroke-width="3" stroke-linejoin="round"`)}`;
}

// -- small circular action badge with an up/down arrow (attach to a file for upload)
export function arrowBadge(up = true) {
  return `${circle(0, 0, 22, 'url(#gLavDeep)')}
    ${circle(-6, -6, 8, C.white, 'opacity="0.3"')}
    ${up
      ? `${rrect(-3, -2, 6, 13, 3, C.white)}${path('M0 -13 L9 -1 L-9 -1 Z', C.white)}`
      : `${rrect(-3, -11, 6, 13, 3, C.white)}${path('M0 13 L9 1 L-9 1 Z', C.white)}`}`;
}

// -- spreadsheet / CSV document (tabular data — no text, cells only)
export function csvDoc() {
  const w = 134, h = 164;
  const gx = -w/2 + 16, gw = w - 32, gy = -h/2 + 42, rows = 4, cols = 3, rh = 22, cw = gw / cols;
  let grid = rrect(gx, gy, gw, rh, 4, 'url(#gLavDeep)');
  for (let c = 0; c < cols; c++) grid += rrect(gx + c * cw + 4, gy + 7, cw - 8, 8, 3, C.white, 'opacity="0.45"');
  for (let r = 1; r < rows; r++)
    for (let c = 0; c < cols; c++)
      grid += rrect(gx + c * cw + 3, gy + r * rh + 3, cw - 6, rh - 6, 3, ((r + c) % 2) ? C.decor2 : 'url(#gInner)');
  return `${fileDoc(w, h, 'url(#gPearl)')}${grid}`;
}
