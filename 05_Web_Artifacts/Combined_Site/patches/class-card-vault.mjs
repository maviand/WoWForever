import { NEW, ROSTER, ROSTER_IMG, syncWR } from './_roster.mjs';
// Card Vault: the roster's current name cards and portraits replace the older set (names, races and art had drifted),
// with Pyrolord's Skyborne versions; characters come from the roster too.
function rebuildImages(t) {
  const a = t.indexOf('var IMG={');
  const b = t.indexOf('};', a);
  if (a < 0) throw new Error('vault: IMG');
  const parts = [];
  for (const [k, r] of Object.entries(ROSTER)) {
    parts.push(`"Art_${r.cls}_Transparent": "${k === 'mage' ? NEW.vaultArt : ROSTER_IMG('ART_IMG', k)}"`);
  }
  for (const [k, r] of Object.entries(ROSTER)) {
    parts.push(`"NameCard_${r.cls}": "${k === 'mage' ? NEW.cardDark : ROSTER_IMG('CARD_IMG', k)}"`);
  }
  return t.slice(0, a) + 'var IMG={' + parts.join(', ') + t.slice(b);
}
export default [
  ['Cards show Alliance characters for Warcraft Forever; launch Nov 4, 2026', 'Cards show the Alliance characters of the Future Divorced Committee on WoW Forever', 'footer'],
  ['.nc img{display:block;width:100%;height:auto;aspect-ratio:1200/630}', '.nc img{display:block;width:100%;height:auto;aspect-ratio:1200/860}', 'card ratio'],
  ['de mi roster de Warcraft Forever. Alianza. Sale el 4 de noviembre.', 'de mi roster de WoW Forever. Alianza.', 'caption es'],
  ['from my Warcraft Forever roster. Alliance. Launch is Nov 4.', 'from my WoW Forever roster. Alliance.', 'caption en'],
  rebuildImages,
  ['"My Warcraft Forever roster (Alliance, launch Nov 4):\\n"', '"My WoW Forever roster (Alliance, raiding since Dec 9):\\n"', 'roster post en', 'all'],
  ['"Mi roster de Warcraft Forever (Alianza, sale el 4 de noviembre):\\n"', '"Mi roster de WoW Forever (Alianza, en raids desde el 9 dic):\\n"', 'roster post es', 'all'],
  syncWR,
];
