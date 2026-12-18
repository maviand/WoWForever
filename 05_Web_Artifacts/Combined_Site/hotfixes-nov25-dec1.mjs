// Writes Patch Notes change documents for Blizzard's WoW: Forever hotfixes of Nov 25 and Dec 1, 2026
// (source: news.blizzard.com/en-us/article/24315281, read 2026-12-02) into s2/<id>.json, in the same shape as the weekly auto imports.
import fs from 'node:fs';
const N25 = [
  ['Druid','All','Hurricane','fix',0,'Hurricane now lands its final hit.','Huracán ahora conecta su último golpe.'],
  ['Druid','Balance','Improved Wrath → Starlight Wrath','rework',1,'Improved Wrath is renamed Starlight Wrath and also cuts Starfire cast time by 0.1–0.5 sec.','Improved Wrath pasa a llamarse Starlight Wrath y también reduce el lanzamiento de Fuego estelar de 0.1 a 0.5 s.'],
  ['Druid','Balance','Improved Moonfire → Moon and Stars','rework',1,'Improved Moonfire is renamed Moon and Stars and also gives Starfire a 50/100% chance not to lose cast time when you take damage.','Improved Moonfire pasa a llamarse Moon and Stars y también da a Fuego estelar 50/100% de probabilidad de no perder tiempo de lanzamiento al recibir daño.'],
  ['Druid','Balance','Improved Starfire','rework',0,'Cut from 5 to 2 points: 8/15% chance. Druids with 3 or more points had their talents reset.','Pasa de 5 a 2 puntos: 8/15% de probabilidad. A quien tenía 3 o más puntos se le reiniciaron los talentos.'],
  ['Druid','Balance','Eclipse','buff',2,'Eclipse now also raises Wrath critical strike chance by 7/13/20% at all times.','Eclipse ahora también sube siempre 7/13/20% la probabilidad de crítico de Cólera.'],
  ['Druid','Balance','Moonfury → Dreamstate','rework',-1,'Moonfury is removed and replaced by Dreamstate: 20–100% of Innervate\'s benefit for you when you cast it on someone else.','Se elimina Moonfury y la reemplaza Dreamstate: recibes del 20 al 100% del efecto de Estimular cuando se lo lanzas a otro.'],
  ['Druid','Balance','Moonkin Form','buff',2,'Moonkin Form now also raises Arcane and Nature damage by 10%.','Forma de lechúcico lunar ahora también sube 10% el daño Arcano y de Naturaleza.'],
  ['Druid','Balance','Genesis','fix',1,'Genesis now increases Hurricane damage and Tranquility healing as intended.','Genesis ahora sube el daño de Huracán y la sanación de Tranquilidad como debía.'],
  ['Hunter','All','Pet critical strikes','fix',1,'Pets now have their normal critical strike chance on melee basic attacks (was 0%).','Las mascotas ya tienen su probabilidad normal de crítico en ataques básicos cuerpo a cuerpo (antes 0%).'],
  ['Hunter','Beast Mastery','Summon Hawk','fix',1,'Hawks attack the target they were summoned on even with a Passive pet, can be dismissed, and have their intended crit chance.','Los halcones atacan al objetivo con que se invocan aunque la mascota esté en Pasivo, se pueden despedir y tienen el crítico previsto.'],
  ['Paladin','All','Judgements','fix',1,'Judgements on enemies now refresh from attacks below 20 sec remaining.','Los Juicios sobre enemigos ahora se renuevan con ataques cuando les quedan menos de 20 s.'],
  ['Paladin','All','Exorcism','fix',1,'Exorcism can now critically strike.','Exorcismo ahora puede hacer crítico.'],
  ['Paladin','Holy','Oath of Light','buff',1,'Oath of Light now lasts 60 min.','Oath of Light ahora dura 60 min.'],
  ['Rogue','All','Poisons','fix',0,'All poisons and Blinding Powder are temporarily bind-on-pickup while a bug is fixed.','Todos los venenos y el Polvo cegador son temporalmente ligados al recogerse mientras se arregla un error.'],
  ['Warlock','All','Pet critical strikes','fix',1,'Pets now have their normal melee crit chance; Succubus and Incubus lose 5% extra crit they had by mistake.','Las mascotas ya tienen su crítico cuerpo a cuerpo normal; Súcubo e Íncubo pierden el 5% extra que tenían por error.'],
  ['All','All','Revelation enchant','nerf',-1,'Revelation now rolls once per wave of an area spell and no longer over a whole channel.','Revelación ahora tira una vez por oleada de un hechizo de área y ya no durante todo un canalizado.'],
];
const D1 = [
  ['All','All','Stamina','buff',2,'Stamina now gives 15 health per point above 20 (was 10). Blizzard expects about 25% more health while leveling and about 35% at 60 in dungeon or Honor gear.','El Aguante ahora da 15 de salud por punto por encima de 20 (antes 10). Blizzard calcula un 25% más de salud subiendo de nivel y un 35% a nivel 60 con equipo de mazmorra u Honor.'],
  ['All','All','Food, drink, bandages and potions','buff',1,'Health from bandages, food and healing potions and mana from drinks are 25% higher.','La salud de vendas, comida y pociones de sanación y el maná de las bebidas suben 25%.'],
  ['All','All','Enemy damage','nerf',-1,'To match the health increase, outdoor enemies deal 20% more damage and enemies in level 50+ dungeons 10% more.','Para compensar la salud extra, los enemigos del mundo hacen 20% más de daño y los de mazmorras de nivel 50+ un 10% más.'],
  ['Mage','Arcane','Frostfire Bolt · Arcane Blast','nerf',-1,'Frostfire Bolt no longer gains double the benefit from Arcane Blast stacks.','Descarga de Fuego helado ya no recibe el doble de beneficio de las acumulaciones de Explosión Arcana.'],
  ['Mage','Arcane','Blizzard · Clearcasting','nerf',-1,'Blizzard no longer rolls Clearcasting at lower ranks or twice at max rank.','Ventisca ya no tira Claridad mental en rangos bajos ni dos veces en el rango máximo.'],
  ['Mage','Fire','Pyroblast · Heating Up','nerf',-1,'Back-to-back Pyroblasts no longer both benefit from your Heating Up stacks.','Dos Piroexplosiones seguidas ya no aprovechan las dos tus acumulaciones de Heating Up.'],
  ['Mage','Frost','Fingers of Frost','nerf',-2,'Fingers of Frost now rolls once per Blizzard wave instead of once per target hit.','Fingers of Frost ahora tira una vez por oleada de Ventisca en vez de una por objetivo.'],
  ['Mage','Frost','Frigid Power','nerf',-1,'Frigid Power is now a Magic effect and can be dispelled.','Frigid Power ahora es un efecto Mágico y se puede disipar.'],
  ['Priest','Shadow','Shadow Focus','buff',1,'Shadow Focus now also raises the chance that Mana Burn lands.','Concentración en las Sombras ahora también sube la probabilidad de que Quemadura de maná acierte.'],
  ['Priest','All','Spirit of Redemption · Soulstone','fix',0,'A Soulstone can now be used after Spirit of Redemption ends.','Ahora se puede usar una Piedra de alma cuando termina Espíritu de redención.'],
  ['Rogue','All','Sap','fix',0,'Sap no longer raises weapon skill, since it does not break Stealth in Forever.','Aporrear ya no sube la habilidad con armas, porque en Forever no rompe el Sigilo.'],
  ['Shaman','All','Windfury Totem','fix',1,'Windfury Totem now grants its Attack Power on the extra attack.','Tótem Viento Furioso ahora da su poder de ataque en el ataque extra.'],
  ['Warlock','Demonology','Demonic Sacrifice · Demonic Pact','fix',1,'You no longer lose the Demonic Sacrifice buff on login with a Demonic Pact pet out.','Ya no pierdes el beneficio de Sacrificio demoníaco al entrar con una mascota de Demonic Pact.'],
  ['Warlock','Destruction','Bane of Havoc','fix',1,'Bane of Havoc keeps working when you change targets or the original target despawns.','Bane of Havoc sigue funcionando al cambiar de objetivo o si el objetivo original desaparece.'],
  ['Racial','Undead','Touch of the Grave','nerf',-1,'Touch of the Grave no longer triggers on targets under breakable crowd control or roots.','Toque de la tumba ya no se activa sobre objetivos con control de masas que se rompe o enraizados.'],
];
fs.mkdirSync('s2', { recursive: true });
const out = [];
for (const [date, rows, src, srcEs] of [['2026-11-25', N25, 'Hotfixes Nov 25', 'Hotfixes del 25 nov'], ['2026-12-01', D1, 'Hotfixes Dec 1', 'Hotfixes del 1 dic']]) {
  rows.forEach((r, i) => {
    const id = 'auto-' + date.replace(/-/g, '') + '-' + (i + 1);
    const doc = { added: Date.parse(date + 'T16:00:00Z'), auto: true, b: false, cls: r[0], conf: 'off', date, impact: r[4], kind: r[3], name: r[2], row: null, spec: r[1], src, src_es: srcEs, text: r[5], text_es: r[6] };
    fs.writeFileSync('s2/' + id + '.json', JSON.stringify(doc, null, 1));
    out.push(id);
  });
}
fs.writeFileSync('s2/_meta.json', JSON.stringify({ found: out.length, last: '2026-12-02', note: 'Added Blizzard hotfixes of Nov 25 and Dec 1, 2026 (class, item and racial changes). Next check due after the next hotfix post.' }, null, 1));
console.log(out.join(','));
