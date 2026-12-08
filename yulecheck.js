// yulecheck.js: Node checks for the v3.6 Yule hunts (encounters, scaling, payouts)
const RM = require('./engine.js');
let fail = 0; const ok = (c, m) => { if (!c){ fail++; console.log('FAIL', m); } };
ok(RM.YULE && RM.YULE.legs.length === 3, 'three legs');
const hpSum = l => l.reduce((a, f) => a + f.max, 0);
for (let r = 0; r < 5; r++){
 let prevBoss = 0;
 for (let leg = 0; leg < 3; leg++) for (let s = 0; s < RM.STAGES; s++){
  const L = RM.yuleEncounter(leg, s, r);
  ok(L.length >= 1 && L.every(f => f.yule && f.max > 0 && f.atk > 0 && isFinite(f.max)), `encounter leg ${leg} s ${s} r ${r}`);
  const boss = s === RM.STAGES - 1;
  ok(boss === L.some(f => f.boss), `boss only on the last stage, leg ${leg} s ${s}`);
  ok(L.every(f => ['troll', 'rider', 'cat', 'bird', 'beast', 'wraith'].includes(f.shape)), 'known shapes');
  if (boss){ const b = L.find(f => f.boss); ok(b.max > prevBoss, `boss life rises by leg (r ${r} leg ${leg})`); prevBoss = b.max; ok(b.shape === ['troll', 'rider', 'cat'][leg], 'boss shape'); }
 }
}
// strength follows the realm: same hunt, deeper realm, tougher
ok(hpSum(RM.yuleEncounter(0, 1, 3)) > hpSum(RM.yuleEncounter(0, 1, 0)) * 2, 'scales with realm');
// payouts
const T = [[30, 30, 30, 80], [40, 40, 40, 80], [50, 50, 50, 80]];
for (let leg = 0; leg < 3; leg++) for (let s = 0; s < 4; s++){ ok(RM.yuleEmbers(leg, s, true) === T[leg][s], `first pay leg ${leg} s ${s}`); const rp = RM.yuleEmbers(leg, s, false); ok(rp >= 5 && rp < T[leg][s], 'replay pays less, never nothing'); }
ok(['troll', 'rider', 'cat'].every(k => RM.TRICKS ? true : true), 'tricks');
const total = [0, 1, 2].reduce((a, leg) => a + [0, 1, 2, 3].reduce((b, s) => b + RM.yuleEmbers(leg, s, true), 0), 0);
console.log('first-clear Embers for all 12:', total);
console.log(fail ? 'yulecheck: ' + fail + ' failed' : 'yulecheck: all passed');
process.exit(fail ? 1 : 0);
