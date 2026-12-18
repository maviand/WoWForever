// Guild guide (was "La Fogata"): post-launch rewrite.
// Removes the pre-launch sections (faction decision, Discord and recruiting blueprints now covered by their own pages,
// timeline to Tier 1, extras, pre-launch checklist), replaces the pre-beta class deep dive with a short current summary,
// updates the overview, professions and systems facts, and renames the guild to Almost a Guild.
// Facts: Blizzard hotfix posts through Dec 1, 2026, and the change log in Patch Notes Analyzer.

const ES = {}; // new Spanish strings, merged into the page's i18n dictionary
function k(key, en, es) { ES[key] = es; return `data-i18n="${key}">${en}`; }

function cutSection(t, id, replacement = '') {
  const a = t.indexOf(`<section id="${id}"`);
  if (a < 0) throw new Error('la-fogata: no section ' + id);
  const b = t.indexOf('</section>', a);
  return t.slice(0, a) + replacement + t.slice(b + '</section>'.length);
}
function swap(t, from, to, label) {
  if (!t.includes(from)) throw new Error('la-fogata: not found: ' + label);
  return t.split(from).join(to);
}
function swapRe(t, re, to, label) {
  if (!re.test(t)) throw new Error('la-fogata: not found: ' + label);
  return t.replace(re, () => to);
}

const CLASSES = [
  ['Warrior', 'Every Warrior gets Victory Rush, and Weaponmaster replaces the four weapon specializations. Arms adds Spearing Strike and Bloodthrill. Fury was rebuilt on Nov 2: Bloodthirst now needs Death Wish, with Reckless Swings and Improved Whirlwind added. Protection gets Vanguard (Charge and Thunder Clap in Defensive Stance), Bastion and a Shield Slam that scales with block. Crits now generate extra Rage.',
    'Todo Guerrero recibe Victory Rush, y Weaponmaster reemplaza las cuatro especializaciones de armas. Armas suma Spearing Strike y Bloodthrill. Furia se rehízo el 2 nov: Sed de sangre ahora requiere Deseo de muerte, y se suman Reckless Swings e Improved Whirlwind. Protección recibe Vanguard (Cargar y Atronar en Actitud defensiva), Bastion y un Golpe con escudo que escala con el bloqueo. Los críticos generan Ira extra.'],
  ['Druid', 'Feral lost Tiger\'s Fury and Berserk. Primal Bite (the old Mangle) is now the Bear capstone behind Leader of the Pack, Shifting Power the Cat capstone, and Lacerate a 1-point talent. Bears get more Rage and a 50% threat bonus. Balance was reworked on Nov 25: Starlight Wrath, Moon and Stars, Dreamstate, and Moonkin Form now adds 10% Arcane and Nature damage. Restoration has Wild Growth and the new Bloom.',
    'Feral perdió Furia del tigre y Berserk. Primal Bite (el antiguo Mangle) ahora es el talento final del Oso detrás de Líder de la manada, Shifting Power el del Gato, y Lacerate un talento de 1 punto. El Oso gana más Ira y un 50% de amenaza. Equilibrio se rehízo el 25 nov: Starlight Wrath, Moon and Stars, Dreamstate, y la Forma de lechúcico lunar ahora suma 10% de daño Arcano y de Naturaleza. Restauración tiene Wild Growth y el nuevo Bloom.'],
  ['Paladin', 'Holy Strike arrives at level 6, Seal of Fury is new, Judgement no longer consumes your Seal, and Consecration is baseline at 20. On Nov 2 Salvation and Blessing of Light were removed. Holy gained Oath of Light (now 60 min), Protection the Shieldsworn capstone with Holy Shield moved to row 5, and Retribution the Unsealed Wrath capstone. Judgement counts as a ranged attack, except Judgement of Command.',
    'Golpe sagrado llega en el nivel 6, Seal of Fury es nuevo, el Juicio ya no consume tu Sello y Consagración es básica desde el 20. El 2 nov se eliminaron Salvación y Bendición de luz. Sagrado ganó Oath of Light (ahora 60 min), Protección el talento final Shieldsworn con Escudo sagrado en la fila 5, y Reprensión el talento final Unsealed Wrath. El Juicio cuenta como ataque a distancia, salvo Juicio de orden.'],
  ['Hunter', 'Beast Mastery summons Hawks that dive the target (fixed on Nov 25), Marksmanship gets Lone Wolf and Sniper Shot, and Survival is now the melee spec with Strider Kick and bleeding Mongoose Bites. Pets have Aggressive mode back. Arcane Shot and Summon Hawk cost a flat 11% of base mana.',
    'Bestias invoca Halcones que se lanzan sobre el objetivo (arreglados el 25 nov), Puntería recibe Lone Wolf y Sniper Shot, y Supervivencia ahora es la especialización cuerpo a cuerpo con Strider Kick y Mordedura de mangosta con sangrado. Las mascotas recuperan el modo Agresivo. Disparo Arcano e Invocar halcón cuestan un 11% fijo del maná base.'],
  ['Rogue', 'Every Rogue gets Shank at level 24 and the Poised passive. Assassination has Mutilate, a passive Venom and Blood Splatter; Combat has Hack and Slash and Restless Blades; Subtlety lost Thousand Cuts and Cutthroat but gained Boot Knife and the Death Mark capstone. Rogues can use one-handed axes.',
    'Todo Pícaro recibe Shank en el nivel 24 y la pasiva Poised. Asesinato tiene Mutilar, un Venom pasivo y Blood Splatter; Combate tiene Hack and Slash y Restless Blades; Sutileza perdió Thousand Cuts y Cutthroat pero ganó Boot Knife y el talento final Death Mark. Los Pícaros pueden usar hachas de una mano.'],
  ['Priest', 'Discipline gets Penance and Divine Aegis; Holy has Prayer of Mending and Holy Binding, which replaced Binding Heal. Shadowform now gives 10% damage, 50% cheaper Shadow spells and double crit damage. Shadow lost Improved Fade and Shadow Infinity, and gained Dark Inspiration and a Mind Flay that ramps each tick.',
    'Disciplina recibe Penitencia y Égida divina; Sagrado tiene Rezo de alivio y Holy Binding, que reemplazó a Sanación conjunta. Forma de las Sombras ahora da 10% de daño, hechizos de Sombras 50% más baratos y el doble de daño crítico. Sombras perdió Improved Fade y Shadow Infinity, y ganó Dark Inspiration y un Tortura mental que sube con cada tic.'],
  ['Shaman', 'Every Shaman gets Totemic Projection and Call of the Elements. Elemental lost Lava Burst again on Nov 2 (Call of Thunder is back) and Elemental Mastery is now Lightning Mastery. Enhancement has Maelstrom Weapon, reworked Nov 10, and an 8 sec Stormstrike. Restoration\'s Riptide is now a 12 sec heal over time only. Windfury Totem procs from all melee abilities.',
    'Todo Chamán recibe Totemic Projection y Call of the Elements. Elemental volvió a perder Ráfaga de lava el 2 nov (regresa Call of Thunder) y Elemental Mastery ahora es Lightning Mastery. Mejora tiene Arma vorágine, rehecha el 10 nov, y un Golpe de tormenta de 8 s. Mareas vivas de Restauración ahora es solo sanación en el tiempo con 12 s de reutilización. Tótem Viento Furioso se activa con todas las habilidades cuerpo a cuerpo.'],
  ['Mage', 'Arcane Blast now stacks spell damage from Intellect, Arcane Wrath is the 16-point talent, and Missile Barrage triggers from Arcane Missiles. Hot Streak became Heating Up. Frost Blast and Piercing Ice are gone; Ice Lance hits frozen targets for 300% more on an 8 sec cooldown shared with Fire Blast. Frostfire Bolt is talentable.',
    'Explosión Arcana ahora acumula daño con hechizos según el Intelecto, Arcane Wrath es el talento de 16 puntos y Missile Barrage se activa con Misiles Arcanos. Hot Streak pasó a ser Heating Up. Frost Blast y Piercing Ice desaparecen; Lanza de hielo hace 300% más a objetivos congelados con 8 s de reutilización compartida con Explosión de fuego. Descarga de Fuego helado se obtiene por talento.'],
  ['Warlock', 'Every DoT can crit, Banes replace Curse of Agony and Curse of Doom, and Life Tap scales with Spirit. Affliction\'s Wrack is a 6 sec channel that speeds up your DoTs; Demonology has Demonic Pact; Destruction has Incinerate, Shadow and Flame and Bane of Havoc. Demons have Aggressive mode back.',
    'Todos los efectos periódicos pueden hacer crítico, las Banes reemplazan Maldición de agonía y Maldición del apocalipsis, y Transfusión de vida escala con el Espíritu. Wrack de Aflicción es un canalizado de 6 s que acelera tus efectos periódicos; Demonología tiene Demonic Pact; Destrucción tiene Incinerar, Shadow and Flame y Bane of Havoc. Los demonios recuperan el modo Agresivo.'],
];

function classesSection() {
  const cards = CLASSES.map(([c, en, es], i) => `<div class="card"><h4>${c}</h4><p ${k('nc' + i, en, es)}</p></div>`).join('\n');
  return `<section id="classes">
<div class="section-eyebrow" ${k('nc_eye', '05 — Classes', '05 — Clases')}</div>
<h2 class="section-title" ${k('nc_h', 'Where each class stands now', 'Cómo está cada clase ahora')}</h2>
<p ${k('nc_p', 'The short version, as of Blizzard\'s Dec 1 hotfixes. Abilities that were announced at BlizzCon and later renamed or removed are left out. For every change with its date and source, open <a href="#" data-wf="patch-notes">Patch Notes Analyzer</a>.', 'La versión corta, al día con los hotfixes de Blizzard del 1 dic. Se omiten las habilidades anunciadas en BlizzCon que luego cambiaron de nombre o se eliminaron. Para ver cada cambio con su fecha y fuente, abre <a href="#" data-wf="patch-notes">Patch Notes Analyzer</a>.')}</p>
<div class="callout good"><div class="callout-label" ${k('nc_all_h', 'For everyone, Dec 1', 'Para todos, 1 dic')}</div><p style="margin:0;" ${k('nc_all', 'Stamina now gives 15 health per point above 20, and food, bandages, healing potions and drinks restore 25% more. Outdoor enemies hit 20% harder and enemies in level 50+ dungeons 10% harder to match.', 'El Aguante ahora da 15 de salud por punto por encima de 20, y la comida, las vendas, las pociones de sanación y las bebidas recuperan un 25% más. A cambio, los enemigos del mundo pegan 20% más fuerte y los de mazmorras de nivel 50+ un 10% más.')}</p></div>
<div class="cardgrid">
${cards}
</div>
</section>`;
}

export default [
  (t) => {
    // sections that no longer apply after launch
    for (const id of ['faction', 'discord', 'recruiting', 'timeline', 'extras', 'prelaunch-checklist']) t = cutSection(t, id);
    // class deep dive → current summary
    t = cutSection(t, 'classes', classesSection());
    // tank comparison inside Roster (kits it compared no longer exist)
    {
      const a = t.indexOf('<h3 data-i18n="s164" id="tankpick">');
      const b = t.indexOf('</section>', a);
      if (a < 0) throw new Error('la-fogata: tankpick');
      t = t.slice(0, a) + `<h3 ${k('nt_h', 'Tanks', 'Tanques')}</h3>\n<p ${k('nt_p', 'Protection Warrior and Bear Druid both tank everything open on Dec 9. Bears now have Primal Bite as their capstone, more Rage and a 50% threat bonus; Warriors have Vanguard, Bastion and a block-scaling Shield Slam. See the Classes section below for the rest.', 'El Guerrero de Protección y el Druida Oso tanquean todo lo que abre el 9 dic. El Oso ahora tiene Primal Bite como talento final, más Ira y un 50% de amenaza; el Guerrero tiene Vanguard, Bastion y un Golpe con escudo que escala con el bloqueo. Lo demás, en la sección de Clases más abajo.')}</p>\n` + t.slice(b);
    }
    // navigation
    for (const n of ['s3', 's10', 's11', 's12', 's13']) t = swapRe(t, new RegExp(`\\s*<a data-i18n="${n}" href="#[a-z-]+">[^<]*</a>`), '', 'nav ' + n);
    t = swap(t, '<span class="topnav-brand">🔥 La Fogata</span>', '<span class="topnav-brand">🔥 Almost a Guild</span>', 'brand');
    // hero
    t = swap(t, '<div class="kicker" data-i18n="s14">Guild prep guide · WoW: Forever</div>', `<div class="kicker" ${k('nh_k', 'Guild guide · WoW: Forever', 'Guía del gremio · WoW: Forever')}</div>`, 'kicker');
    t = swap(t, '<h1 class="title" data-i18n="s15">La Fogata</h1>', `<h1 class="title" ${k('nh_t', 'Almost a Guild', 'Almost a Guild')}</h1>`, 'title');
    t = swapRe(t, /<p class="subtitle" data-i18n="s16">[\s\S]*?<\/p>/, `<p class="subtitle" ${k('nh_s', 'How we play WoW: Forever together: ruleset, roles, where each class stands, professions, campfires and the weekly schedule.', 'Cómo jugamos WoW: Forever juntos: modalidad, roles, cómo está cada clase, profesiones, fogatas y el horario semanal.')}</p>`, 'subtitle');
    t = swap(t, '<div class="qf-label" data-i18n="s20">Launch</div><div class="qf-value" data-i18n="s24">Nov 4, 7:00 PM AST</div>', `<div class="qf-label" ${k('nh_l', 'Live since', 'En vivo desde')}</div><div class="qf-value" ${k('nh_lv', 'Nov 4, 2026', '4 nov 2026')}</div>`, 'launch fact');
    // overview
    t = swapRe(t, /<p data-i18n="s388">[\s\S]*?<\/p>/, `<p ${k('no_p', 'WoW: Forever is Blizzard\'s official "Classic+": vanilla Azeroth with the level cap still at 60, built forward with new zones, dungeons and systems. It went live on November 4, 2026 on patch 1.60.1 and has had a hotfix wave almost every week since. The first raids, Barrow Deeps (10), Hyjal Summit (20) and Onyxia\'s Lair (40), open on December 9. Hardcore realms are planned for the winter, with no date yet.', 'WoW: Forever es el "Classic+" oficial de Blizzard: Azeroth vanilla con el nivel máximo en 60, ampliado con zonas, mazmorras y sistemas nuevos. Salió el 4 de noviembre de 2026 con el parche 1.60.1 y desde entonces ha tenido hotfixes casi cada semana. Las primeras raids, Barrow Deeps (10), Hyjal Summit (20) y Onyxia\'s Lair (40), abren el 9 de diciembre. Los reinos Hardcore están previstos para el invierno, todavía sin fecha.')}</p>`, 'overview p');
    // professions: campfire tiers are now known
    t = swapRe(t, /<p data-i18n="s(\d+)">Forever adds over 600 new recipes[\s\S]*?<\/p>/, `<p ${k('np_p', 'Forever adds over 600 new recipes, plus Advanced Blueprints that drop from dungeon bosses. Every profession also builds a campsite object in three tiers, at skill 20, 140 and 300 (Cooking has two), so a guild that covers all nine primary professions turns every campfire into a buff station.', 'Forever suma más de 600 recetas nuevas, además de Planos avanzados que sueltan los jefes de mazmorra. Cada profesión también construye un objeto de campamento en tres niveles, con habilidad 20, 140 y 300 (Cocina tiene dos), así que un gremio que cubre las nueve profesiones principales convierte cada fogata en una estación de beneficios.')}</p>`, 'professions p');
    t = swapRe(t, /Confirmed to have its own campsite item, specifics pending in beta/, 'Has its own campsite object at skill 20, 140 and 300', 'professions row');
    t = swapRe(t, /\s*Post a simple claim sheet in Discord \(see <a href="#discord">Discord<\/a>\) before launch night — the worst outcome is three Miners and no Enchanter three weeks in\./, ' Use the claim sheet below so nobody doubles up.', 'claim tip');
    // systems: Legacy and Campfire facts at launch
    t = swapRe(t, /You start with up to 65 points to spend and a 16-point-per-character cap at launch, specifically so alts don't feel mandatory just to stay competitive\./, 'The account can earn 65 points at launch, one per Legacy Challenge, and each character can spend up to 16. Every rank costs 1 point, and each tree has at least one perk behind a 10-point gate, so 16 points reach only one of those per character.', 'legacy facts');
    t = swapRe(t, /Up to three nearby players can each contribute one profession-crafted item to the site — expandable to ten contributions at higher skill levels — turning a rest stop into a real gathering point\./, 'Its size depends on the cook: a Basic Campfire holds 3 profession objects, a Journeyman 5 (Cooking 90 since the Nov 10 hotfix) and an Expert 10. Each profession adds its object at skill 20, 140 and 300.', 'campfire facts');
    // schedule: launch-night line
    t = swapRe(t, /\s*Launch itself lands at <strong>7:00 PM AST<\/strong> on November 4 \(3:00 PM Pacific, converted — the US will already be off daylight saving by that date\)\./, '', 'schedule launch');
    // ruleset: naming advice tied to Name Reservation Day
    t = swap(t, '<h3 data-i18n="s53">Two setup details worth planning around now</h3>', `<h3 ${k('nr_h', 'Two setup details', 'Dos detalles de configuración')}</h3>`, 'setup heading');
    t = swapRe(t, /<p data-i18n="s392">[\s\S]*?<\/p>/, `<p ${k('nr_p', '<strong>Two-part names.</strong> Characters use a first-and-last-name format, unique per region rather than per realm, so a shared surname is an easy way to spot guildmates.', '<strong>Nombres de dos partes.</strong> Los personajes usan nombre y apellido, únicos por región y no por reino, así que un apellido compartido es una forma fácil de reconocer a los del gremio.')}</p>`, 'names p');
    // footer: sourcing note and date
    t = swapRe(t, /<p data-i18n="s387">[\s\S]*?<\/p>/, `<p ${k('nf_p', 'Facts follow Blizzard\'s posts through the Dec 1, 2026 hotfixes. Class detail with dates and sources lives in Patch Notes Analyzer; Spring and Summer 2027 dates are Blizzard\'s roadmap estimates.', 'Los datos siguen las publicaciones de Blizzard hasta los hotfixes del 1 dic 2026. El detalle de clases con fechas y fuentes está en Patch Notes Analyzer; las fechas de primavera y verano 2027 son estimados del plan de Blizzard.')}</p>`, 'footer p');
    t = swap(t, "var BUILD_DATE = '2026-09-16';", "var BUILD_DATE = '2026-12-02';", 'build date');
    t = swap(t, 'This guide was generated and published on September 16, 2026.', 'This guide was last updated on December 2, 2026.', 'footer date');
    // remaining guild-name mentions
    t = t.split('La Fogata').join('Almost a Guild');
    // links to sibling pages open inside the combined artifact
    t = swap(t, '</body>', '<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-wf]");if(!a)return;e.preventDefault();try{parent.postMessage({wfNav:a.getAttribute("data-wf")},"*")}catch(x){}});</script></body>', 'wf links');
    // Spanish strings for the new keys
    t = dec17(t);
    return merge(t);
  },
];

// Merge the new Spanish strings into the page's i18n dictionary (and rename the guild there too).
function merge(t) {
  const re = /(<script[^>]*id="i18n-es-data"[^>]*>)([\s\S]*?)(<\/script>)/;
  if (!re.test(t)) throw new Error('la-fogata: es dict');
  return t.replace(re, (m, a, json, c) => {
    const d = JSON.parse(json); Object.assign(d, ES);
    const used = new Set([...t.matchAll(/data-i18n(?:-html)?="([^"]+)"/g)].map(x => x[1]));
    for (const key of Object.keys(d)) if (!used.has(key)) delete d[key];
    for (const key of Object.keys(d)) if (typeof d[key] === 'string') d[key] = d[key].split('La Fogata').join('Almost a Guild');
    return a + JSON.stringify(d).replace(/</g, '\\u003c') + c;
  });
}

// ---------------------------------------------------------------------------------------------
// Dec 17, 2026 refresh: raids are live (new Raids section, reset countdown), class notes through the Dec 15 hotfixes,
// December profession changes, Hardcore and Extras leftovers, schedule tied to the Tuesday reset.
// Facts: Blizzard raid overview and "Raids go live" post (Dec 9), WoW: Forever hotfix posts Dec 3 to Dec 15, 2026.
const SINCE = [
  ['Dec 15: Arms, Fury and Protection were all retuned; Patch Notes Analyzer has the numbers.', '15 dic: se reajustaron Armas, Furia y Protección; los números están en Patch Notes Analyzer.'],
  ['Dec 7: another tuning pass across the specs.', '7 dic: otro ajuste en las especializaciones.'],
  ['Dec 3 fixed Eye for an Eye and Sanctified Judgements. Dec 15 reworked Holy: Oath of Light no longer costs mana, and Holy Shock, Infusion of Light, Illumination and Light\'s Vigil changed.', 'El 3 dic se arreglaron Ojo por ojo y Sanctified Judgements. El 15 dic se rehízo Sagrado: Oath of Light ya no cuesta maná y cambiaron Choque sagrado, Infusion of Light, Iluminación y Light\'s Vigil.'],
  ['Dec 4 cut Hunter damage broadly: Arcane Shot about 30% less, smaller Hunter\'s Mark and Trueshot Aura, a 30 sec Volley, and Strider Kick now shares a cooldown with Aimed Shot and Multi-Shot. Dec 7 removed early talents with a refund; Dec 8 gave pets 25% more health and Mend Pet 25% more healing.', 'El 4 dic bajó el daño del Cazador en general: Disparo Arcano un 30% menos, Marca del cazador y Aura de disparo certero más débiles, Descarga con 30 s de reutilización, y Strider Kick comparte reutilización con Disparo apuntado y Multidisparo. El 7 dic se quitaron talentos viejos con reembolso; el 8 dic las mascotas ganaron 25% de salud y Aliviar mascota cura 25% más.'],
  ['Dec 3 fixed Relentless Strikes and Shank resets from Preparation; Dec 7 retuned the specs.', 'El 3 dic se arreglaron Relentless Strikes y el reinicio de Shank con Preparación; el 7 dic se reajustaron las especializaciones.'],
  ['Dec 7 removed early talents with a refund. Dec 15 changed Soul Warding, Penance and Power Infusion.', 'El 7 dic se quitaron talentos viejos con reembolso. El 15 dic cambiaron Soul Warding, Penitencia e Infusión de poder.'],
  ['Dec 15 changed Riptide, Purification, Tidal Focus and Mana Tide Totem for Restoration.', 'El 15 dic cambiaron Mareas vivas, Purificación, Enfoque de mareas y Tótem de marea de maná para Restauración.'],
  ['Dec 11: lower ranks of Ice Barrier, Mana Shield and the Wards absorb more. Dec 14: Winter\'s Chill now procs by Frostbolt cast time (50% on a 1.5 sec cast).', '11 dic: los rangos bajos de Barrera de hielo, Escudo de maná y las Guardas absorben más. 14 dic: Frío invernal ahora depende del tiempo de lanzamiento de Descarga de escarcha (50% con 1,5 s).'],
  ['Dec 8: demons have 25% more health and Health Funnel heals 25% more. Dec 11: Drain Life hits harder at low ranks. Dec 14: Power Overwhelming works only inside raids.', '8 dic: los demonios tienen 25% más de salud y Canalizar salud cura 25% más. 11 dic: Drenar vida pega más en rangos bajos. 14 dic: Power Overwhelming solo funciona dentro de raids.'],
];

function raidsSection() {
  const row = (n, en, es) => `<td ${k('rr' + n, en, es)}</td>`;
  return `<section id="raids">
<div class="section-eyebrow" ${k('rd_eye', 'Live since Dec 9 — Raids', 'Desde el 9 dic — Raids')}</div>
<h2 class="section-title" ${k('rd_h', 'The three raids, and where we fit', 'Las tres raids y dónde encajamos')}</h2>
<p ${k('rd_p', 'The first raids opened on <strong>December 9</strong> at 3:00 PM PST (7:00 PM in Santo Domingo) for level 60 characters. All three reset weekly on <strong>Tuesday at 7:00 AM PST, 11:00 AM AST</strong>, so a weekend raid night always sits in the middle of the lockout. Blizzard has been easing them since: lower melee damage and boss health in Barrow Deeps and Hyjal Summit on Dec 10, more boss tuning on Dec 11 and Dec 15, and better gear from all three on Dec 14.', 'Las primeras raids abrieron el <strong>9 de diciembre</strong> a las 3:00 PM PST (7:00 PM en Santo Domingo) para personajes de nivel 60. Las tres reinician cada semana el <strong>martes a las 7:00 AM PST, 11:00 AM AST</strong>, así que una noche de raid de fin de semana siempre cae a mitad del bloqueo. Desde entonces Blizzard las ha suavizado: menos daño cuerpo a cuerpo y menos vida de jefes en Barrow Deeps y Hyjal Summit el 10 dic, más ajustes a jefes el 11 y el 15 dic, y mejor equipo en las tres el 14 dic.')}</p>
<div class="table-scroll"><table>
<thead><tr><th ${k('rh1', 'Raid', 'Raid')}</th><th ${k('rh2', 'Size', 'Tamaño')}</th><th ${k('rh3', 'Bosses', 'Jefes')}</th><th ${k('rh4', 'Where', 'Dónde')}</th><th ${k('rh5', 'For Almost a Guild', 'Para Almost a Guild')}</th></tr></thead>
<tbody>
<tr><td><strong>Barrow Deeps</strong></td><td>10</td><td>8</td>${row(1, 'Under Mount Hyjal, Illidan\'s old prison. Entrances from Mount Hyjal, Winterspring and Blackmaw Hold.', 'Bajo el Monte Hyjal, la antigua prisión de Illidan. Entradas desde Monte Hyjal, Cuna del Invierno y Blackmaw Hold.')}${row(2, 'First target. The core ten fits exactly: 2 tanks, 2–3 healers, 5–6 DPS.', 'Primer objetivo. El núcleo de diez encaja justo: 2 tanques, 2–3 sanadores, 5–6 DPS.')}</tr>
<tr><td><strong>Hyjal Summit</strong></td><td>20</td><td>13</td>${row(3, 'The summit, by Nordrassil. Several routes between bosses.', 'La cima, junto a Nordrassil. Varias rutas entre jefes.')}${row(4, 'The goal for the 20-player roster. "The Wild King Must Die" now has a reward; if you finished it before Dec 15, claim it from Rix Xizzix in Booty Bay.', 'La meta del roster de 20. "The Wild King Must Die" ahora tiene recompensa; si la terminaste antes del 15 dic, reclámala con Rix Xizzix en Bahía del Botín.')}</tr>
<tr><td><strong>Onyxia's Lair</strong></td><td>40</td><td>1</td>${row(5, 'Dustwallow Marsh. One three-phase fight with heavy fire damage.', 'Marjal Revolcafango. Un combate de tres fases con mucho daño de fuego.')}${row(6, 'Every raider needs the Drakefire Amulet in their bags. Bring fire resistance, and team up with another guild for the 40.', 'Cada raider necesita el Drakefire Amulet en la bolsa. Traigan resistencia al fuego y únanse a otro gremio para llegar a 40.')}</tr>
</tbody></table></div>
<div class="callout"><div class="callout-label" ${k('rd_att_h', 'Onyxia attunement, Alliance', 'Attunement de Onyxia, Alianza')}</div><p style="margin:0;" ${k('rd_att', 'Starts with "Dragonkin Menace" from Helendis Riverhorn in the Burning Steppes, runs through "The True Masters", Blackrock Depths and Highlord Bolvar\'s "The Dragon\'s Eye" in Stormwind, and ends in Upper Blackrock Spire with the Blood of the Black Dragon Champion. Several steps are elite: run them as a guild group.', 'Empieza con "Dragonkin Menace" de Helendis Riverhorn en las Estepas Ardientes, sigue con "The True Masters", Profundidades de Roca Negra y "The Dragon\'s Eye" del Alto Señor Bolvar en Ventormenta, y termina en la Cumbre de Roca Negra Superior con la sangre del campeón dragón negro. Varios pasos son élite: háganlos en grupo del gremio.')}</p></div>
<div class="callout good"><div class="callout-label" ${k('rd_leg_h', 'Three Legacy points', 'Tres puntos de Legado')}</div><p style="margin:0;" ${k('rd_leg', 'Each raid has a Conqueror challenge: Onyxia, all 8 Barrow Deeps bosses, all 13 Hyjal Summit bosses. Each adds 1 point to the account. Track them in <a href="#" data-wf="legacy-optimizer">Legacy Optimizer</a>.', 'Cada raid tiene un desafío Conqueror: Onyxia, los 8 jefes de Barrow Deeps y los 13 de Hyjal Summit. Cada uno suma 1 punto a la cuenta. Llévalos en <a href="#" data-wf="legacy-optimizer">Legacy Optimizer</a>.')}</p></div>
</section>
`;
}

function dec17(t) {
  // raids section and nav link, before the classes
  t = swap(t, '<section id="classes">', raidsSection() + '<section id="classes">', 'raids section');
  t = swap(t, '<a data-i18n="s5" href="#classes">', `<a ${k('rd_nav', 'Raids', 'Raids')}</a><a data-i18n="s5" href="#classes">`.replace('data-i18n="rd_nav">', 'data-i18n="rd_nav" href="#raids">'), 'raids nav');
  // overview and composition: raids are open now
  t = swapRe(t, /<p data-i18n="no_p">[\s\S]*?<\/p>/, `<p ${k('no_p2', 'WoW: Forever is Blizzard\'s official "Classic+": vanilla Azeroth with the level cap still at 60, built forward with new zones, dungeons and systems. It went live on November 4, 2026 on patch 1.60.1 and has had hotfixes almost every day since. The first raids, Barrow Deeps (10), Hyjal Summit (20) and Onyxia\'s Lair (40), opened on December 9. Next on Blizzard\'s roadmap: Hardcore realms this winter, then a spring 2027 update with two raids, two dungeons and a legendary questline, and a summer update that touches professions and Legacy. None of those has a date yet.', 'WoW: Forever es el "Classic+" oficial de Blizzard: Azeroth vanilla con el nivel máximo en 60, ampliado con zonas, mazmorras y sistemas nuevos. Salió el 4 de noviembre de 2026 con el parche 1.60.1 y desde entonces ha tenido hotfixes casi a diario. Las primeras raids, Barrow Deeps (10), Hyjal Summit (20) y Onyxia\'s Lair (40), abrieron el 9 de diciembre. Lo próximo en el plan de Blizzard: reinos Hardcore este invierno, luego una actualización de primavera 2027 con dos raids, dos mazmorras y una cadena legendaria, y otra de verano que toca profesiones y Legado. Ninguna tiene fecha todavía.')}</p>`, 'overview p2');
  t = swapRe(t, /<p data-i18n="s397">[\s\S]*?<\/p>/, `<p ${k('cp_p', 'Tier 1 is open in three sizes since <strong>December 9</strong>: <strong>Barrow Deeps (10)</strong>, <strong>Hyjal Summit (20)</strong> and <strong>Onyxia\'s Lair (40)</strong>. The plan of starting at 10 and growing to 20 lines up with the first two. Treat Onyxia as a night shared with another guild, not something to build the roster around. Details in the <a href="#raids">Raids</a> section.', 'El Tier 1 está abierto en tres tamaños desde el <strong>9 de diciembre</strong>: <strong>Barrow Deeps (10)</strong>, <strong>Hyjal Summit (20)</strong> y <strong>Onyxia\'s Lair (40)</strong>. El plan de empezar con 10 y crecer a 20 encaja con las dos primeras. Onyxia es una noche compartida con otro gremio, no algo alrededor de lo cual armar el roster. Detalles en la sección <a href="#raids">Raids</a>.')}</p>`, 'composition p');
  t = swapRe(t, /<p data-i18n="nt_p">[\s\S]*?<\/p>/, `<p ${k('nt_p2', 'Protection Warrior and Bear Druid both tank all three raids. Bears have Primal Bite as their capstone, more Rage and a 50% threat bonus; Warriors have Vanguard, Bastion and a block-scaling Shield Slam, retuned on Dec 15. Protection Paladins had their threat adjusted on Dec 7.', 'El Guerrero de Protección y el Druida Oso tanquean las tres raids. El Oso tiene Primal Bite como talento final, más Ira y un 50% de amenaza; el Guerrero tiene Vanguard, Bastion y un Golpe con escudo que escala con el bloqueo, reajustados el 15 dic. Al Paladín de Protección le ajustaron la amenaza el 7 dic.')}</p>`, 'tanks p');
  // ruleset leftovers pointing at the removed Extras section
  t = swap(t, ' (see <a href="#extras">Extras</a>)', '', 'extras link');
  t = swap(t, '<td data-i18n="s52">Not for the main guild — see Extras for a side-project version</td>', `<td ${k('hc_row', 'Not for the main guild. Blizzard plans Hardcore for this winter, with no date yet', 'No para el gremio principal. Blizzard planea Hardcore para este invierno, aún sin fecha')}</td>`, 'hardcore row');
  // classes: intro, "for everyone" and a "since Dec 2" line per class
  t = swapRe(t, /<p data-i18n="nc_p">[\s\S]*?<\/p>/, `<p ${k('nc_p2', 'The short version, as of Blizzard\'s Dec 15 hotfixes. Abilities that were announced at BlizzCon and later renamed or removed are left out. For every change with its date and source, open <a href="#" data-wf="patch-notes">Patch Notes Analyzer</a>.', 'La versión corta, al día con los hotfixes de Blizzard del 15 dic. Se omiten las habilidades anunciadas en BlizzCon que luego cambiaron de nombre o se eliminaron. Para ver cada cambio con su fecha y fuente, abre <a href="#" data-wf="patch-notes">Patch Notes Analyzer</a>.')}</p>`, 'classes intro');
  t = swapRe(t, /<div class="callout-label" data-i18n="nc_all_h">[\s\S]*?<\/div><p style="margin:0;" data-i18n="nc_all">[\s\S]*?<\/p>/, `<div class="callout-label" ${k('nc_all_h2', 'For everyone, December', 'Para todos, diciembre')}</div><p style="margin:0;" ${k('nc_all2', 'Dec 1: Stamina gives 15 health per point above 20, and food, bandages, healing potions and drinks restore 25% more, while outdoor enemies hit 20% harder. Dec 7: bind-on-pickup boss loot only goes to players present at the kill. Dec 8: many healing and absorb items are 25% stronger. Dec 9: Might of Stormwind and Rallying Cry of the Dragonslayer now work in every capital.', '1 dic: el Aguante da 15 de salud por punto por encima de 20, y la comida, las vendas, las pociones y las bebidas recuperan un 25% más, mientras los enemigos del mundo pegan 20% más fuerte. 7 dic: el botín ligado al recogerlo de los jefes solo va a quienes estaban en la muerte del jefe. 8 dic: muchos objetos de sanación y absorción son 25% más fuertes. 9 dic: Might of Stormwind y Rallying Cry of the Dragonslayer funcionan en todas las capitales.')}</p>`, 'everyone');
  SINCE.forEach(([en, es], i) => {
    t = swapRe(t, new RegExp(`<p data-i18n="nc${i}">[\\s\\S]*?<\\/p>`), `<p ${k('nc' + i + 'd', CLASSES[i][1] + ' <em>' + en + '</em>', CLASSES[i][2] + ' <em>' + es + '</em>')}</p>`, 'class ' + i);
  });
  // professions: December changes
  t = swap(t, '<h3 data-i18n="s429">', `<div class="callout good"><div class="callout-label" ${k('pd_h', 'December profession changes', 'Cambios de profesiones en diciembre')}</div><p style="margin:0;" ${k('pd_p', 'Dec 8: Craftsman\'s Writs are one-time quests with more reputation and gold, Expert and Artisan writs have level requirements, and missing Engineering and Leatherworking patterns are back. Dec 11: most 30-minute stat elixirs now last an hour and flask and elixir reagents cost less, a good week for Alchemy; disenchanting raid items no longer gives Malleable Essence of Nature. Track skill in <a href="#" data-wf="profession-ledger">Profession Ledger</a>.', '8 dic: los Craftsman\'s Writs son misiones de una sola vez con más reputación y oro, los de nivel Experto y Artesano piden nivel, y volvieron los patrones de Ingeniería y Peletería que faltaban. 11 dic: la mayoría de los elixires de 30 minutos ahora duran una hora y los reactivos de frascos y elixires cuestan menos, buena semana para Alquimia; desencantar objetos de raid ya no da Malleable Essence of Nature. Lleva la habilidad en <a href="#" data-wf="profession-ledger">Profession Ledger</a>.')}</p></div>\n<h3 data-i18n="s429">`, 'prof callout');
  // schedule: the weekend block is the raid night now
  t = swap(t, '<td data-i18n="s325">The closest thing to a "raid night" once Tier 1 unlocks Dec 9</td>', `<td ${k('sc_w', 'Raid night: Barrow Deeps now, Hyjal Summit once we are 20. Lockouts reset Tuesday 11:00 AM AST', 'Noche de raid: Barrow Deeps ahora, Hyjal Summit cuando seamos 20. Los bloqueos reinician el martes a las 11:00 AM AST')}</td>`, 'schedule weekend');
  // quick fact: countdown to the next weekly reset
  t = swap(t, '<div class="qf-label" data-i18n="s443">Countdown</div><div class="qf-value" id="qfCountdownValue">49d 2h 18m to launch</div>', `<div class="qf-label" ${k('qf_r', 'Next raid reset', 'Próximo reinicio')}</div><div class="qf-value" id="qfCountdownValue">Tue 11:00 AM AST</div>`, 'countdown fact');
  t = swapRe(t, /function tick\(\)\{[\s\S]*?setInterval\(tick, 60000\);/, `function tick(){
      var now = new Date(), r = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 15, 0, 0));
      var add = (2 - r.getUTCDay() + 7) % 7; r.setUTCDate(r.getUTCDate() + add); if(r <= now) r.setUTCDate(r.getUTCDate() + 7);
      var es = document.documentElement.getAttribute('lang') === 'es';
      el.textContent = fmt(r - now) + (es ? ' (mar 11:00 AM AST)' : ' (Tue 11:00 AM AST)');
    }
    tick();
    setInterval(tick, 60000);`, 'tick');
  // footer
  t = swapRe(t, /<p data-i18n="nf_p">[\s\S]*?<\/p>/, `<p ${k('nf_p2', 'Facts follow Blizzard\'s posts through the Dec 15, 2026 hotfixes and the Dec 9 raid announcement. Class detail with dates and sources lives in Patch Notes Analyzer; the winter, spring and summer 2027 items are Blizzard\'s roadmap estimates without dates.', 'Los datos siguen las publicaciones de Blizzard hasta los hotfixes del 15 dic 2026 y el anuncio de raids del 9 dic. El detalle de clases con fechas y fuentes está en Patch Notes Analyzer; lo de invierno, primavera y verano 2027 son estimados del plan de Blizzard, sin fecha.')}</p>`, 'footer p2');
  t = swap(t, "var BUILD_DATE = '2026-12-02';", "var BUILD_DATE = '2026-12-17';", 'build date 2');
  t = swap(t, 'This guide was last updated on December 2, 2026.', 'This guide was last updated on December 17, 2026.', 'footer date 2');
  return t;
}
