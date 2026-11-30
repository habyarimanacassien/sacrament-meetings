/**
 * Builds app/favicon.ico from app/icon.svg so every browser shows the
 * chapel icon (older browsers only look for /favicon.ico).
 *
 * Usage (from the project root):  node scripts/generate-favicon.mjs
 *
 * `sharp` is the image library Next.js already installs for next/image.
 */
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const SIZES = [16, 32, 48];
const svg = await readFile('app/icon.svg');

// Draw the SVG as a PNG at each size.
const pngs = await Promise.all(
  SIZES.map((size) => sharp(svg, { density: 384 }).resize(size, size).png().toBuffer()),
);

// An .ico file is a small header, one 16-byte entry per image, then the PNGs.
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type 1 = icon
header.writeUInt16LE(pngs.length, 4); // number of images

let offset = 6 + 16 * pngs.length;
const entries = pngs.map((png, i) => {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(SIZES[i], 0); // width
  entry.writeUInt8(SIZES[i], 1); // height
  entry.writeUInt8(0, 2); // colors in palette (0 = none)
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(png.length, 8); // size of the PNG data
  entry.writeUInt32LE(offset, 12); // where the PNG data starts
  offset += png.length;
  return entry;
});

await writeFile('app/favicon.ico', Buffer.concat([header, ...entries, ...pngs]));
console.log(`app/favicon.ico created (${SIZES.join(', ')} px).`);
