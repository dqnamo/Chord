#!/usr/bin/env node
// Checks the kit is complete and consistent. Zero dependencies.
// Usage: node paper/scripts/check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const kit = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (msg) => errors.push(msg);
const exists = (f) => fs.existsSync(path.join(kit, f));
const read = (f) => fs.readFileSync(path.join(kit, f), 'utf8');
const manifest = JSON.parse(read('manifest.json'));
const PLACEHOLDER_RE = /'paper:components\/\{\{(\w+)\}\}'/g;
const placeholders = (code) => [...new Set([...code.matchAll(PLACEHOLDER_RE)].map((m) => m[1]))].sort();

function commonChecks(file, code) {
  if (/\$id=/.test(code)) fail(`${file}: still has a $id attribute`);
  if (/paper:components\/(?!\{\{)/.test(code)) fail(`${file}: raw paper:components/<id> import (use a {{Name}} placeholder)`);
  if (/paper-asset:|paper-gen:/.test(code)) fail(`${file}: local or generated image URL`);
}

// tokens
const TOKEN_TYPES = ['breakpoint', 'color', 'container', 'fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'lineHeight', 'opacity', 'radius', 'spacing'];
const tokens = JSON.parse(read('tokens.json'));
const tokenNames = new Set();
for (const t of tokens) {
  if (!/^--[a-zA-Z0-9_-]+$/.test(t.name)) fail(`tokens.json: bad name ${t.name}`);
  if (!TOKEN_TYPES.includes(t.type)) fail(`tokens.json: ${t.name} has unknown type ${t.type}`);
  if (t.value === undefined || t.value === '') fail(`tokens.json: ${t.name} has no value`);
  if (tokenNames.has(t.name)) fail(`tokens.json: duplicate ${t.name}`);
  tokenNames.add(t.name);
}
if (manifest.counts.tokens !== tokens.length) fail(`manifest counts.tokens ${manifest.counts.tokens} != ${tokens.length}`);

// token references used anywhere must exist
const usedVars = new Set();
const noteVars = (code) => { for (const m of code.matchAll(/var\((--[a-zA-Z0-9_-]+)/g)) usedVars.add(m[1]); };

// components, in order
const seen = new Map();
manifest.components.forEach((c, i) => {
  if (seen.has(c.name)) fail(`manifest: component ${c.name} listed twice`);
  if (!exists(c.file)) return fail(`manifest: missing file ${c.file}`);
  const code = read(c.file);
  commonChecks(c.file, code);
  noteVars(code);
  const fn = code.match(/export\s+default\s+function\s+(\w+)/);
  if (!fn || fn[1] !== c.name) fail(`${c.file}: default export should be function ${c.name}`);
  const deps = placeholders(code);
  for (const d of deps) {
    if (!manifest.components.some((x) => x.name === d)) fail(`${c.file}: {{${d}}} is not a component in the manifest`);
    else if (!seen.has(d)) fail(`${c.file}: depends on ${d}, which comes later in manifest order`);
  }
  if (JSON.stringify(deps) !== JSON.stringify([...(c.dependsOn || [])].sort())) fail(`${c.name}: dependsOn ${JSON.stringify(c.dependsOn)} != imports ${JSON.stringify(deps)}`);
  seen.set(c.name, i);
});
if (manifest.counts.components !== manifest.components.length) fail('manifest counts.components mismatch');

// pages and artboards
let pageCount = 0;
let artboardCount = 0;
const listed = new Set(manifest.components.map((c) => c.file));
for (const p of manifest.pages) {
  if (p.divider) continue;
  pageCount += 1;
  if (!p.name) fail('manifest: page without a name');
  for (const a of p.artboards) {
    artboardCount += 1;
    listed.add(a.file);
    if (!exists(a.file)) { fail(`manifest: missing file ${a.file}`); continue; }
    const code = read(a.file);
    commonChecks(a.file, code);
    noteVars(code);
    if (/ id="[A-Za-z0-9]+"/.test(code)) fail(`${a.file}: still has Paper node ids`);
    for (const d of placeholders(code)) if (!seen.has(d)) fail(`${a.file}: {{${d}}} is not a component in the manifest`);
    if (typeof a.left !== 'number' || typeof a.top !== 'number') fail(`${a.file}: left/top missing`);
    if (!/^\d+px$/.test(a.width || '')) fail(`${a.file}: width should be px`);
    if (!a.styles || typeof a.styles !== 'object') fail(`${a.file}: styles missing`);
    noteVars(JSON.stringify(a.styles));
  }
}
if (manifest.counts.pages !== pageCount) fail('manifest counts.pages mismatch');
if (manifest.counts.artboards !== artboardCount) fail('manifest counts.artboards mismatch');
for (const v of usedVars) if (!tokenNames.has(v)) fail(`var(${v}) is used but not in tokens.json`);

// no orphan files
for (const dir of ['components', 'pages']) {
  const walk = (d) => fs.readdirSync(path.join(kit, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
  for (const f of walk(dir)) if (!listed.has(f)) fail(`${f} is not listed in manifest.json`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ kit OK: ${tokens.length} tokens, ${manifest.components.length} components, ${pageCount} pages, ${artboardCount} artboards`);
