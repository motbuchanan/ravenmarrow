// basecheck.js: Node checks for the base engine (run: node basecheck.js). Phase 1: starter layouts.
const RM = require('./engine.js'), B = require('./base.js');
let fails = 0; const ok = (c, m) => { if (!c){ fails++; console.log('FAIL', m); } };
for (let hall = 1; hall <= 5; hall++){
 const L = B.starterLayout(RM.BDEFS, RM.STARTER, RM.unlocked('wall', hall));
 const seen = new Set();
 L.items.forEach(it => B.cells(RM.BDEFS, it).forEach(([x, y]) => { ok(x >= 0 && y >= 0 && x < B.W && y < B.H, `hall ${hall}: ${it.k} off grid`); const k = x + ',' + y; ok(!seen.has(k), `hall ${hall}: overlap at ${k}`); seen.add(k); }));
 RM.BUILDINGS.filter(b => b.id !== 'wall').forEach(b => ok(L.items.some(i => i.k === b.id), `hall ${hall}: ${b.id} missing`));
 const walls = L.items.filter(i => i.k === 'wall').length; ok(walls <= RM.unlocked('wall', hall), `hall ${hall}: ${walls} walls over unlock`);
 // the Hall can be reached from the map edge (raiders and villagers need a way in)
 const gr = B.grid(L, RM.BDEFS), hallIt = L.items.find(i => i.k === 'hall');
 const p = B.path(gr, [13, 27], [hallIt.x + 2, hallIt.y + 4], (x, y) => gr.at(x, y) === -1);
 ok(!!p, `hall ${hall}: no way in through the gate`);
 // every door reaches the Hall
 L.items.filter(i => i.k !== 'wall' && i.k !== 'hall').forEach(i => { const f = B.fpOf(RM.BDEFS, i.k), d = [i.x + Math.floor(f[0] / 2), i.y + f[1]];
  ok(!!B.path(gr, d, [hallIt.x + 2, hallIt.y + 4], (x, y) => gr.at(x, y) === -1), `hall ${hall}: ${i.k} door cut off`); });
}
// Phase 2: every building pair is joined by a walk that never crosses a wall
for (let hall = 1; hall <= 5; hall++){
 const L = B.starterLayout(RM.BDEFS, RM.STARTER, RM.unlocked('wall', hall)), gr = B.grid(L, RM.BDEFS);
 const bl = L.items.filter(i => i.k !== 'wall'), door = it => { const f = B.fpOf(RM.BDEFS, it.k); return [it.x + Math.floor(f[0] / 2), it.y + f[1]]; };
 const walls = new Set(L.items.filter(i => i.k === 'wall').map(i => i.x + ',' + i.y));
 for (const a of bl) for (const c of bl){ if (a === c) continue; const p = B.path(gr, door(a), door(c), (x, y) => gr.at(x, y) === -1);
  ok(!!p, `hall ${hall}: no walk ${a.k} to ${c.k}`); if (p) ok(!p.some(([x, y]) => walls.has(x + ',' + y)), `hall ${hall}: walk ${a.k} to ${c.k} crosses a wall`); }
}
// determinism of the seeded random
const a = B.rng(42), b = B.rng(42); let same = true; for (let i = 0; i < 1000; i++) if (a() !== b()) same = false; ok(same, 'rng not repeatable');
// wall joins
const W = {items:[{k:'wall', x:5, y:5}, {k:'wall', x:6, y:5}, {k:'wall', x:5, y:6}]};
ok(B.wallShape(W, 5, 5) === (2 | 4), 'wall shape corner'); ok(B.wallShape(W, 6, 5) === 8, 'wall shape end');
console.log(fails ? fails + ' FAILED' : 'basecheck: all passed'); process.exit(fails ? 1 : 0);
