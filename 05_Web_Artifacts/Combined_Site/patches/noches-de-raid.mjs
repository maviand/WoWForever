import { syncWR } from './_roster.mjs';
import { guild } from './_guild.mjs';
// Dec 17, 2026: raids are live. The countdown now points at the weekly reset (Tuesday 7:00 AM PST = 11:00 AM AST),
// and a panel shows the three raids with how many players each needs, against the people who answered.
const RAIDS = `<section class="blk" id="raids"><div class="sh"><div><div class="eyebrow">Desde el 9 dic</div><h2>Las tres raids</h2></div><p>Reinician cada martes a las 11:00 AM AST (7:00 AM PST). Una noche de raid el fin de semana cae siempre a mitad del bloqueo.</p></div>
<div class="grid g3" id="rq"></div>
<p class="note" style="margin-top:10px">Onyxia's Lair pide el Drakefire Amulet en la bolsa de cada raider; para llegar a 40 hay que juntarse con otro gremio. Hyjal Summit tiene varias rutas entre jefes, así que una noche no tiene que limpiarla completa.</p></section>
<script>(function(){var R=[["Barrow Deeps",10,"8 jefes · bajo el Monte Hyjal"],["Hyjal Summit",20,"13 jefes · cima del Monte Hyjal"],["Onyxia's Lair",40,"1 jefe en 3 fases · Marjal Revolcafango"]];
function draw(){var el=document.getElementById("rq");if(!el||!window.WF)return;var b=document.getElementById("kN"),n=parseInt(b&&b.textContent)||0;
el.innerHTML=R.map(function(r){var ok=n>=r[1];return'<div class="panel tight"><b>'+r[0]+'</b> <span class="chip '+(ok?"off":"inf")+'">'+r[1]+' jugadores</span><div class="note" style="margin-top:4px">'+r[2]+'</div><div class="note" style="margin-top:6px">'+(ok?"Con las respuestas actuales alcanza.":"Faltan "+(r[1]-n)+" respuestas para llenarla.")+'</div><div class="bar" style="margin-top:6px"><i style="width:'+Math.min(100,n/r[1]*100)+'%"></i></div></div>'}).join("")}
document.addEventListener("DOMContentLoaded",function(){draw();var b=document.getElementById("kN");if(b&&window.MutationObserver)new MutationObserver(draw).observe(b,{childList:true,characterData:true,subtree:true})});})();</script>
`;
export default [
  ['<small>Apertura de raids (no oficial)</small>', '<small>Próximo reinicio (mar 11:00 AM AST)</small>', 'raid label'],
  ['$("#kR").textContent=WF.cd(Date.UTC(2026,11,9,14,0,0))', '$("#kR").textContent=WF.cd((function(){var n=new Date(),r=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate(),15,0,0));r.setUTCDate(r.getUTCDate()+(2-r.getUTCDay()+7)%7);if(r<=n)r.setUTCDate(r.getUTCDate()+7);return r.getTime()})())', 'reset countdown'],
  ['<a href="#mi">Mi disponibilidad</a>', '<a href="#raids">Raids</a><a href="#mi">Mi disponibilidad</a>', 'raids nav'],
  ['<section class="blk" id="mi">', RAIDS + '<section class="blk" id="mi">', 'raids panel'],
  ['La fecha de apertura de raids (9 de diciembre) viene de un sitio no oficial.', 'Las raids (Barrow Deeps, Hyjal Summit y Onyxia\'s Lair) abrieron el 9 de diciembre a las 7:00 PM AST y reinician cada martes a las 11:00 AM AST, según Blizzard. Actualizado el 17 dic 2026.', 'raid footer'],
  ...guild,
  syncWR,
];
