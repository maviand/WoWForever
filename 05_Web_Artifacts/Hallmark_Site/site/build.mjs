// Builds every page in src/ into out/: inlines site.css at /*@SITE*/ and the site bar's Pages menu at <!--@MENU:slug-->.
// Usage: node build.mjs [slug ...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const pages = JSON.parse(fs.readFileSync(path.join(here, 'pages.json'), 'utf8'));
const css = fs.readFileSync(path.join(here, 'site.css'), 'utf8');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function menu(current) {
  const group = (g, title, lang) => `<div lang="${lang}"><h2>${title}</h2><ul>` + pages.pages.filter(p => p.group === g).map(p =>
    `<li><a href="${p.url}" target="_blank" rel="noopener"${p.slug === current ? ' aria-current="page"' : ''}>${esc(p.name)}</a></li>`).join('') + '</ul></div>';
  return `<details class="menu" id="siteMenu"><summary>Pages <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="menu-panel">`
    + group('tools', 'Roster and planning', 'en') + group('fogata', 'La Fogata', 'es')
    + `<div class="all"><a href="${pages.hub}" target="_blank" rel="noopener">All pages</a></div></div></details>`;
}
const menuScript = `<script>(function(){var m=document.getElementById("siteMenu");if(!m)return;document.addEventListener("click",function(e){if(m.open&&!m.contains(e.target))m.open=false});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&m.open){m.open=false;m.querySelector("summary").focus()}})})();</script>`;

const want = process.argv.slice(2);
fs.mkdirSync(path.join(here, 'out'), { recursive: true });
for (const f of fs.readdirSync(path.join(here, 'src')).filter(f => f.endsWith('.html'))) {
  const slug = f.replace(/\.html$/, '');
  if (want.length && !want.includes(slug)) continue;
  let t = fs.readFileSync(path.join(here, 'src', f), 'utf8');
  t = t.replace('/*@SITE*/', () => css);
  t = t.replace(/<!--@MENU:([\w-]+)-->/, (_, s) => menu(s) );
  t = t.replace('<!--@MENUJS-->', () => menuScript);
  t = t.replace(/<!--@LIST:(\w+)-->/g, (_, g) => '<ol class="idx">' + pages.pages.filter(p => p.group === g).map(p =>
    `<li><a href="${p.url}" target="_blank" rel="noopener"><span class="idx-name">${esc(p.name)}</span><span class="idx-line">${esc(p.line)}</span><span class="idx-go">Open</span></a></li>`).join('') + '</ol>');
  t = t.replace(/@HUB@/g, pages.hub);
  for (const p of pages.pages) t = t.replace(new RegExp('@URL:' + p.slug + '@', 'g'), p.url);
  fs.writeFileSync(path.join(here, 'out', f), t);
  console.log('built', f, t.length);
}
