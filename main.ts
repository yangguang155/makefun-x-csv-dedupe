// Entry for the judged CSV dedupe sprint: the text below is the program the
// judge reads (713 characters, inside the 1..1000 gate); this file only
// writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// main.mjs — CSV dedupe in one pass: header once, first occurrence wins.
// A Set of whole lines keeps every lookup O(1), so large inputs stay linear.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const id = readdirSync('/input')[0];
const lines = readFileSync('/input/' + id, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // ignore a single trailing empty line

const seen = new Set();
const out = [];
for (const line of lines) {
  const before = seen.size;
  seen.add(line); // header goes in first, so a repeated header drops too
  if (seen.size > before) out.push(line);
}
writeFileSync('/output/' + id.slice(0, -3) + '.out',
  out.length ? out.join('\\n') + '\\n' : '');
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
