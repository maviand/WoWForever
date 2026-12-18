// Builds the combined Warcraft Forever artifact into out/: index.html (the shell) and pages/<slug>.html (each original page plus the bridge).
// Sources: the live copies in ../Hallmark_Site/before/<slug>.html (read from the artifacts on 2026-12-02).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(here, 'src');
const pages = JSON.parse(fs.readFileSync(path.join(here, 'pages.json'), 'utf8'));
const map = {}; for (const p of pages) map[p.url.split('/').pop()] = p.slug;
const shim = fs.readFileSync(path.join(here, 'shim.js'), 'utf8').replace('/*@MAP*/{}', JSON.stringify(map));
fs.mkdirSync(path.join(here, 'out', 'pages'), { recursive: true });

function must(t, from, to, label) {
  const pattern = from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*');
  const re = new RegExp(pattern, 'g');
  if (!re.test(t)) throw new Error('patch not found: ' + label);
  return t.replace(re, () => to);
}

async function loadPatches(slug) {
  const f = path.join(here, 'patches', slug + '.mjs');
  if (!fs.existsSync(f)) return [];
  return (await import('file:///' + f.replace(/\\/g, '/') + '?v=' + Date.now())).default;
}
function applyPatches(t, list, slug) {
  for (const p of list) {
    if (typeof p === 'function') { t = p(t); continue; }
    const [from, to, label, mode] = p;
    if (from instanceof RegExp) {
      const n = (t.match(from) || []).length;
      if (!n) throw new Error(slug + ': patch not found: ' + label);
      t = t.replace(from, () => to);
    } else {
      const n = t.split(from).length - 1;
      if (!n) throw new Error(slug + ': patch not found: ' + label);
      if (n > 1 && mode !== 'all') throw new Error(slug + ': patch ambiguous (' + n + '): ' + label);
      t = t.split(from).join(to);
    }
  }
  return t;
}

for (const p of pages) {
  let t = fs.readFileSync(path.join(srcDir, p.slug + '.html'), 'utf8');
  t = applyPatches(t, await loadPatches(p.slug), p.slug);
  if (!t.includes('<head>')) throw new Error('no <head> in ' + p.slug);
  if (p.slug === 'la-fogata') {
    t = must(t, "window.claude.use('artifact')", "window.WFC.use('fogata-store')", 'fogata artifact');
    t = must(t, 'var html = buildPublishHtml(state); await artifactApi.publish(html);', 'await artifactApi.publish(state);', 'fogata publish');
    t = must(t, "state = readSeed() || {roster:{horde:{},alliance:{}}, checklist:{}, professions:{}, notes:{text:'',updatedBy:null,updatedAt:null}}; render();",
      "state = readSeed() || {roster:{horde:{},alliance:{}}, checklist:{}, professions:{}, notes:{text:'',updatedBy:null,updatedAt:null}}; render(); try{ var __db = await window.WFC.use('db'); if(__db){ var __s = await __db.doc('fogata/shared').get(); if(__s && __s.exists && __s.data() && __s.data().state){ state = JSON.parse(JSON.stringify(__s.data().state)); render(); } } }catch(e){}",
      'fogata seed');
  }
  const before = (t.match(/window\.claude/g) || []).length;
  t = t.replace(/window\.claude/g, 'window.WFC');
  t = t.replace('<head>', () => '<head><script>' + shim + '</script>');
  if (!t.includes('Warcraft Forever combined site')) throw new Error('bridge missing in ' + p.slug);
  fs.writeFileSync(path.join(here, 'out', 'pages', p.slug + '.html'), t);
  console.log(p.slug.padEnd(20), (t.length / 1024).toFixed(0) + ' KB', 'claude refs:', before);
}
let shell = fs.readFileSync(path.join(here, 'shell.html'), 'utf8');
shell = shell.replace('/*@PAGES*/[]', JSON.stringify(pages.map(({ slug, group, name, line }) => ({ slug, group, name, line }))));
fs.writeFileSync(path.join(here, 'out', 'index.html'), shell);
console.log('index.html', shell.length);
