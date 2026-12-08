// ===== RAVENMARROW ENGINE =====
const RM = (() => {
const rnd = Math.random;
const pick = a => a[Math.floor(rnd() * a.length)];

// ---------- WARRIORS ----------
const WARRIORS = [
 {id:'sigrun', name:'Sigrun', title:'Shield-Maiden', role:'Guardian', hp:320, atk:24, def:22, spd:9, cost:0, look:'spear',
  lore:'She held the bridge at Hrafnsey for three nights. The dead she killed there still will not lie down.',
  skills:['strike','shieldwall','valkyrie']},
 {id:'bjorn', name:'Bjorn', title:'Berserker', role:'Ravager', hp:280, atk:34, def:12, spd:11, cost:0, look:'axe',
  lore:'He wears a bear\'s skull and laughs at the wrong moments. No one asks where the bear is.',
  skills:['strike','frenzy','redrage']},
 {id:'aslaug', name:'Aslaug', title:'Seidr Witch', role:'Mender', hp:230, atk:22, def:12, spd:12, cost:0, look:'witch',
  lore:'She sews wounds shut with thread spun from her own hair. It always grows back by morning.',
  skills:['hexbolt','mend','norns']},
 {id:'ulfhild', name:'Ulfhild', title:'Wolf-Coat', role:'Huntress', hp:240, atk:30, def:11, spd:14, cost:30, look:'bow',
  lore:'Raised by the Ironwood pack. Her arrows are fletched with feathers from crows that watched too long.',
  skills:['arrow','volley','fenris']},
 {id:'grimwald', name:'Grimwald', title:'Grave-Warden', role:'Guardian', hp:360, atk:22, def:26, spd:7, cost:45, look:'hammer',
  lore:'Keeper of the barrow gates for forty winters. He knows every name in the mounds, and they know his.',
  skills:['strike','boneward','barrowtoll']},
 {id:'ylva', name:'Ylva', title:'Raven Seer', role:'Omen-Caster', hp:220, atk:26, def:11, spd:15, cost:60, look:'raven',
  lore:'Two ravens follow her everywhere. Only one of them is alive.',
  skills:['peck','omen','hugin']},
 {id:'ragna', name:'Ragna', title:'Bloodsinger', role:'Skald', hp:250, atk:24, def:14, spd:13, cost:80, look:'horn',
  lore:'Her songs carried the slain to Valhalla. Lately, some of them have been singing back.',
  skills:['strike','dirge','ballad']},
 {id:'eirik', name:'Eirik', title:'the Drowned', role:'Draugr Thrall', hp:300, atk:32, def:15, spd:10, cost:100, look:'drowned',
  lore:'He went down with his longship and walked back out of the sea a year later. He is still wet.',
  skills:['claw','gravehunger','undertow']},
];

// ---------- PASSIVES (v1.4) ----------
const PASSIVES = {
 sigrun:{n:'Shieldbearer', d:'While she stands, the whole squad takes 10% less damage.'},
 bjorn:{n:'Bloodlust', d:'Below half life he hits 40% harder.'},
 aslaug:{n:'Hearth-Witch', d:'At the start of her turn she mends the most wounded ally for 5%.'},
 ulfhild:{n:'Hunter\'s Mark', d:'Deals 25% more damage to enemies below half life.'},
 grimwald:{n:'Old Bones', d:'The first blow that would kill him leaves him at 1 life instead. Once per fight.'},
 ylva:{n:'Second Sight', d:'Enemies miss her squad 10% of the time.'},
 ragna:{n:'Battle Hymn', d:'At the start of her turn the whole squad gains 8 Rage.'},
 eirik:{n:'Drowned Hunger', d:'Heals for 10% of all damage he deals.'},
};
// ---------- ENEMY TRICKS + ELITES (v1.4) ----------
const TRICKS = {
 draugr:{n:'Grave Rot', d:'poisons', k:'dot', v:.06, t:4},
 beast:{n:'Rend', d:'makes bleed', k:'dot', v:.07, t:3, mult:1.2},
 bird:{n:'Eye Peck', d:'blinds', k:'blind', mult:.8},
 wraith:{n:'Wail', d:'screams at everyone', aoe:.55},
 serpent:{n:'Venom Bite', d:'poisons', k:'dot', v:.07, t:3},
 dragon:{n:'Scorch', d:'burns everyone', aoe:.6},
 troll:{n:'Boulder', d:'smashes everyone', aoe:.5},
 rider:{n:'Ride Down', d:'tramples', k:'dot', v:.06, t:3, mult:1.15},
 cat:{n:'Pounce', d:'blinds', k:'blind', mult:1.1},
};
const AFFIXES = [
 {id:'armored', n:'Armored', d:'double defense'},
 {id:'frenzied', n:'Frenzied', d:'faster and hits 20% harder'},
 {id:'vampiric', n:'Vampiric', d:'heals from its hits'},
 {id:'hulking', n:'Hulking', d:'60% more life'},
];

// ---------- SKILLS ----------
// kind: basic | special | ult
const SKILLS = {
 strike:{name:'Strike', rune:'ᚦ', kind:'basic', desc:'A clean blow. 100% damage.'},
 hexbolt:{name:'Hex Bolt', rune:'ᛉ', kind:'basic', desc:'A curse flung like a stone. 100% damage.'},
 arrow:{name:'Arrow', rune:'ᛏ', kind:'basic', desc:'One true shot. 100% damage.'},
 peck:{name:'Raven Peck', rune:'ᚱ', kind:'basic', desc:'The dead raven goes for the eyes. 100% damage.'},
 claw:{name:'Drowned Claw', rune:'ᚾ', kind:'basic', desc:'Cold, wet, and sharp. 100% damage.'},
 shieldwall:{name:'Shield Wall', rune:'ᛟ', kind:'special', cd:3, desc:'Whole squad takes 40% less damage for 2 turns.'},
 frenzy:{name:'Blood Frenzy', rune:'ᛞ', kind:'special', cd:2, desc:'200% damage. Costs 8% of his own life.'},
 mend:{name:'Mend', rune:'ᛒ', kind:'special', cd:2, desc:'Heals the most wounded ally for 35% of their life.'},
 volley:{name:'Volley', rune:'ᛋ', kind:'special', cd:3, desc:'Hits every enemy for 70% damage.'},
 boneward:{name:'Bone Ward', rune:'ᛇ', kind:'special', cd:3, desc:'Taunts all enemies and gains 50% defense for 2 turns.'},
 omen:{name:'Ill Omen', rune:'ᚺ', kind:'special', cd:3, desc:'All enemies deal 30% less damage for 2 turns.'},
 dirge:{name:'War Dirge', rune:'ᚹ', kind:'special', cd:3, desc:'Squad deals 30% more damage for 2 turns.'},
 gravehunger:{name:'Grave Hunger', rune:'ᛜ', kind:'special', cd:2, desc:'150% damage and heals him for half of it.'},
 valkyrie:{name:'Valkyrie\'s Spear', rune:'ᛊ', kind:'ult', desc:'280% damage, then Shield Wall for the squad.'},
 redrage:{name:'Red Rage', rune:'ᛗ', kind:'ult', desc:'Four wild blows at random enemies, 110% each.'},
 norns:{name:'Norn\'s Weave', rune:'ᛚ', kind:'ult', desc:'Heals the whole squad for 40% and clears curses.'},
 fenris:{name:'Fenris Hail', rune:'ᚠ', kind:'ult', desc:'Hits every enemy for 170% damage.'},
 barrowtoll:{name:'Barrow Toll', rune:'ᛁ', kind:'ult', desc:'260% damage and heals him for 30% of his life.'},
 hugin:{name:'Hugin & Munin', rune:'ᚢ', kind:'ult', desc:'Hits every enemy for 120% and stuns them for a turn.'},
 ballad:{name:'Ballad of the Slain', rune:'ᛖ', kind:'ult', desc:'Raises a fallen ally at 50% life. If none fell, heals all 25%.'},
 undertow:{name:'Undertow', rune:'ᛝ', kind:'ult', desc:'One crushing blow for 340% damage.'},
};

// ---------- ENEMIES ----------
// shape: draugr | beast | bird | wraith | serpent | dragon
const REALMS = [
 {id:'barrow', name:'The Barrow Mounds', sub:'Where the first dead were buried wrong', sky:['#050307','#1c0a12','#0d0709'], moon:'#b3182a', eye:'#5ff0c0',
  foes:[{n:'Barrow Wight',shape:'draugr'},{n:'Corpse Crow',shape:'bird'},{n:'Mound Rat-King',shape:'beast'}],
  boss:{n:'The Barrow-King', t:'Draugr of the Ninth Mound', shape:'draugr', sig:'Grave Chill', sigDesc:'cold rolls over the whole squad'}},
 {id:'ironwood', name:'The Ironwood', sub:'Trees with bark like rusted mail', sky:['#030604','#0e1a12','#060a07'], moon:'#c9c2a0', eye:'#f0c040',
  foes:[{n:'Ironwood Wolf',shape:'beast'},{n:'Hag of the Wood',shape:'wraith'},{n:'Hanged Thing',shape:'draugr'}],
  boss:{n:'Garm', t:'Blood-Chested Hound of Hel', shape:'beast', sig:'Hel-Howl', sigDesc:'a howl that shreds the squad'}},
 {id:'helgate', name:'The Gate of Hel', sub:'Cold enough to stop a heart', sky:['#04050a','#0d1022','#06070c'], moon:'#8fa6c8', eye:'#d8e8ff',
  foes:[{n:'Hel\'s Thrall',shape:'draugr'},{n:'Wailing Shade',shape:'wraith'},{n:'Gate Raven',shape:'bird'}],
  boss:{n:'The Hel-Maiden', t:'Half Living, Half Corpse', shape:'wraith', sig:'Half-Death', sigDesc:'drains life from the whole squad'}},
 {id:'roots', name:'The Gnawed Roots', sub:'Beneath the World Tree, something chews', sky:['#060403','#1a0e08','#0a0604'], moon:'#d9792a', eye:'#ff6a3a',
  foes:[{n:'Rootworm',shape:'serpent'},{n:'Spawn of Nidhogg',shape:'dragon'},{n:'Barkless Dead',shape:'draugr'}],
  boss:{n:'Nidhogg', t:'Gnawer of Corpses', shape:'dragon', sig:'Corpse Breath', sigDesc:'rot-breath across the squad'}},
 {id:'drowned', name:'The Drowned Sea', sub:'Every sailor who never came home is here', sky:['#020507','#071820','#03080b'], moon:'#3fa8a0', eye:'#9ff0ff',
  foes:[{n:'Drowned Thrall',shape:'draugr'},{n:'Sea Hag',shape:'wraith'},{n:'Deep Eel',shape:'serpent'}],
  boss:{n:'Jormungandr', t:'The World Serpent', shape:'serpent', sig:'Coil of the World', sigDesc:'the sea itself crushes the squad'}},
];
const STAGES = 4; // 3 fights + boss

// ---------- v3.6 YULE: the Long Night event (open until Jan 1 2027, see yuleOpen() in ui.js) ----------
// Three legs of four fights, each ending in a boss, the same shape as a realm. Strength follows the realm she is in.
const YULE = {id:'yule', name:'The Long Night', sub:'Yule. The sun is gone and the Hunt is riding.', sky:['#02040a','#0a1626','#05080e'], moon:'#cfe8ff', eye:'#7fe0ff',
 legs:[
  {name:'The Yule Lads', sub:'Thirteen brothers come down from the mountain, one each night', k:.96,
   foes:[{n:'Door-Slammer',shape:'troll'},{n:'Sausage-Swiper',shape:'troll'},{n:'Frost Crow',shape:'bird'}],
   boss:{n:'Grýla', t:'Mother of the Yule Lads', shape:'troll', sig:'The Sack', sigDesc:'she drags the whole squad toward her sack'}},
  {name:'The Wild Hunt', sub:'Riders in the storm. Do not look up.', k:.98,
   foes:[{n:'Hunt-Rider',shape:'rider'},{n:'Storm Hound',shape:'beast'},{n:'Oskorei Shade',shape:'wraith'}],
   boss:{n:'The Hunt-Lord', t:'Leader of the Oskorei', shape:'rider', sig:'The Horn', sigDesc:'the Hunt answers his horn and rides over the squad'}},
  {name:'The Long Dark', sub:'Whoever got nothing new to wear for Yule, the Cat eats', k:1.03,
   foes:[{n:'Yule Kitten',shape:'cat'},{n:'Snow-Wight',shape:'wraith'},{n:'Ice Troll',shape:'troll'}],
   boss:{n:'The Yule Cat', t:'Jólakötturinn, taller than the houses', shape:'cat', sig:'Hunger of the Long Night', sigDesc:'it pounces on the whole squad'}},
 ]};
function yuleEncounter(leg, s, r){
 const L = YULE.legs[leg], mult = L.k, list = [];
 if (s === STAGES - 1){ list.push(makeFoe(r, s, L.boss, true, mult)); if (r >= 2) list.push(makeFoe(r, s, L.foes[0], false, .8 * mult)); }
 else { const n = s === 0 ? 2 : 3; for (let i = 0; i < n; i++) list.push(makeFoe(r, s, L.foes[(s + i) % L.foes.length], false, mult)); }
 sprinkleElites(list, r, .25);
 list.forEach(f => { f.yule = true; });
 return list;
}
// Embers for a won hunt: first clears pay more, replays a third, never nothing
function yuleEmbers(leg, s, first){ const base = s === STAGES - 1 ? 80 : 30 + 10 * leg; return first ? base : Math.max(5, Math.round(base / 3)); }

// ---------- v3.6.3 THE YULE TRADER: fixed, named gear and village decorations, bought with Embers ----------
// Gear is chosen, never rolled: Epic rarity, one fixed affix, tier set at purchase to the realm she is in.
const YULE_GEAR = [
 {id:'y_axe', slot:'weapon', kind:'axe', n:'Frost-Bitten Axe', aff:'crit', price:120, d:'An axe that never warms. Hits land harder and crit more often.'},
 {id:'y_spear', slot:'weapon', kind:'spear', n:'Hunt-Spear', aff:'spd', price:120, d:'Dropped by a rider of the Wild Hunt. Light and fast.'},
 {id:'y_furs', slot:'armor', kind:'furs', n:'Yule-Cat Furs', aff:'guard', price:120, d:'Black fur that blunts a blow. New clothes for Yule, so the Cat passes you by.'},
 {id:'y_hide', slot:'armor', kind:'bone', n:'Grýla\'s Hide', aff:'regen', price:120, d:'Troll-hide that knits itself shut. Heals a little each turn.'},
 {id:'y_ember', slot:'charm', kind:'stone', main:'regen', aff:'ult', n:'Ember of the Long Night', price:120, d:'A coal that burns blue. Mending, and harder Ultimates.'},
 {id:'y_horn', slot:'charm', kind:'totem', main:'rage', aff:'start', n:'Hunt-Horn', price:120, d:'Blow it and the blood rises. More rage, and fights start with some.'},
];
function makeYuleItem(def, tier){
 tier = Math.max(1, Math.min(6, tier | 0));
 const it = {id:'g' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36), slot:def.slot, kind:def.kind, tier, r:3, plus:0, fx:{}, yule:def.id};
 if (def.slot === 'weapon') it.fx.atk = +(0.05 + 0.04 * tier).toFixed(3);
 if (def.slot === 'armor'){ it.fx.hp = +(0.05 + 0.04 * tier).toFixed(3); it.fx.def = +(0.03 + 0.02 * tier).toFixed(3); }
 if (def.main){ it.main = def.main; it.fx[def.main] = GEAR_FX[def.main].v(tier); }
 it.fx[def.aff] = (it.fx[def.aff] || 0) + GEAR_FX[def.aff].v(tier) * .5; it.aff = [def.aff];
 it.name = def.n;
 return it;
}
// decorations: cosmetic only. In raids they are plain ground (raidItem gives them role 'plot', hp 0, not solid).
const DECOR = [
 {id:'d_log', n:'Yule Log Fire', fp:[1, 1], price:40, d:'A log that burns all through the Long Night.'},
 {id:'d_bough', n:'Evergreen Boughs', fp:[1, 1], price:40, d:'Green that does not die in the dark.'},
 {id:'d_lantern', n:'Rune Lantern', fp:[1, 1], price:50, d:'Cold blue light to keep the Hunt honest.'},
 {id:'d_wreath', n:'Bone and Candle Wreath', fp:[1, 1], price:60, d:'Old bones, new candles.'},
 {id:'d_goat', n:'Straw Yule Goat', fp:[2, 2], price:80, d:'Every village needs one. Somebody always tries to burn it.'},
 {id:'d_tree', n:'Sacred Evergreen', fp:[2, 2], price:100, d:'Hung with runes and little bones.'},
];

function realmFactor(r, s){ return Math.pow(1 + 0.9 * r, 1.45) * (1 + 0.13 * s); }

function makeFoe(r, s, def, boss, mult){
 const f = realmFactor(r, s) * (mult||1);
 const u = boss ? {hp:860*f, atk:31*f, def:10+7*r, spd:8} : {hp:235*f, atk:26*f, def:6+6*r, spd:6+Math.floor(rnd()*8)};
 return {uid:'e'+Math.random().toString(36).slice(2,8), side:'foe', name:def.n, title:def.t||'', shape:def.shape, boss:!!boss,
  sig:def.sig, sigDesc:def.sigDesc, realm:r,
  max:Math.round(u.hp), hp:Math.round(u.hp), atk:Math.round(u.atk), def:Math.round(u.def), spd:u.spd,
  rage:0, cds:{}, buffs:[], alive:true, turns:0, trick:boss ? null : (TRICKS[def.shape] || null), affix:null};
}
function makeElite(f, id){
 if (f.affix || f.boss) return f;
 const a = AFFIXES.find(x => x.id === id) || pick(AFFIXES);
 f.affix = a.id; f.name = a.n + ' ' + f.name;
 if (a.id === 'armored') f.def *= 2;
 if (a.id === 'frenzied'){ f.spd += 4; f.atk = Math.round(f.atk * 1.2); }
 if (a.id === 'vampiric') f.leech = .3;
 if (a.id === 'hulking'){ f.max = Math.round(f.max * 1.6); f.hp = f.max; }
 return f;
}
function sprinkleElites(list, r, chance){ list.forEach(f => { if (!f.boss && r >= 1 && rnd() < chance) makeElite(f); }); return list; }

function encounter(r, s){
 const R = REALMS[r];
 if (s === STAGES - 1){
  const list = [makeFoe(r, s, R.boss, true)];
  if (r >= 2) list.push(makeFoe(r, s, pick(R.foes), false, 0.8));
  return sprinkleElites(list, r, 0.3);
 }
 const n = s === 0 ? 2 : 3;
 const list = [];
 for (let i = 0; i < n; i++) list.push(makeFoe(r, s, R.foes[(s + i) % R.foes.length], false));
 return sprinkleElites(list, r, 0.25);
}

// ---------- RELICS (v1.2) ----------
// fx keys: hp, atk, def (multipliers, +0.25 = +25%), spd (flat), rage (gain mult), start (starting rage),
// regen (share of life healed each turn), guard (share of damage blocked), leech (share of damage healed), crit (added chance), ult (Ultimate power)
const RELICS = [
 {id:'crown', realm:0, n:'Barrow-King\'s Crown', g:'ᛟ', fx:{hp:.25, rage:-.15}, d:'+25% life. Rage builds 15% slower. It is very heavy.'},
 {id:'gravering', realm:0, n:'Grave-Cold Ring', g:'ᛁ', fx:{def:.30, spd:-1}, d:'+30% defense. -1 speed. Your hand goes numb.'},
 {id:'mounddust', realm:0, n:'Pouch of Mound Dust', g:'ᛞ', fx:{atk:.15}, d:'+15% attack. Smells like old pennies.'},
 {id:'fang', realm:1, n:'Garm\'s Fang', g:'ᚠ', fx:{atk:.30, hp:-.10}, d:'+30% attack. -10% life. It still wants to bite.'},
 {id:'barkcharm', realm:1, n:'Ironbark Charm', g:'ᛒ', fx:{def:.35, atk:-.08}, d:'+35% defense. -8% attack.'},
 {id:'wolfcloak', realm:1, n:'Wolf-Pelt Cloak', g:'ᚹ', fx:{spd:3}, d:'+3 speed. Acts sooner in every round.'},
 {id:'veil', realm:2, n:'Hel\'s Veil', g:'ᚺ', fx:{start:60}, d:'Starts every fight with 60% Rage.'},
 {id:'halfmask', realm:2, n:'Half-Face Mask', g:'ᛗ', fx:{regen:.05}, d:'Heals 5% of life at the start of each turn.'},
 {id:'locket', realm:2, n:'Pale Bride\'s Locket', g:'ᛚ', fx:{hp:.40, atk:-.18}, d:'+40% life. -18% attack. Something inside it whispers.'},
 {id:'scale', realm:3, n:'Scale of Nidhogg', g:'ᛇ', fx:{guard:.15}, d:'Blocks 15% of all damage taken.'},
 {id:'rotroot', realm:3, n:'Rot-Root Talisman', g:'ᛜ', fx:{leech:.15}, d:'Heals for 15% of all damage dealt.'},
 {id:'ashhorn', realm:3, n:'Ash-Bone Horn', g:'ᛊ', fx:{rage:.30, def:-.10}, d:'Rage builds 30% faster. -10% defense.'},
 {id:'serpenteye', realm:4, n:'Serpent\'s Eye', g:'ᛉ', fx:{crit:.15}, d:'+15% chance to land a critical hit.'},
 {id:'anchor', realm:4, n:'Drowned Anchor', g:'ᚾ', fx:{hp:.50, spd:-3}, d:'+50% life. -3 speed.'},
 {id:'coilring', realm:4, n:'World-Coil Ring', g:'ᛝ', fx:{ult:.40}, d:'Ultimates are 40% stronger, heals included.'},
];
function relicFx(rid){ const r = RELICS.find(x => x.id === rid); return r ? r.fx : {}; }

// ---------- GEAR (v2.0) ----------
// Three slots per warrior. Weapons add attack, armor adds life and defense, charms carry a special power.
// Every effect uses the same keys as relics, so gear and relics stack through one fx object.
const RARITY = [
 {id:'common', n:'Common', col:'#c9b38f', m:1, aff:0},
 {id:'fine', n:'Fine', col:'#9fd8a0', m:1.2, aff:0},
 {id:'rare', n:'Rare', col:'#7ab8ff', m:1.45, aff:1},
 {id:'epic', n:'Epic', col:'#c890ff', m:1.75, aff:1},
 {id:'legend', n:'Legendary', col:'#f0a040', m:2.1, aff:2},
];
const GEAR_KINDS = {
 weapon:[{k:'axe', n:'Axe'}, {k:'sword', n:'Sword'}, {k:'spear', n:'Spear'}, {k:'hammer', n:'Hammer'}, {k:'seax', n:'Seax'}, {k:'staff', n:'Rune Staff'}],
 armor:[{k:'mail', n:'Mail'}, {k:'furs', n:'Wolf Furs'}, {k:'lamellar', n:'Lamellar'}, {k:'bone', n:'Bone Plate'}, {k:'shield', n:'Round Shield'}],
 charm:[{k:'amulet', n:'Amulet'}, {k:'ring', n:'Ring'}, {k:'totem', n:'Totem'}, {k:'stone', n:'Rune-Stone'}, {k:'scroll', n:'Spell-Bone'}],
};
const GEAR_TIER = ['', 'Iron', 'Steel', 'Grave-Iron', 'Hel-Forged', 'Rootsteel', 'Drowned Gold'];
// charm powers and secondary affixes, value at tier t before rarity
const GEAR_FX = {
 crit:{n:'Bloodmark', d:v => '+' + Math.round(v * 100) + '% crit chance', v:t => 0.03 + 0.012 * t},
 rage:{n:'Fury', d:v => '+' + Math.round(v * 100) + '% rage gain', v:t => 0.06 + 0.025 * t},
 spd:{n:'Swiftness', d:v => '+' + v + ' speed', v:t => 1 + Math.floor(t / 2), int:true},
 leech:{n:'Thirst', d:v => 'heals ' + Math.round(v * 100) + '% of damage dealt', v:t => 0.03 + 0.012 * t},
 start:{n:'Battle-Fire', d:v => 'starts fights with ' + Math.round(v) + '% rage', v:t => 10 + 5 * t, int:true},
 regen:{n:'Mending', d:v => 'heals ' + (v * 100).toFixed(1) + '% life each turn', v:t => 0.008 + 0.005 * t},
 ult:{n:'Thunder', d:v => '+' + Math.round(v * 100) + '% Ultimate damage', v:t => 0.06 + 0.03 * t},
 guard:{n:'Ward', d:v => '+' + Math.round(v * 100) + '% damage blocked', v:t => 0.03 + 0.012 * t},
};
const FX_CAP = {atk:0.9, hp:0.9, def:0.9, crit:0.4, rage:0.8, spd:6, leech:0.35, start:80, regen:0.06, ult:1, guard:0.35};
function rollRarity(rng, bias){ const r = rng() * 100, b = bias || 0; return r < 1.5 + 0.3 * b ? 4 : r < 6 + b ? 3 : r < 20 + 3 * b ? 2 : r < 50 + 3 * b ? 1 : 0; } // legendary 1.5%, a little more per bias point
function makeItem(slot, tier, rng, bias, forceR){
 rng = rng || Math.random; tier = Math.max(1, Math.min(6, tier | 0));
 const kinds = GEAR_KINDS[slot], kind = kinds[Math.floor(rng() * kinds.length)], r = forceR != null ? forceR : rollRarity(rng, bias);
 const it = {id:'g' + Date.now().toString(36) + Math.floor(rng() * 1e6).toString(36), slot, kind:kind.k, tier, r, plus:0, fx:{}};
 if (slot === 'weapon') it.fx.atk = +(0.05 + 0.04 * tier).toFixed(3);
 if (slot === 'armor'){ it.fx.hp = +(0.05 + 0.04 * tier).toFixed(3); it.fx.def = +(0.03 + 0.02 * tier).toFixed(3); }
 const keys = Object.keys(GEAR_FX), pick = () => keys[Math.floor(rng() * keys.length)];
 if (slot === 'charm'){ const k = pick(); it.main = k; it.fx[k] = GEAR_FX[k].v(tier); }
 for (let a = 0; a < RARITY[r].aff; a++){ let k = pick(), g = 0; while ((it.fx[k] != null) && g++ < 10) k = pick(); it.fx[k] = (it.fx[k] || 0) + GEAR_FX[k].v(tier) * 0.5; it.aff = (it.aff || []).concat(k); }
 it.name = itemName(it, kind);
 return it;
}
function itemName(it, kind){
 if (it.yule){ const y = YULE_GEAR.find(g => g.id === it.yule); if (y) return y.n; }
 kind = kind || GEAR_KINDS[it.slot].find(k => k.k === it.kind) || {n:'Relic'};
 const suf = it.main ? ' of ' + GEAR_FX[it.main].n : it.aff && it.aff.length ? ' of ' + GEAR_FX[it.aff[0]].n : '';
 return (it.slot === 'charm' ? '' : GEAR_TIER[it.tier] + ' ') + kind.n + suf;
}
// final effect of one item, after rarity and upgrades
function itemFx(it){ if (!it || !it.fx) return {}; const m = RARITY[it.r || 0].m * (1 + 0.08 * (it.plus || 0)), o = {}; for (const k in it.fx){ const v = it.fx[k] * m; o[k] = GEAR_FX[k] && GEAR_FX[k].int ? Math.round(v) : +v.toFixed(4); } return o; }
function gearFx(items){ const o = {}; (items || []).forEach(it => { const f = itemFx(it); for (const k in f) o[k] = (o[k] || 0) + f[k]; }); for (const k in o) if (FX_CAP[k] != null) o[k] = Math.min(FX_CAP[k], o[k]); return o; }
function sumFx(a, b){ const o = Object.assign({}, a || {}); for (const k in (b || {})) o[k] = (o[k] || 0) + b[k]; return o; }
function craftCost(slot, tier){ return slot === 'charm' ? {silver:Math.round(150 * Math.pow(tier, 1.7)), runes:3 + 3 * tier} : {silver:Math.round(220 * Math.pow(tier, 1.8)), iron:Math.round(30 * Math.pow(tier, 1.7))}; }
function upgradeCost(it){ const p = (it.plus || 0) + 1, t = it.tier; return it.slot === 'charm' ? {silver:Math.round(80 * t * Math.pow(p, 1.5)), runes:Math.ceil(t * p / 2)} : {silver:Math.round(90 * t * Math.pow(p, 1.6)), iron:Math.round(10 * t * Math.pow(p, 1.4))}; }
function sellValue(it){ return Math.round(60 * Math.pow(it.tier, 1.6) * RARITY[it.r || 0].m * (1 + 0.2 * (it.plus || 0))); }
const MAX_PLUS = 10, KIT_MAX = 5;
function kitCost(l){ return {silver:Math.round(400 * Math.pow(l + 1, 2)), iron:Math.round(60 * Math.pow(l + 1, 1.8))}; }

// ---------- PLAYER STATS ----------
function levelMult(l){ return 1 + 0.12 * (l - 1); }
function makeHero(id, level, village, relic, gfx){
 const d = WARRIORS.find(w => w.id === id);
 const lm = levelMult(level);
 const v = village || {};
 const fx = sumFx(relicFx(relic), gfx);
 const hp = Math.round(d.hp * lm * (1 + 0.05 * (v.mead||0)) * (1 + (fx.hp||0)));
 const h = {uid:'h_'+id, id, side:'hero', name:d.name, title:d.title, role:d.role, look:d.look, skills:d.skills.slice(),
  max:hp, hp, atk:Math.round(d.atk * lm * (1 + 0.08 * (v.forge||0)) * (1 + (fx.atk||0))), def:Math.round(d.def * (1 + 0.06 * (level - 1)) * (1 + (fx.def||0))), spd:Math.max(1, d.spd + (fx.spd||0)),
  rage:Math.min(100, fx.start||0), cds:{}, buffs:[], alive:true, level, rageMult:Math.max(.3, 1 + 0.1 * (v.altar||0) + (fx.rage||0)), turns:0,
  ultPow:(1 + 0.1 * (v.altar||0)) * (1 + (fx.ult||0)), regen:fx.regen||0, guard:fx.guard||0, leech:fx.leech||0, crit:fx.crit||0, relic:relic||null, passive:id, oldBones:id === 'grimwald'};
 if (id === 'eirik') h.leech = (h.leech || 0) + 0.1;
 return h;
}
function power(id, level, village, relic, gfx){ const h = makeHero(id, level, village, relic, gfx); return Math.round(h.max/4 + h.atk*3 + h.def*2); }
function levelCost(l){ return Math.round(25 * Math.pow(l, 1.5)); }
function levelCap(barracks){ return 5 + 5 * (barracks||0); }
// v1.5 village: the Jarl's Hall caps every other building's level
const BUILDINGS = [
 {id:'hall', grp:'core', name:'Jarl\'s Hall', rune:'ᛟ', f:1.6, desc:'The heart of the village. Every other building can only grow as high as the Hall.'},
 {id:'mead', grp:'make', name:'Mead Hall', rune:'ᛗ', f:1, desc:'Silver while you are away, more life for everyone, better rest in raids.'},
 {id:'mine', grp:'make', name:'Iron Mine', rune:'ᛁ', f:1, desc:'Digs iron while you are away.'},
 {id:'lookout', grp:'make', name:'Lookout', rune:'ᛚ', f:1.1, desc:'Scouts find bone runes while you are away. Defenders act sooner.'},
 {id:'forge', grp:'war', name:'The Forge', rune:'ᛏ', f:1, desc:'Every warrior and troop hits harder.'},
 {id:'altar', grp:'war', name:'Rune Altar', rune:'ᛉ', f:1, desc:'Rage builds faster and Ultimates hit harder.'},
 {id:'barracks', grp:'war', name:'Barracks', rune:'ᛞ', f:1, desc:'Raises the warrior level cap, unlocks and toughens troops.'},
 {id:'camp', grp:'war', name:'War Camp', rune:'ᚦ', f:.8, desc:'Room for more troops.'},
 {id:'infirmary', grp:'war', name:'Infirmary', rune:'ᛒ', f:.8, desc:'Saves some of the troops you lose in battle.'},
 {id:'wall', grp:'def', name:'Palisade', rune:'ᛜ', f:.9, desc:'Defenders take less damage when the village is attacked.'},
 {id:'tower', grp:'def', name:'Archer Tower', rune:'ᛊ', f:1, desc:'Shoots attackers every round of a defense.'},
 {id:'pits', grp:'def', name:'Spike Pits', rune:'ᚾ', f:.7, desc:'Every attacker is wounded before the fight starts.'},
];
// v3.0 base layout: footprints in tiles (default 3x3), what each Hall level unlocks, and the starter village
const FP = {hall:[4, 4], tower:[2, 2], pits:[2, 2], wall:[1, 1]};
const BDEFS = {}; BUILDINGS.forEach(b => { BDEFS[b.id] = {fp:FP[b.id] || [3, 3]}; });
DECOR.forEach(d => { BDEFS[d.id] = {fp:d.fp}; });  // v3.6.3 decorations
const UNLOCKS = {tower:[1, 1, 2, 2, 3], pits:[1, 1, 2, 2, 3], wall:[80, 92, 104, 116, 128]}; // index = Hall level - 1
function unlocked(k, hall){ const t = UNLOCKS[k]; return t ? t[Math.max(1, Math.min(5, hall || 1)) - 1] : 1; }
const STARTER = {ring:[4, 4, 23, 23], gate:[[13, 23], [14, 23]], items:[
 {k:'hall', x:12, y:12}, {k:'lookout', x:13, y:7}, {k:'mead', x:8, y:8}, {k:'forge', x:18, y:8},
 {k:'barracks', x:7, y:13}, {k:'altar', x:19, y:13}, {k:'infirmary', x:8, y:18}, {k:'camp', x:13, y:18}, {k:'mine', x:18, y:18},
 {k:'tower', x:5, y:5}, {k:'pits', x:21, y:5}]};
const VMAX = 5;
function bmax(id, vil){ return id === 'hall' ? VMAX : Math.min(VMAX, (vil && vil.hall) || 1); }
function buildCost(l, id){ const b = BUILDINGS.find(x => x.id === id), f = b ? b.f : 1; return {silver:Math.round(140 * f * Math.pow(l + 1, 2.1)), iron:Math.round(25 * f * Math.pow(l + 1, 2))}; }
function idleRate(mead){ return 25 + 35 * (mead||0); } // silver per hour
function mineRate(l){ return l ? 6 + 9 * l : 0; } // iron per hour
function runeRate(l){ return l ? 0.25 * l : 0; } // bone runes per hour
function campCap(l){ return 6 + 6 * (l||0); }
// ---------- TROOPS (v1.5) ----------
const TROOPS = [
 {id:'spear', n:'Spearmen', needs:0, hp:46, atk:4.2, spd:7, skill:'strike', cost:{silver:35, iron:3}, d:'Sturdy. Soaks hits for your squad.'},
 {id:'bow', n:'Bowmen', needs:1, hp:30, atk:5.8, spd:9, skill:'arrow', cost:{silver:45, iron:5}, d:'Fragile, but they hit from range.'},
 {id:'berserk', n:'Berserk Band', needs:3, hp:36, atk:7.6, spd:12, skill:'strike', cost:{silver:75, iron:10}, d:'Fast and brutal. They do not last long.'},
];
function bandStats(type, n, vil, kit){
 const t = TROOPS.find(x => x.id === type), v = vil || {}, br = (1 + 0.15 * (v.barracks||0)) * (1 + 0.1 * Math.min(KIT_MAX, kit || 0));
 const unitHp = Math.round(t.hp * br * (1 + 0.05 * (v.mead||0)));
 return {unitHp, hp:unitHp * n, atk:Math.round(t.atk * br * (1 + 0.08 * (v.forge||0)) * Math.pow(n, 0.7)), def:8 + 3 * (v.barracks||0), spd:t.spd};
}
function makeBand(type, n, vil, side, kit){
 const t = TROOPS.find(x => x.id === type); if (!t || n < 1) return null;
 const st = bandStats(type, n, vil, kit);
 return {uid:'b_' + (side || 'hero') + '_' + type, id:'band_' + type, side:side || 'hero', troop:true, band:type, n, unitHp:st.unitHp, name:t.n + ' x' + n, title:'Troops', look:'band', skills:[t.skill],
  max:st.hp, hp:st.hp, atk:st.atk, def:st.def, spd:st.spd, rage:0, cds:{}, buffs:[], alive:true, level:0, rageMult:1, ultPow:1, turns:0};
}
function survivors(b){ return b.alive ? Math.max(0, Math.min(b.n, Math.ceil(b.hp / b.unitHp))) : 0; }
const IDLE_CAP_H = 10;


// ---------- v3.3 RAID RECIPE: turns the village, squad and horde into numbers the base engine fights with ----------
// Everything the fight needs goes into the recipe, so a saved report replays the same after the game changes.
const RAID_SHAPE = {
 draugr:{speed:.85, range:.7, prefer:'any', wallMult:2.2, hpMul:1}, beast:{speed:1.5, range:.7, prefer:'any', wallMult:1, hpMul:.85},
 bird:{speed:1.3, range:.7, prefer:'def', fly:true, wallMult:1, hpMul:.6}, wraith:{speed:1, range:2.4, prefer:'def', wallMult:1, hpMul:.85},
 serpent:{speed:.75, range:.8, prefer:'any', wallMult:1.5, hpMul:1.3}, dragon:{speed:.9, range:2.6, prefer:'any', wallMult:1, hpMul:1.2, splash:1.6},
 troll:{speed:.7, range:.8, prefer:'any', wallMult:2.6, hpMul:1.4}, rider:{speed:1.7, range:.8, prefer:'def', wallMult:1, hpMul:.9}, cat:{speed:1.4, range:.8, prefer:'any', wallMult:1.2, hpMul:1.1}};  // v3.6.2 Wild Hunt shapes: knob values only, no new sim rules
const RAID_TUNE = {pack:3, foeHp:1, foeAtk:1, heroAtk:2.6, heroHp:1.5, bldHp:1, towerDmg:1};
const RANGED_LOOK = {bow:1, witch:1, raven:1, horn:1};
// kb scales building life to the horde's hitting power, kh scales tower and trap damage to the horde's life,
// so a raid feels the same at every realm and the village's own levels decide how well it holds
function raidItem(it, vil, kb, kh){
 kb = kb || 1; kh = kh || 1;
 const f = BDEFS[it.k] ? BDEFS[it.k].fp : [1, 1], lv = vil[it.k] || 0, o = {key:it.key, k:it.k, x:it.x, y:it.y, fw:f[0], fh:f[1]};
 if (!lv) return Object.assign(o, {role:'plot', hp:0});
 if (it.k === 'hall') return Object.assign(o, {role:'core', hp:Math.round((1400 + 500 * lv) * kb)});
 if (it.k === 'wall') return Object.assign(o, {role:'wall', hp:Math.round((160 + 110 * lv) * kb)});
 if (it.k === 'tower') return Object.assign(o, {role:'tower', hp:Math.round((500 + 200 * lv) * kb), range:Math.round((4.6 + .3 * lv + .15 * (vil.lookout || 0)) * 100) / 100, dmg:Math.round((16 + 11 * lv) * kh), rate:1});
 if (it.k === 'pits') return Object.assign(o, {role:'trap', hp:0, dmg:Math.round((30 + 12 * lv) * kh)});
 return Object.assign(o, {role:'bld', hp:Math.round((450 + 170 * lv) * kb)});
}
// heroes: makeHero() objects; band: makeBand() or null; foes: makeFoe() list
function raidRecipe(o){
 const vil = o.vil, spd = 1.5 + .1 * (vil.lookout || 0), T = o.tune || RAID_TUNE;
 const n = o.foes.length || 1, atkAvg = o.foes.reduce((a, f) => a + f.atk, 0) / n, hpAvg = o.foes.reduce((a, f) => a + f.max, 0) / n;
 const pack = o.pack || T.pack, kb = atkAvg / 30 * T.bldHp, kh = hpAvg / pack / 90 * T.towerDmg; // kh: per raider life, so a trap or arrow hurts the same share at every realm
 const items = o.layout.items.map((it, i) => raidItem(Object.assign({key:i}, it), vil, kb, kh));
 const attackers = [];
 o.foes.forEach(f => { const S = RAID_SHAPE[f.shape] || RAID_SHAPE.draugr, n = o.pack || T.pack;
  for (let i = 0; i < n; i++) attackers.push({look:'r_' + (RAID_SHAPE[f.shape] ? f.shape : 'draugr'), hp:Math.round(f.max * S.hpMul * T.foeHp / n * (f.affix === 'armored' ? 1.3 : 1)), atk:Math.round(f.atk * T.foeAtk * (f.affix === 'frenzied' ? 1.2 : 1)), def:f.def,
   speed:S.speed * (f.affix === 'frenzied' ? 1.2 : 1), range:S.range, fly:!!S.fly, prefer:S.prefer, wallMult:S.wallMult, splash:S.splash || 0, elite:!!f.affix}); });
 const defenders = o.heroes.map(h => ({look:'h_' + h.look, id:h.id, hero:true, hp:Math.round(h.max * T.heroHp), atk:Math.round(h.atk * T.heroAtk), def:h.def, speed:spd, range:RANGED_LOOK[h.look] ? 2.6 : .9}));
 if (o.band && o.band.n > 0){ const k = Math.min(8, o.band.n);
  for (let i = 0; i < k; i++) defenders.push({look:'t_' + o.band.band, band:o.band.band, hp:Math.round(o.band.hp / k), atk:Math.round(o.band.atk / k * 1.4), def:o.band.def, speed:spd + .1, range:o.band.band === 'bow' ? 2.6 : .9}); }
 return {v:1, simVer:1, seed:o.seed >>> 0, vil:Object.assign({}, vil), items, attackers, defenders, guard:Math.round(.06 * (vil.wall || 0) * 100) / 100, unitHp:o.band ? o.band.unitHp : 0, bandN:o.band ? o.band.n : 0};
}
// v3.5 ARENA ON THE MAP: a friend's squad and Skirmish band raid your real layout, your squad and Garrison defend it.
// Attackers wear 'x_' looks (dark cloaks) so the two sides read apart on the map. kb and kh scale buildings and towers
// to the attackers the way raidRecipe scales them to the dead, so an Arena raid feels like a night raid at any level.
const ARENA_TUNE = {attHp:2.4, attAtk:3.4, defHp:1.5, defAtk:2.6, bldHp:.7, towerDmg:1, hallK:[.8, .97, 1.03, 1.17, 1.25]};  // hallK: attackers' strength per defender Hall level, so bigger forts stay raidable (arenasweep.js)
function arenaUnits(heroes, band, T, side){
 const hp = side === 'a' ? T.attHp : T.defHp, at = side === 'a' ? T.attAtk : T.defAtk, pre = side === 'a' ? 'x_' : '';
 const u = heroes.map(h => ({look:pre + 'h_' + h.look, id:h.id, hero:true, hp:Math.round(h.max * hp), atk:Math.round(h.atk * at), def:h.def, speed:1.5, range:RANGED_LOOK[h.look] ? 2.6 : .9}));
 if (band && band.n > 0){ const k = Math.min(8, band.n);
  for (let i = 0; i < k; i++) u.push({look:pre + 't_' + band.band, band:band.band, hp:Math.round(band.hp / k), atk:Math.round(band.atk / k * 1.4), def:band.def, speed:1.6, range:band.band === 'bow' ? 2.6 : .9}); }
 if (side === 'a') u.forEach(x => { x.fly = false; x.prefer = 'any'; x.wallMult = x.look.indexOf('berserk') >= 0 || x.look.indexOf('axe') >= 0 || x.look.indexOf('hammer') >= 0 ? 2.2 : 1.4; x.splash = 0; });
 return u; }
// o: {vil (the defender's levels), layout, attHeroes, attBand, defHeroes, defBand, seed, tune}
function arenaRecipe(o){
 const T0 = Object.assign({}, ARENA_TUNE, o.tune || {}), vil = o.vil, n = o.attHeroes.length || 1, K = T0.hallK[Math.max(1, Math.min(5, vil.hall || 1)) - 1] || 1;
 const T = Object.assign({}, T0, {attHp:T0.attHp * K, attAtk:T0.attAtk * K});
 const atkAvg = o.attHeroes.reduce((a, h) => a + h.atk, 0) / n, hpAvg = o.attHeroes.reduce((a, h) => a + h.max, 0) / n;
 const kb = atkAvg / 30 * T.bldHp, kh = hpAvg / 90 * T.towerDmg;
 const items = o.layout.items.map((it, i) => raidItem(Object.assign({key:i}, it), vil, kb, kh));
 const attackers = arenaUnits(o.attHeroes, o.attBand, T, 'a'), defenders = arenaUnits(o.defHeroes, o.defBand, T, 'd');
 const spd = 1.5 + .1 * (vil.lookout || 0); defenders.forEach(d => d.speed = d.band ? spd + .1 : spd);
 return {v:1, simVer:1, kind:'arena', seed:o.seed >>> 0, kb, kh, vil:Object.assign({}, vil), items, attackers, defenders, guard:Math.round(.06 * (vil.wall || 0) * 100) / 100,
  unitHp:o.defBand ? o.defBand.unitHp : 0, bandN:o.defBand ? o.defBand.n : 0, attUnitHp:o.attBand ? o.attBand.unitHp : 0, attBandN:o.attBand ? o.attBand.n : 0};
}
// ---------- BATTLE ----------
function hasBuff(u, k){ return u.buffs.some(b => b.k === k); }
function buffVal(u, k){ return u.buffs.filter(b => b.k === k).reduce((a, b) => a + b.v, 0); }
function addBuff(u, k, v, t){ u.buffs = u.buffs.filter(b => b.k !== k); u.buffs.push({k, v, t}); }

class Battle {
 constructor(heroes, foes, opts){
  this.heroes = heroes; this.foes = foes; this.queue = []; this.round = 0; this.log = [];
  this.noTricks = !!(opts && opts.noTricks);
  this.fort = (opts && opts.fort) || null; // {side, tower, wall, pits, lookout}
  this.pvp = (opts && opts.pvp) || 0; this.roundLimit = (opts && opts.roundLimit) || 0; this.timeUp = false; this.dealt = 0; this.roundEv = [];
  if (this.fort && this.fort.lookout) this.side(this.fort.side).forEach(u => { if (!u._lk){ u._lk = 1; u.spd += 2 * this.fort.lookout; } });
 }
 side(s){ return s === 'hero' ? this.heroes : this.foes; }
 sideHas(s, id){ return this.side(s).some(h => h.id === id && h.alive); }
 hasHero(id){ return this.sideHas('hero', id); }
 enemiesOf(u){ return this.alive(u.side === 'hero' ? 'foe' : 'hero'); }
 alliesOf(u){ return this.alive(u.side); }
 // direct structure damage (tower arrows, spike pits)
 hurt(tgt, amt, ev, struct){
  if (!tgt.alive) return 0; const d = Math.max(1, Math.round(amt)); tgt.hp -= d;
  ev.push({t:'dmg', src:struct, tgt:tgt.uid, amt:d, crit:false, struct});
  if (tgt.hp <= 0){ if (tgt.oldBones){ tgt.hp = 1; tgt.oldBones = false; ev.push({t:'endure', u:tgt.uid}); } else { tgt.hp = 0; tgt.alive = false; tgt.buffs = []; ev.push({t:'die', u:tgt.uid}); } }
  return d;
 }
 fortRound(){
  const ev = [], F = this.fort; if (!F) return ev;
  const atk = () => this.alive(F.side === 'hero' ? 'foe' : 'hero');
  if (this.round === 1 && F.pits) atk().forEach(t => this.hurt(t, t.max * 0.05 * F.pits, ev, 'pits'));
  if (F.tower){ const shots = 1 + Math.floor(F.tower / 2); for (let i = 0; i < shots; i++){ const al = atk(); if (!al.length) break; const t = pick(al); this.hurt(t, t.max * (0.04 + 0.015 * F.tower), ev, 'tower'); } }
  return ev;
 }
 takeRoundEvents(){ const e = this.roundEv; this.roundEv = []; return e; }
 all(){ return this.heroes.concat(this.foes); }
 alive(side){ return (side === 'hero' ? this.heroes : this.foes).filter(u => u.alive); }
 result(){ if (!this.alive('foe').length) return 'win'; if (!this.alive('hero').length) return 'lose'; if (this.timeUp) return 'time'; return null; }
 next(){
  for (let guard = 0; guard < 50; guard++){
   if (!this.queue.length){
    if (this.roundLimit && this.round >= this.roundLimit){ this.timeUp = true; return null; }
    this.round++;
    this.roundEv = this.roundEv.concat(this.fortRound());
    if (this.result()) return null;
    this.queue = this.all().filter(u => u.alive).sort((a, b) => (b.spd + rnd()) - (a.spd + rnd()));
   }
   const u = this.queue.shift();
   if (!u.alive) continue;
   return u;
  }
  return null;
 }
 // returns events; true if unit is stunned and loses turn
 startTurn(u){
  const ev = [];
  u.turns++;
  for (const k in u.cds) if (u.cds[k] > 0) u.cds[k]--;
  const stunned = hasBuff(u, 'stun');
  const dot = u.buffs.find(b => b.k === 'dot');
  if (dot && u.alive){ const d = Math.max(1, Math.round(u.max * dot.v)); u.hp -= d; ev.push({t:'dot', u:u.uid, amt:d}); if (u.hp <= 0){ if (u.oldBones){ u.hp = 1; u.oldBones = false; ev.push({t:'endure', u:u.uid}); } else { u.hp = 0; u.alive = false; u.buffs = []; ev.push({t:'die', u:u.uid}); return {ev, stunned:true}; } } }
  if (u.alive && u.passive === 'aslaug'){ const al = this.alliesOf(u); const lo = al.slice().sort((a, b) => a.hp / a.max - b.hp / b.max)[0]; if (lo && lo.hp < lo.max) this.heal(u, lo, lo.max * 0.05, ev); }
  if (u.alive && u.passive === 'ragna'){ this.alliesOf(u).forEach(a => { a.rage = Math.min(100, a.rage + 8); }); ev.push({t:'hymn', u:u.uid}); }
  if (u.regen && u.alive && u.hp < u.max){ const h = Math.round(Math.min(u.max * u.regen, u.max - u.hp)); u.hp += h; ev.push({t:'heal', src:u.uid, tgt:u.uid, amt:h}); }
  u.buffs.forEach(b => b.t--);
  u.buffs = u.buffs.filter(b => b.t > 0);
  if (stunned) ev.push({t:'stunned', u:u.uid});
  return {ev, stunned};
 }
 dmg(src, tgt, mult, ev, opts){
  if (!tgt.alive) return 0;
  if (this.readNext && tgt.mindReader && src.side !== tgt.side){ this.readNext = false; ev.push({t:'miss', src:src.uid, tgt:tgt.uid, read:true}); return 0; } // the Hel-Maiden saw this move coming
  if ((hasBuff(src, 'blind') && rnd() < 0.5) || (src.side !== tgt.side && this.sideHas(tgt.side, 'ylva') && rnd() < 0.1)){ ev.push({t:'miss', src:src.uid, tgt:tgt.uid}); return 0; }
  let atk = src.atk * (1 + buffVal(src, 'atkUp') - buffVal(src, 'atkDown'));
  if (src.troop) atk *= Math.max(0.15, Math.pow(survivors(src) / src.n, 0.7));
  if (hasBuff(src, 'enrage')) atk *= 1.3;
  if (src.passive === 'bjorn' && src.hp < src.max * 0.5) atk *= 1.4;
  if (src.passive === 'ulfhild' && tgt.hp < tgt.max * 0.5) atk *= 1.25;
  let def = tgt.def * (1 + buffVal(tgt, 'defUp'));
  let d = atk * mult * (0.9 + rnd() * 0.2) * 100 / (100 + def);
  if (this.pvp) d *= this.pvp;
  const crit = rnd() < 0.1 + (src.crit || 0); if (crit) d *= 1.5;
  if (tgt.guard) d *= 1 - tgt.guard;
  if (hasBuff(tgt, 'shield')) d *= 1 - buffVal(tgt, 'shield');
  if (this.sideHas(tgt.side, 'sigrun')) d *= 0.9;
  if (this.fort && this.fort.wall && tgt.side === this.fort.side) d *= 1 - 0.06 * this.fort.wall;
  d = Math.max(1, Math.round(d));
  const landed = Math.min(d, tgt.hp);
  if (src.side === 'hero') this.dealt += landed;
  tgt.hp -= d;
  tgt.rage = Math.min(100, tgt.rage + 8 * (tgt.rageMult || 1));
  ev.push({t:'dmg', src:src.uid, tgt:tgt.uid, amt:d, crit, big:!!(opts&&opts.big)});
  if (src.leech && src.alive && src.hp < src.max){ const h = Math.round(Math.min(landed * src.leech, src.max - src.hp)); if (h > 0){ src.hp += h; ev.push({t:'heal', src:src.uid, tgt:src.uid, amt:h}); } }
  if (tgt.hp <= 0){
   if (tgt.oldBones){ tgt.hp = 1; tgt.oldBones = false; ev.push({t:'endure', u:tgt.uid}); }
   else { tgt.hp = 0; tgt.alive = false; tgt.buffs = []; ev.push({t:'die', u:tgt.uid}); }
  }
  return d;
 }
 heal(src, tgt, amt, ev){
  if (!tgt.alive) return;
  amt = Math.round(Math.min(amt, tgt.max - tgt.hp)); if (amt <= 0) return; tgt.hp += amt;
  ev.push({t:'heal', src:src.uid, tgt:tgt.uid, amt});
 }
 foeTarget(foe){
  const al = this.enemiesOf(foe);
  const t = al.filter(h => hasBuff(h, 'taunt'));
  return t.length ? t[0] : pick(al);
 }
 canUse(u, sid){
  const s = SKILLS[sid]; if (!s) return false;
  if (s.kind === 'ult') return u.rage >= 100;
  if (s.kind === 'special') return !(u.cds[sid] > 0);
  return true;
 }
 // hero acts. target = foe uid (optional)
 use(u, sid, tuid){
  const ev = [], s = SKILLS[sid];
  const foes = this.enemiesOf(u), allies = this.alliesOf(u);
  if (!foes.length) return ev;
  let tgt = foes.find(f => f.uid === tuid) || foes[0];
  ev.push({t:'act', u:u.uid, sid, name:s.name, kind:s.kind});
  const gain = (s.kind === 'basic' ? 25 : s.kind === 'special' ? 15 : 0) * (u.rageMult || 1);
  switch (sid){
   case 'strike': case 'hexbolt': case 'arrow': case 'peck': case 'claw': this.dmg(u, tgt, 1, ev); break;
   case 'shieldwall': allies.forEach(a => addBuff(a, 'shield', 0.4, 3)); ev.push({t:'buff', by:u.side, side:'hero', k:'shield'}); break;
   case 'frenzy': { const cost = Math.round(u.max * 0.08); u.hp = Math.max(1, u.hp - cost); ev.push({t:'self', u:u.uid, amt:cost}); this.dmg(u, tgt, 2, ev); break; }
   case 'mend': { const lo = allies.slice().sort((a, b) => a.hp / a.max - b.hp / b.max)[0]; this.heal(u, lo, lo.max * 0.35, ev); break; }
   case 'volley': foes.forEach(f => this.dmg(u, f, 0.7, ev)); break;
   case 'boneward': addBuff(u, 'taunt', 1, 3); addBuff(u, 'defUp', 0.5, 3); ev.push({t:'buff', by:u.side, side:'self', u:u.uid, k:'taunt'}); break;
   case 'omen': foes.forEach(f => addBuff(f, 'atkDown', 0.3, 3)); ev.push({t:'buff', by:u.side, side:'foe', k:'atkDown'}); break;
   case 'dirge': allies.forEach(a => addBuff(a, 'atkUp', 0.3, 3)); ev.push({t:'buff', by:u.side, side:'hero', k:'atkUp'}); break;
   case 'gravehunger': { const d = this.dmg(u, tgt, 1.5, ev); this.heal(u, u, d * 0.5, ev); break; }
   case 'valkyrie': this.dmg(u, tgt, 2.8 * u.ultPow, ev, {big:true}); allies.forEach(a => addBuff(a, 'shield', 0.4, 3)); ev.push({t:'buff', by:u.side, side:'hero', k:'shield'}); break;
   case 'redrage': for (let i = 0; i < 4; i++){ const al = this.enemiesOf(u); if (!al.length) break; this.dmg(u, pick(al), 1.1 * u.ultPow, ev, {big:true}); } break;
   case 'norns': allies.forEach(a => { a.buffs = a.buffs.filter(b => b.k !== 'atkDown' && b.k !== 'stun' && b.k !== 'dot' && b.k !== 'blind'); this.heal(u, a, a.max * 0.4 * u.ultPow, ev); }); break;
   case 'fenris': foes.forEach(f => this.dmg(u, f, 1.7 * u.ultPow, ev, {big:true})); break;
   case 'barrowtoll': this.dmg(u, tgt, 2.6 * u.ultPow, ev, {big:true}); this.heal(u, u, u.max * 0.3, ev); break;
   case 'hugin': foes.forEach(f => { this.dmg(u, f, 1.2 * u.ultPow, ev, {big:true}); if (f.alive) addBuff(f, 'stun', 1, 1); }); ev.push({t:'buff', by:u.side, side:'foe', k:'stun'}); break;
   case 'ballad': {
    const dead = this.side(u.side).filter(h => !h.alive && !h.troop);
    if (dead.length){ const d = dead[0]; d.alive = true; d.hp = Math.round(d.max * 0.5); d.rage = 0; ev.push({t:'revive', u:d.uid}); }
    else allies.forEach(a => this.heal(u, a, a.max * 0.25, ev));
    break; }
   case 'undertow': this.dmg(u, tgt, 3.4 * u.ultPow, ev, {big:true}); break;
  }
  if (s.kind === 'special') u.cds[sid] = s.cd + 1;
  if (s.kind === 'ult') u.rage = 0; else u.rage = Math.min(100, u.rage + gain);
  return ev;
 }
 // auto pick for heroes
 auto(u){
  const allies = this.alliesOf(u), foes = this.enemiesOf(u);
  const [b, sp, ul] = u.skills;
  if (!foes.length) return {sid:b, tuid:null};
  const minPct = Math.min(...allies.map(a => a.hp / a.max));
  const anyDead = this.side(u.side).some(h => !h.alive && !h.troop);
  if (!sp) return {sid:b, tuid:foes.slice().sort((a, c) => a.hp - c.hp)[0].uid};
  const bossUp = foes.some(f => f.boss);
  let sid = b;
  const ultOk = this.canUse(u, ul) && !hasBuff(u, 'blind') && !((ul === 'norns' && minPct > 0.75) || (ul === 'ballad' && !anyDead && minPct > 0.7));
  const spOk = this.canUse(u, sp) && !(sp === 'mend' && minPct > 0.7) && !(sp === 'shieldwall' && minPct > 0.8 && !bossUp) && !(sp === 'boneward' && minPct > 0.75 && !bossUp);
  if (ultOk) sid = ul; else if (spOk) sid = sp;
  // focus the lowest-health foe
  const tgt = foes.slice().sort((a, c) => a.hp - c.hp)[0];
  return {sid, tuid:tgt.uid};
 }
 foeAct(f){
  const ev = [];
  if (f.boss && !hasBuff(f, 'enrage') && f.hp < f.max * 0.5){ addBuff(f, 'enrage', 1, 999); ev.push({t:'enrage', u:f.uid}); }
  const al = this.alive('hero'); if (!al.length) return ev;
  if (f.boss && f.turns % 3 === 0){
   ev.push({t:'act', u:f.uid, sid:'sig', name:f.sig, kind:'sig'});
   al.forEach(h => this.dmg(f, h, 0.75, ev, {big:true}));
   if (f.sig === 'Half-Death') this.heal(f, f, f.max * 0.04, ev);
  } else if (f.trick && !this.noTricks && f.turns % 3 === 2 && rnd() < 0.75){
   const T = f.trick;
   ev.push({t:'act', u:f.uid, sid:'trick', name:T.n, kind:'trick'});
   if (T.aoe) al.forEach(h => this.dmg(f, h, T.aoe, ev));
   else {
    const h = this.foeTarget(f); const d = this.dmg(f, h, T.mult || 1, ev);
    if (d > 0 && h.alive){ if (T.k === 'dot'){ addBuff(h, 'dot', T.v, T.t); ev.push({t:'afflict', u:h.uid, k:'dot', name:T.d}); } if (T.k === 'blind'){ addBuff(h, 'blind', 1, 2); ev.push({t:'afflict', u:h.uid, k:'blind', name:'blinded'}); } }
   }
  } else {
   ev.push({t:'act', u:f.uid, sid:'atk', name:'Attack', kind:'basic'});
   this.dmg(f, this.foeTarget(f), f.boss ? 1.15 : 1, ev);
  }
  return ev;
 }
}

// loot
function loot(r, s, raid){
 const boss = s === STAGES - 1;
 const base = 70 * Math.pow(1.8, r) * (1 + 0.2 * s);
 const o = {silver:Math.round(base * (boss ? 3 : 1)), iron:Math.round((8 + 8 * r) * (boss ? 4 : 1)), runes: boss ? 12 + 6 * r : 2 + r, xp:0};
 if (raid){ o.silver *= 2; o.iron *= 2; o.runes = Math.round(o.runes * 1.5); }
 return o;
}

return {YULE, yuleEncounter, yuleEmbers, YULE_GEAR, makeYuleItem, DECOR, RARITY, GEAR_KINDS, GEAR_TIER, GEAR_FX, FX_CAP, makeItem, itemName, itemFx, gearFx, craftCost, upgradeCost, sellValue, MAX_PLUS, KIT_MAX, kitCost, bmax, mineRate, runeRate, campCap, TROOPS, bandStats, makeBand, survivors, PASSIVES, TRICKS, AFFIXES, makeElite, sprinkleElites, RELICS, relicFx, WARRIORS, SKILLS, REALMS, STAGES, BUILDINGS, BDEFS, UNLOCKS, unlocked, STARTER, RAID_SHAPE, RAID_TUNE, raidItem, raidRecipe, ARENA_TUNE, arenaRecipe, RANGED_LOOK, VMAX, IDLE_CAP_H, Battle, makeHero, makeFoe, encounter, loot, levelCost, levelCap, buildCost, idleRate, power, levelMult, realmFactor, hasBuff, pick};
})();
if (typeof module !== 'undefined') module.exports = RM;
