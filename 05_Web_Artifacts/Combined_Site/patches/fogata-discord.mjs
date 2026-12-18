import { syncWR } from './_roster.mjs';
import { guild } from './_guild.mjs';
// Dec 17, 2026: launch-night message replaced by a weekly raid announcement; a #raids channel for strategy and soft reserves.
export default [
  ...guild,
  ['<title>Fogata Discord</title>', '<title>Discord del gremio</title>', 'title'],
  ['["horarios","Disponibilidad y raids de la semana."]', '["horarios","Disponibilidad y raids de la semana."],["raids","Composición, soft reserves y estrategia de Barrow Deeps, Hyjal Summit y Onyxia."]', 'raids channel'],
  ['["Anuncio de lanzamiento","WoW: Forever sale el 4 de noviembre a las 7:00 PM AST. Ruleset Normal. Nos vemos en #voz-fogata media hora antes para reservar nombres y celebrar."]', '["Anuncio de raid de la semana","Raid de esta semana: Barrow Deeps (10) el {día} a las 8:00 PM AST, en #voz-raid. Las raids reinician los martes a las 11:00 AM AST, así que esta es la noche del bloqueo. Dejen su soft reserve en #raids antes del pull. Para Onyxia\'s Lair cada quien necesita el Drakefire Amulet en la bolsa; quien vaya por la attunement, avise en #horarios para armar grupo."]', 'raid announcement'],
  ['"Invitar a los diez fundadores y asignar roles de clase."]', '"Invitar a los diez fundadores y asignar roles de clase.","Fijar en #raids el reinicio semanal (martes 11:00 AM AST) y la política de loot vigente."]', 'step'],
  syncWR,
];
