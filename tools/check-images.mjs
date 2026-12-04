// Controleert of de beelden op de site de minimale kwaliteit halen.
// Gebruik: node tools/check-images.mjs            (meldt, deploy gaat door)
//          node tools/check-images.mjs --strict   (stopt met foutcode bij te kleine beelden)
//
// Minimumeisen (breedte in pixels, gemeten aan het bestand in public/):
//   hero        2560 px  beeld over de volle schermbreedte
//   project     1600 px  kaart en projectlijst onder "Uitgelicht werk"
//   dienst      1000 px  beeld naast de dienstenlijst
// JPEG-renders worden opgeslagen met kwaliteit 85 of hoger.

import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../public/', import.meta.url).pathname;
const MIN = { hero: 2560, project: 1600, dienst: 1000 };

function size(file) {
  const b = readFileSync(file);
  if (b[0] === 0x89 && b[1] === 0x50) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  if (b.toString('ascii', 8, 12) === 'WEBP') {
    const t = b.toString('ascii', 12, 16);
    if (t === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
    if (t === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  }
  return null;
}

const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const uses = new Map(); // pad -> strengste eis
const add = (src, kind) => {
  if (!src || src.startsWith('http')) return;
  const prev = uses.get(src);
  if (!prev || MIN[kind] > MIN[prev]) uses.set(src, kind);
};
for (const m of html.matchAll(/class="hero__slide[^>]*>\s*<img src="([^"]+)"/g)) add(m[1], 'hero');
for (const m of html.matchAll(/data-img="([^"]+)"[^>]*data-color/g)) add(m[1], 'project');
for (const m of html.matchAll(/class="service[^"]*" data-img="([^"]+)"/g)) add(m[1], 'dienst');

let bad = 0;
console.log('Beeldcontrole FJBC\n');
for (const [src, kind] of uses) {
  const file = join(ROOT, src);
  if (!existsSync(file)) { console.log(`ONTBREEKT  ${src}`); bad++; continue; }
  const s = size(file);
  const ok = s && s.w >= MIN[kind];
  if (!ok) bad++;
  console.log(`${ok ? 'OK        ' : 'TE KLEIN  '}${src}  ${s ? s.w + '×' + s.h : '?'} px  (${kind}, minimaal ${MIN[kind]} px breed)`);
}
console.log(`\n${bad ? bad + ' beeld(en) onder de minimumeis.' : 'Alle beelden halen de minimumeis.'}`);
if (bad && process.argv.includes('--strict')) process.exit(1);
