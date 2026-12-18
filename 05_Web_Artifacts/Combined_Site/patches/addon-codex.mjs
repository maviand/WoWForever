import { guild } from './_guild.mjs';
import { NEW } from './_roster.mjs';
import { DATE, R, ST } from '../addon-check-dec2.mjs';

// Rebuild the CurseForge check record from the Dec 2 re-check: new dates, Forever version where a Forever file is listed,
// and "was" for every addon whose status changed. Quest Master's page is gone, so it drops out of the record.
function recheck(t) {
  const a = t.indexOf('var CHK=');
  const b = t.indexOf('};', a);
  if (a < 0) throw new Error('addon-codex: CHK');
  const old = eval('(' + t.slice(a + 8, b + 1) + ')');
  const A = eval(t.slice(t.indexOf('var A=[') + 6, t.indexOf('];', t.indexOf('var A=[')) + 1));
  const st = Object.fromEntries(A.map(x => [x.id, x.st]));
  const r = {};
  for (const [id, prev] of Object.entries(old.r)) {
    const n = R[id];
    if (!n) { r[id] = prev; continue; }
    if (n[2] === '404') continue;
    const e = { upd: n[0], ver: n[1] ? '1.60.1' : prev.ver, slug: prev.slug };
    if (ST[id]) e.was = st[id];
    r[id] = e;
  }
  return t.slice(0, a) + 'var CHK=' + JSON.stringify({ date: DATE, r }) + t.slice(b + 1);
}

function setStatus(t) {
  for (const [id, s] of Object.entries(ST)) {
    const re = new RegExp(`(\\{id:"${id}",n:"[^"]*",c:"[a-z]+",st:)"[a-z]+"`);
    if (!re.test(t)) throw new Error('addon-codex: status ' + id);
    t = t.replace(re, `$1"${s}"`);
  }
  return t;
}

export default [
  ['Lo que toda La Fogata debe usar', 'Lo que todo el gremio debe usar', 'es whole guild'],
  ['La pregunta de La Fogata:', 'La pregunta del gremio:', 'es question'],
  ['Lo que La Fogata debe acordar', 'Lo que el gremio debe acordar', 'es agree'],
  ['La Fogata debe elegir', 'El gremio debe elegir', 'es choose'],
  ...guild,
  ['heroEye:["Launch Nov 4 · 3:00 PM PST · Welcome to Azeroth","Lanzamiento 4 nov · 3:00 PM PST · Welcome to Azeroth"]', 'heroEye:["Live since Nov 4 · patch 1.60.1","En vivo desde el 4 nov · parche 1.60.1"]', 'hero eyebrow'],
  ['>Launch Nov 4 · 3:00 PM PST · Welcome to Azeroth<', '>Live since Nov 4 · patch 1.60.1<', 'hero eyebrow html'],
  ['cdLive:["Servers are live. Welcome to Azeroth.","Servidores abiertos. Welcome to Azeroth."]', 'cdLive:["First raids open Dec 9.","Las primeras raids abren el 9 dic."]', 'live banner'],
  // Dec 2 re-check: record, statuses and the advice for the four addons that changed
  recheck,
  setStatus,
  ['w:"Forever support is only in the GitHub dev build so far. Prefer EllesmereUI for now."', 'w:"Now has an official Forever download on tukui.org. EllesmereUI is still the easier pick."', 'elvui en'],
  ['"Forever solo está en la versión de desarrollo de GitHub. Mejor EllesmereUI por ahora."', '"Ya tiene descarga oficial para Forever en tukui.org. EllesmereUI sigue siendo lo más fácil."', 'elvui es'],
  ['"No gamepad support yet"', '"Official Forever build on tukui.org"', 'elvui feature en'],
  ['"Sin soporte de control aún"', '"Versión oficial para Forever en tukui.org"', 'elvui feature es'],
  ['w:"An alternative to Forever Quest Pins. Use one, not both.",u:"Pick it or Forever Quest Pins."', 'w:"Its CurseForge page was gone on Dec 2. Use Forever Quest Pins instead.",u:"Install Forever Quest Pins instead."', 'questmaster en'],
  ['w:"Alternative to Spoken. Don\'t run both."', 'w:"Its author retired it in favor of Spoken. Use Spoken."', 'voiceover en'],
  ['"Alternativa a Spoken. No uses los dos."', '"Su autor lo retiró a favor de Spoken. Usa Spoken."', 'voiceover es'],
  ['w:"Ignacio asked for a font fix for the Steam Deck screen."', 'w:"Ignacio asked for a font fix for the Steam Deck screen. CurseForge now lists Forever, but the last update is from February, so test it first."', 'fontmagic en'],
  (t) => {
    // Spanish advice for Quest Master and FontMagic: append to their entries in the Spanish table
    const qm = /(questmaster:\[("[^"]*"),(\[[^\]]*\]),)"[^"]*","[^"]*"\]/;
    if (!qm.test(t)) throw new Error('addon-codex: questmaster es');
    t = t.replace(qm, '$1"Su página de CurseForge desapareció el 2 dic. Usa Forever Quest Pins.","Instala Forever Quest Pins."]');
    const fm = /(fontmagic:\[("[^"]*"),(\[[^\]]*\]),"[^"]*?)(\.?)"/;
    if (!fm.test(t)) throw new Error('addon-codex: fontmagic es');
    t = t.replace(fm, '$1. CurseForge ya muestra Forever, pero la última actualización es de febrero, así que pruébalo primero."');
    return t;
  },
  // Pyrolord is a Skyborne mage (name and headshot as on the roster); Thorgrim's surname matches the roster
  ['{k:"Pyrax",n:"Pyrax Emberspanner",r:"Gnome Mage"', '{k:"Pyrax",n:"Pyrolord Cinderspire",r:"Skyborne Mage"', 'mage char'],
  ['Pyrax', 'Pyrolord', 'nickname', 'all'],
  ['n:"Thorgrim Thunderbringer"', 'n:"Thorgrim Thunderhorn"', 'shaman char'],
  (t) => { const i = t.indexOf('var ART={"por"'); const k = t.indexOf('"Mage": "data:image/webp;base64,', i); if (i < 0 || k < 0) throw new Error('codex por Mage'); const a = t.indexOf('base64,', k) + 7; return t.slice(0, a) + NEW.codexPor + t.slice(t.indexOf('"', a)); },
  // Dec 17, 2026: raids are live; the countdown banner, eyebrow and launch-week wording follow
  ['heroEye:["Live since Nov 4 · patch 1.60.1","En vivo desde el 4 nov · parche 1.60.1"]', 'heroEye:["Raids live since Dec 9 · patch 1.60.1","Raids abiertas desde el 9 dic · parche 1.60.1"]', 'hero eyebrow dec17'],
  ['>Live since Nov 4 · patch 1.60.1<', '>Raids live since Dec 9 · patch 1.60.1<', 'hero eyebrow html dec17'],
  ['cdLive:["First raids open Dec 9.","Las primeras raids abren el 9 dic."]', 'cdLive:["Raids are live: Barrow Deeps, Hyjal Summit, Onyxia\'s Lair. Pick one boss mod as a guild.","Raids abiertas: Barrow Deeps, Hyjal Summit, Onyxia\'s Lair. El gremio debe elegir un solo mod de jefes."]', 'live banner dec17'],
  ['Builds still change fast in launch week, so check the page before installing.', 'Raid modules for Barrow Deeps and Hyjal Summit are still arriving, so check the page before installing.', 'cP en'],
  ['Siguen cambiando rápido en la semana de lanzamiento; revisa la página antes de instalar.', 'Los módulos de raid para Barrow Deeps y Hyjal Summit siguen llegando; revisa la página antes de instalar.', 'cP es'],
  ['"Everything installed and set up. Ready for launch."', '"Everything installed and set up. Ready for raid night."', 'ckDone en'],
  ['"Todo instalado y configurado. Listo para el lanzamiento."', '"Todo instalado y configurado. Listo para la noche de raid."', 'ckDone es'],
];
