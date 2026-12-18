import { syncWR } from './_roster.mjs';
// Profession Ledger. Dec 2: launch facts replace beta assumptions.
// Dec 17: Legacy thresholds count only for the six crafting professions (gathering has no Legacy challenge),
// the skill-cap box is gone, and a panel lists December's profession hotfixes.
const CRAFT = '["Alchemy","Blacksmithing","Enchanting","Engineering","Leatherworking","Tailoring"]';
export default [
  ['<p>Skill cap of 300 is an assumption from the milestone tiers. Confirm it in the beta and change it here.</p>', '<p>The cap is 300. In the six crafting professions, the first character to reach 150, 225 and 300 earns a Legacy point for the account. Gathering skills have no Legacy challenge.</p>', 'cap'],
  [/<div class="panel tight row" style="margin-bottom:12px"><label class="row note">Skill cap[\s\S]*?<\/label><\/div>/, '<input type="hidden" id="cap">', 'cap box'],
  ['<p>Tier 1 recipes unlock at skill 20; better blueprints drop from dungeon bosses. Tier requirements are not confirmed, so record them here as you learn them.</p>', '<p>Each profession builds a campsite object in three tiers, at skill 20, 140 and 300 (Cooking has two). The higher tiers need blueprints that drop from dungeon bosses.</p>', 'campsites'],
  ['watch the 150, 225 and 300 thresholds light up', 'watch the Legacy thresholds at 150, 225 and 300 light up', 'lede'],
  ['<small>Thresholds hit</small>', '<small>Legacy thresholds</small>', 'tot label'],
  ['placeholder="What unlocked it?"', 'placeholder="Where the blueprint dropped"', 'placeholder'],
  ['var S=WF.store("professions"', 'var CRAFT=' + CRAFT + ',TM=0;R.forEach(function(r){r.profs.forEach(function(p){if(CRAFT.indexOf(p)>=0)TM+=3})});\nvar S=WF.store("professions"', 'craft list'],
  ['[150,225,300].map(function(m){if(v>=m)tm++;return\'<span class="\'+(v>=m?"hit":"")+\'">\'+m+\'</span>\'}).join("")', '(CRAFT.indexOf(p)<0?\'<span class="note">Gathering · no Legacy challenge</span>\':[150,225,300].map(function(m){if(v>=m)tm++;return\'<span class="\'+(v>=m?"hit":"")+\'">\'+m+\'</span>\'}).join(""))', 'thresholds'],
  ['$("#tM").textContent=tm+" / 54"', '$("#tM").textContent=tm+" / "+TM', 'tot'],
  ['>0 / 54<', '>0<', 'tot static'],
  ['<section class="blk" id="supply">', '<section class="blk" id="dec"><div class="sh"><div><div class="eyebrow">Hotfixes</div><h2>What changed in December</h2></div><p>Blizzard\'s profession fixes since Dec 2, with who on the roster they touch.</p></div><div class="grid g2">'
    + [
      ['Dec 8 · Writs', 'Craftsman\'s Writs are now one-time quests with more reputation and gold, and Expert and Artisan writs have level requirements. Missing Engineering and Leatherworking patterns were restored.', 'Engineering, Leatherworking'],
      ['Dec 11 · Alchemy', 'Most 30-minute stat elixirs now last 1 hour, and flasks and elixirs need fewer reagents.', 'Alchemy'],
      ['Dec 9 and 11 · Enchanting', 'Enchant Bracer and Necklace Defense now give +5. Disenchanting raid items no longer gives Malleable Essence of Nature.', 'Enchanting'],
      ['Dec 7 and 11 · Tailoring and crates', 'Tailoring patterns show correctly again. Damaged Undermine Supply Crates yield more and can drop Dark Rune and Death Lotus.', 'Tailoring'],
    ].map(([h, p, prof]) => `<div class="panel tight"><b>${h}</b><p class="note" style="margin-top:4px">${p}</p><p class="note dec" data-prof="${prof}" style="margin-top:6px"></p></div>`).join('')
    + '</div><script>document.addEventListener("DOMContentLoaded",function(){WF.$$(".dec[data-prof]").forEach(function(e){var ps=e.dataset.prof.split(", "),w=WF.R.filter(function(r){return r.profs.some(function(p){return ps.indexOf(p)>=0})}).map(function(r){return r.name.split(" ")[0]});e.textContent=w.length?"On the roster: "+w.join(", "):"Nobody on the roster"})})</script></section>\n<section class="blk" id="supply">', 'december'],
  ['<a href="#supply">Supply</a>', '<a href="#dec">December</a><a href="#supply">Supply</a>', 'nav'],
  ['Profession Ledger · Forever Roster companion.', 'Profession Ledger · Forever Roster companion. Updated Dec 17, 2026 from Blizzard\'s hotfix posts.', 'footer'],
  syncWR,
];
