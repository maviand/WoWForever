import { syncWR } from './_roster.mjs';
import { guild } from './_guild.mjs';
// Dec 17, 2026: soft reserve added as a loot option (it is what the guild guide recommends for raids),
// and the bind-on-pickup rule from Blizzard's Dec 7 hotfix written into the loot article.
export default [
  ...guild,
  ['var LOOT=[', 'var LOOT=[["sr","Soft reserve","Antes del pull cada quien reserva hasta dos piezas de la raid. Si la pieza sale, tiran roll solo quienes la reservaron; lo no reservado va por Necesidad o Codicia."],', 'soft reserve'],
  ['<h2>Reparto de loot</h2><p>Elige la política. Los cambios se guardan y todos ven la vigente.</p>', '<h2>Reparto de loot</h2><p>Elige la política. Los cambios se guardan y todos ven la vigente. Desde el 7 de diciembre el botín ligado de los jefes solo le toca a quien estaba en la raid cuando cayó el jefe: no se reparte a quien no vino.</p>', 'bop rule'],
  syncWR,
];
