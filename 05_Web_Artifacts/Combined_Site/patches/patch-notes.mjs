import { syncWR } from './_roster.mjs';
import fs from 'node:fs';
const DIGEST = fs.readFileSync(new URL('./patch-notes-digest.html', import.meta.url), 'utf8');
// Patch Notes Analyzer: post-launch coherence.
// - Changes later renamed or removed are marked superseded: they no longer count toward impact, the map or the timeline,
//   and the change log shows them with a "Superseded by …" note.
// - Beta-era wording becomes live wording; the companion links drop the retired Beta Lab Notebook.
export default [
  // supersede detection on the merged list
  ['function all(){return BASE.concat(', 'function all(){return supMark(BASE.concat(', 'all() wrap open'],
  [/base:false,auto:!!d\.auto\}\}\)\)\}\s*var IDX=/, 'base:false,auto:!!d.auto}})))}\nfunction supKeys(n){return String(n||"").split("→")[0].split(" · ").map(function(s){return s.replace(/\\(.*?\\)/g,"").replace(/[^a-z0-9\' ]/gi,"").trim().toLowerCase()}).filter(Boolean)} function supMark(list){var ends=list.filter(function(d){return d.kind==="removed"||String(d.name).indexOf("→")>=0||/(^| )(is|are) removed( from|\\.|;|,|$)|^(talent )?removed/i.test(d.text||"")});list.forEach(function(c){c.sup=null;var ck=supKeys(c.name);ends.forEach(function(d){if(d===c||d.cls!==c.cls||!(d.added>c.added))return;var dk=supKeys(d.name);if(ck.some(function(k){return dk.indexOf(k)>=0})){c.sup=d.name;c.supRm=String(d.name).indexOf("→")<0}})});return list}\nvar IDX=', 'supMark'],
  ['function vis(c){return(CONFR[effConf(c)]||4)<=pref.floor}', 'function visF(c){return(CONFR[effConf(c)]||4)<=pref.floor} function vis(c){return !c.sup&&visF(c)}', 'vis excludes superseded'],
  ['var v=list.filter(function(c){return vis(c)&&(!fc||c.cls===fc)', 'var v=list.filter(function(c){return visF(c)&&(!fc||c.cls===fc)', 'feed keeps superseded'],
  ["'</div><div><b>'+E(c.name)+'</b> '+impChip(c)", "'</div><div><b>'+E(c.name)+'</b> '+(c.sup?'<span class=\"chip\" style=\"border-color:var(--muted);color:var(--muted)\">'+E(c.supRm?(es()?'Eliminado después':'Removed later'):(es()?'Reemplazado por ':'Superseded by ')+String(c.sup).split('→').pop().trim())+'</span> ':'')+impChip(c)", 'superseded chip'],
  ["<td class=\"cx\"><b>'+E(c.name)+'</b> '+impChip(c)+relChip(c)", "<td class=\"cx\""+"'+(c.sup?' style=\"opacity:.6\"':'')+'"+"><b>'+E(c.name)+'</b> '+(c.sup?'<span class=\"chip\" style=\"border-color:var(--muted);color:var(--muted)\">'+E(c.supRm?(es()?'Eliminado después':'Removed later'):(es()?'Reemplazado por ':'Superseded by ')+String(c.sup).split('→').pop().trim())+'</span> ':'')+impChip(c)+relChip(c)", 'table superseded chip'],
  // wording, English
  ['Patch analysis · vanilla 1.12 → Forever beta · notes through', 'Patch analysis · vanilla 1.12 → Forever live · notes through', 'eyebrow en', 'all'],
  ["Beta confirmations raise a change's confidence.", "In-game confirmations raise a change's confidence. Changes later replaced or removed are marked superseded and no longer count.", 'conf note en', 'all'],
  ['Leveling (beta 20–30)', 'Leveling (1–59)', 'leveling en', 'all'],
  ['Mark what you felt or confirmed in the beta.', 'Mark what you felt or confirmed in game.', 'feed note en', 'all'],
  ['Seen in beta', 'Seen in game', 'seen en', 'all'],
  ['the Wowhead calculator or the beta client', 'the Wowhead calculator or the game client', 'rows note en', 'all'],
  ['Beta only: first reset after a change costs 1 silver, rising on repeats, back to 1 silver after an hour.', 'During the beta only: first reset after a change cost 1 silver, rising on repeats.', 'respec en'],
  // wording, Spanish
  ['vanilla 1.12 → beta de Forever · notas hasta el', 'vanilla 1.12 → Forever en vivo · notas hasta el', 'eyebrow es', 'all'],
  ['Las confirmaciones de la beta suben la confianza.', 'Las confirmaciones en el juego suben la confianza. Los cambios que luego se reemplazaron o eliminaron quedan marcados y ya no cuentan.', 'conf note es', 'all'],
  ['Subiendo de nivel (beta 20–30)', 'Subiendo de nivel (1–59)', 'leveling es', 'all'],
  ['Marca lo que sentiste o confirmaste en la beta.', 'Marca lo que sentiste o confirmaste en el juego.', 'feed note es', 'all'],
  ['Visto en la beta', 'Visto en el juego', 'seen es', 'all'],
  ['la calculadora de Wowhead o el cliente de la beta', 'la calculadora de Wowhead o el cliente del juego', 'rows note es', 'all'],
  ['Solo en la beta: el primer reinicio tras un cambio cuesta 1 de plata, sube si repites y vuelve a 1 de plata tras una hora.', 'Solo durante la beta: el primer reinicio tras un cambio costaba 1 de plata y subía si repetías.', 'respec es'],
  // footers: replace the whole sentence about data sources (HTML + both dictionaries)
  [/Patch Notes Analyzer · Forever Roster companion\. Talent and ability data[^"<]*/g, "Patch Notes Analyzer. Talent and ability data start from the BlizzCon snapshot (Sep 12–16) and Blizzard's development notes, then follow every live hotfix through Dec 1, 2026. Changes later replaced or removed are marked superseded and no longer count toward impact. Impact scores and stat weights are estimates for comparing options, not simulation output.", 'footer en'],
  [/Patch Notes Analyzer · complemento de Forever Roster\. Los datos de talentos[^"<]*/g, 'Patch Notes Analyzer. Los datos de talentos y habilidades parten de la instantánea de BlizzCon (12–16 sep) y de las notas de desarrollo de Blizzard, y siguen cada hotfix en vivo hasta el 1 dic 2026. Los cambios que luego se reemplazaron o eliminaron quedan marcados y ya no cuentan para el impacto. Los puntajes de impacto y los pesos son estimados para comparar opciones, no resultados de simulación.', 'footer es'],
  // companion links
  ['var COMP=[["La Fogata","https://claude.ai/artifact/68wdcvpN7k6oBmaYGkjYRx"]', 'var COMP=[["Guild guide","https://claude.ai/artifact/68wdcvpN7k6oBmaYGkjYRx"]', 'comp guild'],
  [/,\["Beta Lab Notebook","https:\/\/claude\.ai\/artifact\/WoVt5KEG6DhvTohLyBox8A"\]\];\s*var REL=\{prof:COMP\[4\],legacy:COMP\[3\],beta:COMP\[5\],cards:COMP\[2\]\};/, ',["Addon Codex","https://claude.ai/artifact/6Cb4UVLp4BxiWQASaJnqtE"]]; var REL={prof:COMP[4],legacy:COMP[3],beta:COMP[1],cards:COMP[2]};', 'comp beta'],
  syncWR,

  // 2026-12-17 rewrite: Raid Week notes section (Blizzard-style patch notes, bilingual, read for the nine), new hero voice, data through Dec 16.
  ['<main class="wrap">', '<main class="wrap">' + DIGEST, 'notes section'],
  ['<a href="#impact" data-i18n="nav_impact">Impact</a>', '<a href="#notes" data-i18n="nav_notes">Latest notes</a><a href="#impact" data-i18n="nav_impact">Impact</a>', 'nav notes'],
  ['en:{nav_impact:"Impact",', 'en:{nav_notes:"Latest notes",nav_impact:"Impact",', 'nav notes en'],
  ['es:{nav_impact:"Impacto",', 'es:{nav_notes:"Notas recientes",nav_impact:"Impacto",', 'nav notes es'],
  ['Patch analysis · vanilla 1.12 → Forever live · notes through', 'WoW: Forever patch notes · read for your nine · through', 'hero eyebrow en v2', 'all'],
  ['Análisis de parches · vanilla 1.12 → Forever en vivo · notas hasta el', 'Notas de parche de WoW: Forever · leídas para tus nueve · hasta el', 'hero eyebrow es v2', 'all'],
  ['What the patch notes change for your nine.', 'Every Forever change, read for your nine.', 'hero h1 en', 'all'],
  ['Lo que las notas del parche cambian para tus nueve.', 'Cada cambio de Forever, leído para tus nueve.', 'hero h1 es', 'all'],
  [/Every Forever change from Blizzard's development notes and Wowhead's coverage, scored against each <b>talent tree<\/b> and traced into <b>stat weights<\/b>\. New notes arrive every week on their own, and anything you paste gets filed here for the whole guild\./g, "Blizzard's notes and hotfixes, rewritten as patch notes and scored against every <b>talent tree</b> and <b>stat weight</b> your characters use. Start with the <b>latest notes</b>, then open the impact map to see who came out ahead. Paste any new post at the bottom and it joins the record for the whole guild.", 'hero lede en'],
  [/Cada cambio de Forever, tomado de las notas de desarrollo de Blizzard y de la cobertura de Wowhead, puntuado contra cada <b>árbol de talentos<\/b> y llevado a <b>pesos de atributos<\/b>\. Las notas nuevas llegan solas cada semana, y lo que pegues queda archivado aquí para todo el gremio\./g, 'Las notas y hotfixes de Blizzard, reescritos como notas de parche y puntuados contra cada <b>árbol de talentos</b> y <b>peso de atributos</b> de tus personajes. Empieza por las <b>notas recientes</b> y luego abre el mapa de impacto para ver quién salió ganando. Pega cualquier publicación nueva al final y queda en el registro para todo el gremio.', 'hero lede es'],
  ['through Dec 1, 2026', 'through Dec 16, 2026', 'footer date en', 'all'],
  ['hasta el 1 dic 2026', 'hasta el 16 dic 2026', 'footer date es'],
];
