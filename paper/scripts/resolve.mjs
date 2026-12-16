#!/usr/bin/env node
// Prints a kit file with every {{ComponentName}} placeholder swapped for the
// component id your Paper file gave it. Zero dependencies.
//   node paper/scripts/resolve.mjs <kit-file> <ids.json>
// ids.json maps component names to ids, e.g. { "Button": "Ca1", "SelectItem": "Ca7" }.
// Exits with an error listing any placeholder that has no id yet.
import fs from 'node:fs';

const [file, idsFile] = process.argv.slice(2);
if (!file || !idsFile) {
  console.error('usage: node paper/scripts/resolve.mjs <kit-file> <ids.json>');
  process.exit(1);
}
const ids = fs.existsSync(idsFile) ? JSON.parse(fs.readFileSync(idsFile, 'utf8')) : {};
const missing = new Set();
const out = fs.readFileSync(file, 'utf8').replace(/'paper:components\/\{\{(\w+)\}\}'/g, (m, name) => {
  if (!ids[name]) { missing.add(name); return m; }
  return `'paper:components/${ids[name]}'`;
});
if (missing.size) {
  console.error(`No id yet for: ${[...missing].join(', ')}. Write those components first and add their ids to ${idsFile}.`);
  process.exit(1);
}
process.stdout.write(out);
