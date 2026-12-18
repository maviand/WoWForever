// Writes Patch Notes change documents for Blizzard's WoW: Forever hotfixes of Dec 3 to Dec 16, 2026
// (source: news.blizzard.com/en-us/article/24315281 and its Wowhead blue-tracker mirror, read 2026-12-17)
// into s2/<id>.json, same shape as hotfixes-nov25-dec1.mjs. Rows: [class, spec, name, kind, impact, text, text_es].
// Only class changes for the nine roster classes and account-wide systems are kept; quests, NPCs and raid boss tuning live in the Notes section.
import fs from 'node:fs';
const D = {
  '2026-12-03': [
    ['Paladin','Retribution','Eye for an Eye','fix',0,'Fixed a bug where Eye for an Eye struck your current target instead of the enemy that hit you.','Corregido: Ojo por ojo golpeaba a tu objetivo actual en vez de al enemigo que te golpeó.'],
    ['Rogue','Assassination','Relentless Strikes','fix',-1,'Fixed a bug where Relentless Strikes always behaved as if it had 5/5 points.','Corregido: Golpes implacables actuaba siempre como si tuviera 5/5 puntos.'],
    ['Warlock','Demonology','Demonic Aegis','fix',0,'Fixed a bug where Demonic Aegis dropped Demon Skin and Demon Armor when entering or leaving an instance.','Corregido: Demonic Aegis quitaba Piel de demonio y Armadura demoníaca al entrar o salir de una instancia.'],
  ],
  '2026-12-04': [
    ['Hunter','All','Arcane Shot','nerf',-2,'Arcane Shot damage reduced by about 30% at all ranks.','El daño de Disparo Arcano baja un 30% aprox. en todos los rangos.'],
    ['Hunter','All','Hunter\'s Mark','nerf',-1,'Hunter\'s Mark now grants 90 Ranged Attack Power at max rank (was 143).','Marca del cazador ahora da 90 de poder de ataque a distancia en el rango máximo (antes 143).'],
    ['Hunter','All','Trueshot Aura','nerf',-1,'Trueshot Aura now grants 90 Ranged Attack Power at max rank (was 100).','Aura de disparo certero ahora da 90 de poder de ataque a distancia en el rango máximo (antes 100).'],
    ['Hunter','All','Volley','nerf',-1,'Volley now has a 30 sec cooldown.','Descarga ahora tiene 30 s de reutilización.'],
    ['Hunter','All','Lone Wolf','nerf',-1,'Lone Wolf now increases damage by 15% without a pet (was 20%).','Lobo solitario ahora sube el daño un 15% sin mascota (antes 20%).'],
    ['Hunter','Beast Mastery','Summon Hawk','nerf',-1,'Summon Hawk damage reduced by about 25%.','El daño de Invocar halcón baja un 25% aprox.'],
  ],
  '2026-12-07': [
    ['Druid','Feral','Natural Reaction · Thick Hide · Lacerate','buff',2,'Natural Reaction dodge 2/4/6/8/10% (was 1–5%), Thick Hide armor 1/2/3 per level (was 0.66/1.33/2), Lacerate 20% weapon damage per stack (was 10%).','Natural Reaction da 2/4/6/8/10% de esquiva (antes 1–5%), Piel gruesa 1/2/3 de armadura por nivel (antes 0.66/1.33/2), Lacerate 20% de daño de arma por acumulación (antes 10%).'],
    ['Druid','Feral','Bear threat','nerf',-1,'Threat multipliers lowered: Maul 1.2 (was 1.75), Lacerate 1.5 and 2.3 (was 3.33), Primal Bite 2.1 (was 3).','Bajan los multiplicadores de amenaza: Magullar 1.2 (antes 1.75), Lacerate 1.5 y 2.3 (antes 3.33), Primal Bite 2.1 (antes 3).'],
    ['Paladin','Protection','Righteous Fury · Seal of Fury','rework',1,'Righteous Fury threat bonus 80% (was 33%). Seal of Fury, Judgement of Fury and Holy Shield damage down about 18%; Seal of Fury now converts 100% of its damage into an absorb (was 50%). Improved Righteous Fury 4/8/12% damage reduction (was 3/6/9%).','Furia justa da 80% de amenaza extra (antes 33%). Seal of Fury, Judgement of Fury y Escudo sagrado hacen 18% menos daño aprox.; Seal of Fury ahora convierte el 100% de su daño en absorción (antes 50%). Furia justa mejorada reduce 4/8/12% el daño (antes 3/6/9%).'],
    ['Priest','Shadow','Shadow Weaving · Improved Mind Flay','buff',1,'Shadow Weaving 3% per stack (was 2%). Improved Mind Flay 18/25% per later tick (was 10/20%).','Tejido de las Sombras 3% por acumulación (antes 2%). Tortura mental mejorada 18/25% por tick siguiente (antes 10/20%).'],
    ['Rogue','All','Eviscerate · Poisons · Bleeds','buff',2,'Eviscerate +11%, Deadly Poison +35%, Instant Poison +20%, Garrote and Rupture +18%.','Eviscerar +11%, Veneno mortal +35%, Veneno instantáneo +20%, Garrote y Ruptura +18%.'],
    ['Rogue','Assassination','Mutilate','buff',1,'Mutilate deals 100% weapon damage (was 90%) and 50% more to poisoned targets (was 20%).','Mutilar hace 100% de daño de arma (antes 90%) y 50% más a objetivos envenenados (antes 20%).'],
    ['Rogue','Combat','Aggression','buff',1,'Aggression now raises Eviscerate and Sinister Strike damage by 10/20/30% (was 5/10/15%).','Agresión ahora sube el daño de Eviscerar y Golpe siniestro 10/20/30% (antes 5/10/15%).'],
    ['Shaman','Elemental','Call of Thunder · Lightning Mastery','buff',2,'Call of Thunder also cuts Lightning Bolt and Chain Lightning mana cost by 50%. Lightning Mastery cooldown 2 min (was 3 min).','Llamada del trueno también reduce 50% el maná de Descarga de relámpagos y Cadena de relámpagos. Lightning Mastery: 2 min de reutilización (antes 3).'],
    ['Shaman','Enhancement','Maelstrom Weapon','buff',2,'Maelstrom Weapon now adds 1/3/5/7/9% spell hit and 3/6/9/12/15% Lightning Bolt damage per stack.','Arma vorágine ahora suma 1/3/5/7/9% de golpe con hechizos y 3/6/9/12/15% de daño de Descarga de relámpagos por acumulación.'],
  ],
  '2026-12-08': [
    ['Hunter','All','Pets','rework',1,'Pet base health and health scaling +25%, Mend Pet +25%, pet auto attack damage −20% (bug fix). Pets now take hit chance from your Ranged Hit.','Salud base y escalado de salud de mascotas +25%, Aliviar mascota +25%, daño de autoataque de mascota −20% (corrección). Las mascotas ahora toman su golpe de tu golpe a distancia.'],
    ['Warlock','All','Pets','rework',1,'Demon base health and health scaling +25%, Health Funnel +25%, pet auto attack damage −20% (bug fix).','Salud base y escalado de salud de demonios +25%, Cauce de salud +25%, daño de autoataque de mascota −20% (corrección).'],
    ['All','All','Healthstones, absorbs and healing items','buff',1,'Healthstones and many healing and absorb items are 25% stronger to match the Stamina change.','Piedras de salud y muchos objetos de sanación y absorción son 25% más fuertes para acompañar el cambio de Aguante.'],
  ],
  '2026-12-09': [
    ['All','All','Capital city world buffs','rework',0,'Warchief\'s Blessing, Might of Stormwind and Rallying Cry of the Dragonslayer now land in all six capitals, and no longer in Durotar, The Barrens, Elwynn Forest, Westfall or Redridge Mountains.','Bendición del Jefe de Guerra, Poderío de Ventormenta y Grito de batalla del Cazadragones ahora llegan a las seis capitales, y ya no a Durotar, Los Baldíos, Bosque de Elwynn, Páramos de Poniente ni Montañas Crestagrana.'],
  ],
  '2026-12-10': [
    ['Hunter','Survival','Explosive Trap · Frost Trap','fix',1,'Explosive Trap now hits reliably and triggers Entrapment. Several Hunters can keep Explosive and Frost Trap on one target.','Trampa explosiva ahora acierta siempre y activa Atrapamiento. Varios cazadores pueden mantener Trampa explosiva y de escarcha en un mismo objetivo.'],
  ],
  '2026-12-11': [
    ['Mage','All','Low-rank absorbs','buff',1,'Ice Barrier, Mana Shield, Fire Ward and Frost Ward lower ranks absorb 8–30% more. Max ranks are unchanged.','Los rangos bajos de Barrera de hielo, Escudo de maná, Resguardo contra el fuego y contra la escarcha absorben 8–30% más. Los rangos máximos no cambian.'],
    ['Priest','All','Power Word: Shield (low ranks)','buff',1,'Power Word: Shield ranks 1–9 absorb 7–30% more. Rank 10 is unchanged.','Palabra de poder: escudo rangos 1–9 absorbe 7–30% más. El rango 10 no cambia.'],
    ['Warlock','All','Drain Life (low ranks)','buff',1,'Drain Life ranks 1–5 deal 9–20% more. Rank 6 is unchanged.','Drenar vida rangos 1–5 hace 9–20% más. El rango 6 no cambia.'],
  ],
  '2026-12-14': [
    ['Mage','Frost','Winter\'s Chill','rework',0,'Winter\'s Chill chance from Frostbolt now scales with Frostbolt\'s cast time, so stacking takes the same time whatever rank you cast.','La probabilidad de Frío invernal con Descarga de escarcha ahora escala con su tiempo de lanzamiento, así acumularla tarda lo mismo con cualquier rango.'],
  ],
  '2026-12-15': [
    ['Paladin','Holy','Holy Shock · Oath of Light · Infusion of Light','buff',3,'Holy Shock base healing +100%. Oath of Light bonus to Holy Shock 600 (was 345) and to Flash of Light 350 (was 175); Oath of Light costs no mana. Infusion of Light cuts Holy Light cast by 1 sec for 15 sec with no charges. Illumination refunds 70% (was 50%).','Choque sagrado +100% de sanación base. Oath of Light suma 600 a Choque sagrado (antes 345) y 350 a Destello de Luz (antes 175), y no cuesta maná. Infusion of Light reduce 1 s el lanzamiento de Luz sagrada durante 15 s sin cargas. Iluminación devuelve 70% (antes 50%).'],
    ['Priest','Discipline','Penance · Soul Warding · Power Infusion','buff',3,'Penance base healing +100%. Soul Warding cuts Power Word: Shield cost by 60% (was 15%). Power Infusion always hits you and your target, and now empowers Power Word: Shield.','Penitencia +100% de sanación base. Soul Warding reduce 60% el coste de Palabra de poder: escudo (antes 15%). Infusión de poder siempre te afecta a ti y al objetivo, y ahora potencia Palabra de poder: escudo.'],
    ['Shaman','Restoration','Riptide · Purification · Mana Tide','buff',2,'Riptide cooldown 8 sec (was 12), 20% spell power per tick (was 10%), ticks on cast, and boosts Chain Heal 50% (was 25%). Purification cuts Healing Wave and Chain Heal cast by up to 0.5 sec. Mana Tide Totem +25%.','Riptide: 8 s de reutilización (antes 12), 20% de poder con hechizos por tick (antes 10%), primer tick al lanzar y potencia Sanación en cadena un 50% (antes 25%). Purificación reduce hasta 0.5 s Ola de sanación y Sanación en cadena. Tótem de marea de maná +25%.'],
    ['Warrior','Fury','Enrage','rework',2,'Enrage now has a 30% chance on being hit for 2–10% physical damage, and always triggers on being crit for 5–25%, for 12 sec.','Enfurecer ahora tiene 30% de probabilidad al recibir un golpe de dar 2–10% de daño físico, y siempre se activa al recibir un crítico con 5–25%, durante 12 s.'],
    ['Warrior','Protection','Iron Will','rework',0,'Iron Will is now a 3-point talent: 5/10/15% shorter Fear and Stun (was 5 points for 3–15%).','Voluntad de hierro ahora es un talento de 3 puntos: 5/10/15% menos de Miedo y Aturdimiento (antes 5 puntos para 3–15%).'],
    ['Warrior','All','Mortal Strike · Spearing Strike','buff',1,'Mortal Strike deals 150% weapon damage (was 100%). Spearing Strike generates 15 Rage instead of costing it, on a 15 sec cooldown (was 20).','Golpe mortal hace 150% de daño de arma (antes 100%). Spearing Strike genera 15 de Ira en vez de costarla, con 15 s de reutilización (antes 20).'],
  ],
  '2026-12-16': [
    ['Warrior','Fury','Enrage','fix',1,'Fixed a bug where Enrage granted the wrong damage bonus after being critically struck.','Corregido: Enfurecer daba un bono de daño incorrecto tras recibir un crítico.'],
  ],
};
fs.mkdirSync('s2', { recursive: true });
const out = [];
for (const [date, rows] of Object.entries(D)) {
  const md = new Date(date + 'T12:00:00Z');
  const en = md.toLocaleString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const es = md.getUTCDate() + ' dic';
  rows.forEach((r, i) => {
    const id = 'auto-' + date.replace(/-/g, '') + '-' + (i + 1);
    const doc = { added: Date.parse(date + 'T16:00:00Z'), auto: true, b: false, cls: r[0], conf: 'off', date, impact: r[4], kind: r[3], name: r[2], row: null, spec: r[1], src: 'Hotfixes ' + en, src_es: 'Hotfixes del ' + es, text: r[5], text_es: r[6] };
    fs.writeFileSync('s2/' + id + '.json', JSON.stringify(doc, null, 1));
    out.push(id);
  });
}
fs.writeFileSync('s2/_meta.json', JSON.stringify({ found: out.length, last: '2026-12-17', note: 'Added Blizzard hotfixes of Dec 3 to Dec 16, 2026 (class changes for the nine and account-wide systems). Raid tuning is summarised in the page\'s Notes section.' }, null, 1));
console.log(out.length, out.join(','));
