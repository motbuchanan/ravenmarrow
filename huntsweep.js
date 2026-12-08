// huntsweep.js: tunes v3.6.2 Wild Hunt raids (node huntsweep.js [HUNT_K]). Same player and layout as raidsweep.js,
// but the horde is the three Yule raiders (troll, rider, cat). Target: about 60 to 75% held. Also proves repeatability.
const RM = require('./engine.js'), B = require('./base.js');
const tune = RM.RAID_TUNE, HUNT_K = JSON.parse(process.argv[2] || '[2.0,0.9,0.6,1.5,0.92]');
function player(hall){
 const vil = {}; RM.BUILDINGS.forEach(b => vil[b.id] = Math.max(0, hall - 1)); vil.hall = hall; vil.wall = Math.max(1, hall - 1); vil.tower = Math.max(1, hall - 1); vil.pits = Math.max(1, hall - 2); vil.camp = Math.max(1, hall - 1); vil.barracks = Math.max(1, hall - 1);
 const lv = Math.min(RM.levelCap(vil.barracks), 6 + 6 * hall);
 const heroes = ['sigrun', 'bjorn', 'aslaug'].map(id => RM.makeHero(id, lv, vil, null, {}));
 const band = RM.makeBand(hall >= 2 ? 'bow' : 'spear', Math.min(RM.campCap(vil.camp), 4 + 2 * hall), vil, 'hero', 0);
 const layout = B.starterLayout(RM.BDEFS, RM.STARTER, RM.unlocked('wall', hall));
 return {vil, heroes, band, layout};
}
// mirrors huntHorde() in ui.js: one raider kind per Yule leg, HORDE_K per Hall level times HUNT_K, packs of 3 to 5
const HORDE_K = [2.5, 3.0, 3.2, 1.25, 1.45];
function horde(hall, r){ return RM.YULE.legs.map(L => RM.makeFoe(r, 2, L.foes[0], false, (0.85 + 0.08 * hall) * HORDE_K[hall - 1] * HUNT_K[hall - 1])); }
const pack = hall => 3 + Math.floor((hall - 1) / 2);
let fails = 0;
for (let hall = 1; hall <= 5; hall++){
 const P = player(hall), r = Math.min(4, hall - 1); let wins = 0, pct = 0, ticks = 0;
 for (let s = 1; s <= 200; s++){
  const R = RM.raidRecipe({vil:P.vil, layout:P.layout, heroes:P.heroes, band:P.band, foes:horde(hall, r), seed:s * 7919, tune, pack:pack(hall)});
  const out = B.simRaid(R).result; if (out.win) wins++; pct += out.pct; ticks += out.ticks;
  if (s <= 3){ const again = B.simRaid(JSON.parse(JSON.stringify(R))).result; if (again.hash !== out.hash){ fails++; console.log('NOT REPEATABLE hall', hall, 'seed', s); } }
  if (out.ticks > B.TICK * 0 + 900) { fails++; console.log('ran past 90s'); }
 }
 console.log(`hall ${hall} realm ${r}: held ${(wins / 2).toFixed(0)}%  avg damage ${(pct / 200).toFixed(0)}%  avg length ${(ticks / 200 / 10).toFixed(0)}s`);
}
// 200 random recipes: no crash, every fight ends inside 90 seconds
const R0 = player(3);
for (let s = 0; s < 200; s++){ const rr = B.rng(s + 1), foes = horde(1 + Math.floor(rr() * 5), Math.floor(rr() * 5));
 const R = RM.raidRecipe({vil:R0.vil, layout:R0.layout, heroes:R0.heroes.slice(0, 1 + Math.floor(rr() * 3)), band:rr() < .5 ? R0.band : null, foes, seed:s, tune, pack:3 + Math.floor(rr() * 3)});
 const o = B.simRaid(R).result; if (!(o.ticks <= 900)) { fails++; console.log('long fight', s); } }
console.log(fails ? fails + ' FAILED' : 'huntsweep: repeatable, all fights end in time');
process.exit(fails ? 1 : 0);
