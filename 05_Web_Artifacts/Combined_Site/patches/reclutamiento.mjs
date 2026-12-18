import { syncWR } from './_roster.mjs';
import { guild } from './_guild.mjs';
// Dec 17, 2026: the guild is past launch and into raids, so messages and vetting talk about raid nights, not launch night.
export default [
  ...guild,
  ['del primer contacto hasta la fogata:', 'del primer contacto hasta el gremio:', 'lede'],
  ['<h2>Del primer mensaje a la fogata</h2>', '<h2>Del primer mensaje al gremio</h2>', 'board heading'],
  ['que arranca en WoW: Forever el 4 de noviembre a las 7 PM (hora AST). Vamos por el ruleset Normal, a un ritmo tranquilo y con buen ambiente.', 'que juega WoW: Forever en el ruleset Normal desde el lanzamiento. Ya estamos entrando a las raids: Barrow Deeps con diez y, cuando seamos veinte, Hyjal Summit. Ritmo tranquilo y buen ambiente.', 'first contact es'],
  ['Cuando salgan los nombres, dime el tuyo para invitarte apenas entres. Bienvenido a la fogata.', 'Dime el nombre de tu personaje y te invito apenas te conectes. Las raids reinician los martes; la noche de raid se decide en #horarios. Bienvenido.', 'invite es'],
  ['starting WoW: Forever on Nov 4 at 7 PM AST. We\'re playing the Normal ruleset at a relaxed pace.', 'playing WoW: Forever on the Normal ruleset since launch. We\'re raiding Barrow Deeps with ten and building toward twenty for Hyjal Summit, at a relaxed pace.', 'first contact en'],
  ['["First contact (EN)"', '["Llamado para raid (ES)","Epa, {nombre}. En Almost a Guild buscamos gente nivel 60 (o cerca) para completar Barrow Deeps y llegar a veinte para Hyjal Summit. Raids casuales, sin DKP, loot por soft reserve, siempre en hora AST. Te recomendó {referido}. ¿Te animas?"],\n["First contact (EN)"', 'raid call template'],
  ['"Su horario coincide con al menos una noche de raid."', '"Su horario coincide con al menos una noche de raid (mira Noches de Raid)."', 'vet schedule'],
  ['"Alguien de confianza lo recomienda o ya jugó con él."]', '"Alguien de confianza lo recomienda o ya jugó con él.","Sabe en qué nivel va y si le falta el Drakefire Amulet para Onyxia."]', 'vet level'],
  ['gremio casual y social, ruleset Normal, lanzamiento el 4 de noviembre a las 7:00 PM AST.', 'gremio casual y social, ruleset Normal. En raids desde el 9 de diciembre: Barrow Deeps (10), Hyjal Summit (20) y Onyxia\'s Lair (40). Actualizado el 17 dic 2026.', 'footer'],
  syncWR,
];
