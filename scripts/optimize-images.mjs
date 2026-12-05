/**
 * Image pipeline — run with `npm run images` whenever you add/replace a photo.
 *
 * Source photos live in /image-src (keep originals there, descriptive file names
 * are used as SEO-friendly URLs). Output goes to /public/images:
 *   - <name>-<width>.avif   smallest modern format (480 / 768 / 1024 / original)
 *   - <name>-<width>.webp   broadly-supported modern format
 *   - <name>.jpg            optimised JPG fallback (also used by schema/og tags)
 * Also generates the social share image and the favicon/app icons.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'image-src';
const OUT = 'public/images';
const WIDTHS = [480, 768, 1024]; // keep in sync with src/utils/imageWidths.ts

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) fs.rmSync(path.join(OUT, f), { force: true });

const files = fs
  .readdirSync(SRC)
  .filter((f) => /\.(jpe?g|png)$/i.test(f) && !path.parse(f).name.startsWith('logo-'));
let before = 0;
let webpTotal = 0;
let avifTotal = 0;

for (const file of files) {
  const name = path.parse(file).name;
  const input = path.join(SRC, file);
  const { width, height } = await sharp(input).metadata();
  before += fs.statSync(input).size;

  const widths = [...WIDTHS.filter((w) => w < width), width];
  for (const w of widths) {
    const resized = sharp(input).resize({ width: w });
    const avifOut = path.join(OUT, `${name}-${w}.avif`);
    const webpOut = path.join(OUT, `${name}-${w}.webp`);
    await Promise.all([
      resized.clone().avif({ quality: 52, effort: 4 }).toFile(avifOut),
      resized.clone().webp({ quality: 74 }).toFile(webpOut),
    ]);
    avifTotal += fs.statSync(avifOut).size;
    webpTotal += fs.statSync(webpOut).size;
  }
  const jpg = path.join(OUT, `${name}.jpg`);
  await sharp(input).jpeg({ quality: 78, mozjpeg: true }).toFile(jpg);
  console.log(
    `${name}: ${width}x${height} -> avif+webp [${widths.join(', ')}] + jpg ${(fs.statSync(jpg).size / 1024) | 0}KB`,
  );
}

// Social share image (1200x630) cropped from the hero photo (OG requires JPG/PNG)
await sharp(path.join(SRC, 'homemade-vegetarian-tiramisu-hero.jpg'))
  .resize(1200, 630, { fit: 'cover', position: 'right' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(OUT, 'og-homemade-vegetarian-tiramisu.jpg'));

// Brand logo artwork is also used for the favicon and installed app icons.
const brandLogo = 'sequre.jpg';
const wideOut = path.join(OUT, 'logo-the-vella-of-tiramisu.png');
const roundOut = path.join(OUT, 'logo-the-vella-of-tiramisu-mark.png');
await sharp(brandLogo).resize(960, 960, { fit: 'cover' }).png().toFile(wideOut);
await sharp(brandLogo).resize(640, 640, { fit: 'cover' }).png().toFile(roundOut);
const wideMeta = await sharp(wideOut).metadata();
const roundMeta = await sharp(roundOut).metadata();
console.log(`logo wide: ${wideMeta.width}x${wideMeta.height}`);
console.log(`logo round: ${roundMeta.width}x${roundMeta.height}`);

for (const [file, size] of [
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
  ['favicon-32.png', 32],
]) {
  await sharp(roundOut).resize(size, size, { fit: 'cover' }).png().toFile(path.join('public', file));
}

console.log(
  `\nResponsive AVIF total: ${(avifTotal / 1024) | 0}KB | WebP total: ${(webpTotal / 1024) | 0}KB (original JPG sources: ${(before / 1024) | 0}KB)`,
);
