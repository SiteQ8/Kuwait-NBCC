/*
 * Renders the PNG icons and favicon.ico from the drawings in scripts/logo.mjs.
 * It needs sharp, which the toolkit itself does not depend on, so install it
 * for the run only:
 *
 *   npm install --no-save sharp && node scripts/logo.mjs && node scripts/icons.mjs
 *
 * Commit what it writes. A test checks that every icon the page and the
 * manifest name exists at the size they claim.
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { SERVED, RASTERS, ICO_SIZES } from './logo.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  process.stderr.write('scripts/icons.mjs needs sharp: npm install --no-save sharp\n');
  process.exit(1);
}

// Rendered at the density that lands the drawing on the target size, so no
// step scales a raster.
const png = (svg, px) => {
  const side = Number(svg.match(/viewBox="0 0 (\d+)/)[1]);
  return sharp(Buffer.from(svg), { density: (72 * px) / side }).resize(px, px).png({ compressionLevel: 9 }).toBuffer();
};

for (const [file, drawing, px] of RASTERS) {
  writeFileSync(resolve(root, 'docs', file), await png(SERVED[drawing], px));
  process.stdout.write(`wrote docs/${file}\n`);
}

// An ICO file is a directory of images; each entry here holds a PNG, which
// every browser of the last decade reads.
const images = await Promise.all(ICO_SIZES.map((px) => png(SERVED.favicon, px)));
const head = Buffer.alloc(6 + 16 * images.length);
head.writeUInt16LE(0, 0);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(images.length, 4);
let offset = head.length;
images.forEach((img, i) => {
  const px = ICO_SIZES[i], at = 6 + 16 * i;
  head.writeUInt8(px % 256, at);
  head.writeUInt8(px % 256, at + 1);
  head.writeUInt8(0, at + 2);
  head.writeUInt8(0, at + 3);
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(img.length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += img.length;
});
writeFileSync(resolve(root, 'docs/favicon.ico'), Buffer.concat([head, ...images]));
process.stdout.write('wrote docs/favicon.ico\n');
