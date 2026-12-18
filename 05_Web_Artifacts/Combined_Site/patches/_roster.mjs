// Shared character data. The Forever Roster page is the source of truth for names, races and professions;
// Pyrolord's art was replaced with the Skyborne version on 2026-12-05 (files in ../art).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

export const b64 = (f) => fs.readFileSync(path.join(root, 'art', f)).toString('base64');
export const NEW = { portrait: b64('w_portrait.webp'), cardDark: b64('w_card_dark.webp'), cardLight: b64('w_card_light.webp'), vaultArt: b64('w_vault_art.webp'), codexPor: b64('w_codex_por.webp') };

const roster = fs.readFileSync(path.join(root, 'src', 'roster.html'), 'utf8');
export const ROSTER = Object.fromEntries([...roster.matchAll(/R_\(\{id:"(\w+)",role:"(\w+)",cls:"(\w+)",name:"([^"]+)",race:"([^"]+)"[^}]*?profs:\[([^\]]*)\]/g)]
  .map(m => [m[1], { cls: m[3], name: m[4], race: m[5], profs: m[6] }]));

// window.<VAR>={"mage": "data:image/webp;base64,....", ...}: read one entry, or swap one entry's base64
export function imgOf(t, v, key) {
  const i = t.indexOf('window.' + v + '=');
  const k = t.indexOf('"' + key + '": "data:image/webp;base64,', i);
  const a = t.indexOf('base64,', k) + 7;
  return t.slice(a, t.indexOf('"', a));
}
export function swapImg(t, v, key, data) {
  const i = t.indexOf('window.' + v + '=');
  if (i < 0) throw new Error('no window.' + v);
  const k = t.indexOf('"' + key + '": "data:image/webp;base64,', i);
  if (k < 0) throw new Error('no ' + v + '.' + key);
  const a = t.indexOf('base64,', k) + 7;
  const b = t.indexOf('"', a);
  return t.slice(0, a) + data + t.slice(b);
}
export const ROSTER_IMG = (v, key) => imgOf(roster, v, key);

// The older pages share a WF.R array: bring every character's name, race and professions in line with the roster.
export function syncWR(t) {
  let n = 0;
  t = t.replace(/\{k:"(\w+)",cls:"(\w+)",name:"[^"]+",race:"[^"]+",(role:"\w+",specs:\[[^\]]*\]),profs:\[[^\]]*\]/g, (m, k, cls, mid) => {
    const r = ROSTER[k]; if (!r) return m; n++;
    return `{k:"${k}",cls:"${cls}",name:"${r.name}",race:"${r.race}",${mid},profs:[${r.profs}]`;
  });
  if (n !== 9) throw new Error('syncWR matched ' + n + ' of 9');
  return t;
}
