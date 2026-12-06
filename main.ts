// Indonesia B — Raja Ampat blue.
// Node 22, standard library only. Writes one line, at most 280 characters,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// The line sells the scale of Indonesia: a thousand islands in one flight.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One sentence, three pictures: the reef, the temple dawn, the pull to stay.
const LINE = `From Raja Ampat's impossible blue to Borobudur at dawn, Indonesia packs a thousand islands of wonder into one flight — come see why you'll never want to leave.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const text = LINE.trim();
const chars = [...text].length;
if (chars < 1 || chars > 280) {
  throw new Error(`line is ${chars} characters, gate needs 1-280`);
}
if (text.includes('\n') || text.includes('\r')) {
  throw new Error('line must be a single line');
}
// Keep the line punchy: flag it if it ever drifts past two sentences.
const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
if (sentences > 2) throw new Error(`line has ${sentences} sentences, keep it to two at most`);
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
console.log(`wrote entry.txt (${chars} chars)`);
