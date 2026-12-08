// arenasweep.js: tunes Arena raids on the map (node arenasweep.js '{"attAtk":2.6}'). A typical player raids a copy of
// themselves on the starter layout (target: attackers win about 40 to 50%), a player one Hall below, and one above.
// Also proves an Arena recipe repeats exactly and survives a JSON round trip.
const RM = require('./engine.js'), B = require('./base.js');
const tune = JSON.parse(process.argv[2] || '{}');
function player(hall){
 const vil = {}; RM.BUILDINGS.forEach(b => vil[b.id] = Math.max(0, hall - 1)); vil.hall = hall; vil.wall = Math.max(1, hall - 1); vil.tower = Math.max(1, hall - 1); vil.pits = Math.max(1, hall - 2); vil.camp = Math.max(1, hall - 1); vil.barracks = Math.max(1, hall - 1);
 const lv = Math.min(RM.levelCap(vil.barracks), 6 + 6 * hall);
 const heroes = ['sigrun', 'bjorn', 'aslaug'].map(id => RM.makeHero(id, lv, vil, null, {}));
 const n = Math.min(RM.campCap(vil.camp), 4 + 2 * hall);
 return {vil, heroes, band:RM.makeBand(hall >= 2 ? 'bow' : 'spear', n, vil, 'hero', 0), gar:RM.makeBand('spear', n, vil, 'hero', 0), layout:B.starterLayout(RM.BDEFS, RM.STARTER, RM.unlocked('wall', hall))};
}
let fails = 0;
const run = (A, D, s) => B.simRaid(RM.arenaRecipe({vil:D.vil, layout:D.layout, attHeroes:A.heroes, attBand:A.band, defHeroes:D.heroes, defBand:D.gar, seed:s * 7919, tune})).result;
for (let hall = 1; hall <= 5; hall++){
 const P = player(hall), lo = player(Math.max(1, hall - 1)), hi = player(Math.min(5, hall + 1)); const c = {m:0, up:0, down:0}, pct = {m:0}; let ticks = 0;
 for (let s = 1; s <= 120; s++){
  const o = run(P, P, s); if (!o.win) c.m++; pct.m += o.pct; ticks += o.ticks;
  if (!run(P, hi, s).win) c.up++; if (!run(P, lo, s).win) c.down++;
  if (o.ticks > 900){ fails++; console.log('ran past 90s'); }
  if (s <= 3){ const R = RM.arenaRecipe({vil:P.vil, layout:P.layout, attHeroes:P.heroes, attBand:P.band, defHeroes:P.heroes, defBand:P.gar, seed:s, tune});
   const a = B.simRaid(R).result, b = B.simRaid(JSON.parse(JSON.stringify(R))).result; if (a.hash !== b.hash){ fails++; console.log('NOT REPEATABLE'); } }
 }
 console.log(`hall ${hall}: mirror attacker wins ${(c.m / 1.2).toFixed(0)}% (avg damage ${(pct.m / 120).toFixed(0)}%, ${(ticks / 1200).toFixed(0)}s)  vs Hall ${Math.min(5, hall + 1)}: ${(c.up / 1.2).toFixed(0)}%  vs Hall ${Math.max(1, hall - 1)}: ${(c.down / 1.2).toFixed(0)}%`);
}
console.log(fails ? fails + ' FAILED' : 'arenasweep: repeatable, all fights end in time');
process.exit(fails ? 1 : 0);
