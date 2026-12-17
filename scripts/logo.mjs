/*
 * The mark: a gate of the old town wall of Kuwait, in the national blue, with
 * its double door in the gold of the State emblem.
 *
 * It is drawn after the gates of the wall Kuwait built in 1920, which were kept
 * when the wall itself came down in 1957: battered mud walls, a corner tower
 * with a rounded cap at each end, a parapet of rounded merlons, and a wooden
 * double door. Six merlons stand between the towers, one for each function the
 * controls are grouped under, and the door is closed with a line of light
 * between its leaves. A gate is what the basic controls are: the way in, kept.
 *
 * The colours are the official colours of the State of Kuwait as its visual
 * identity of November 2024 sets them: Kuwait Blue (Pantone 286 C) and the
 * emblem gold (Pantone 7407 C), with white. It borrows no emblem of the State,
 * because this is a readiness aid and not an instrument of the State.
 *
 * Every drawing of the mark comes from the geometry below, so the favicon, the
 * app icons, the page header, the masthead and the colophon cannot drift apart.
 * Run this after changing a number and commit what it writes; a test compares
 * the files with what this produces.
 */

import { writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, basename } from 'node:path';
import { createHash } from 'node:crypto';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');

export const COLORS = { blue: '#0033A0', gold: '#CBA052', white: '#FFFFFF', ink: '#000000' };

// Drawn on a box 120 units wide and 80 high, with the ground line at the
// bottom. The walls lean in by eight units from the ground to the tower tops,
// as the mud walls of the gates do; every other measure is a whole unit.
export const GRID = {
  width: 120, height: 80,
  batter: 8, towerTop: 14, towerWidth: 19, capRadius: 7,
  parapet: 27, merlons: 6, merlonWidth: 4, merlonGap: 6, merlonHeight: 5,
  doorWidth: 24, doorTop: 46, seam: 2
};

const n = (v) => +v.toFixed(3);

function draw(g) {
  const mid = g.width / 2;
  const leftOut = g.batter, leftIn = g.batter + g.towerWidth;
  const rightOut = g.width - g.batter, rightIn = rightOut - g.towerWidth;
  const r = g.capRadius, mr = g.merlonWidth / 2;
  const cap = (c) => `H${n(c - r)}A${r} ${r} 0 0 1 ${n(c + r)} ${g.towerTop}`;
  let gate = `M0 ${g.height}L${leftOut} ${g.towerTop}${cap((leftOut + leftIn) / 2)}H${leftIn}V${g.parapet}`;
  for (let i = 0; i < g.merlons; i++) {
    const x = leftIn + g.merlonGap * (i + 1) + g.merlonWidth * i;
    const top = g.parapet - g.merlonHeight + mr;
    gate += `H${n(x)}V${n(top)}A${mr} ${mr} 0 0 1 ${n(x + g.merlonWidth)} ${n(top)}V${g.parapet}`;
  }
  const doorLeft = mid - g.doorWidth / 2, doorRight = mid + g.doorWidth / 2, s = g.seam / 2;
  gate += `H${rightIn}V${g.towerTop}${cap((rightOut + rightIn) / 2)}H${rightOut}L${g.width} ${g.height}`
    + `H${n(doorRight)}V${g.doorTop}H${n(doorLeft)}V${g.height}Z`;
  // The two leaves fill the doorway, short of the seam between them.
  const door = `M${n(doorLeft)} ${g.doorTop}H${n(mid - s)}V${g.height}H${n(doorLeft)}Z`
    + `M${n(mid + s)} ${g.doorTop}H${n(doorRight)}V${g.height}H${n(mid + s)}Z`;
  return { gate, door };
}

// The walls, towers and parapet, with the doorway cut out of them.
export const GATE = draw(GRID).gate;
// The two leaves of the door, which sit in the doorway.
export const DOOR = draw(GRID).door;
// The box the gate occupies, with one unit of air, for drawing it inline.
export const VIEWBOX = `-1 -1 ${GRID.width + 2} ${GRID.height + 2}`;

function gate({ walls = COLORS.blue, door = COLORS.gold } = {}) {
  return `<path fill="${walls}" d="${GATE}"/>` + (door ? `<path fill="${door}" d="${DOOR}"/>` : '');
}

/* The gate on its own, transparent around it. */
export function gateSVG({ title = true, ...colors } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}" width="366" height="246">`
    + (title ? '<title>Kuwait NBCC</title>' : '') + gate(colors) + '</svg>\n';
}

/* The gate on a square of Kuwait Blue, for icons. `scale` is the share of the
   side the gate's width takes, `radius` rounds the square and is zero where the
   platform masks the icon itself, and `lift` raises the gate a little above
   the centre, where a building looks seated rather than sinking. */
export function iconSVG({ px = 512, scale = 0.7, radius = 0, lift = 0.02, ground = COLORS.blue, walls = COLORS.white, door = COLORS.gold } = {}) {
  const s = (px * scale) / GRID.width;
  const x = (px - GRID.width * s) / 2;
  const y = (px - GRID.height * s) / 2 - px * lift;
  const r = radius ? ` rx="${n(px * radius)}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${px} ${px}" width="${px}" height="${px}">`
    + `<rect width="${px}" height="${px}"${r} fill="${ground}"/>`
    + `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})">${gate({ walls, door })}</g></svg>\n`;
}

/* The drawings a browser or a phone fetches as icons. */
export const SERVED = {
  // A tab shows the favicon at sixteen pixels on a light or a dark bar, so it
  // is the gate on its own square of blue, which reads on either.
  favicon: iconSVG({ px: 64, scale: 0.84, radius: 0.18, lift: 0 }),
  app: iconSVG({ px: 512, scale: 0.7, radius: 0.2 }),
  // Platforms crop a maskable icon to a circle of 80 percent of the side, so
  // the gate keeps inside it and the ground runs to every edge.
  maskable: iconSVG({ px: 512, scale: 0.6 }),
  // iOS rounds the corners itself and shows any transparency as black.
  apple: iconSVG({ px: 180, scale: 0.7 })
};

// The icons carry a fingerprint of their drawings in their names. A browser,
// or a service worker, that kept an older drawing under the old name then has
// nothing to answer the new name with and fetches it, so a new mark reaches
// the tab bar on the first visit after it ships.
export const MARK_ID = createHash('sha256').update(Object.values(SERVED).join('')).digest('hex').slice(0, 8);
export const ICONS = {
  svg: `icons/mark-${MARK_ID}.svg`,
  png32: `icons/mark-${MARK_ID}-32.png`,
  png192: `icons/mark-${MARK_ID}-192.png`,
  png512: `icons/mark-${MARK_ID}-512.png`,
  maskable: `icons/mark-${MARK_ID}-maskable.png`,
  apple: `icons/mark-${MARK_ID}-180.png`
};
// Which drawing each PNG is rendered from, and at what size. The favicon.ico
// at the root is for whatever asks for that file by name and reads no link.
export const RASTERS = [
  [ICONS.png32, 'favicon', 32], [ICONS.png192, 'app', 192], [ICONS.png512, 'app', 512],
  [ICONS.maskable, 'maskable', 512], [ICONS.apple, 'apple', 180]
];
export const ICO_SIZES = [16, 32, 48];

/* Every file the mark is drawn into. The PNG icons and favicon.ico are
   rendered from these by scripts/icons.mjs and committed beside them. */
export function markFiles() {
  return {
    'assets/logo.svg': gateSVG(),
    // One colour, for print and for anywhere colour is not available. The door
    // is left open, since leaves in the same ink would vanish into the wall.
    'assets/mark.svg': gateSVG({ walls: COLORS.ink, door: null }),
    [`docs/${ICONS.svg}`]: SERVED.favicon,
    'assets/icon-app.svg': SERVED.app,
    'assets/icon-maskable.svg': SERVED.maskable,
    'assets/icon-apple.svg': SERVED.apple
  };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isMain) {
  for (const [rel, body] of Object.entries(markFiles())) {
    const out = resolve(root, rel);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, body, 'utf8');
    process.stdout.write(`wrote ${rel}\n`);
  }
  // Icons of an earlier drawing go, so the site serves one mark only.
  const keep = new Set(Object.values(ICONS).map((f) => basename(f)));
  for (const f of readdirSync(resolve(root, 'docs/icons'))) {
    if (!keep.has(f)) {
      rmSync(resolve(root, 'docs/icons', f));
      process.stdout.write(`removed docs/icons/${f}\n`);
    }
  }
}
