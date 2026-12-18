import { syncWR } from './_roster.mjs';
// Legacy Optimizer, rebuilt Dec 17, 2026 on the post-launch model:
// the account earns up to 65 points (one per Legacy Challenge) and EVERY character can spend up to 16 of them on its own;
// spending on one character takes nothing from another. 21 perks in three trees, gated at 5 and 10 points.
// Sources: Wowhead Legacy overview, classicwowforever.com/legacy, wofwforever.com Legacy guide (checked Dec 17, 2026).

const BODY = String.raw`<div class="hero"><svg class="ridge" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="rg1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#132a57"/><stop offset="1" stop-color="#070B14"/></linearGradient><linearGradient id="rg2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0d1b3a"/><stop offset="1" stop-color="#070B14"/></linearGradient></defs><path d="M0 210 L90 150 L160 190 L260 100 L340 170 L430 120 L520 190 L640 90 L730 160 L820 110 L930 190 L1030 130 L1120 180 L1200 140 V300 H0Z" fill="url(#rg1)" opacity=".85"/><path d="M0 250 L110 200 L210 240 L330 180 L450 240 L560 200 L700 250 L820 190 L960 245 L1080 205 L1200 240 V300 H0Z" fill="url(#rg2)"/></svg><div class="wrap">
<div class="eyebrow">Legacy · earned by the account, spent by every character</div>
<h1>Earn it once. Spend it on all nine.</h1>
<p class="lede">Every Legacy Challenge you finish adds <b>1 point</b> to the account, up to <b>65</b>. Each character then spends up to <b>16</b> of them on its own perks, and spending on one character takes nothing from the others. Tick challenges as you clear them, then build each character's 16.</p>
<div class="meter"><div><small>Points earned (of 65)</small><b class="mono" id="mE">0</b></div><div><small>Each character can spend</small><b class="mono" id="mB">0</b></div><div><small>Characters fully spent</small><b class="mono" id="mF">0 / 9</b></div></div>
</div></div>
<main class="wrap">
<section class="blk" id="earn"><div class="sh"><div><div class="eyebrow">Challenges</div><h2>Where the 65 points come from</h2></div><p>Class levels and crafting skill are most of it. Raids opened on Dec 9, so the three Conqueror challenges are now in reach.</p></div>
<div class="grid g3" id="groups"></div>
<div class="grid g2" style="margin-top:14px"><div class="tablewrap mg"><table id="lvT"></table></div><div class="tablewrap mg"><table id="crT"></table></div></div>
<div class="grid g3" style="margin-top:14px" id="misc"></div></section>
<section class="blk" id="alloc"><div class="sh"><div><div class="eyebrow">Allocation</div><h2>Each character's 16</h2></div><p>Every rank costs 1 point. Perks marked 5 or 10 need that many points already in the same tree, and some need the perk before them. Locked perks say why. Plan all 16 now; the counter turns red while the account has earned fewer. Presets are suggestions; apply one, then adjust.</p></div>
<div class="grid g3" id="chars"></div></section>
<section class="blk" id="perks"><div class="sh"><div><div class="eyebrow">Reference</div><h2>All 21 perks</h2></div><p>Seven per tree. One perk in each tree sits behind a 10-point gate, so a character reaches at most two of the three.</p></div>
<div class="grid g3" id="ref"></div></section>
</main>
<footer class="wrap">Legacy Optimizer · updated Dec 17, 2026. Model, perks and gates follow Wowhead's Legacy overview and community Legacy guides after launch; Blizzard has not published the respec cost (a class trainer resets perks). Performance Bonus is listed with 3 ranks; one guide says 5. Six empty perk slots are marked "future update" in game.</footer>
<style>
.grp{display:grid;gap:6px}.grp header{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.grp header b{font-size:14px}.grp .mono{color:var(--gold)}
.lst{display:grid;gap:2px}.lst label{display:flex;gap:9px;align-items:center;font-size:13px;padding:4px 0}.lst input,.mg input{width:18px;height:18px;accent-color:var(--goldfill);flex:none}
.tree{font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-top:4px;display:flex;justify-content:space-between}
.pr.lock span:first-child{color:var(--muted)}.pr.bad span:first-child{color:var(--bad)}.pr small{display:block;font-size:11px;color:var(--muted);line-height:1.3}
.step button[disabled]{opacity:.35;cursor:not-allowed}
.rf{display:grid;gap:8px}.rf div{display:grid;gap:1px;padding-bottom:8px;border-bottom:1px solid var(--line)}.rf div:last-child{border-bottom:0}.rf b{font-size:13.5px}.rf .chip{justify-self:start}
.sug{font-size:11.5px;color:var(--gold)}
</style>
<script>
(function(){var $=WF.$,E=WF.esc,R=WF.R;
var TREES=[["prof","Professions"],["adv","Adventure"],["res","Resourcefulness"]];
/* id, tree, name, ranks, gate (points already in tree), requires, effect */
var P=[
["wo","prof","Working Overtime",5,0,"","+4% per rank chance of an extra skill-up (20% max)"],
["bh","prof","Bountiful Harvest",5,0,"","+20% per rank Scarce material finds from Mining, Herbalism and Skinning"],
["mc","prof","Master Chef",5,5,"","+10% per rank chance a cooking recipe makes an extra item"],
["ba","prof","Bartering",2,5,"","5% / 10% cheaper vendor items"],
["pb","prof","Performance Bonus",3,5,"bh","5% / 10% / 15% chance of double Merchant's Favor on supply crates"],
["lm","prof","Luremaster",2,5,"","25% / 50% chance of an extra fish with a lure"],
["ds","prof","Dedicated Study",1,10,"ba","+1 skill to your lowest profession; Elemental Essences once maxed"],
["wr","adv","Well Rested",5,0,"","+4% per rank faster rested XP and a higher rested cap"],
["th","adv","Thrill of Adventure",5,0,"","Restore 1% per rank of health and mana after outdoor kills"],
["ha","adv","High Alert",2,5,"","Detect stealth as if 1 / 2 levels higher"],
["ta","adv","Talented",5,5,"wr","Talent points start one level earlier per rank (level 9 down to 5)"],
["fg","adv","Field Guide",3,5,"","8% / 17% / 25% shorter camp feature cooldowns"],
["ff","adv","Frequent Flier",1,10,"fg","Flight paths 50% cheaper, flight 20% faster"],
["fm","adv","Field Medicine",2,5,"","Recently Bandaged 5 / 10 sec shorter outdoors"],
["go","res","Gourmand",3,0,"","Food buffs last 33% / 67% / 100% longer"],
["qd","res","The Quick and the Dead",2,0,"","Faster while dead; free helpful spells for 1 to 2 min after a res"],
["re","res","Reinforce",5,0,"","8% per rank less durability loss on death (40% max)"],
["gh","res","For Great Honor",5,5,"","+2% Honor per rank (10% max)"],
["di","res","Diplomat",5,5,"","+2% reputation per rank (10% max)"],
["pe","res","Permanence",2,5,"go","Long party and raid buffs and camp rest last 50% / 100% longer"],
["re2","res","Reagent Economy",1,10,"qd","Class abilities and Tier 1 camp features need no vendor reagents"]];
var PI={};P.forEach(function(p){PI[p[0]]=p});
var PRE={
Leveler:{wr:5,th:5,fg:1,ff:1,ta:4},
Crafter:{wo:5,bh:5,ba:2,ds:1,mc:3},
Gatherer:{bh:5,wo:5,pb:3,ba:2,ds:1},
Raider:{go:3,qd:2,re:5,pe:2,re2:1,di:3}};
var SUG={mage:"Crafter",druid:"Gatherer"};
var CRAFT=["Alchemy","Blacksmithing","Enchanting","Engineering","Leatherworking","Tailoring"];
var MISC=[["PvP",12,[["pvp|r3","PvP rank 3"],["pvp|r7","PvP rank 7"],["pvp|r10","PvP rank 10"],["pvp|r13","PvP rank 13"],["pvp|r14","PvP rank 14"],["pvp|f4","Field of Honor, week 4"],["pvp|f7","Field of Honor, week 7"],["pvp|f10","Field of Honor, week 10"],["pvp|av","Exalted: Alterac Valley"],["pvp|ab","Exalted: Arathi Basin"],["pvp|wsg","Exalted: Warsong Gulch"],["pvp|di","Exalted: Darkspear Islands"]]],
["Raids",3,[["raid|ony","Conqueror of the Lair (Onyxia's Lair)"],["raid|bd","Conqueror of the Deeps (all 8 Barrow Deeps bosses)"],["raid|hs","Conqueror of the Wilds (all 13 Hyjal Summit bosses)"]]],
["Dungeons and world",5,[["dun|6","Novice Spelunker (6 dungeons)"],["dun|10","Experienced Spelunker (10 dungeons)"],["dun|17","Master Spelunker (17 dungeons)"],["w|exp","Explorer (whole map, one character)"],["w|val","Lord Valthalak laid to rest"]]]];
var S=WF.store("legacy2",{c:{},e:{},mig:0},render);
/* bring class-level ticks over from the first version of this page once */
var OLD=WF.store("legacy",{a:{},m:{}},function(o){migrate(o)});
function migrate(o){var s=S.get();if(s.mig||!o||!o.m)return;var any=0,add={};Object.keys(o.m).forEach(function(k){[25,45,60].forEach(function(l,i){if(o.m[k]&&o.m[k][i]){add["lv|"+k+"|"+l]=true;any=1}})});if(!any)return;S.set(function(st){Object.assign(st.e,add);st.mig=1})}
migrate(OLD.get());
function earned(s){return Object.keys(s.e).filter(function(k){return s.e[k]}).length}
function treePts(a,tree,maxGate){return P.reduce(function(t,p){return t+(p[1]===tree&&p[4]<maxGate?(a[p[0]]||0):0)},0)}
function why(a,p){var miss=[];if(p[4]&&treePts(a,p[1],p[4])<p[4])miss.push(p[4]+" pts in tree");if(p[5]&&!(a[p[5]]>0))miss.push(PI[p[5]][2]+" first");return miss.join(", ")}
function spent(a){return P.reduce(function(t,p){return t+(a[p[0]]||0)},0)}
function render(){var s=S.get(),e=s.e,n=earned(s),bud=Math.min(16,n),full=0;
$("#mE").textContent=n;$("#mB").textContent=bud+(n<16?"  (cap 16)":"");
var lv=0,cr=0;
$("#lvT").innerHTML='<thead><tr><th>Class levels · 27</th><th>25</th><th>45</th><th>60</th></tr></thead><tbody>'+R.map(function(r){return'<tr><td><b style="color:color-mix(in srgb,'+r.c+' 62%,var(--text))">'+E(r.name)+'</b><div class="note">'+r.cls+'</div></td>'+[25,45,60].map(function(l){var id="lv|"+r.k+"|"+l;if(e[id])lv++;return'<td><input type="checkbox" data-e="'+id+'"'+(e[id]?" checked":"")+' aria-label="'+E(r.name)+' level '+l+'"></td>'}).join("")+'</tr>'}).join("")+'</tbody>';
$("#crT").innerHTML='<thead><tr><th>Crafting skill · 18</th><th>150</th><th>225</th><th>300</th></tr></thead><tbody>'+CRAFT.map(function(c){var who=R.filter(function(r){return r.profs.indexOf(c)>=0}).map(function(r){return r.name.split(" ")[0]});return'<tr><td><b>'+c+'</b><div class="note">'+(who.length?E(who.join(", ")):"Nobody on the roster")+'</div></td>'+[150,225,300].map(function(l){var id="cr|"+c+"|"+l;if(e[id])cr++;return'<td><input type="checkbox" data-e="'+id+'"'+(e[id]?" checked":"")+' aria-label="'+c+' '+l+'"></td>'}).join("")+'</tr>'}).join("")+'<tr><td colspan="4" class="note">Gathering, Cooking, Fishing and First Aid have no challenge. The first character to reach each mark earns it.</td></tr></tbody>';
var mc=MISC.map(function(g){return g[2].filter(function(x){return e[x[0]]}).length});
$("#groups").innerHTML=[["Class levels",lv,27],["Crafting",cr,18]].concat(MISC.map(function(g,i){return[g[0],mc[i],g[1]]})).map(function(g){return'<div class="panel tight grp"><header><b>'+g[0]+'</b><span class="mono">'+g[1]+' / '+g[2]+'</span></header><div class="bar"><i style="width:'+(g[1]/g[2]*100)+'%"></i></div></div>'}).join("");
$("#misc").innerHTML=MISC.map(function(g){return'<div class="panel tight"><div class="eyebrow">'+g[0]+' · '+g[1]+'</div><div class="lst" style="margin-top:6px">'+g[2].map(function(x){return'<label><input type="checkbox" data-e="'+x[0]+'"'+(e[x[0]]?" checked":"")+'> '+E(x[1])+'</label>'}).join("")+'</div></div>'}).join("");
$("#chars").innerHTML=R.map(function(r){var a=s.c[r.k]||{},sp=spent(a);if(sp===16)full++;
return'<div class="ch" style="--c:'+r.c+'"><header><b>'+E(r.name)+'</b><span class="left '+(sp>bud?"bad":sp===16?"ok":"")+'">'+sp+' / 16'+(sp>bud?" · "+bud+" earned so far":"")+'</span></header><div class="note" style="margin-top:-6px">'+r.cls+' · '+r.role.toLowerCase()+' · '+E(r.profs.join(" + "))+(SUG[r.k]||r.role==="ALT"?' <span class="sug">· suggested: '+(SUG[r.k]||"Leveler")+'</span>':'')+'</div>'+
TREES.map(function(tr){var tp=P.filter(function(p){return p[1]===tr[0]}),pts=tp.reduce(function(t,p){return t+(a[p[0]]||0)},0);
return'<div class="tree"><span>'+tr[1]+'</span><span class="mono">'+pts+'</span></div>'+tp.map(function(p){var v=a[p[0]]||0,w=why(a,p),lock=!!w,bad=lock&&v>0;
return'<div class="pr'+(bad?" bad":lock?" lock":"")+'"><span>'+p[2]+(p[4]?' <span class="chip">'+p[4]+'</span>':'')+(w?'<small>'+(bad?"Invalid: needs ":"Needs ")+E(w)+'</small>':'')+'</span><span class="step"><button type="button" data-st="'+r.k+'|'+p[0]+'|-1"'+(v?'':' disabled')+' aria-label="Fewer '+p[2]+'">−</button><span>'+v+'/'+p[3]+'</span><button type="button" data-st="'+r.k+'|'+p[0]+'|1"'+(lock||v>=p[3]||sp>=16?' disabled':'')+' aria-label="More '+p[2]+'">+</button></span></div>'}).join("")}).join("")+
'<div class="bar"><i style="width:'+Math.min(100,sp/16*100)+'%"></i></div><div class="presets">'+Object.keys(PRE).map(function(n){return'<button type="button" class="btn sm" data-pre="'+r.k+'|'+n+'">'+n+'</button>'}).join("")+'<button type="button" class="btn sm" data-pre="'+r.k+'|">Clear</button></div></div>'}).join("");
$("#mF").textContent=full+" / 9";
$("#ref").innerHTML=TREES.map(function(tr){return'<div class="panel tight"><div class="eyebrow">'+tr[1]+'</div><div class="rf" style="margin-top:8px">'+P.filter(function(p){return p[1]===tr[0]}).map(function(p){return'<div><b>'+p[2]+' · '+p[3]+(p[3]>1?" ranks":" rank")+'</b><span class="note">'+E(p[6])+'</span><span class="chip'+(p[4]===10?" inf":p[4]?" com":" off")+'">'+(p[4]?p[4]+"-point gate":"Open")+(p[5]?", after "+PI[p[5]][2]:"")+'</span></div>'}).join("")+'</div></div>'}).join("")}
document.addEventListener("click",function(e){var t=e.target.closest("[data-st],[data-pre]");if(!t||t.disabled)return;
if(t.dataset.st){var a=t.dataset.st.split("|"),d=+a[2];S.set(function(s){var o=s.c[a[0]]||(s.c[a[0]]={});o[a[1]]=Math.max(0,Math.min(PI[a[1]][3],(o[a[1]]||0)+d))})}
else{var b=t.dataset.pre.split("|");S.set(function(s){s.c[b[0]]=b[1]?Object.assign({},PRE[b[1]]):{}});if(b[1]&&earned(S.get())<16)WF.toast("Preset plans all 16; the account has earned "+earned(S.get())+" so far")}});
document.addEventListener("change",function(e){var t=e.target;if(t.dataset.e){S.set(function(s){if(t.checked)s.e[t.dataset.e]=true;else delete s.e[t.dataset.e]})}});
render()})();
</script>
`;

function rebuild(t) {
  const a = t.indexOf('<div class="hero">');
  const b = t.indexOf('<div class="toast" id="toast"');
  if (a < 0 || b < 0) throw new Error('legacy-optimizer: body markers');
  t = t.slice(0, a) + BODY + '\n' + t.slice(b);
  return t.replace('<nav aria-label="Sections"><a href="#budget">Budget</a><a href="#alloc">Allocation</a><a href="#miles">Milestones</a></nav>',
    '<nav aria-label="Sections"><a href="#earn">Challenges</a><a href="#alloc">Allocation</a><a href="#perks">Perks</a></nav>');
}

export default [rebuild, syncWR];
