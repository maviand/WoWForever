import { NEW, swapImg } from './_roster.mjs';
// Forever Roster: post-launch tightening.
// - Sections duplicated by dedicated pages are hidden (their code still runs, nothing breaks): name cards → Class Card Vault,
//   Legacy points → Legacy Optimizer, profession costs and supply web → Profession Ledger. A small panel links to those pages.
// - The ruleset section (a one-time choice made at reservation) is hidden.
// - Pre-launch wording is updated; the "not yet published" list becomes a "coming up" list from Blizzard's roadmap.
const LINKS = '<section class="blk" id="elsewhere"><div class="sh"><div><div class="eyebrow">Elsewhere in Warcraft Forever</div><h2>Moved to their own pages</h2></div><p>Name cards, Legacy points and profession planning each have a dedicated page with more room.</p></div>'
  + '<div class="panel"><ul style="margin:0;padding-left:18px;line-height:1.9">'
  + '<li><a href="https://claude.ai/artifact/7azaiEeZqeC2MoCW2PiUKP" target="_blank" rel="noopener">Class Card Vault</a>: the nine name cards, portraits and share text</li>'
  + '<li><a href="https://claude.ai/artifact/Ufcvy135cAo1saqHZejGze" target="_blank" rel="noopener">Legacy Optimizer</a>: points earned and how each character spends its 16</li>'
  + '<li><a href="https://claude.ai/artifact/SssRBAhfJCbbGGb7UqzAmZ" target="_blank" rel="noopener">Profession Ledger</a>: skill levels, campsite tiers and who feeds whom</li>'
  + '</ul></div></section>';
const base = [
  ['<section class="blk" id="cards">', '<section class="blk" id="cards" hidden>', 'hide cards'],
  ['<section class="blk" id="legacy">', '<section class="blk" id="legacy" hidden>', 'hide legacy'],
  ['<section class="blk" id="costs">', '<section class="blk" id="costs" hidden>', 'hide costs'],
  ['<section class="blk" id="web">', '<section class="blk" id="web" hidden>', 'hide web'],
  ['<section class="blk" id="rulesets">', '<section class="blk" id="rulesets" hidden>', 'hide rulesets'],
  ['<section class="blk" id="gear">', LINKS + '\n<section class="blk" id="gear">', 'links panel'],
  ['<h2>Best-in-slot, once it is known</h2></div><p>No best-in-slot items are published before launch, so this is a blank tracker. Fill in a target and where it drops or who crafts it.</p>', '<h2>Best-in-slot</h2></div><p>Your own target list per character. Fill in each item and where it drops or who crafts it.</p>', 'gear text'],
  [' Exact recipes and bind rules are unconfirmed until launch.', '', 'mail text'],
  ['<h2 style="font-size:28px">What is known about the 1 to 60 route</h2>', '<h2 style="font-size:28px">The 1 to 60 route and what comes next</h2>', 'route heading'],
  ['Level cap is 60 and permanent. The beta shows levels 20 to 30, with four dungeons at cap 30.', 'Level cap is 60 and permanent.', 'route cap'],
  [/<div class="panel"><h3>Not yet published <span class="src o">Official<\/span><\/h3><ul>[\s\S]*?These gaps are re-checked when the beta ends on Oct 21\.<\/p><\/div>/,
    '<div class="panel"><h3>Coming up <span class="src o">Official</span></h3><ul>\n      <li>Dec 9: the first raids open, Barrow Deeps (10), Hyjal Summit (20) and Onyxia\'s Lair (40).</li>\n      <li>Winter: Hardcore realms, no date announced yet.</li>\n      <li>Spring 2027: the next major update.</li>\n      <li>Summer 2027: a revamped raid, not yet named.</li></ul>\n      <p class="note" style="margin-top:12px">From Blizzard\'s roadmap, checked Dec 2, 2026.</p></div>', 'coming up'],
  // spec blurbs and race notes that predate the beta and launch changes
  ['t:"Hot Streak makes Pyroblast a regular part of the rotation, with Incineration and Wake of Fire behind it.', 't:"Heating Up (the old Hot Streak) makes Pyroblast a regular part of the rotation, with Incineration and Accelerant behind it.', 'fire'],
  ['t:"Gains Lava Burst and part of the class-wide buff pass. Reliable caster damage with strong totem support."', 't:"Lava Burst was removed on Nov 2; Call of Thunder and the Lightning Mastery capstone carry the tree. Reliable caster damage with strong totem support."', 'elemental'],
  ['t:"Seal twisting is an intended playstyle, with Vindication, Sacred Arbiter, Champion of the Light and Instrument of the Law. Holy Strike is a new instant attack."', 't:"Built around Seals: Vindication, Sacred Arbiter, Champion of the Light and the Unsealed Wrath capstone, which stores your Seal on melee hits. Holy Strike is a new instant attack."', 'retribution'],
  ['Binding Heal and Divine Aegis are new talents in the class.', 'Holy Binding (Flash Heal on someone else also heals you) and Divine Aegis are new talents.', 'holy priest'],
  ['Stoneform helps survivability and Mace Specialization gives +1% crit, which now applies to every class since crit is unified.', 'Stoneform helps survivability and Artisan\'s Precision gives +1% hit with spells and attacks.', 'dwarf shaman'],
  ['Sword Specialization (+2% crit with swords),', 'Ruthless (+2% crit chance),', 'human paladin'],
  ['["Sword Specialization","+2% spell and ability crit with swords."]', '["Ruthless","+2% critical strike chance."]', 'human racial'],
  ['["Mace Specialization","+1% crit with maces."]', '["Artisan\'s Precision","+1% hit chance with spells and attacks."]', 'dwarf racial'],
  ['Thorgrim (Shaman) gets Mace Specialization.', 'Thorgrim (Shaman) gets Artisan\'s Precision.', 'dwarf who'],
  ['on your next three abilities. 2 min cooldown."]', 'on your abilities for 8 sec. 2 min cooldown."]', 'eureka'],
  ['Class details come from the BlizzCon 2026 demo and beta and may change before launch.', 'Class details started from the BlizzCon 2026 demo; current changes are in Patch Notes Analyzer.', 'footer', 'all'],
  // Pyrolord's Skyborne art (2026-12-05)
  (t) => swapImg(swapImg(swapImg(t, 'ART_IMG', 'mage', NEW.portrait), 'CARD_IMG', 'mage', NEW.cardDark), 'CARD_LIGHT', 'mage', NEW.cardLight),
];
// Dec 17 Armory refresh (read from the Armory for all nine; Wildheart, Vex and Malachai have no Armory page yet)
import fs2 from 'node:fs';
import path2 from 'node:path';
import { fileURLToPath as f2u } from 'node:url';
const D17 = path2.join(path2.dirname(f2u(import.meta.url)), 'armory-dec17');
export const armoryDec17 = [
  [fs2.readFileSync(path2.join(D17, 'old.txt'), 'utf8'), fs2.readFileSync(path2.join(D17, 'new.txt'), 'utf8'), 'armory dec17'],
  ["ARMSNAP_D+':</b> not readable yet (the Armory returned an error). Use the Armory button to check.'", "ARMSNAP_D+':</b> no Armory page found under this name, so this character is probably not created yet. Use the Armory button to check again.'", 'armory missing'],
  ['Level and skills come from the Armory when it can be read, otherwise from your own entries.', 'Level and skills come from the Armory (last read Dec 17, 2026), otherwise from your own entries.', 'board note'],
];

export default [...base, ...armoryDec17];
