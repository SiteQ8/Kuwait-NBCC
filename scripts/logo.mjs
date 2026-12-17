/*
 * The mark: a shield in the national blue, ringed in the gold of the State
 * emblem, carrying a check.
 *
 * It says what the toolkit is for, a defence that is checked against a
 * baseline, in the official colours of the State of Kuwait as its visual
 * identity of November 2024 sets them: Kuwait Blue (Pantone 286 C) and the
 * emblem gold (Pantone 7407 C), with white. It borrows no emblem of the State,
 * because this is a readiness aid and not an instrument of the State.
 *
 * Every drawing of the mark comes from the three paths below, so the favicon,
 * the app icons, the page header, the masthead and the colophon cannot drift
 * apart. Run this after changing a path and commit what it writes; a test
 * compares the files with what this produces.
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');

export const COLORS = { blue: '#0033A0', gold: '#CBA052', white: '#FFFFFF', ink: '#000000' };

// Drawn on a 100 unit square: a flat head, straight flanks to half height, and
// two curves meeting at the point. The ring follows the shield seven units in,
// and the check sits on the optical centre of the field.
export const SHIELD = 'M14 5H86V47C86 71 71 85 50 95C29 85 14 71 14 47Z';
export const RING = 'M21 12H79V47C79 66 67.5 77.5 50 86.5C32.5 77.5 21 66 21 47Z';
export const CHECK = 'M30.5 50.5L44.5 64.5L70.5 38.5';
export const RING_WIDTH = 2.6;
export const CHECK_WIDTH = 10;
// The box the shield occupies, with one unit of air, for drawing it inline.
export const VIEWBOX = '13 4 74 92';

function crest({ field = COLORS.blue, ring = COLORS.gold, check = COLORS.white, edge = null } = {}) {
  const outline = edge ? ` stroke="${edge}" stroke-width="5" paint-order="stroke"` : '';
  return `<path fill="${field}"${outline} d="${SHIELD}"/>`
    + (ring ? `<path fill="none" stroke="${ring}" stroke-width="${RING_WIDTH}" d="${RING}"/>` : '')
    + `<path fill="none" stroke="${check}" stroke-width="${CHECK_WIDTH}" stroke-linecap="butt" stroke-linejoin="miter" d="${CHECK}"/>`;
}

/* The shield on its own, transparent around it. */
export function crestSVG({ title = true, ...colors } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}" width="296" height="368">`
    + (title ? '<title>Kuwait NBCC</title>' : '') + crest(colors) + '</svg>\n';
}

/* The shield centred on a square ground, for app icons. `scale` is the share
   of the side the 100 unit drawing takes; `radius` rounds the ground, and is
   zero where the platform masks the icon itself. */
export function iconSVG({ px = 512, scale = 0.74, radius = 0, ground = COLORS.white, ring = COLORS.gold } = {}) {
  const s = (px * scale) / 100;
  const off = (px - 100 * s) / 2;
  const r = radius ? ` rx="${+(px * radius).toFixed(2)}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${px} ${px}" width="${px}" height="${px}">`
    + `<rect width="${px}" height="${px}"${r} fill="${ground}"/>`
    + `<g transform="translate(${+off.toFixed(2)} ${+off.toFixed(2)}) scale(${+s.toFixed(4)})">${crest({ ring })}</g></svg>\n`;
}

/* Every file the mark is drawn into. The PNG icons are rendered from these and
   committed beside them. */
export function markFiles() {
  return {
    'assets/logo.svg': crestSVG(),
    // One colour, for print and for anywhere colour is not available.
    'assets/mark.svg': crestSVG({ field: COLORS.ink, ring: COLORS.white, check: COLORS.white }),
    // At sixteen pixels the ring turns to mud, so the favicon drops it, and a
    // white edge keeps the shield readable on a dark tab bar.
    'docs/icons/icon.svg': crestSVG({ ring: null, edge: COLORS.white }),
    'assets/icon-app.svg': iconSVG({ px: 512, scale: 0.76, radius: 0.2 }),
    // Platforms crop a maskable icon to a circle of 80 percent of the side, so
    // the shield keeps inside it and the ground runs to every edge.
    'assets/icon-maskable.svg': iconSVG({ px: 512, scale: 0.6 }),
    // iOS rounds the corners itself and shows any transparency as black.
    'assets/icon-apple.svg': iconSVG({ px: 180, scale: 0.74 })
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
}
