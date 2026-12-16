#!/usr/bin/env node
// Maintainer script: turns a raw dump of the Chord Paper file into the kit.
// Zero dependencies. Usage: node paper/scripts/build-kit.mjs <dumpDir>
//
// <dumpDir> holds what the Paper MCP returned, saved verbatim:
//   index.json                 pages (in order, with icon + artboards {id,name,worldX,worldY}),
//                              dividers ({divider:true}) and components {componentId: name}
//   tokens.json                get_tokens output ({ tokens: [...] })
//   components/<componentId>.tsx   get_jsx_component output
//   artboards/<nodeId>.jsx         get_jsx output for each artboard
//
// It strips Paper's own ids ($id on component elements, id on design nodes),
// swaps every `paper:components/<id>` import for a `{{ComponentName}}` placeholder,
// orders components by their imports, and writes manifest.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dump = process.argv[2];
if (!dump) {
  console.error('usage: node paper/scripts/build-kit.mjs <dumpDir>');
  process.exit(1);
}
const kit = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(dump, p), 'utf8');
const index = JSON.parse(read('index.json'));
const idToName = index.components;
const slug = (s) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pad = (n) => String(n).padStart(2, '0');

const IMPORT_RE = /^import\s+(\w+)\s+from\s+'paper:components\/([A-Za-z0-9]+)';\s*$/gm;
function rewriteImports(code, where) {
  const deps = [];
  const out = code.replace(IMPORT_RE, (_, local, id) => {
    const name = idToName[id];
    if (!name) throw new Error(`${where}: unknown component id ${id}`);
    deps.push(name);
    return `import ${local} from 'paper:components/{{${name}}}';`;
  });
  return { code: out, deps: [...new Set(deps)] };
}

// ---------- tokens ----------
const tokens = JSON.parse(read('tokens.json')).tokens.map((t) => {
  const o = { name: t.name, type: t.type, value: t.value };
  if (t.description) o.description = t.description;
  return o;
});
fs.writeFileSync(path.join(kit, 'tokens.json'), JSON.stringify(tokens, null, 2) + '\n');

// ---------- components ----------
const compDir = path.join(kit, 'components');
fs.rmSync(compDir, { recursive: true, force: true });
fs.mkdirSync(compDir, { recursive: true });
const comps = {};
for (const [id, name] of Object.entries(idToName)) {
  let code = read(`components/${id}.tsx`).replace(/\r\n/g, '\n').trimEnd() + '\n';
  code = code.replace(/\s\$id="[^"]*"/g, '');
  const r = rewriteImports(code, name);
  const fn = r.code.match(/export\s+default\s+function\s+(\w+)/) || r.code.match(/export\s+function\s+(\w+)/);
  if (!fn || fn[1] !== name) console.warn(`warn: ${name} exports ${fn ? fn[1] : 'nothing'}`);
  fs.writeFileSync(path.join(compDir, `${name}.tsx`), r.code);
  comps[name] = r.deps.sort();
}
// topological order: dependencies first, alphabetical among equals
const order = [];
const level = {};
const done = new Set();
for (let l = 0; order.length < Object.keys(comps).length; l++) {
  const ready = Object.keys(comps)
    .filter((n) => !done.has(n) && comps[n].every((d) => done.has(d)))
    .sort();
  if (!ready.length) throw new Error('dependency cycle among components');
  for (const n of ready) {
    done.add(n);
    level[n] = l;
  }
  order.push(...ready);
}

// ---------- artboards ----------
function parseStyle(src) {
  // src is the inside of style={{ ... }} — a plain object literal from our own file
  return Function(`"use strict"; return ({${src}});`)();
}
const styleToSrc = (o) =>
  Object.entries(o)
    .map(([k, v]) => `${k}: ${typeof v === 'number' ? v : `'${String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`}`)
    .join(', ');

// get_jsx lists an instance's overrides in a comment inside its tag, and writing
// the JSX back drops them. An override on the instance layer's own style (e.g. its
// position) is folded into the instance's style attribute, so it is kept. Anything
// else is reported so it can be listed as a known limit.
function foldOverrides(code, artboardName, notKept) {
  return code.replace(
    /\s*\/\* Overrides on what it renders[^\n]*\n([\s\S]*?)\*\/ id="([A-Za-z0-9]+)"([^\n]*)/g,
    (_, list, instanceId, rest) => {
      const extra = {};
      for (const line of list.split('\n').map((l) => l.trim()).filter(Boolean)) {
        const m = line.match(/^([A-Za-z0-9]+) "([^"]*)": style=\{\{ (.*) \}\}$/);
        if (m && m[1] === instanceId) Object.assign(extra, parseStyle(m[3]));
        else notKept.push(`${artboardName}: ${line.replace(/^[A-Za-z0-9]+ /, '')}`);
      }
      if (Object.keys(extra).length) {
        const sm = rest.match(/ style=\{\{ (.*?) \}\}/);
        rest = sm
          ? rest.replace(sm[0], ` style={{ ${styleToSrc({ ...parseStyle(sm[1]), ...extra })} }}`)
          : ` style={{ ${styleToSrc(extra)} }}` + rest;
      }
      return ` id="${instanceId}"${rest}`;
    },
  );
}

// Paper prints these on every node or artboard and sets them itself on write.
const stripPaperDefaults = (code) =>
  code
    .replace(/ style=\{\{ boxSizing: 'border-box' \}\}/g, '')
    .replace(/boxSizing: 'border-box', /g, '')
    .replace(/, boxSizing: 'border-box'/g, '');
const ARTBOARD_DEFAULTS = {
  boxSizing: 'border-box',
  fontSynthesis: 'none',
  fontSynthesisSmallCaps: 'none',
  fontSynthesisStyle: 'none',
  fontSynthesisWeight: 'none',
  MozOsxFontSmoothing: 'grayscale',
  WebkitFontSmoothing: 'antialiased',
  overflowWrap: 'anywhere',
  overflow: 'clip',
};

const pagesDir = path.join(kit, 'pages');
fs.rmSync(pagesDir, { recursive: true, force: true });
const pages = [];
const notKept = [];
let folded = 0;
let pageNo = 0;
for (const p of index.pages) {
  if (p.divider) {
    pages.push({ divider: true });
    continue;
  }
  pageNo += 1;
  const dir = `pages/${pad(pageNo)}-${slug(p.name)}`;
  fs.mkdirSync(path.join(kit, dir), { recursive: true });
  const artboards = [];
  p.artboards.forEach((a, i) => {
    let raw = read(`artboards/${a.id}.jsx`).replace(/\r\n/g, '\n').trim();
    const r = rewriteImports(raw, a.name);
    raw = r.code;
    const before = notKept.length;
    const withOverrides = raw;
    raw = foldOverrides(raw, a.name, notKept);
    if (raw !== withOverrides) folded += 1;
    const artboardNotKept = notKept.slice(before);
    const firstTag = raw.indexOf('<');
    const imports = raw.slice(0, firstTag).trim();
    const body = raw.slice(firstTag);
    const m = body.match(/^<div id="([^"]+)" layer-name=(?:"[^"]*"|\{'[^\n]*?'\}) style=\{\{ (.*?) \}\}>\n/);
    if (!m || m[1] !== a.id) throw new Error(`${a.name}: unexpected root element`);
    if (!body.endsWith('</div>')) throw new Error(`${a.name}: root not closed`);
    const style = parseStyle(m[2]);
    let children = body.slice(m[0].length, body.length - '</div>'.length).replace(/\n$/, '');
    children = children
      .split('\n')
      .map((l) => (l.startsWith('  ') ? l.slice(2) : l))
      .join('\n');
    // slot items carry their node id as key; give them plain keys instead
    let k = 0;
    children = children.replace(/ key="([A-Za-z0-9]+)" id="\1"/g, () => ` key="${++k}"`);
    children = stripPaperDefaults(children.replace(/ id="[A-Za-z0-9]+"/g, ''));
    if (/\/\*/.test(children.replace(/"[^"\n]*"/g, ''))) throw new Error(`${a.name}: comment left in JSX`);
    const file = `${dir}/${pad(i + 1)}-${slug(a.name)}.jsx`;
    const content = (imports ? imports + '\n\n' : '') + '<>\n' + children + '\n</>\n';
    fs.writeFileSync(path.join(kit, file), content);
    const { height, width, ...rest } = style;
    for (const [k, v] of Object.entries(ARTBOARD_DEFAULTS)) if (rest[k] === v) delete rest[k];
    // create_artboard defaults to a column; spell out a row so it isn't lost
    if (rest.display === 'flex' && !rest.flexDirection) rest.flexDirection = 'row';
    const entry = {
      name: a.name,
      file,
      left: a.worldX,
      top: a.worldY,
      width,
      height: height || 'fit-content',
      styles: rest,
      uses: r.deps.sort(),
    };
    if (artboardNotKept.length) entry.overridesNotKept = artboardNotKept;
    artboards.push(entry);
  });
  pages.push({ name: p.name, icon: p.icon, artboards });
}

const manifest = {
  name: 'Chord',
  source: 'https://app.paper.design/file/01M9Z6KK2R1FPTRGTDX44566JJ',
  counts: {
    tokens: tokens.length,
    components: order.length,
    pages: pages.filter((p) => !p.divider).length,
    artboards: pages.reduce((n, p) => n + (p.artboards ? p.artboards.length : 0), 0),
  },
  components: order.map((name) => ({ name, file: `components/${name}.tsx`, level: level[name], dependsOn: comps[name] })),
  pages,
};
// one line per component, page and artboard: short to read, easy to diff
const line = (o) => JSON.stringify(o);
const json = [
  '{',
  `  "name": ${line(manifest.name)},`,
  `  "source": ${line(manifest.source)},`,
  `  "counts": ${line(manifest.counts)},`,
  '  "components": [',
  manifest.components.map((c) => `    ${line(c)}`).join(',\n'),
  '  ],',
  '  "pages": [',
  manifest.pages
    .map((p) =>
      p.divider
        ? `    ${line(p)}`
        : `    { "name": ${line(p.name)}, "icon": ${line(p.icon)}, "artboards": [\n` +
          p.artboards.map((a) => `      ${line(a)}`).join(',\n') +
          '\n    ] }',
    )
    .join(',\n'),
  '  ]',
  '}',
].join('\n');
JSON.parse(json);
fs.writeFileSync(path.join(kit, 'manifest.json'), json + '\n');
console.log(JSON.stringify(manifest.counts));
console.log(`artboards with instance overrides folded into styles: ${folded}`);
if (notKept.length) console.log(`overrides that can't be kept:\n` + notKept.map((l) => ` - ${l}`).join('\n'));
