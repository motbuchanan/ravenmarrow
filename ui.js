// ===== RAVENMARROW UI =====
const VERSION = document.querySelector('meta[name="build"]').content; // e.g. "1.0"
const BUILD_DATE = document.querySelector('meta[name="build-date"]').content;
// Newest first. Every update adds an entry; it shows once after the update lands.
const CHANGELOG = [
 {v:'3.6.3', d:'Dec 8 2026', notes:['The Yule Trader has come to the Long Night. Spend your Embers on Yule gear for your warriors (made for the realm you are in) and decorations for your village: a Yule log fire, a straw Yule goat, a sacred evergreen and more.', 'Decorations go straight into your village. Move them with Edit layout. They are for looks only and never change a raid.', 'Everything you buy is yours to keep. The Long Night itself ends when the year does.']},
 {v:'3.6.2', d:'Dec 8 2026', notes:['The Wild Hunt rides. From the Long Night, call it down on your village whenever you like: riders, trolls and the Yule Cat\'s brood come for your layout. Watch it, or let it play out and read the report.', 'The Hunt takes no coffers and does not move your Night Raid clock. The more of the village holds, the more Yule Embers it pays.', 'Snow has fallen on the village. Turn it off in Settings if you like.']},
 {v:'3.6.1', d:'Dec 8 2026', notes:['The Yule Cat has a proper face now: slit eyes, a scowl, and fangs.']},
 {v:'3.6', d:'Dec 8 2026', notes:['Yule has come to Ravenmarrow, and with it the Long Night. Find it at the top of the Saga.', 'Twelve hunts in three legs: the Yule Lads and their mother Grýla, the riders of the Wild Hunt and their Lord, and at the end of the dark, the Yule Cat.', 'Hunts pay Yule Embers. Hold on to them.', 'The Long Night ends when the year does.']},
 {v:'3.5', d:'Nov 19 2026', notes:['Arena raids are fought on real villages now. Pick a friend and your squad and Skirmish band march on the village they laid out, against their squad, Garrison, walls and towers. Watch it or let it play out. Tear down half the village or the Hall to win.', 'When a friend raids you, it shows up as a red battle report you can watch, fought on your village as it stood. Friend raids never cost you anything.', 'Practice spar now attacks your own village, so you can test your layout.', 'Saving a layout shares it with your warband. Anyone who has not laid one out yet defends a starter village.']},
 {v:'3.4.1', d:'Nov 19 2026', notes:['Village taps are easier: tapping a building\'s round badge or name now opens it, including the + over an empty plot, and every building\'s tap area reaches a little past its edges.', 'A finger that wobbles a little while tapping is still a tap, and the map no longer creeps under it.']},
 {v:'3.4', d:'Nov 19 2026', notes:['In Edit layout, tap a building to see what it does where it stands: which towers reach it, how many extra steps the wall costs raiders, and what an Archer Tower covers. It updates live as you drag.', 'Picking a building draws every Archer Tower\'s reach on the ground, so you can see the gaps in your defense.', 'Zoom in closer, and everyone has more to see up close: faces, beards, helmets, cloaks for your warriors, quivers, shields, and nastier dead with ribs, rusted blades, fangs and horns.']},
 {v:'3.3', d:'Nov 18 2026', notes:['Night Raids are fought on your village now. The dead come out of the forest and go for your buildings; Archer Towers shoot, Spike Pits wound, and your squad and Garrison fight by the Hall. Where you put things matters.', 'Watch it live, or let it play out and see the result. Every raid is saved as a battle report you can watch later at 1x, 2x or 4x, or skip.', 'Losing no longer empties your coffers: they carry off a share of what is waiting to be collected, more the deeper they get.', 'Extra towers and pits from your Hall all fight now.']},
 {v:'3.2', d:'Nov 18 2026', notes:['Edit layout: drag your buildings anywhere inside the valley, draw and erase your palisade, and place extra Archer Towers and Spike Pits as your Hall unlocks them.', 'Green means a building fits, red means it does not. Done saves your layout, Cancel puts everything back.', 'Leave raiders a way in: the game will not let you wall the Hall in completely.']},
 {v:'3.1', d:'Nov 18 2026', notes:['Smoother map controls: the ground stays under your finger as you drag, pinch zooms toward your fingers, and a double-tap on open ground shows the whole village again.', 'Your village has people now. Villagers walk to work and back: the smith hammers at the forge, miners dig, the priest tends the altar. More move in as your Hall grows.', 'Guards patrol inside the palisade, and your troops drill in front of the War Camp.', 'Upgrade a building and watch it go up: scaffolding, builders and the new level rising from the ground.', 'After dark, fewer folk are out, and the ones who are carry torches.']},
 {v:'3.0', d:'Nov 18 2026', notes:['Your village is rebuilt in blocks. Every building looks different at every level, so you can watch it grow from sod huts to a gold-trimmed longhouse.', 'Drag to look around, pinch to zoom, and tap any building to build or upgrade it.', 'The village follows your real clock: grey daylight, then torches and a blood moon after dark.']},
 {v:'2.2', d:'Nov 17 2026', notes:['New: Visions. Big moments now get their own painted scene, and every scene you have seen lives in the Saga Journal (the book icon) to watch again.', 'Watch the intro again from the title screen, the Journal, or Settings.']},
 {v:'2.1', d:'Nov 17 2026', notes:['A new title screen and a cinematic intro. Watch it again any time from Settings.', 'A new raven icon for your home screen.']},
 {v:'2.0.1', d:'Nov 17 2026', notes:['Equip best is smarter: it gives each piece to whoever gains the most and never leaves your squad weaker.', 'Raid clears in the last realm can drop tier 6 Drowned Gold gear.']},
 {v:'2.0', d:'Nov 17 2026', notes:[
  'Gear has arrived: weapons, armor and charms. Every warrior has three gear slots.',
  'The Forge makes and upgrades weapons and armor. The Rune Altar binds charms with special powers like crits, life drain and battle-fire.',
  'A boss always drops gear the first time you beat it, and often after. Raid clears and warband spoils always drop it; Night Raids sometimes do.',
  'New Armory in the Warriors tab: see every piece, give it to any warrior, upgrade it, or sell it for silver.',
  'Equip best: one tap gives every warrior the gear that helps them most.',
  'The War Camp now arms your troops. Kits make a whole troop type tougher.',
 ]},
 {v:'1.9', d:'Nov 16 2026', notes:[
  'Tap the silver, iron or rune counters to see what each one is for and how to get more.',
  'New ? button at the top: tap it, then tap anything to learn what it does. Tap ? again to stop.',
  'In battle, press and hold any warrior, enemy or skill to read about it.',
 ]},
 {v:'1.8', d:'Nov 16 2026', notes:[
  'Something is watching. She notices more than she should.',
  'Settings has a new switch: Let her in.',
 ]},
 {v:'1.7', d:'Nov 16 2026', notes:[
  'Every realm has its own weather now: ash and blood-red heat lightning in the Barrow, fireflies in the Ironwood, snow at Hel\'s Gate, rising embers under the Roots, and storms over the Drowned Sea.',
  'Magic crackles in battle. Ultimates gather lightning and strike with it, crits throw sparks, buffs and heals lift glowing motes, and bosses call bolts from the sky.',
  'Every village building was redrawn: plank walls, shingled roofs, torches, chimney smoke, forge embers and glowing runes. Each upgrade level adds something you can see.',
  'Moonlight now falls across every scene.',
  'Settings has a Weather & Magic switch if you want it calm.',
 ]},
 {v:'1.6.1', d:'Nov 16 2026', notes:['Joining a warband now says clearly what went wrong, if anything does.']},
 {v:'1.6', d:'Nov 16 2026', notes:[
  'The warband is online. Open War, tap Join a warband, and type the same group code as your friends.',
  'One shared Warband Boss for the whole group, with a "who hit hardest" board. Kill it together and everyone claims the spoils.',
  'Raid your friends\' villages in the Arena. Win and your rating climbs. Their walls, towers and Garrison fight back.',
  'A warband feed shows who raided whom. Raids on your village show up in red.',
  'Settings shows what your group can see, and lets you change your name or leave.',
 ]},
 {v:'1.5.1', d:'Nov 16 2026', notes:['The Close button on building and troop sheets works again.']},
 {v:'1.5', d:'Nov 16 2026', notes:[
  'Your village is now a map you can see grow. Tap any building to build or upgrade it.',
  'The Jarl\'s Hall caps how high everything else can grow. Raise it to unlock bigger upgrades.',
  'New buildings: Iron Mine and Lookout (they earn while you are away), War Camp and Infirmary (for troops), and three defenses: Palisade, Archer Tower and Spike Pits.',
  'Troops: train Spearmen, Bowmen and Berserkers. Your Skirmish Band fights beside your squad. Your Garrison guards the village.',
  'Night Raids: every 8 hours the dead come for your village. Walls, towers and your Garrison fight back. Win for loot, lose and they empty your coffers.',
  'The War tab: Raids, the weekly Warband Boss (8 rounds, hit as hard as you can), and the Arena, where your village defends itself. Online play with friends switches on soon.',
 ]},
 {v:'1.4', d:'Nov 16 2026', notes:[
  'Every warrior fights in their own style: Sigrun thrusts, Bjorn cleaves and spins, Aslaug and Ylva cast, Ulfhild shoots, Grimwald slams, Ragna sends sound, Eirik claws. Each strike varies in timing and movement, so no two hits look the same.',
  'Enemies have their own attacks too: claws, bites, dives, screams, strikes and fire.',
  'Enemy tricks: some poison, some make you bleed, crows can blind you, wraiths and dragons hit everyone. Norn\'s Weave cleanses them.',
  'Elite enemies from the Ironwood on: Armored, Frenzied, Vampiric or Hulking, marked in gold.',
  'Every warrior now has a passive trait. Check their pages.',
  'The village shows its work: each building lists what it does now and next, upgrades show your squad\'s stats before and after, and your active bonuses appear at the top of every fight.',
 ]},
 {v:'1.3', d:'Nov 13 2026', notes:[
  'A new opening: the story arrives one line at a time.',
  'The Seer now guides you in person, with short lines, gold key words, and a pointer to exactly what to tap.',
  'How to Play is now a deck of picture cards. Swipe through them, one idea per card.',
 ]},
 {v:'1.2', d:'Nov 13 2026', notes:[
  'Relics: every boss guards three cursed relics. The first kill always drops one; later kills and raid bosses can drop the rest.',
  'Each warrior carries one relic. Most give power and take something back. Equip them from a warrior\'s page.',
  'Fifteen relics to find, with a new Relics page in the Saga Journal and two new deeds.',
  'Bosses you already beat have left you their first relic.',
  'Fights hit harder: every move winds up before it lands, with slashes, sparks, knockback, a red flash when your squad is struck, heavier shakes, and a buzz on Android phones. 1x is slower so every hit registers; 2x and 3x are still there.',
 ]},
 {v:'1.1', d:'Nov 13 2026', notes:[
  'Daily Blessing: your first win each day pays a bonus. Miss a day and nothing is lost.',
  'The Saga Journal: lore for every realm and boss you have broken, and how many times you have beaten each.',
  'Deeds: 20 achievements, each paying bone runes. Some are easy. Some are cruel.',
  'The journal lives behind the book button at the top of the camp screens.',
 ]},
 {v:'1.0', d:'Nov 13 2026', notes:[
  'The saga begins. Five realms of the restless dead, each ending in a boss.',
  'Eight warriors to recruit and level, each with a special move and an Ultimate.',
  'Auto or Manual on every fight, plus 1x, 2x and 3x speed.',
  'The village: Forge, Rune Altar, Barracks and Mead Hall. The Mead Hall earns silver while you are away.',
  'Raids: five waves, no rest, big rewards.',
  'A guided first battle, and a How to Play page you can open any time.',
 ]},
];
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const wait = ms => new Promise(r => setTimeout(r, ms));
const fmt = n => n >= 10000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1) + 'k' : String(Math.round(n));

// ---------- storage (guarded) ----------
const MEM = {};
const store = {
 get(k){ try { return localStorage.getItem(k); } catch (e) { return MEM[k] ?? null; } },
 set(k, v){ try { localStorage.setItem(k, v); } catch (e) { MEM[k] = v; } },
 del(k){ try { localStorage.removeItem(k); } catch (e) { delete MEM[k]; } },
};
let storageOK = true;
try { localStorage.setItem('rm.probe', '1'); localStorage.removeItem('rm.probe'); } catch (e) { storageOK = false; }
const SAVE_KEY = 'ravenmarrow.save';
const SAVE_V = 1;
function freshSave(){
 return {v:SAVE_V, owned:{sigrun:1, bjorn:1, aslaug:1}, squad:['sigrun','bjorn','aslaug'],
  vil:{hall:1, mead:0, mine:0, lookout:0, forge:0, altar:0, barracks:0, camp:0, infirmary:0, wall:0, tower:0, pits:0}, silver:0, iron:0, runes:0, gear:{items:[], eq:{}}, kit:{spear:0, bow:0, berserk:0},
  prod:{ironAt:Date.now(), runeAt:Date.now()}, army:{skirmish:{type:'spear', n:0}, garrison:{type:'spear', n:0}}, night:{next:0, wins:0, losses:0}, reports:[],
  wb:{day:'', used:0, best:0, total:0, wk:'', wkPts:0, wkBest:0, wkTries:0, claimed:''}, arena:{day:'', used:0, rating:1000, wins:0, losses:0}, profile:{name:'', group:''},
  cleared:RM.REALMS.map(() => 0), raid:{best:0, runs:0, clears:0}, idleAt:Date.now(),
  set:{sfx:true, music:false, auto:false, speed:1, snow:true}, tut:{done:false, stage:0}, seenVer:VERSION,
  stats:{wins:0, losses:0, bosses:0, created:Date.now(), flawless:0, collects:0, ultKills:0},
  bossKills:RM.REALMS.map(() => 0), ach:{}, daily:{last:'', total:0}, relics:{}, equip:{},
  yule:{embers:0, won:0, hunts:0, raids:0, bought:{}, decor:{}}};
}
// Forward migration: older saves gain any new fields, realms, buildings and settings automatically.
function migrate(s){
 const f = freshSave();
 if (!s || typeof s !== 'object') return f;
 for (const k in f) if (s[k] === undefined) s[k] = f[k];
 const hadHall = s.vil.hall !== undefined;
 for (const k in f.vil) if (s.vil[k] === undefined) s.vil[k] = 0;
 if (!hadHall) s.vil.hall = Math.max(1, ...['forge','altar','barracks','mead'].map(k => s.vil[k] || 0)); // older saves: Hall matches what they built
 for (const k of ['prod','army','night','wb','arena','profile','gear','kit','yule']) for (const kk in f[k]) if (!s[k] || typeof s[k] !== 'object') s[k] = f[k]; else if (s[k][kk] === undefined) s[k][kk] = f[k][kk];
 if (!Array.isArray(s.gear.items)) s.gear.items = [];
 { // gear arrives clean: known slots and kinds, numbers in range, effects only from known keys, nothing worn twice or by nobody
  const seen = new Set(), clampI = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+v || 0)));
  s.gear.items = s.gear.items.filter(it => it && typeof it.id === 'string' && !seen.has(it.id) && seen.add(it.id) && RM.GEAR_KINDS[it.slot] && it.fx && typeof it.fx === 'object').slice(0, 80).map(it => {
   const fx = {}; for (const k in it.fx){ const v = +it.fx[k]; if ((k === 'atk' || k === 'hp' || k === 'def' || RM.GEAR_FX[k]) && isFinite(v) && v > 0) fx[k] = Math.min(RM.FX_CAP[k] || 1, v); }
   const kind = RM.GEAR_KINDS[it.slot].some(k => k.k === it.kind) ? it.kind : RM.GEAR_KINDS[it.slot][0].k;
   return {id:it.id, slot:it.slot, kind, tier:clampI(it.tier, 1, 6), r:clampI(it.r, 0, 4), plus:clampI(it.plus, 0, RM.MAX_PLUS), fx, main:RM.GEAR_FX[it.main] ? it.main : undefined, aff:Array.isArray(it.aff) ? it.aff.filter(k => RM.GEAR_FX[k]) : undefined, yule:RM.YULE_GEAR.some(g => g.id === it.yule) ? it.yule : undefined};
  }).filter(it => Object.keys(it.fx).length);
  const ids = new Set(s.gear.items.map(i => i.id)), used = new Set(), eq = {};
  for (const w in (s.gear.eq || {})){ if (!RM.WARRIORS.some(x => x.id === w) || !s.owned[w]) continue; eq[w] = {}; for (const sl of ['weapon', 'armor', 'charm']){ const iid = s.gear.eq[w] && s.gear.eq[w][sl], it = s.gear.items.find(i => i.id === iid); if (it && it.slot === sl && !used.has(iid)){ eq[w][sl] = iid; used.add(iid); } } }
  s.gear.eq = eq;
  for (const t of ['spear', 'bow', 'berserk']) s.kit[t] = Math.max(0, Math.min(RM.KIT_MAX, Math.round(+s.kit[t] || 0)));
 }
 if (!s.army.skirmish || !s.army.garrison) s.army = f.army;
 for (const k in f.set) if (s.set[k] === undefined) s.set[k] = f.set[k];
 for (const k in f.raid) if (s.raid[k] === undefined) s.raid[k] = f.raid[k];
 for (const k in f.stats) if (s.stats[k] === undefined) s.stats[k] = f.stats[k];
 while (s.cleared.length < RM.REALMS.length) s.cleared.push(0);
 while (s.bossKills.length < RM.REALMS.length) s.bossKills.push(0);
 if (s.bossKills.every(k => !k)) s.bossKills = s.cleared.map(c => c >= RM.STAGES ? 1 : 0); // 1.0 saves: credit bosses already beaten
 for (const k in f.daily) if (s.daily[k] === undefined) s.daily[k] = f.daily[k];
 if (!Object.keys(s.relics).length) s.bossKills.forEach((k, r) => { if (k){ const first = RM.RELICS.find(x => x.realm === r); if (first) s.relics[first.id] = Date.now(); } }); // credit relics for bosses beaten before 1.2
 for (const id in s.owned) if (!RM.WARRIORS.find(w => w.id === id)) delete s.owned[id];
 for (const k in s.relics) if (!RM.RELICS.find(x => x.id === k)) delete s.relics[k];
 const held = {};
 for (const w in s.equip){ const rid = s.equip[w]; if (!s.relics[rid] || !s.owned[w] || held[rid]) delete s.equip[w]; else held[rid] = 1; }
 s.squad = s.squad.filter(id => s.owned[id]).slice(0, 3);
 if (!s.squad.length) s.squad = Object.keys(s.owned).slice(0, 3);
 s.yule.embers = Math.max(0, Math.min(1e6, Math.round(+s.yule.embers || 0))); s.yule.won = Math.max(0, Math.min(12, Math.round(+s.yule.won || 0)));
 for (const k of ['bought', 'decor']) if (!s.yule[k] || typeof s.yule[k] !== 'object' || Array.isArray(s.yule[k])) s.yule[k] = {};
 { const d = {}; RM.DECOR.forEach(x => { if (s.yule.decor[x.id]) d[x.id] = 1; }); s.yule.decor = d; }
 // future: if (s.v < 2) { ...; s.v = 2; }
 s.v = SAVE_V;
 return s;
}
let S;
try { S = migrate(JSON.parse(store.get(SAVE_KEY) || 'null')); } catch (e) { S = freshSave(); }
ensureLayout(S);
function save(){ store.set(SAVE_KEY, JSON.stringify(S)); }
save();

// ---------- audio (silent until a tap; music only if turned on) ----------
let AC = null, musicNodes = null;
function ac(){ if (!AC){ try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function tone(f, d, type, vol, slide, delay){
 const a = ac(); if (!a) return; const t = a.currentTime + (delay || 0);
 const o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
 if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
 g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
 o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.05);
}
function noise(d, vol, freq, delay){
 const a = ac(); if (!a) return; const t = a.currentTime + (delay || 0);
 const len = Math.floor(a.sampleRate * d), buf = a.createBuffer(1, len, a.sampleRate), ch = buf.getChannelData(0);
 for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
 const src = a.createBufferSource(); src.buffer = buf; const fl = a.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = freq || 1200;
 const g = a.createGain(); g.gain.value = vol || 0.2; src.connect(fl); fl.connect(g); g.connect(a.destination); src.start(t);
}
function sfx(k){
 if (!S.set.sfx) return;
 switch (k){
  case 'tap': tone(520, .06, 'triangle', .06); break;
  case 'hit': noise(.12, .25, 900); tone(140, .12, 'square', .06, 60); break;
  case 'crit': noise(.18, .35, 2000); tone(220, .2, 'sawtooth', .08, 70); break;
  case 'hurt': noise(.15, .22, 600); tone(110, .15, 'sine', .12, 50); break;
  case 'heal': tone(660, .3, 'sine', .08); tone(990, .4, 'sine', .06, null, .08); break;
  case 'buff': tone(440, .25, 'triangle', .07); tone(660, .3, 'triangle', .06, null, .1); break;
  case 'ult': tone(80, .9, 'sawtooth', .12, 40); noise(.8, .2, 400); tone(880, .6, 'sine', .06, 1320, .2); break;
  case 'boss': tone(55, 1.4, 'sawtooth', .16, 35); noise(1.2, .25, 300); break;
  case 'die': tone(300, .5, 'sine', .08, 60); break;
  case 'win': [392, 523, 659, 784].forEach((f, i) => tone(f, .5, 'triangle', .08, null, i * .12)); break;
  case 'lose': [330, 262, 196].forEach((f, i) => tone(f, .7, 'sine', .09, null, i * .2)); break;
  case 'coin': tone(1200, .08, 'square', .04); tone(1600, .1, 'square', .03, null, .05); break;
  case 'up': [523, 659, 784, 1046].forEach((f, i) => tone(f, .2, 'triangle', .06, null, i * .06)); break;
 }
}
function musicOn(){
 const a = ac(); if (!a || musicNodes) return;
 const g = a.createGain(); g.gain.value = 0.0001; g.gain.exponentialRampToValueAtTime(0.05, a.currentTime + 3);
 const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380; lp.connect(g); g.connect(a.destination);
 const oscs = [55, 55.4, 82.4].map(f => { const o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(lp); o.start(); return o; });
 const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 0.07; lg.gain.value = 160; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
 const bell = setInterval(() => { if (S.set.music) tone([220, 196, 247, 165][Math.floor(Math.random() * 4)], 4, 'sine', .025); }, 7000);
 musicNodes = {g, oscs, lfo, bell};
}
function musicOff(){
 if (!musicNodes || !AC) return; const m = musicNodes; musicNodes = null; clearInterval(m.bell);
 try { m.g.gain.cancelScheduledValues(AC.currentTime); m.g.gain.setValueAtTime(m.g.gain.value, AC.currentTime); m.g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + .6); } catch (e) {}
 setTimeout(() => { m.oscs.forEach(o => { try { o.stop(); } catch (e) {} }); try { m.lfo.stop(); } catch (e) {} }, 700);
}

// ---------- ui helpers ----------
function toast(t, ms){ const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), ms || 2200); }
function sheet(html, cls){ Help.off(); const v = $('#veil'); v.innerHTML = `<div class="sheet ${cls || ''}" style="position:relative">${html}</div>`; v.classList.add('on'); v.onclick = e => { if (e.target === v && !v._lock) closeSheet(); }; return v.firstChild; }
function closeSheet(){ const v = $('#veil'); v.classList.remove('on'); v.innerHTML = ''; v._lock = false; }
function showScreen(id){ Help.off(); $$('.screen').forEach(s => s.classList.toggle('on', s.id === id)); }
// ---------- TITLE + CINEMATIC INTRO (v2.1) ----------
// Plays once on first launch, and any time from Settings. Images live beside index.html.
const INTRO = [
 {img:'rm-eye.webp', move:'push', cap:'The ravens saw it first.', fx:'blink'},
 {img:'rm-barrow.webp', move:'quake', cap:'The barrows split open. The dead climbed out.', fx:'teal'},
 {img:'rm-hel.webp', move:'rise', cap:'She called them home.', fx:'eye'},
 {img:'rm-realms.webp', move:'tilt', cap:'Iron, Hel, Root and Sea. Every realm fell to the dark.', fx:'storm'},
 {img:'rm-squad.webp', move:'push', cap:'Three still stand.', fx:'embers'},
];
const Intro = (() => {
 let i = -1, timer = 0, running = false, onDone = null;
 const SHOT_MS = 4200, IMG_RATIO = 1008 / 1792;
 const low = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
 // put an overlay on a spot of the image, wherever "cover" cropping lands it on this screen
 function spot(fx, fy){ const a = $('#intro').getBoundingClientRect(); let w = a.width, h = w / IMG_RATIO; if (h < a.height){ h = a.height; w = h * IMG_RATIO; }
  const im = $$('#intro .ishot')[i] && $$('#intro .ishot')[i].querySelector('img'), op = im ? getComputedStyle(im).objectPosition.split(' ').map(v => parseFloat(v) / 100) : [.5, .5];
  return {x:(a.width - w) * (isFinite(op[0]) ? op[0] : .5) + fx * w, y:(a.height - h) * (isFinite(op[1]) ? op[1] : .5) + fy * h}; }
 function build(){
  const el = $('#intro'); if (el.dataset.built) return;
  el.innerHTML = INTRO.map((s, k) => `<div class="ishot" data-k="${k}"><img alt="" src="${s.img}" decoding="async"></div>`).join('') + `<div class="ifx"></div><div class="iflash"></div><p class="icap"></p><button class="iskip" id="iSkip">Skip</button><div class="itap">Tap to continue</div>`;
  el.dataset.built = 1;
  $('#iSkip').onclick = e => { e.stopPropagation(); finish(); };
  el.onclick = () => { if (running) next(); };
  el.querySelectorAll('img').forEach((im, k) => im.onerror = () => { INTRO[k].bad = true; if (running && (k === 0 || k === i)) next(); }); // a missing shot is skipped; if none load, the title shows
 }
 function caption(t){ const c = $('#intro .icap'); c.innerHTML = ''; t.split(' ').forEach((w, k) => { const s = document.createElement('span'); s.textContent = w; s.style.animationDelay = (0.5 + k * 0.12) + 's'; if (k) c.appendChild(document.createTextNode(' ')); c.appendChild(s); }); }
 function effects(s){
  const f = $('#intro .ifx'); f.innerHTML = ''; f.className = 'ifx';
  if (low()) return;
  if (s.fx === 'blink') f.innerHTML = '<i class="lid t"></i><i class="lid b"></i>';
  if (s.fx === 'teal'){ const p = spot(0.3, 0.86); f.innerHTML = `<i class="glow teal" style="left:${p.x}px;top:${p.y}px"></i>`; }
  if (s.fx === 'eye'){ const p = spot(0.573, 0.098); f.innerHTML = `<i class="glow eye" style="left:${p.x}px;top:${p.y}px"></i>`; }
  if (s.fx === 'storm'){ const fl = $('#intro .iflash'); [900, 1150, 2900].forEach(t => setTimeout(() => { if (running && INTRO[i] === s){ fl.classList.remove('on'); void fl.offsetWidth; fl.classList.add('on'); } }, t)); }
  if (s.fx === 'embers') f.innerHTML = Array.from({length:22}, (_, k) => `<i class="emb" style="left:${(k * 37) % 100}%;animation-delay:-${(k * 0.37).toFixed(2)}s;animation-duration:${(2.6 + (k % 5) * 0.5).toFixed(1)}s"></i>`).join('');
 }
 function show(k){
  i = k; const s = INTRO[k];
  $$('#intro .ishot').forEach((sh, n) => { sh.classList.toggle('on', n === k); sh.classList.remove('push', 'quake', 'rise', 'tilt'); if (n === k && !low()){ void sh.offsetWidth; sh.classList.add(s.move); } });
  caption(s.cap); effects(s);
  clearTimeout(timer); timer = setTimeout(next, SHOT_MS);
 }
 function next(){ if (!running) return; let k = i + 1; while (k < INTRO.length && INTRO[k].bad) k++; if (k < INTRO.length) show(k); else finish(); }
 function finish(){
  if (!running) return; running = false; clearTimeout(timer);
  S.set.introSeen = true; save();
  const el = $('#intro'); el.classList.add('out'); titleReveal();
  setTimeout(() => { el.classList.remove('on', 'out'); $$('#intro .ishot').forEach(sh => sh.classList.remove('on')); if (onDone) onDone(); }, 900);
 }
 return {
  play(done){
   build(); onDone = done || null; running = true;
   // wait for the first image so the intro never opens on black
   const first = $('#intro img'); const go = () => { if (!running) return; if (!$('#title').classList.contains('on')){ running = false; return; } $('#intro').classList.add('on'); show(0); };
   if (first.complete && first.naturalWidth) go(); else { first.addEventListener('load', go, {once:true}); first.addEventListener('error', () => { if (running && !$('#intro').classList.contains('on')){ let k = 1; while (k < INTRO.length && INTRO[k].bad) k++; if (k < INTRO.length){ $('#intro').classList.add('on'); show(k); } else finish(); } }, {once:true}); setTimeout(() => { if (running && !$('#intro').classList.contains('on')) finish(); }, 6000); }
   INTRO.forEach(s => { const im = new Image(); im.src = s.img; });
  },
  running:() => running,
 };
})();
function titleReveal(){ const t = $('#title'); t.classList.remove('reveal'); void t.offsetWidth; t.classList.add('reveal'); }
// ---------- VISIONS: event cinematics + gallery (v2.2) ----------
// One painted scene per big moment. Plays the first time it happens (over whatever is on screen),
// then lives in the Saga Journal's Visions tab. A scene whose image is not uploaded yet is skipped quietly.
const VISIONS = [
 {id:'intro', n:'The Saga Begins', hint:'Watched at the start', img:'rm-title.webp'},
 {id:'hold', n:'The Gates Held', hint:'Win a Night Raid', img:'rm-ev-hold.webp', cap:'Dawn came. The palisade held.', move:'push', fx:'dawn'},
 {id:'fall', n:'The Village Falls', hint:'Lose a Night Raid', img:'rm-ev-fall.webp', cap:'The gate broke. The dead took what they found.', move:'quake', fx:'embers'},
 {id:'wipe', n:'The Fallen', hint:'Fall to a boss', img:'rm-ev-wipe.webp', cap:'The ravens gather for the fallen.', move:'rise'},
 {id:'boss0', n:'The Barrow-King Falls', hint:'Defeat the Barrow-King', img:'rm-ev-boss0.webp', cap:'The Barrow-King returns to the earth.', move:'push', fx:'teal'},
 {id:'boss1', n:'Garm Is Silenced', hint:'Defeat Garm', img:'rm-ev-boss1.webp', cap:'Garm\'s howl dies among the iron trees.', move:'push', fx:'embers'},
 {id:'boss2', n:'The Hel-Maiden Fades', hint:'Defeat the Hel-Maiden', img:'rm-ev-boss2.webp', cap:'She smiles as she fades. She will remember you.', move:'rise', fx:'teal'},
 {id:'boss3', n:'Nidhogg Lies Still', hint:'Defeat Nidhogg', img:'rm-ev-boss3.webp', cap:'The great coils go still beneath the roots.', move:'tilt', fx:'embers'},
 {id:'boss4', n:'The Serpent Sinks', hint:'Defeat Jormungandr', img:'rm-ev-boss4.webp', cap:'The serpent sinks. For now, the sea is quiet.', move:'push', fx:'storm'},
 {id:'warband', n:'The Warband Triumphs', hint:'Slay the Warband Boss with friends', img:'rm-ev-warband.webp', cap:'Together, the warband brought it down.', move:'push', fx:'embers'},
 {id:'legend', n:'An Old Blade Answers', hint:'Find a Legendary piece of gear', img:'rm-ev-legend.webp', cap:'Something old answered your call.', move:'rise', fx:'gold'},
 {id:'hall', n:'The Hall Rises', hint:'Raise the Jarl\'s Hall to level 5', img:'rm-ev-hall.webp', cap:'The Hall rises. The north takes notice.', move:'push', fx:'dawn'},
];
const Vision = (() => {
 let queue = [], playing = false, timer = 0, ending = false;
 const low = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
 const seen = () => { if (!S.visions || typeof S.visions !== 'object') S.visions = {}; return S.visions; };
 function el(){ let v = $('#vision'); if (!v){ v = document.createElement('div'); v.id = 'vision'; $('#app').appendChild(v); } return v; }
 function end(){ if (ending || !playing) return; ending = true; clearTimeout(timer); const v = el(); v.onclick = null; v.classList.add('out'); setTimeout(() => { v.classList.remove('on', 'out'); v.innerHTML = ''; playing = false; ending = false; if (queue.length) run(queue.shift()); }, 800); } // one close per scene, however many taps
 function run(V){
  playing = true; const im = new Image();
  im.onload = () => {
   const v = el(), fx = low() ? '' : V.fx === 'embers' ? Array.from({length:18}, (_, k) => `<i class="emb" style="left:${(k * 41) % 100}%;animation-delay:-${(k * .4).toFixed(1)}s;animation-duration:${(2.8 + (k % 4) * .5).toFixed(1)}s"></i>`).join('') : V.fx ? `<i class="vglow ${V.fx}"></i>` : '';
   v.innerHTML = `<div class="ishot on ${low() ? '' : V.move || 'push'}"><img alt="" src="${V.img}"></div><div class="ifx">${fx}</div><div class="iflash"></div><p class="icap"></p><button class="iskip">Close</button><div class="ivn">${V.n}</div>`;
   const c = v.querySelector('.icap'); (V.cap || '').split(' ').forEach((w, k) => { const s = document.createElement('span'); s.textContent = w; s.style.animationDelay = (.6 + k * .12) + 's'; if (k) c.appendChild(document.createTextNode(' ')); c.appendChild(s); });
   if (V.fx === 'storm' && !low()) [800, 1050, 2600].forEach(t => setTimeout(() => { const f = v.querySelector('.iflash'); if (f){ f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); } }, t));
   seen()[V.id] = Date.now(); save(); v.classList.add('on'); v.onclick = end; v.querySelector('.iskip').onclick = e => { e.stopPropagation(); end(); };
   timer = setTimeout(end, 5600);
  };
  im.onerror = () => { if (!seen()[V.id]) seen()[V.id] = 'u'; save(); playing = false; if (queue.length) run(queue.shift()); }; // not painted yet: unlocked, plays once it is uploaded
  im.src = V.img;
 }
 return {
  // the first time a moment happens; replays live in the gallery
  trigger(id){ const V = VISIONS.find(x => x.id === id); if (!V || seen()[id]) return; seen()[id] = 'u'; save(); if (playing) queue.push(V); else run(V); },
  // scenes unlocked before their art was uploaded play once when the art arrives
  pending(){ VISIONS.forEach(V => { if (seen()[V.id] === 'u'){ const im = new Image(); im.onload = () => { if (seen()[V.id] === 'u'){ if (playing) queue.push(V); else run(V); } }; im.src = V.img; } }); },
  play(id){ if (id === 'intro'){ closeSheet(); showScreen('title'); Intro.play(); return; } const V = VISIONS.find(x => x.id === id); if (V){ queue = []; if (playing) queue.push(V); else run(V); } },
  seen:id => !!seen()[id] || (id === 'intro' && S.set.introSeen),
 };
})();
function visionsHTML(){
 return `<p class="lockmsg" style="margin:0 0 8px">Scenes you have lived through. Tap one to see it again.</p><div class="vgrid">${VISIONS.map(V => { const ok = Vision.seen(V.id); return `<button class="vtile ${ok ? '' : 'locked'}" data-v="${V.id}" ${ok ? '' : 'disabled'}><span class="vimg">${ok ? `<img alt="" src="${V.img}" onerror="this.parentNode.classList.add('none');this.remove()">` : '<em>?</em>'}</span><b>${ok ? V.n : 'Locked'}</b><small>${ok ? '' : V.hint}</small></button>`; }).join('')}</div>`;
}
// ---------- GEAR, ARMORY, EQUIP BEST (v2.0) ----------
const SLOTS = ['weapon', 'armor', 'charm'], SLOT_N = {weapon:'Weapon', armor:'Armor', charm:'Charm'}, ARMORY_CAP = 80;
function gearOk(){ if (!S.gear || typeof S.gear !== 'object') S.gear = {items:[], eq:{}}; if (!Array.isArray(S.gear.items)) S.gear.items = []; if (!S.gear.eq || typeof S.gear.eq !== 'object') S.gear.eq = {}; if (!S.kit) S.kit = {spear:0, bow:0, berserk:0}; return S.gear; }
function itemById(iid){ return iid ? gearOk().items.find(i => i.id === iid) || null : null; }
function eqItems(id){ const e = gearOk().eq[id] || {}; return SLOTS.map(s => itemById(e[s])).filter(Boolean); }
function gfx(id){ return RM.gearFx(eqItems(id)); }
function wearer(iid){ const eq = gearOk().eq; for (const w in eq) if (wdef(w) && S.owned[w]) for (const s in eq[w]) if (eq[w][s] === iid) return w; return null; }
function rarCol(it){ return RM.RARITY[it.r || 0].col; }
function itemTitle(it){ return RM.itemName(it) + (it.plus ? ' +' + it.plus : ''); }
function fxLines(fx){
 const L = [];
 if (fx.atk) L.push('+' + Math.round(fx.atk * 100) + '% attack');
 if (fx.hp) L.push('+' + Math.round(fx.hp * 100) + '% life');
 if (fx.def) L.push('+' + Math.round(fx.def * 100) + '% defense');
 for (const k in fx) if (RM.GEAR_FX[k]) L.push(RM.GEAR_FX[k].d(fx[k]));
 return L;
}
// how good a set of gear is on one warrior: power plus a fair value for the special powers
function gearScore(id, items){ // special-power weights come from fight sims (Nov 17 2026)
 const fx = RM.gearFx(items), h = RM.makeHero(id, S.owned[id] || 1, S.vil, S.equip[id], fx), base = h.atk * 3;
 return h.max / 4 + h.atk * 3 + h.def * 2 + base * ((fx.crit || 0) * 0.6 + (fx.rage || 0) * 1 + (fx.spd || 0) * 0.015 + (fx.leech || 0) * 1.6 + (fx.start || 0) * 0.001 + (fx.regen || 0) * 8 + (fx.ult || 0) * 1 + (fx.guard || 0) * 3.2);
}
function powerOf(id){ return Math.round(gearScore(id, eqItems(id))); }
function addItem(it){
 gearOk();
 if (S.gear.items.length >= ARMORY_CAP){ const v = RM.sellValue(it); S.silver += v; toast('The Armory is full. ' + itemTitle(it) + ' was sold for ' + fmt(v) + ' silver.'); return null; }
 S.gear.items.push(it); S.gear.fresh = (S.gear.fresh || 0) + 1; if (it.r === 4) setTimeout(() => Vision.trigger('legend'), 400); return it;
}
// a chance at gear after a win; bosses always drop
function dropItem(realm, chance, bias, forceR, tierUp){
 if (Math.random() > chance) return null;
 const slot = SLOTS[Math.floor(Math.random() * 3)];
 return addItem(RM.makeItem(slot, Math.min(6, realm + 1 + (tierUp || 0)), Math.random, bias || 0, forceR));
}
function itemTile(it, opt){
 opt = opt || {}; const w = wearer(it.id);
 return `<button class="itile r${it.r || 0}" data-iid="${it.id}" style="--rc:${rarCol(it)}">${ART.item(it.slot, it.kind, rarCol(it))}<b>${itemTitle(it)}</b><small>${fxLines(RM.itemFx(it)).slice(0, 2).join(', ')}</small>${w ? `<span class="iw">${wdef(w).name}</span>` : ''}${opt.delta != null ? `<span class="idelta ${opt.delta > 0 ? 'up' : opt.delta < 0 ? 'dn' : ''}">${opt.delta > 0 ? '+' : ''}${opt.delta}</span>` : ''}</button>`;
}
function lootItemHTML(it){ return it ? `<div class="lootitem" style="--rc:${rarCol(it)}">${ART.item(it.slot, it.kind, rarCol(it))}<div><small>${RM.RARITY[it.r || 0].n} ${SLOT_N[it.slot].toLowerCase()}</small><b>${itemTitle(it)}</b><em>${fxLines(RM.itemFx(it)).join(', ')}</em></div></div>` : ''; }
// Equip best: squad first, then everyone else by level; each slot takes the item that helps that warrior most
function equipBest(){
 gearOk();
 const roster = Object.keys(S.owned).filter(id => wdef(id)), w8 = id => S.squad.includes(id) ? 3 : 1;
 const sqPow = eqMap => S.squad.reduce((a, id) => a + gearScore(id, SLOTS.map(sl => itemById((eqMap[id] || {})[sl])).filter(Boolean)), 0);
 const before = sqPow(S.gear.eq), eq = {}, free = new Set(S.gear.items.map(i => i.id));
 roster.forEach(id => { eq[id] = {}; });
 const setOf = id => SLOTS.map(sl => itemById(eq[id][sl])).filter(Boolean);
 for (let guard = 0; guard < roster.length * 3; guard++){ // hand out the single biggest improvement each round
  let best = null;
  roster.forEach(id => { const cur = setOf(id), base = gearScore(id, cur);
   SLOTS.forEach(sl => { if (eq[id][sl]) return; S.gear.items.forEach(it => { if (it.slot !== sl || !free.has(it.id)) return; const g = (gearScore(id, cur.concat([it])) - base) * w8(id); if (g > 0.01 && (!best || g > best.g)) best = {id, sl, it, g}; }); });
  });
  if (!best) break;
  eq[best.id][best.sl] = best.it.id; free.delete(best.it.id);
 }
 const after = sqPow(eq);
 if (after + 0.5 < before){ sfx('tap'); toast('Your squad is already wearing its best gear.'); return 0; }
 S.gear.eq = eq; save(); sfx('up');
 toast(Math.round(after) > Math.round(before) ? 'Squad power ' + fmt(Math.round(before)) + ' \u2192 ' + fmt(Math.round(after)) + '.' : 'Everyone already has their best gear.');
 return after - before;
}
function equipItem(iid, id){ gearOk(); const it = itemById(iid); if (!it) return; const w = wearer(iid); if (w) delete S.gear.eq[w][it.slot]; S.gear.eq[id] = S.gear.eq[id] || {}; S.gear.eq[id][it.slot] = iid; save(); }
function unequip(iid){ const w = wearer(iid), it = itemById(iid); if (w && it) delete S.gear.eq[w][it.slot]; save(); }
function sellItem(iid){ const it = itemById(iid); if (!it) return 0; unequip(iid); S.gear.items = S.gear.items.filter(i => i.id !== iid); const v = RM.sellValue(it); S.silver += v; save(); return v; }
let ARM_F = 'all';
function armorySheet(){
 gearOk(); S.gear.fresh = 0;
 const items = S.gear.items.filter(it => ARM_F === 'all' || it.slot === ARM_F).sort((a, b) => (b.r - a.r) || (b.tier - a.tier) || ((b.plus || 0) - (a.plus || 0)));
 const spare = S.gear.items.filter(it => !wearer(it.id) && !it.r), spareV = spare.reduce((a, it) => a + RM.sellValue(it), 0);
 sheet(`<button class="btn small close" id="xs">Close</button><h3>The Armory</h3><p class="sub">${S.gear.items.length} of ${ARMORY_CAP} pieces. Tap a piece to equip, upgrade or sell it.</p>
  <div class="row" style="gap:6px;margin-bottom:10px"><button class="btn blood" id="eqBest">Equip best</button><button class="btn" id="sellSpare" ${spare.length ? '' : 'disabled'}>Sell spare commons${spare.length ? ' (' + fmt(spareV) + ')' : ''}</button></div>
  <div class="afilter">${['all'].concat(SLOTS).map(f => `<button class="${ARM_F === f ? 'on' : ''}" data-f="${f}">${f === 'all' ? 'All' : SLOT_N[f] + 's'}</button>`).join('')}</div>
  <div class="igrid">${items.length ? items.map(it => itemTile(it)).join('') : '<p class="lockmsg" style="grid-column:1/-1;text-align:center;margin:24px 0">Nothing here yet. Bosses drop gear, and the Forge and Altar make it.</p>'}</div>`, 'armsheet');
 $('#xs').onclick = closeSheet;
 $('#eqBest').onclick = () => { equipBest(); armorySheet(); if (TAB === 'warriors') renderWarriors(); };
 const sp = $('#sellSpare'); if (sp) sp.onclick = () => { if (!sp.dataset.sure){ sp.dataset.sure = 1; sp.textContent = 'Tap again to sell ' + spare.length; return; } let v = 0; spare.forEach(it => { v += sellItem(it.id); }); sfx('coin'); toast('Sold ' + spare.length + ' pieces for ' + fmt(v) + ' silver.'); renderTop(); armorySheet(); };
 $$('.afilter button').forEach(b => b.onclick = () => { ARM_F = b.dataset.f; armorySheet(); });
 $$('.igrid .itile').forEach(b => b.onclick = () => { sfx('tap'); itemSheet(b.dataset.iid, armorySheet); });
}
function itemSheet(iid, back){
 const it = itemById(iid); if (!it) return back ? back() : closeSheet();
 const w = wearer(iid), fx = RM.itemFx(it), up = RM.upgradeCost(it), maxed = (it.plus || 0) >= RM.MAX_PLUS, val = RM.sellValue(it);
 const shopL = it.slot === 'charm' ? S.vil.altar : S.vil.forge, shopN = it.slot === 'charm' ? 'Rune Altar' : 'Forge';
 const who = Object.keys(S.owned).map(id => { const cur = eqItems(id), without = cur.filter(x => x.slot !== it.slot); return {id, d:Math.round(gearScore(id, without.concat([it])) - gearScore(id, cur))}; }).sort((a, b) => (S.squad.includes(b.id) - S.squad.includes(a.id)) || b.d - a.d);
 sheet(`<button class="btn small close" id="xs">Back</button><div class="isheet" style="--rc:${rarCol(it)}"><div class="iart">${ART.item(it.slot, it.kind, rarCol(it))}</div>
  <h3 style="color:${rarCol(it)}">${itemTitle(it)}</h3><p class="lockmsg" style="text-align:center">${RM.RARITY[it.r || 0].n} ${SLOT_N[it.slot].toLowerCase()} · tier ${it.tier}${w ? ' · worn by ' + wdef(w).name : ''}</p>
  <div class="ifx">${fxLines(fx).map(l => `<div>${l}</div>`).join('')}</div>
  <div class="row" style="gap:6px;justify-content:center;margin:10px 0">
   ${maxed ? '<button class="btn" disabled>Fully upgraded</button>' : !shopL ? `<button class="btn" disabled>Build the ${shopN} to upgrade</button>` : `<button class="btn blood" id="iUp" ${afford(up) ? '' : 'disabled'}>Upgrade to +${(it.plus || 0) + 1} ${costHTML(up)}</button>`}
   ${w ? '<button class="btn" id="iOff">Take off</button>' : ''}<button class="btn" id="iSell">Sell ${costHTML({silver:val}).replace('short', '')}</button>
  </div>
  <div class="lockmsg" style="margin:6px 0 4px">Give to</div><div class="iwho">${who.map(x => `<button class="${x.id === w ? 'on' : ''}" data-w="${x.id}">${ART.heroArt(wdef(x.id).look)}<b>${wdef(x.id).name}</b><i class="${x.d > 0 ? 'up' : x.d < 0 ? 'dn' : ''}">${x.id === w ? 'wearing' : (x.d > 0 ? '+' : '') + x.d}</i></button>`).join('')}</div></div>`);
 $('#xs').onclick = () => back ? back() : closeSheet();
 const u = $('#iUp'); if (u) u.onclick = () => { if (!afford(up) || maxed) return; pay(up); it.plus = (it.plus || 0) + 1; save(); sfx('up'); vibe([20, 30, 40]); renderTop(); itemSheet(iid, back); };
 const o = $('#iOff'); if (o) o.onclick = () => { unequip(iid); sfx('tap'); itemSheet(iid, back); if (TAB === 'warriors') renderWarriors(); };
 const s = $('#iSell'); s.onclick = () => { if (!s.dataset.sure){ s.dataset.sure = 1; s.innerHTML = 'Tap again to sell'; return; } const v = sellItem(iid); sfx('coin'); toast('Sold for ' + fmt(v) + ' silver.'); renderTop(); back ? back() : closeSheet(); if (TAB === 'warriors') renderWarriors(); };
 $$('.iwho button').forEach(b => b.onclick = () => { if (b.dataset.w === w) return; equipItem(iid, b.dataset.w); sfx('up'); toast(itemTitle(it) + ' given to ' + wdef(b.dataset.w).name + '.'); itemSheet(iid, back); if (TAB === 'warriors') renderWarriors(); });
}
function slotPicker(id, slot){
 const cur = eqItems(id), curIt = cur.find(x => x.slot === slot), without = cur.filter(x => x.slot !== slot), base = gearScore(id, cur);
 const list = gearOk().items.filter(it => it.slot === slot).map(it => ({it, d:Math.round(gearScore(id, without.concat([it])) - base)})).sort((a, b) => b.d - a.d);
 sheet(`<button class="btn small close" id="xs">Back</button><h3>${wdef(id).name}: ${SLOT_N[slot]}</h3><p class="sub">Numbers show how much stronger ${wdef(id).name} gets. Gear worn by someone else moves over.</p>
  ${curIt ? '<button class="btn wide" id="pOff" style="margin-bottom:8px">Take off ' + itemTitle(curIt) + '</button>' : ''}
  <div class="igrid">${list.length ? list.map(x => itemTile(x.it, {delta:x.it === curIt ? 0 : x.d})).join('') : `<p class="lockmsg" style="grid-column:1/-1;text-align:center;margin:20px 0">No ${SLOT_N[slot].toLowerCase()}s yet. ${slot === 'charm' ? 'The Rune Altar binds charms.' : 'The Forge makes them.'} Bosses drop them too.</p>`}</div>`);
 $('#xs').onclick = () => warriorSheet(id);
 const po = $('#pOff'); if (po) po.onclick = () => { unequip(curIt.id); warriorSheet(id); renderWarriors(); };
 $$('.igrid .itile').forEach(b => b.onclick = () => { equipItem(b.dataset.iid, id); sfx('up'); warriorSheet(id); renderWarriors(); });
}
function gearRowHTML(id){
 return `<div class="gearrow">${SLOTS.map(s => { const it = eqItems(id).find(x => x.slot === s); return `<button class="gslot ${it ? 'r' + it.r : 'empty'}" data-slot="${s}" style="--rc:${it ? rarCol(it) : '#4a3a2c'}">${it ? ART.item(s, it.kind, rarCol(it)) : `<span class="gq">+</span>`}<small>${it ? itemTitle(it) : SLOT_N[s]}</small></button>`; }).join('')}</div>`;
}
// Forge, Altar and War Camp workshops inside their building sheets
function workshopHTML(id, l){
 if (id === 'forge' || id === 'altar'){
  if (!l) return `<p class="lockmsg" style="margin-top:10px">Build it to ${id === 'forge' ? 'forge weapons and armor' : 'bind charms'}.</p>`;
  const t = Math.min(6, l), slots = id === 'forge' ? ['weapon', 'armor'] : ['charm'];
  return `<div class="workshop"><div class="lockmsg">${id === 'forge' ? 'Forge' : 'Bind'} tier ${t} gear. Higher ${id === 'forge' ? 'Forge' : 'Altar'} levels make better tiers and rarer pieces.</div>${slots.map(s => { const c = RM.craftCost(s, t); return `<button class="btn blood wide craft" data-s="${s}" ${afford(c) ? '' : 'disabled'}>${ART.item(s, s === 'weapon' ? 'axe' : s === 'armor' ? 'mail' : 'amulet', '#f0c060')}<span>${SLOT_N[s]}</span>${costHTML(c)}</button>`; }).join('')}<button class="btn wide" id="toArm">Open the Armory</button></div>`;
 }
 if (id === 'camp'){
  if (!l) return '';
  return `<div class="workshop"><div class="lockmsg">Arm your troops. Each kit level gives that whole troop type +10% life and attack. Kits go up to the War Camp's level.</div>${RM.TROOPS.map(t => { const k = gearOk() && S.kit[t.id] || 0, c = RM.kitCost(k), cap = Math.min(RM.KIT_MAX, l); return `<div class="kitrow">${ART.band(t.id, 'mini')}<span><b>${t.n}</b><small>Kit ${k} of ${RM.KIT_MAX}</small></span>${k >= cap ? `<button class="btn small" disabled>${k >= RM.KIT_MAX ? 'Full' : 'Raise camp'}</button>` : `<button class="btn small blood kitup" data-t="${t.id}" ${afford(c) ? '' : 'disabled'}>${costHTML(c)}</button>`}</div>`; }).join('')}</div>`;
 }
 return '';
}
function wireWorkshop(id){
 $$('.craft').forEach(b => b.onclick = () => {
  const t = Math.min(6, S.vil[id === 'forge' ? 'forge' : 'altar']), c = RM.craftCost(b.dataset.s, t); if (!afford(c)) return;
  if (gearOk().items.length >= ARMORY_CAP){ toast('The Armory is full. Sell something first.'); return; }
  pay(c); const it = addItem(RM.makeItem(b.dataset.s, t, Math.random, S.vil[id] || 0)); save(); renderTop(); sfx(it.r >= 3 ? 'ult' : 'up'); vibe(it.r >= 3 ? [30, 40, 80] : [20]);
  craftReveal(it, id);
 });
 $$('.kitup').forEach(b => b.onclick = () => { const k = S.kit[b.dataset.t] || 0, c = RM.kitCost(k); if (!afford(c) || k >= Math.min(RM.KIT_MAX, S.vil.camp)) return; pay(c); S.kit[b.dataset.t] = k + 1; save(); sfx('up'); renderTop(); buildingSheet('camp'); });
 const ta = $('#toArm'); if (ta) ta.onclick = () => armorySheet();
}
function craftReveal(it, from){
 const best = Object.keys(S.owned).map(id => { const cur = eqItems(id); return {id, d:Math.round(gearScore(id, cur.filter(x => x.slot !== it.slot).concat([it])) - gearScore(id, cur))}; }).sort((a, b) => (S.squad.includes(b.id) - S.squad.includes(a.id)) || b.d - a.d)[0];
 sheet(`<div class="result reveal" style="--rc:${rarCol(it)}"><div class="lockmsg">${RM.RARITY[it.r].n}</div><div class="iart big">${ART.item(it.slot, it.kind, rarCol(it))}</div><div class="big" style="color:${rarCol(it)};font-size:clamp(20px,6vw,28px)">${itemTitle(it)}</div>
  <div class="ifx">${fxLines(RM.itemFx(it)).map(l => `<div>${l}</div>`).join('')}</div>
  <div class="row" style="justify-content:center;gap:6px;margin-top:10px">${best && best.d > 0 ? `<button class="btn blood" id="cEq">Give to ${wdef(best.id).name} (+${best.d})</button>` : ''}<button class="btn" id="cKeep">Keep in Armory</button></div></div>`);
 const e = $('#cEq'); if (e) e.onclick = () => { equipItem(it.id, best.id); toast(itemTitle(it) + ' given to ' + wdef(best.id).name + '.'); buildingSheet(from); };
 $('#cKeep').onclick = () => buildingSheet(from);
}
// ---------- TAP TO KNOW + HELP MODE (v1.9) ----------
// Tap anything informational (or long-press anything in battle) for a short card. The ? button turns on
// help mode: the next taps explain instead of act. Every card closes with a tap.
const Help = (() => {
 let on = false, pressT = 0, suppress = false;
 const hr = n => `${fmt(Math.round(n))} an hour`;
 const B_ = () => typeof B !== 'undefined' ? B : null;
 const unitOf = el => { const b = B_(); return b && el && el.dataset.uid ? b.all().find(u => u.uid === el.dataset.uid) : null; };
 const CUR = {
  silver:() => ({i:ART.ICON.silver, t:'Silver', b:['The everyday coin of the north.', '<b>Spend it on</b> leveling warriors, building and upgrading the village, and training troops.', '<b>Get more</b> by winning fights, collecting from the <b>Mead Hall</b> (' + hr(RM.idleRate(S.vil.mead)) + ' now), the Daily Blessing, and Raids.'], n:S.silver}),
  iron:() => ({i:ART.ICON.iron, t:'Iron', b:['Raw ore for walls and weapons.', '<b>Spend it on</b> every building upgrade, the Jarl\'s Hall included, and on training troops.', '<b>Get more</b> from the <b>Mine</b> in your Village (' + (S.vil.mine ? hr(RM.mineRate(S.vil.mine)) : 'build one first, it\'s on the right of the map') + '), boss fights, Raids and Night Raids.'], n:S.iron}),
  runes:() => ({i:ART.ICON.runes, t:'Bone Runes', b:['Carved bone, rare and old.', '<b>Spend them</b> to recruit new warriors in the Warriors tab.', '<b>Get more</b> from Deeds (the book icon), first-time boss kills, the <b>Lookout</b> (' + (S.vil.lookout ? RM.runeRate(S.vil.lookout) + ' an hour' : 'build one first') + ') and Raids.'], n:S.runes}),
 };
 const TABS = {saga:['The Saga', 'The story path. Clear each realm\'s fights to reach its boss. Every boss opens the next realm.'], warriors:['Warriors', 'Your squad. Level them up with silver, recruit new ones with bone runes, and pick who fights.'], village:['Village', 'Your home. Build to earn silver, iron and runes while you\'re away, and to defend against Night Raids.'], raid:['War', 'Raids, the weekly Warband Boss you share with friends, and the Arena where you raid their villages.']};
 // each rule: [selector, (element) => card]
 const RULES = [
  ['.cur', el => CUR[el.id.replace('cur-', '')]()],
  ['#helpBtn, #helpB', () => ({t:'Help', b:['Tap <b>?</b>, then tap anything to learn what it is. Tap <b>?</b> again to stop.', 'You can also press and hold things in battle.']})],
  ['#bookBtn', () => ({t:'Saga Journal', b:['Your Deeds (achievements that pay bone runes), stats and records.']})],
  ['#gearBtn', () => ({t:'Settings', b:['Sound, speed, effects, your warband, backups, and installing the game.']})],
  ['.tab', el => ({t:TABS[el.dataset.tab][0], b:[TABS[el.dataset.tab][1]]})],
  ['.yulecard', () => ({t:'The Long Night', b:['A Yule event that ends when the year does. Twelve hunts in three legs, each ending in a boss, out to the Yule Cat.', 'Hunts grow with the realm you are fighting in. Every win pays Yule Embers; first wins pay the most.']})],
  ['.ember', () => ({t:'Yule Embers', b:['Earned in the Long Night. Every hunt you win pays some; the first win of each hunt pays the most.']})],
  ['.bless', () => ({t:'Daily Blessing', b:['Your first win each day pays extra silver, iron and runes. Missing a day costs nothing.']})],
  ['.node[data-r]', el => { const r = +el.dataset.r, s = +el.dataset.s, R = RM.REALMS[r]; const boss = el.classList.contains('boss'); return {t:boss ? R.boss.n : R.name + ', fight ' + (s + 1), b:[boss ? 'The realm\'s boss. Beat it to open the next realm and win a relic.' : 'A fight in ' + R.name + '. Win it to move along the path.', el.classList.contains('lock') ? '<b>Locked.</b> Clear the fight before it first.' : el.classList.contains('done') ? 'Cleared. Replay it any time for more loot.' : 'Tap it to see the enemies and fight.']}; }],
  ['.wcard', el => { const w = wdef(el.dataset.id), own = S.owned[w.id]; return {t:w.name + ', ' + w.title, b:[w.role ? '<b>' + w.role + '.</b> ' + (w.lore || '') : (w.lore || ''), own ? 'Level ' + own + '. Tap to see skills, level up, or give a relic.' : 'Not recruited yet. Costs ' + w.cost + ' bone runes.']}; }],
  ['#vmap .bld', el => bldCard(el.dataset.b)],
  ['#bhud', () => ({t:'Raid replay', b:['The raid plays out exactly as it happened. <b>1x 2x 4x</b> change the speed, <b>Skip</b> jumps to the end.', 'Drag the map to look around; the camera stops following the fight once you do.']})],
  ['#vEditBtn', () => ({t:'Edit layout', b:['Move your buildings, draw your walls and place extra towers and pits. Where things stand will matter when the dead raid you.']})],
  ['#vedit .vmodes', () => ({t:'Edit tools', b:['<b>Move</b>: drag a building. Green means it fits, red means it does not.', '<b>Draw walls</b>: drag along the ground to lay palisade. <b>Erase walls</b>: drag over pieces to pull them up.', 'Two fingers always move the map.']})],
  ['#vmap .vilcv', () => window.VIL && VIL.lastPick && Help.isOn() && !vEdit ? bldCard(VIL.lastPick) : null],  // hold-to-explain stays off the map: a slow start to a drag must not pop a card
  ['#coffers', () => ({t:'Coffers', b:['What your village has earned while you were away. Tap <b>Collect</b> to take it.', 'Silver comes from the Mead Hall, iron from the Mine, runes from the Lookout. Upgrade them to earn faster.']})],
  ['#nightCard', () => ({t:'Night Raid', b:['Every 8 hours the dead come for your village. Tap Defend to fight them off.', 'Your squad, Garrison, walls, towers and pits all fight. Lose and they empty your coffers.']})],
  ['#armyCard', () => ({t:'Troops', b:['Train Spearmen, Bowmen and Berserkers at the War Camp.', 'Your <b>Skirmish Band</b> fights beside your squad. Your <b>Garrison</b> stays home and defends.', 'Troops who die are gone, but the Infirmary saves some.']})],
  ['.wband', () => ({t:'Your warband', b:['Your group of friends. Everyone types the same group code.', 'You share one Warband Boss and can raid each other\'s villages.']})],
  ['.board', () => ({t:'Who hit hardest', b:['Everyone\'s wounds on this week\'s Warband Boss. Kill it together and everyone who hit it claims the spoils.']})],
  ['.feed', () => ({t:'The warband feed', b:['Who joined, who hit the boss, who raided whom. Raids on your village show in red.']})],
  ['.wbar', () => ({t:'Shared boss life', b:['The Warband Boss\'s life for the whole group this week. Every fight by anyone chips it down.']})],
  ['#skills .sk[data-sid]', el => { const s = RM.SKILLS[el.dataset.sid]; return {i:'<em class="hrune">' + s.rune + '</em>', t:s.name, b:[s.desc, s.kind === 'ult' ? '<b>Ultimate.</b> Ready when the warrior\'s rage bar is full. Rage fills as they hit and get hit.' : s.cd ? 'Used, then rests for ' + s.cd + ' turns.' : 'Always ready.']}; }],
  ['#party .card', el => { const u = unitOf(el); if (!u) return null; if (u.troop) return {t:u.name, b:['Your Skirmish Band. ' + RM.survivors(u) + ' of ' + u.n + ' still standing.', 'They hit weaker as they fall. Survivors go home after the fight.']}; const pv = RM.PASSIVES[u.id]; return {t:u.name + ', level ' + u.level, b:[Math.ceil(u.hp) + ' of ' + u.max + ' life. Rage ' + Math.floor(u.rage) + '%.', pv ? '<b>' + pv.n + ':</b> ' + pv.d : '', u.relic && relicDef(u.relic) ? '<b>' + relicDef(u.relic).n + ':</b> ' + relicDef(u.relic).d : '', 'The bar under them is rage. Full rage unlocks their Ultimate.']}; }],
  ['.foe', el => { const u = unitOf(el); if (!u) return null; const af = u.affix && (typeof u.affix === 'object' ? u.affix : RM.AFFIXES.find(a => a.id === u.affix)); return {t:u.name + (u.title ? ', ' + u.title : ''), b:[Math.ceil(u.hp) + ' of ' + u.max + ' life.', u.boss && u.sigDesc ? '<b>Signature:</b> ' + u.sigDesc : '', u.trick ? '<b>' + u.trick.n + ':</b> ' + ({dot:'its hits leave wounds that hurt every turn.', blind:'its hits can blind, so your next attack may miss.', aoe:'it can hit your whole squad at once.'}[u.trick.k] || 'it ' + u.trick.d + '.') : '', af ? '<b>Elite, ' + af.n + ':</b> ' + af.d + '.' : '', u.mindReader ? '<b>She watches you.</b> She learns the moves you pick yourself.' : '', 'Tap it to make it your target.']}; }],
  ['#autoT', () => ({t:'Auto or Manual', b:['<b>Auto</b>: your warriors choose their own moves.', '<b>Manual</b>: you pick each move and target.']})],
  ['#speedB', () => ({t:'Battle speed', b:['Tap to switch between 1x, 2x and 3x.']})],
  ['#fleeB', () => ({t:'Flee', b:['Leave the fight. You keep nothing from it, and troops who fell stay fallen.']})],
  ['#vchips .vchip, #vchips span', () => ({t:'Village defenses', b:['Your walls, towers, pits and lookout are fighting in this battle.', 'Walls cut damage, towers shoot every round, pits hit on round 1, the lookout makes your side faster.']})],
  ['.rchip', () => ({t:'Rival village', b:['Their power, Arena rating and defenses. Higher walls and towers mean a harder raid.']})],
  ['.cost', el => CUR[el.dataset.cur] ? CUR[el.dataset.cur]() : null],
  ['#armBtn', () => ({t:'The Armory', b:['Every weapon, armor and charm you own. Equip, upgrade or sell them here.']})],
  ['#bestBtn, #eqBest', () => ({t:'Equip best', b:['One tap gives every warrior the gear that helps them most. Your squad gets first pick.', 'Old gear goes back to the Armory to hand out or sell.']})],
  ['.itile, .lootitem', el => { const it = itemById(el.dataset.iid) || (el.classList.contains('lootitem') ? null : null); return it ? {i:ART.item(it.slot, it.kind, rarCol(it)), t:itemTitle(it), b:[RM.RARITY[it.r || 0].n + ' ' + SLOT_N[it.slot].toLowerCase() + ', tier ' + it.tier + '.', fxLines(RM.itemFx(it)).join(', ') + '.', 'Rarer pieces are stronger. Tier comes from where it was found or how big your Forge or Altar is.']} : {t:'Gear', b:['Weapons add attack, armor adds life and defense, charms carry a special power.']}; }],
  ['.gslot', el => ({t:SLOT_N[el.dataset.slot] + ' slot', b:[{weapon:'Weapons add attack.', armor:'Armor adds life and defense.', charm:'Charms carry a special power: crits, rage, speed, life drain, healing, Ultimate damage or a ward.'}[el.dataset.slot], 'Tap to choose what goes here.']})],
  ['.craft', el => ({t:el.dataset.s === 'charm' ? 'Bind a charm' : 'Forge ' + (el.dataset.s === 'armor' ? 'armor' : 'a weapon'), b:['Makes a random ' + el.dataset.s + ' at your building\'s tier. Rarity is luck, and a bigger building improves the odds.']})],
  ['.kitrow', () => ({t:'Troop kits', b:['Each level gives every troop of that type +10% life and attack, for good.']})],
 ];
 function find(el){
  for (const [sel, fn] of RULES){ const t = el.closest && el.closest(sel); if (t){ const c = fn(t); if (c) return {c, t}; } }
  const d = el.closest && el.closest('[data-help]'); if (d) return {c:{t:d.dataset.helpT || 'About this', b:[d.dataset.help]}, t:d};
  return null;
 }
 function card(c, target){
  close();
  const tip = document.createElement('div'); tip.id = 'tipcard';
  tip.innerHTML = `<div class="th">${c.i ? `<span class="ti">${c.i}</span>` : ''}<b>${c.t}</b>${c.n != null ? `<span class="tn">${fmt(c.n)}</span>` : ''}</div>${c.b.filter(Boolean).map(x => `<p>${x}</p>`).join('')}<div class="tx">${on ? 'Tap something else, or ? to finish' : 'Tap anywhere to close'}</div>`;
  $('#app').appendChild(tip);
  const a = $('#app').getBoundingClientRect(), r = target.getBoundingClientRect(), h = tip.offsetHeight, w = tip.offsetWidth;
  let top = r.bottom - a.top + 8; if (top + h > a.height - 10) top = Math.max(10, r.top - a.top - h - 8);
  const left = Math.max(10, Math.min(a.width - w - 10, r.left - a.left + r.width / 2 - w / 2));
  tip.style.top = top + 'px'; tip.style.left = left + 'px';
  const arrowX = Math.max(14, Math.min(w - 14, r.left - a.left + r.width / 2 - left)); tip.style.setProperty('--ax', arrowX + 'px'); tip.classList.toggle('up', top < r.top - a.top);
  requestAnimationFrame(() => tip.classList.add('on'));
  try { sfx('tap'); } catch (e) {}
 }
 function close(){ const t = $('#tipcard'); if (t) t.remove(); }
 function syncPlace(){ document.body.classList.toggle('help-battle', on && $('#battle').classList.contains('on')); }
 function setOn(v){
  on = v; document.body.classList.toggle('help-on', on); document.body.classList.toggle('help-battle', on && $('#battle').classList.contains('on')); $$('.helpbtn').forEach(b => b.classList.toggle('on', on));
  close();
 }
 // things that do nothing when tapped get their card on a plain tap
 const PASSIVE = '.cur, #coffers .cof, .wbar, .rchip, #vchips, .board, .feed, .wband .lockmsg';
 function onTap(e){
  const tip = $('#tipcard');
  if (suppress){ suppress = false; e.preventDefault(); e.stopPropagation(); return; } // the click that follows a hold
  if (e.target.closest('.helpbtn')){ return; }
  if (on){
   if (e.target.closest('#coach')) return;
   let tgt = e.target;
   if (e.target.closest('#tipcard')){ close(); tgt = document.elementFromPoint(e.clientX, e.clientY) || tgt; }
   const f = find(tgt); e.preventDefault(); e.stopPropagation(); syncPlace();
   if (f) card(f.c, f.t); else card({t:'Nothing to explain here', b:['Try a button, an icon, a building or a warrior.']}, tgt);
   return;
  }
  if (tip){ close(); if (!e.target.closest(PASSIVE)) return; e.preventDefault(); e.stopPropagation(); return; }
  if (e.target.closest(PASSIVE)){ const f = find(e.target); if (f){ e.preventDefault(); e.stopPropagation(); card(f.c, f.t); } }
 }
 return {
  init(){
   document.addEventListener('click', onTap, true);
   // press and hold anything to learn about it, even things that act on a tap
   document.addEventListener('pointerdown', e => {
    clearTimeout(pressT); suppress = false; if (on || e.target.closest('#coach, #tipcard, .helpbtn') || $('#coach').classList.contains('on') || $('#veil').classList.contains('on')) return;
    const x = e.clientX, y = e.clientY;
    pressT = setTimeout(() => { const f = find(e.target); if (f){ suppress = true; card(f.c, f.t); try { navigator.vibrate && navigator.vibrate(12); } catch (er) {} } }, 480);
    const cancel = ev => { if (!ev || ev.type !== 'pointermove' || Math.hypot(ev.clientX - x, ev.clientY - y) > 10){ clearTimeout(pressT); off(); } };
    const off = () => { removeEventListener('pointerup', cancel, true); removeEventListener('pointermove', cancel, true); removeEventListener('pointercancel', cancel, true); };
    addEventListener('pointerup', cancel, true); addEventListener('pointermove', cancel, true); addEventListener('pointercancel', cancel, true);
   }, true);
   document.addEventListener('contextmenu', e => { if (e.target.closest('#app')) e.preventDefault(); });
   $$('.helpbtn').forEach(b => b.onclick = e => { e.stopPropagation(); setOn(!on); });
  },
  off(){ if (typeof on !== 'undefined' && on) setOn(false); else close(); },
  explain(el){ const f = find(el); if (f) card(f.c, f.t); return f; },
  isOn:() => on,
 };
})();
// ---------- THE WHISPERING (v1.8) ----------
// The Hel-Maiden notices the player: the clock, absences, habits, the warband, the battery, the real moon.
// Everything she "knows" is read on this phone and never sent anywhere. Never fakes a system alert.
const Whisper = (() => {
 const RUNES = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
 const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
 const word = n => n <= 10 ? NUM[n] : String(n);
 const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
 let ambientUsed = false, F = null, queue = Promise.resolve(), battery = null, gen = 0, waiting = 0, glitching = false;
 const on = () => S.set.whisper !== false;
 const low = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
 function W(){ if (!S.whisper || typeof S.whisper !== 'object') S.whisper = {}; const w = S.whisper; w.moves = w.moves || {}; return w; }
 function show(text, opt){
  if (!on() || waiting >= 2) return Promise.resolve(); // at most one line waits behind the one showing
  opt = opt || {}; const g = gen; waiting++;
  queue = queue.then(() => new Promise(res => {
   waiting--;
   const el = $('#whisper'); if (!el || !on() || g !== gen) return res(); // switched off, or its fight is over
   const p = el.querySelector('p'); p.innerHTML = '';
   String(text).split(' ').forEach((w, i) => { const s = document.createElement('span'); s.textContent = w; s.style.animationDelay = (i * 0.11) + 's'; if (i) p.appendChild(document.createTextNode(' ')); p.appendChild(s); });
   el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
   if (S.set.sfx) try { navigator.vibrate && navigator.vibrate([70, 130, 70, 900, 70, 130, 70]); } catch (e) {}
   if (opt.glitch) glitch();
   setTimeout(() => { el.classList.remove('on'); setTimeout(res, 500); }, Math.max(2600, 900 + text.length * 55));
  }));
  return queue;
 }
 function glitch(){
  if (!on() || low() || glitching) return;
  glitching = true;
  const app = $('#app'); app.classList.remove('glitch'); void app.offsetWidth; app.classList.add('glitch');
  const nodes = $$('#app h2, #app .bname, #app .sub, #bn, #bs').filter(n => n.offsetParent && n.children.length === 0).slice(0, 8);
  const keep = nodes.map(n => n.textContent), rot = nodes.map(n => (n.textContent = n.textContent.replace(/[A-Za-z]/g, () => RUNES[Math.floor(Math.random() * RUNES.length)])));
  setTimeout(() => { nodes.forEach((n, i) => { if (n.isConnected && n.textContent === rot[i]) n.textContent = keep[i]; }); app.classList.remove('glitch'); glitching = false; }, 520); // only restore text nobody rewrote meanwhile
 }
 // real moon phase, 0 new, .5 full
 function moon(){ const syn = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14); const d = ((Date.now() - ref) / 86400000) % syn; return (d < 0 ? d + syn : d) / syn; }
 function fullMoon(){ const m = moon(); return m > 0.45 && m < 0.55; }
 function clock(){ const d = new Date(); let h = d.getHours() % 12; if (!h) h = 12; return h + ':' + String(d.getMinutes()).padStart(2, '0'); }
 function favMove(){ const m = W().moves; let best = null, n = 0; for (const k in m) if (m[k] > n && RM.SKILLS[k] && k !== 'strike'){ best = k; n = m[k]; } return n >= 3 ? best : null; }
 function topFallen(){ const f = (S.stats && S.stats.fell) || {}; let id = null, n = 0; for (const k in f) if (f[k] > n){ id = k; n = f[k]; } return id && n >= 5 && wdef(id) ? {name:wdef(id).name, n} : null; }
 function friendLine(){
  if (!netOn() || !NET.cache.at) return null;
  const raid = NET.cache.feed.find(e => e.target === NET.uid && e.uid !== NET.uid && Date.now() - (+e.at || 0) < 3 * 86400000);
  if (raid && raid.name) return cleanName(raid.name) + ' raided your village while you slept. I watched them do it.';
  const SB = sharedBoss(), top = SB.hits.find(h => h.uid !== NET.uid);
  if (top && top.total > S.wb.wkPts) return top.name + ' hit me harder than you this week.';
  return null;
 }
 return {
  fullMoon, glitch,
  init(){
   try { navigator.getBattery && navigator.getBattery().then(b => { battery = b; }).catch(() => {}); } catch (e) {}
   document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden'){ store.set('ravenmarrow.seen', String(Date.now())); if (F && B && !B.result()) F.left = true; } // its own slot, so it never rewrites the save
    else if (F && F.left && !F.saidLeft && F.said < 3 && B && !B.result()){ F.saidLeft = true; F.said++; F.left = false; setTimeout(() => show('Where did you go? I waited right here.', {glitch:true}), 600); }
   });
   addEventListener('deviceorientation', e => {
    if (!F || !F.hel || F.flipped || e.beta == null) return;
    if (e.beta < -50){ F.flipped = true; const m = $('#flipmsg'); if (m && on()){ m.classList.add('on'); setTimeout(() => m.classList.remove('on'), 4500); } }
   });
  },
  // called when the player taps Continue: at most one of these per session
  onOpen(){
   const w = W(), now = Date.now(), seen = Math.max(+store.get('ravenmarrow.seen') || 0, w.lastSeen || 0), away = seen ? (now - seen) / 86400000 : 0, h = new Date().getHours();
   w.lastSeen = now; store.set('ravenmarrow.seen', String(now)); save();
   if (!on() || !S.tut.done || ambientUsed) return;
   let line = null;
   if (away >= 2){ line = cap(word(Math.floor(away))) + ' days. I counted every one.'; w.claws = now; }
   else if (h >= 0 && h < 4) line = 'It\'s ' + clock() + '. Everyone you love is asleep. Except me.';
   else if (battery && battery.level <= 0.1 && !battery.charging) line = 'Your little light is dying. So are you.';
   else if (fullMoon() && Math.random() < 0.5) line = 'The moon is full tonight. Look up. I\'m closer.';
   if (!line) return;
   ambientUsed = true; save();
   setTimeout(() => show(line, {glitch:true}), 1600);
  },
  claws(){ const c = W().claws; return c && Date.now() - c < 86400000; },
  // battle hooks
  fightStart(bossF){
   F = null; if (!bossF) return;
   const hel = /Hel-Maiden/.test(bossF.name);
   F = {hel, picks:{}, said:0, manual:false, saidAuto:false, left:false, saidLeft:false, flipped:false};
   if (hel) bossF.mindReader = true;
   if (!on()) return;
   const lines = [];
   const fl = topFallen(); if (fl) lines.push(fl.name + ' has died for you ' + fl.n + ' times. They\'re starting to wonder why.');
   const fled = (S.stats && S.stats.fled) || 0; if (fled >= 5) lines.push('You fled ' + fled + ' times. They remember who ran.');
   const fr = friendLine(); if (fr) lines.push(fr);
   if (lines.length && (hel || Math.random() < 0.5)){ F.said++; show(lines[Math.floor(Math.random() * lines.length)], {glitch:hel}); }
  },
  fightEnd(){ F = null; gen++; },
  beforeUse(u, sid, manual){
   if (!F || !B) return;
   if (manual){
    F.manual = true; W().moves[sid] = (W().moves[sid] || 0) + 1;
    F.picks[sid] = (F.picks[sid] || 0) + 1;
    if (F.hel){
     const fav = favMove();
     if (fav === sid && Math.random() < 0.35) B.readNext = true; // she slips the move she knows you love
     if (F.picks[sid] === 2 && sid !== 'strike' && RM.SKILLS[sid] && F.said < 3){ F.said++; show(RM.SKILLS[sid].name + ' again? You always reach for ' + RM.SKILLS[sid].name + '.'); }
    }
   } else if (F.hel && F.manual && !F.saidAuto && F.said < 3 && on()){ F.saidAuto = true; F.said++; show('...I can\'t hear their thoughts anymore.', {glitch:true}); }
  },
  afterUse(){ if (B) B.readNext = false; },
  readMiss(){ if (F && F.said < 4 && Math.random() < 0.5){ F.said++; show('I saw that coming.'); } },
  seerLie(){ // How to Play, after reaching Hel: the Seer's opening line is overwritten for a moment
   if (!on() || !S.cleared || (S.cleared[2] || 0) < 1 || Math.random() > 0.25) return;
   setTimeout(() => { const t = $('#veil .howsheet h3'); if (!t) return; const k = t.textContent; t.textContent = 'Trust the Seer... she lies.'; t.classList.add('lie'); glitch(); setTimeout(() => { if (t.isConnected){ t.textContent = k; t.classList.remove('lie'); } }, 1400); }, 1500);
  },
 };
})();
// ---------- ATMOSPHERE + MAGIC (v1.7) ----------
// Two canvases: #atmo sits behind the UI for weather, #fxc sits above it for combat sparks and lightning.
const ATMO = (() => {
 const W = {mode:'', parts:[], fx:[], bolts:[], next:0, raf:0, last:0, w:0, h:0, dpr:1, on:true, low:false, flashA:0, flashC:'#fff', want:'', lastFlash:0, skip:false, glowG:null};
 let cv, cx, fv, fc, sprites = {};
 const PRESET = {
  barrow:{ash:28, ember:12, emberCol:'#ff4a3a', bolt:[14, 28], boltCol:'#ff5a5a', sheet:true},
  ironwood:{fly:22, flyCol:'#d8f060', leaf:10},
  helgate:{snow:70, bolt:[16, 30], boltCol:'#bfe0ff'},
  roots:{ember:46, emberCol:'#ff8a3a', ash:10, glow:'#ff6a2a'},
  drowned:{rain:110, bolt:[6, 14], boltCol:'#d8f4ff'},
  village:{ember:22, emberCol:'#ffb347', fly:10, flyCol:'#f0d070'},
  yule:{snow:120, bolt:[22, 40], boltCol:'#a8e8ff'},
 };
 const rnd = (a, b) => a + Math.random() * (b - a);
 function flashOK(){ const t = performance.now(); if (W.low || t - W.lastFlash < 450) return false; W.lastFlash = t; return true; }
 function sprite(col, r){ const k = col + r; if (sprites[k]) return sprites[k]; const c = document.createElement('canvas'), s = r * 2; c.width = c.height = s; const g = c.getContext('2d'), gr = g.createRadialGradient(r, r, 0, r, r, r); gr.addColorStop(0, col); gr.addColorStop(.25, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, s, s); return (sprites[k] = c); }
 function size(){ if (!cv) return; const a = $('#app').getBoundingClientRect(); W.w = a.width; W.h = a.height; W.dpr = Math.min(2, window.devicePixelRatio || 1); [cv, fv].forEach(c => { c.width = Math.round(W.w * W.dpr); c.height = Math.round(W.h * W.dpr); }); cx.setTransform(W.dpr, 0, 0, W.dpr, 0, 0); fc.setTransform(W.dpr, 0, 0, W.dpr, 0, 0); W.glowG = null; }
 function spawn(kind, P, fresh){
  const p = {k:kind, x:rnd(0, W.w), y:fresh ? rnd(0, W.h) : 0, a:rnd(.3, 1)};
  if (kind === 'ash'){ p.y = fresh ? p.y : -6; p.vx = rnd(-6, 10); p.vy = rnd(10, 26); p.r = rnd(.8, 1.8); p.c = '#cbb8b0'; }
  if (kind === 'ember'){ p.y = fresh ? p.y : W.h + 6; p.vx = rnd(-8, 8); p.vy = -rnd(18, 48); p.r = rnd(1, 2.4); p.c = P.emberCol; p.ph = rnd(0, 6); }
  if (kind === 'fly'){ p.vx = rnd(-10, 10); p.vy = rnd(-6, 6); p.r = rnd(1.6, 2.6); p.c = P.flyCol; p.ph = rnd(0, 6); p.y = rnd(W.h * .35, W.h * .95); }
  if (kind === 'leaf'){ p.y = fresh ? p.y : -8; p.vx = rnd(4, 16); p.vy = rnd(18, 32); p.r = rnd(2, 3.4); p.c = ['#8a4a1a', '#6a3a14', '#a8641e'][Math.floor(rnd(0, 3))]; p.ph = rnd(0, 6); }
  if (kind === 'snow'){ p.y = fresh ? p.y : -6; p.vx = rnd(-14, 4); p.vy = rnd(14, 40); p.r = rnd(.8, 2.4); p.c = '#eef4ff'; p.ph = rnd(0, 6); }
  if (kind === 'rain'){ p.y = fresh ? p.y : -20; p.vx = -90; p.vy = rnd(560, 760); p.r = rnd(10, 18); p.c = '#9fc4d8'; p.a = rnd(.15, .4); }
  return p;
 }
 function setMode(m){
  if (W.mode === m) return; W.mode = m; W.parts = []; W.glowG = null; const P = PRESET[m]; if (!P || W.low) return;
  const cut = W.low ? 3 : 1;
  ['ash', 'ember', 'fly', 'leaf', 'snow', 'rain'].forEach(k => { for (let i = 0; i < Math.round((P[k] || 0) / cut); i++) W.parts.push(spawn(k, P, true)); });
  W.next = performance.now() + (P.bolt ? rnd(3, 8) * 1000 : 1e12);
  wake();
 }
 // a jagged bolt with forks, as a list of polylines
 function bolt(x1, y1, x2, y2, rough, forks){
  const lines = [], main = [[x1, y1]], n = 9, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
  for (let i = 1; i < n; i++){ const t = i / n, o = rnd(-1, 1) * rough * Math.sin(Math.PI * t); main.push([x1 + dx * t + nx * o, y1 + dy * t + ny * o]); }
  main.push([x2, y2]); lines.push(main);
  for (let f = 0; f < (forks || 0); f++){ const s = main[Math.floor(rnd(2, n - 2))], br = [s]; let [bx, by] = s; for (let j = 0; j < 4; j++){ bx += rnd(-1, 1) * rough * .8 + dx * .06; by += rnd(.2, 1) * len * .07; br.push([bx, by]); } lines.push(br); }
  return lines;
 }
 function strokeBolt(ctx, lines, col, a, wdt){
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  [[wdt * 4, .18], [wdt * 1.8, .45], [wdt * .7, 1]].forEach(([lw, al], i) => { ctx.strokeStyle = i === 2 ? '#ffffff' : col; ctx.globalAlpha = a * al; ctx.lineWidth = lw; lines.forEach((ln, k) => { ctx.lineWidth = k ? lw * .5 : lw; ctx.beginPath(); ln.forEach(([x, y], j) => j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }); });
  ctx.restore();
 }
 function sky(col){ // a weather strike from the top of the screen
  const P = PRESET[W.mode] || {}; if (W.low) return;
  if (P.sheet && Math.random() < .55){ if (flashOK()){ W.flashA = .35; W.flashC = col; } return; } // distant heat lightning, no bolt
  const x = rnd(W.w * .1, W.w * .9);
  W.bolts.push({lines:bolt(x, -10, x + rnd(-60, 60), rnd(W.h * .3, W.h * .55), 38, 3), col, t:0, life:.55, w:2.4, layer:'back'});
  if (flashOK()){ W.flashA = .5; W.flashC = col; }
 }
 function frame(now){
  W.raf = 0; if (!W.on || document.hidden) return;
  const busy = W.fx.length || W.bolts.length || W.flashA > .01;
  if (!busy && W.last && now - W.last < 30){ wake(); return; } // weather alone runs at about 30 fps to save battery
  const dt = Math.min(.05, (now - (W.last || now)) / 1000); W.last = now;
  const P = PRESET[W.mode] || {};
  cx.clearRect(0, 0, W.w, W.h); fc.clearRect(0, 0, W.w, W.h);
  // weather
  if (P.glow){ if (!W.glowG){ W.glowG = cx.createLinearGradient(0, W.h, 0, W.h * .55); W.glowG.addColorStop(0, P.glow); W.glowG.addColorStop(1, 'rgba(0,0,0,0)'); } const g = W.glowG; cx.globalAlpha = .1 + .06 * Math.sin(now / 900); cx.fillStyle = g; cx.fillRect(0, W.h * .55, W.w, W.h * .45); cx.globalAlpha = 1; }
  cx.globalCompositeOperation = 'lighter';
  for (const p of W.parts){
   p.x += p.vx * dt; p.y += p.vy * dt;
   if (p.k === 'ember'){ p.ph += dt * 3; p.x += Math.sin(p.ph) * .3; const f = .6 + .4 * Math.sin(p.ph * 2.3); cx.globalAlpha = p.a * f; cx.drawImage(sprite(p.c, 6), p.x - p.r * 2.5, p.y - p.r * 2.5, p.r * 5, p.r * 5); if (p.y < -10) Object.assign(p, spawn('ember', P)); }
   else if (p.k === 'fly'){ p.ph += dt * 1.4; p.vx += Math.sin(p.ph * 1.7) * 4 * dt; p.vy += Math.cos(p.ph * 1.3) * 4 * dt; const f = Math.max(0, Math.sin(p.ph * 2)); cx.globalAlpha = p.a * f; cx.drawImage(sprite(p.c, 8), p.x - 8, p.y - 8, 16, 16); if (p.x < -20 || p.x > W.w + 20 || p.y < W.h * .2 || p.y > W.h + 20) Object.assign(p, spawn('fly', P)); }
   else if (p.k === 'rain'){ cx.globalAlpha = p.a; cx.strokeStyle = p.c; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * .02, p.y - p.r); cx.stroke(); if (p.y > W.h + 20) Object.assign(p, spawn('rain', P)); }
   else { // ash, snow, leaf fall
    if (p.ph !== undefined){ p.ph += dt * 2; p.x += Math.sin(p.ph) * (p.k === 'leaf' ? .9 : .35); }
    cx.globalAlpha = p.a * (p.k === 'ash' ? .5 : .85);
    if (p.k === 'leaf'){ cx.globalCompositeOperation = 'source-over'; cx.fillStyle = p.c; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.ph); cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore(); cx.globalCompositeOperation = 'lighter'; }
    else { cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill(); }
    if (p.y > W.h + 10 || p.x < -20 || p.x > W.w + 20) Object.assign(p, spawn(p.k, P));
   }
  }
  cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
  if (P.bolt && now > W.next){ sky(P.boltCol); W.next = now + rnd(P.bolt[0], P.bolt[1]) * 1000; }
  // bolts
  W.bolts = W.bolts.filter(b => { b.t += dt; if (b.t > b.life) return false; const k = b.t / b.life, a = k < .15 ? 1 : (1 - k) * (Math.random() < .3 ? .5 : 1); if (b.jit && Math.random() < .35) b.lines = bolt(...b.jit, b.rough, 1); strokeBolt(b.layer === 'back' ? cx : fc, b.lines, b.col, a, b.w); return true; });
  // sparks and motes
  fc.globalCompositeOperation = 'lighter';
  W.fx = W.fx.filter(p => { p.t += dt; if (p.t > p.life) return false; p.vy += (p.g || 0) * dt; p.vx *= p.drag || 1; p.vy *= p.drag || 1; p.x += p.vx * dt; p.y += p.vy * dt; const k = 1 - p.t / p.life; fc.globalAlpha = Math.min(1, k * 1.4); const r = p.r * (p.grow ? 1 + p.t * 2 : k * .6 + .4); fc.drawImage(sprite(p.c, 8), p.x - r * 2, p.y - r * 2, r * 4, r * 4); return true; });
  fc.globalAlpha = 1; fc.globalCompositeOperation = 'source-over';
  // full-screen flash
  if (W.flashA > .01){ const f = $('#skyflash'); f.style.background = W.flashC; f.style.opacity = W.flashA.toFixed(2); W.flashA *= Math.pow(.02, dt); } else if (W.flashA){ W.flashA = 0; $('#skyflash').style.opacity = 0; }
  wake();
 }
 function wake(){ if (!W.raf && W.on && !document.hidden && (W.parts.length || W.fx.length || W.bolts.length || W.flashA)) W.raf = requestAnimationFrame(frame); }
 function pt(el){ if (!el) return null; const c = centerOf(el, el.classList && el.classList.contains('foe')); return c; }
 return {
  init(){
   cv = $('#atmo'); fv = $('#fxc'); if (!cv || !fv) return; cx = cv.getContext('2d'); fc = fv.getContext('2d');
   W.low = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
   W.on = S.set.fx !== false; size();
   try { new ResizeObserver(size).observe($('#app')); } catch (e) { addEventListener('resize', size); }
   document.addEventListener('visibilitychange', () => { W.last = 0; wake(); });
   $('#ash').style.display = W.on || W.low ? 'none' : '';
  },
  set(mode){ W.want = mode; if (!cx) return; setMode(W.on ? mode : ''); },
  toggle(on){ W.on = on; if (!cx) return; W.mode = ''; $('#ash').style.display = on || W.low ? 'none' : ''; if (on){ W.last = 0; setMode(W.want); } else { W.parts = []; W.fx = []; W.bolts = []; W.flashA = 0; $('#skyflash').style.opacity = 0; cx.clearRect(0, 0, W.w, W.h); fc.clearRect(0, 0, W.w, W.h); } },
  // combat: lightning from one unit to another
  zap(fromEl, toEl, col, big){ if (!cx || !W.on || W.low) return; const a = pt(fromEl), b = pt(toEl); if (!a || !b) return; const r = Math.max(14, Math.hypot(b.x - a.x, b.y - a.y) * .12); W.bolts.push({lines:bolt(a.x, a.y, b.x, b.y, r, big ? 2 : 1), jit:[a.x, a.y, b.x, b.y], rough:r, col, t:0, life:big ? .55 : .32, w:big ? 2.6 : 1.6}); if (big && flashOK()){ W.flashA = .22; W.flashC = col; } wake(); },
  // combat: a strike from the sky onto one unit
  smite(toEl, col){ if (!cx || !W.on) return; if (W.low){ this.burst(toEl, col, 6); return; } const b = pt(toEl); if (!b) return; W.bolts.push({lines:bolt(b.x + rnd(-40, 40), -10, b.x, b.y, 30, 2), col, t:0, life:.5, w:2.6}); if (flashOK()){ W.flashA = .26; W.flashC = col; } this.burst(toEl, col, 16); wake(); },
  burst(el, col, n, opt){ if (!cx || !W.on) return; const c = pt(el); if (!c) return; opt = opt || {}; for (let i = 0; i < (W.low ? Math.ceil(n / 3) : n); i++){ const an = rnd(0, 6.283), sp = rnd(60, opt.speed || 260); W.fx.push({x:c.x, y:c.y, vx:Math.cos(an) * sp, vy:Math.sin(an) * sp - 40, g:opt.g == null ? 420 : opt.g, drag:.97, r:rnd(1.2, 2.6), c:col, t:0, life:rnd(.4, .8)}); } wake(); },
  rise(el, col, n){ if (!cx || !W.on) return; const c = pt(el); if (!c) return; for (let i = 0; i < (W.low ? 3 : n || 10); i++) W.fx.push({x:c.x + rnd(-c.w * .4, c.w * .4), y:c.y + rnd(0, c.h * .4), vx:rnd(-8, 8), vy:-rnd(40, 90), g:0, drag:.99, r:rnd(1.2, 2.2), c:col, t:-rnd(0, .3), life:rnd(.8, 1.3)}); wake(); },
  charge(el, col){ if (!cx || !W.on || W.low) return; const c = pt(el); if (!c) return; for (let i = 0; i < (W.low ? 4 : 14); i++){ const an = rnd(0, 6.283), d = rnd(40, 70); W.fx.push({x:c.x + Math.cos(an) * d, y:c.y + Math.sin(an) * d, vx:-Math.cos(an) * d * 2.2, vy:-Math.sin(an) * d * 2.2, g:0, drag:.94, r:rnd(1.4, 2.6), c:col, t:0, life:.45}); } for (let i = 0; i < 2; i++){ const an = rnd(0, 6.283); W.bolts.push({lines:bolt(c.x + Math.cos(an) * 50, c.y + Math.sin(an) * 50, c.x, c.y, 10, 0), col, t:-i * .08, life:.25, w:1.2}); } wake(); },
  flash(col, a){ if (!cx || !W.on || !flashOK()) return; W.flashA = a || .3; W.flashC = col; wake(); },
  noteFlash(){ W.lastFlash = performance.now(); },
 };
})();
function realmOf(u){ return u && u.yule ? RM.YULE : RM.REALMS[(u && u.realm) || 0] || RM.REALMS[0]; }
function setBG(r, village, calm){ const R = r === 'yule' ? RM.YULE : RM.REALMS[r]; $('#bg').innerHTML = ART.sceneSVG(R, {village, full:Whisper.fullMoon()}); ATMO.set(calm ? '' : village ? 'village' : R.id); }
function costHTML(c){ return Object.keys(c).filter(k => c[k]).map(k => `<span data-cur="${k}" class="cost ${S[k] < c[k] ? 'short' : ''}">${ART.ICON[k]}${fmt(c[k])}</span>`).join(' '); }
function afford(c){ return Object.keys(c).every(k => S[k] >= c[k]); }
function pay(c){ Object.keys(c).forEach(k => S[k] -= c[k]); }
function frontier(){ for (let r = 0; r < RM.REALMS.length; r++) if (S.cleared[r] < RM.STAGES) return r; return RM.REALMS.length - 1; }
function realmOpen(r){ return r === 0 || S.cleared[r - 1] >= RM.STAGES; }
function bossesBeaten(){ return S.cleared.filter(c => c >= RM.STAGES).length; }
function idleNow(){ const h = Math.max(0, Math.min(RM.IDLE_CAP_H, (Date.now() - S.idleAt) / 3600000)); return Math.floor(h * RM.idleRate(S.vil.mead)); }
function wdef(id){ return RM.WARRIORS.find(w => w.id === id); }

// ---------- HUB ----------
let TAB = 'saga';
function renderTop(){
 $('#curs').innerHTML = ['silver','iron','runes'].map(k => `<div class="cur" id="cur-${k}">${ART.ICON[k]}<span>${fmt(S[k])}</span></div>`).join('');
 $('#gearDot').style.display = (UPD.ready || installable()) && !S.set.seenInstall ? 'block' : 'none';
 { const g = idleAll(), ns = nightState(); $('#vdot').style.display = (g.silver >= 50 || g.iron >= 10 || g.runes >= 1 || ns.ready) ? 'block' : 'none'; }
}
function go(tab){
 TAB = tab; $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab === tab));
 setBG(tab === 'village' ? 0 : frontier(), tab === 'village', tab !== 'village'); // menus cover the sky, so no weather there
 ({saga:renderSaga, warriors:renderWarriors, village:renderVillage, raid:renderWar})[tab]();
 renderTop(); $('#panel').scrollTop = 0; Coach.emit('tab:' + tab); if (tab !== 'village' && vBattle){ const d = vBattle.done, must = vBattle.mustShow; vBattle = null; const h = $('#bhud'); if (h) h.remove(); if (window.VIL) VIL.battle(null); if (must && d) d(); }  // a raid that counted still shows its result
 if (tab !== 'village' && vEdit){ vEdit = null; if (window.VIL) VIL.edit(null); }  // 3.6.3: this line had slipped inside the comment above, so leaving mid-edit kept edit mode
}
function renderSaga(){
 const blessed = S.daily.last === today();
 let h = `<h2>The Saga</h2><p class="sub">Clear each realm. Every realm ends in a boss.</p>${yuleOpen() ? yuleCard() : ''}
  <div class="box bless ${blessed ? 'done' : ''}"><div class="row" style="flex-wrap:nowrap;gap:10px"><div class="brune" style="width:38px;height:38px;font-size:20px">&#5835;</div><div style="flex:1"><div class="bname">Daily Blessing</div><div class="bdesc" style="margin:0">${blessed ? 'Claimed today. It returns at midnight.' : 'Your first win today pays ' + blessingPreview() + ' extra.'}</div></div></div></div>`;
 RM.REALMS.forEach((R, r) => {
  const open = realmOpen(r), c = S.cleared[r];
  h += `<div class="box realm ${open ? '' : 'locked'}"><div class="rname">${toRoman(r + 1)}. ${R.name}</div><div class="rsub">${open ? R.sub : 'Defeat ' + RM.REALMS[r - 1].boss.n + ' to open this realm.'}</div>`;
  if (open){
   h += '<div class="path">';
   for (let s = 0; s < RM.STAGES; s++){
    const boss = s === RM.STAGES - 1, done = s < c, next = s === c, lock = s > c;
    h += `${s ? '<div class="link"></div>' : ''}<button class="node ${boss ? 'boss' : ''} ${done ? 'done' : ''} ${next ? 'next' : ''} ${lock ? 'lock' : ''}" data-r="${r}" data-s="${s}" aria-label="${boss ? R.boss.n : 'Fight ' + (s + 1)}"><span>${boss ? '&#5835;' : done ? '&#5833;' : toRoman(s + 1)}</span></button>`;
   }
   h += '</div>';
   if (c >= RM.STAGES) h += `<div class="lockmsg" style="margin-top:8px">${R.boss.n} lies broken. Replay any fight for loot.</div>`;
  }
  h += '</div>';
 });
 h += `<div class="box locked" style="text-align:center"><div class="rname" style="font-family:cinzeldec">VI. More realms are being carved</div><div class="rsub" style="margin:4px 0 0">The saga grows with each update.</div></div>`;
 $('#panel').innerHTML = h;
 const yc = $('#yuleCard'); if (yc) yc.onclick = () => { sfx('tap'); yuleScreen(); };
 $$('#panel .node').forEach(n => n.onclick = () => { const r = +n.dataset.r, s = +n.dataset.s; if (s > S.cleared[r]){ toast('Clear the fight before it first.'); return; } sfx('tap'); prepare(r, s); });
}
function toRoman(n){ return ['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][n] || n; }
function prepare(r, s){
 const R = RM.REALMS[r], boss = s === RM.STAGES - 1;
 const L = RM.loot(r, s);
 const foes = RM.encounter(r, s);
 const sq = S.squad.map(id => `<div class="slot filled">${ART.heroArt(wdef(id).look)}<div class="nm">${wdef(id).name}</div><div class="lv">LV ${S.owned[id]}</div></div>`).join('') + '<div class="slot"></div>'.repeat(3 - S.squad.length);
 const el = sheet(`<h3>${boss ? R.boss.n : R.name + ', fight ' + toRoman(s + 1)}</h3>
  <p style="margin:0 0 10px">${boss ? R.boss.t + '. Every third turn it uses <b>' + R.boss.sig + '</b>: ' + R.boss.sigDesc + '. Below half life it becomes enraged.' : 'Facing: ' + foes.map(f => f.name).join(', ') + '.'}</p>
  <div class="squad" id="prepSquad">${sq}</div>
  <div class="row" style="justify-content:space-between;margin-bottom:12px"><span class="lockmsg">Reward: ${costHTML({silver:L.silver, iron:L.iron, runes:L.runes})}</span><button class="btn small" id="chg">Change squad</button></div>
  <button class="btn blood wide" id="fightBtn">Fight</button>`);
 $('#chg').onclick = () => { closeSheet(); go('warriors'); };
 $('#fightBtn').onclick = () => { closeSheet(); Coach.emit('fight'); startSaga(r, s, foes); };
 Coach.emit('prepare');
}
function renderWarriors(){
 const cap = RM.levelCap(S.vil.barracks);
 let h = `<h2>Warriors</h2><p class="sub">Your squad fights in this order. Tap a warrior for details.</p><div class="squad">`;
 for (let i = 0; i < 3; i++){ const id = S.squad[i]; h += id ? `<button class="slot filled" data-id="${id}">${ART.heroArt(wdef(id).look)}${S.equip[id] && relicDef(S.equip[id]) ? `<span class="tagx gold" style="position:absolute;top:5px;right:5px;font-family:serif;font-size:11px">${relicDef(S.equip[id]).g}</span>` : ''}<div class="nm">${wdef(id).name}</div><div class="lv">LV ${S.owned[id]}</div></button>` : '<div class="slot"></div>'; }
 h += `</div><div class="row armrow" style="gap:6px;margin:0 0 10px"><button class="btn" id="armBtn">${ART.item('weapon', 'axe', '#f0c060')}Armory <small>${gearOk().items.length}</small>${S.gear.fresh ? '<span class="dot"></span>' : ''}</button><button class="btn blood" id="bestBtn">Equip best</button></div><div class="row" style="justify-content:space-between;margin:0 0 8px"><span class="lockmsg">Level cap ${cap} (Barracks raises it)</span></div><div class="grid">`;
 RM.WARRIORS.forEach(w => {
  const own = S.owned[w.id], inSq = S.squad.includes(w.id);
  const canLv = own && own < cap && S.silver >= RM.levelCost(own);
  const canRec = !own && S.runes >= w.cost;
  h += `<button class="wcard ${own ? '' : 'locked'}" data-id="${w.id}">${ART.heroArt(w.look)}${S.equip[w.id] && relicDef(S.equip[w.id]) ? `<span class="tagx gold" style="left:auto;right:5px;font-family:serif;font-size:11px">${relicDef(S.equip[w.id]).g}</span>` : ''}${inSq ? '<span class="tagx">SQUAD</span>' : canLv ? '<span class="tagx gold">LV UP</span>' : canRec ? '<span class="tagx gold">RECRUIT</span>' : ''}<div class="nm">${w.name}</div><div class="lv">${own ? 'LV ' + own + ' · ' + w.role : w.cost + ' runes'}</div></button>`;
 });
 h += '</div>';
 $('#panel').innerHTML = h;
 $$('#panel [data-id]').forEach(b => b.onclick = () => { sfx('tap'); warriorSheet(b.dataset.id); });
 $('#armBtn').onclick = () => { sfx('tap'); armorySheet(); };
 $('#bestBtn').onclick = () => { if (!gearOk().items.length){ toast('No gear yet. Bosses drop it, and the Forge makes it.'); return; } equipBest(); renderWarriors(); };
}
function warriorSheet(id){
 const w = wdef(id), own = S.owned[id], cap = RM.levelCap(S.vil.barracks);
 const h = RM.makeHero(id, own || 1, S.vil, S.equip[id], gfx(id));
 const rel = relicDef(S.equip[id]);
 const inSq = S.squad.includes(id);
 const lc = own ? RM.levelCost(own) : 0;
 let html = `<button class="btn small close" id="xs">Close</button><div class="row" style="flex-wrap:nowrap;gap:12px"><div style="width:96px;height:112px;flex:none;position:relative;border:1px solid #4a3a2c">${ART.heroArt(w.look)}</div><div><h3>${w.name}</h3><div class="lockmsg">${w.title} · ${w.role}</div><p style="margin:6px 0 0;font-size:14px">${w.lore}</p></div></div>
  <div style="margin:10px 0"><div class="stat"><span>LEVEL</span><span>${own ? own + ' / ' + cap : 'Not recruited'}</span></div><div class="stat"><span>LIFE</span><span>${h.max}${S.vil.mead ? ` <small class="vtag">Mead +${5 * S.vil.mead}%</small>` : ''}</span></div><div class="stat"><span>ATTACK</span><span>${h.atk}${S.vil.forge ? ` <small class="vtag">Forge +${8 * S.vil.forge}%</small>` : ''}</span></div><div class="stat"><span>DEFENSE</span><span>${h.def}</span></div><div class="stat"><span>SPEED</span><span>${h.spd}</span></div></div>`;
 const pv = RM.PASSIVES[id]; if (pv) html += `<div class="skillrow"><em style="color:#9fd8a0;text-shadow:0 0 8px #2d5e3a">&#5833;</em><span style="flex:1"><b>${pv.n.toUpperCase()}</b> <span class="lockmsg">Passive, always on</span><div>${pv.d}</div></span></div>`;
 if (own) html += `<div class="lockmsg" style="margin:8px 0 4px">Gear</div>${gearRowHTML(id)}`;
 if (own) html += `<div class="skillrow" id="relicRow" style="cursor:pointer"><em class="u">${rel ? rel.g : '&#9675;'}</em><span style="flex:1"><b>RELIC</b> <span class="lockmsg">${rel ? rel.n : (Object.keys(S.relics).length ? 'Empty. Tap to choose.' : 'Empty. Bosses drop relics.')}</span><div>${rel ? rel.d : 'One cursed relic per warrior.'}</div></span><button class="btn small" id="relBtn">${rel ? 'Change' : 'Choose'}</button></div>`;
 w.skills.forEach((sid, i) => { const s = RM.SKILLS[sid]; html += `<div class="skillrow"><em class="${i === 2 ? 'u' : ''}">${s.rune}</em><span><b>${s.name}</b> <span class="lockmsg">${i === 0 ? 'Basic' : i === 1 ? 'Special, rests ' + s.cd + ' turns' : 'Ultimate, needs full Rage'}</span><div>${s.desc}</div></span></div>`; });
 html += '<div class="row" style="margin-top:14px">';
 if (own){
  html += own >= cap ? `<button class="btn" disabled>At cap ${cap}</button>` : `<button class="btn blood" id="lvBtn" ${S.silver < lc ? 'disabled' : ''}>Level up ${costHTML({silver:lc})}</button>`;
  html += `<button class="btn" id="sqBtn">${inSq ? 'Remove from squad' : 'Add to squad'}</button>`;
 } else html += `<button class="btn blood" id="recBtn" ${S.runes < w.cost ? 'disabled' : ''}>Recruit ${costHTML({runes:w.cost})}</button>`;
 html += '</div>';
 sheet(html);
 $('#xs').onclick = closeSheet;
 $$('.gearrow .gslot').forEach(g => g.onclick = () => { sfx('tap'); slotPicker(id, g.dataset.slot); });
 const rb = $('#relBtn'); if (rb) rb.onclick = e => { e.stopPropagation(); sfx('tap'); relicPicker(id); };
 const lv = $('#lvBtn'); if (lv) lv.onclick = () => { if (S.silver < lc) return; S.silver -= lc; S.owned[id]++; save(); sfx('up'); toast(w.name + ' reached level ' + S.owned[id] + '.'); Coach.emit('levelup'); warriorSheet(id); renderWarriors(); renderTop(); checkDeeds(); };
 const sq = $('#sqBtn'); if (sq) sq.onclick = () => {
  if (inSq){ if (S.squad.length <= 1){ toast('Your squad needs at least one warrior.'); return; } S.squad = S.squad.filter(x => x !== id); }
  else { if (S.squad.length >= 3){ toast('Squad is full. Remove someone first.'); return; } S.squad.push(id); }
  save(); sfx('tap'); warriorSheet(id); renderWarriors();
 };
 const rc = $('#recBtn'); if (rc) rc.onclick = () => { if (S.runes < w.cost) return; S.runes -= w.cost; S.owned[id] = Math.max(1, Math.min(cap, Math.floor(avgLevel() * 0.7))); save(); sfx('up'); toast(w.name + ' has joined you.'); warriorSheet(id); renderWarriors(); renderTop(); checkDeeds(); };
}
function avgLevel(){ const v = Object.values(S.owned); return v.reduce((a, b) => a + b, 0) / v.length; }
// what each building level actually does, in numbers (v1.4)
function villageChips(){
 const v = S.vil, out = [];
 if (v.forge) out.push(`<span class="vchip" data-tip="The Forge: every warrior deals ${8 * v.forge}% more damage.">ᛏ +${8 * v.forge}%</span>`);
 if (v.altar) out.push(`<span class="vchip" data-tip="The Rune Altar: Rage builds ${10 * v.altar}% faster and Ultimates hit ${10 * v.altar}% harder.">ᛉ +${10 * v.altar}%</span>`);
 if (v.mead) out.push(`<span class="vchip" data-tip="The Mead Hall: every warrior has ${5 * v.mead}% more life.">ᛗ +${5 * v.mead}%</span>`);
 return out.join('');
}
// before/after for the squad when a building goes up
function upgradeReveal(id, before){
 const b = RM.BUILDINGS.find(x => x.id === id), l = S.vil[id];
 const was = bEffect(id, l - 1), now = bEffect(id, l);
 const after = S.squad.map(w => RM.makeHero(w, S.owned[w], S.vil, S.equip[w], gfx(w)));
 const key = id === 'forge' ? 'atk' : id === 'mead' ? 'max' : null;
 let rows = '';
 if (key) rows = S.squad.map((w, i) => `<div class="stat"><span>${wdef(w).name.toUpperCase()} ${key === 'atk' ? 'ATTACK' : 'LIFE'}</span><span>${before[i][key]} <span style="color:#8a7a68">&#8594;</span> <b style="color:#9fd8a0">${after[i][key]}</b></span></div>`).join('');
 if (id === 'barracks') rows = `<div class="stat"><span>LEVEL CAP</span><span>${RM.levelCap(l - 1)} <span style="color:#8a7a68">&#8594;</span> <b style="color:#9fd8a0">${RM.levelCap(l)}</b></span></div>`;
 if (id === 'altar') rows = `<div class="stat"><span>RAGE SPEED</span><span>+${10 * (l - 1)}% <span style="color:#8a7a68">&#8594;</span> <b style="color:#9fd8a0">+${10 * l}%</b></span></div><div class="stat"><span>ULTIMATE POWER</span><span>+${10 * (l - 1)}% <span style="color:#8a7a68">&#8594;</span> <b style="color:#9fd8a0">+${10 * l}%</b></span></div>`;
 if (id === 'mead') rows += `<div class="stat"><span>SILVER PER HOUR</span><span>${RM.idleRate(l - 1)} <span style="color:#8a7a68">&#8594;</span> <b style="color:#9fd8a0">${RM.idleRate(l)}</b></span></div>`;
 sheet(`<div class="result"><div class="brune" style="margin:0 auto;width:64px;height:64px;font-size:36px;animation:pulse 1.2s infinite">${b.rune}</div><div class="lockmsg" style="margin-top:8px">${b.name} raised to</div><div class="big">Level ${toRoman(l)}</div>
  <p style="margin:0 0 8px">${now.big} ${now.what}</p><div style="text-align:left;margin:0 0 14px">${rows}</div><button class="btn blood" id="upOk">Good</button></div>`);
 $('#upOk').onclick = closeSheet;
}
// ---------- VILLAGE 2.0 (v1.5) ----------
const BNAME = {hall:'HALL', mead:'MEAD HALL', mine:'MINE', lookout:'LOOKOUT', forge:'FORGE', altar:'ALTAR', barracks:'BARRACKS', camp:'WAR CAMP', infirmary:'INFIRMARY', tower:'TOWER', pits:'PITS'};
RM.DECOR.forEach(d => { BNAME[d.id] = d.n.toUpperCase(); });  // v3.6.3 decorations
function hoursSince(t){ return Math.max(0, Math.min(RM.IDLE_CAP_H, (Date.now() - t) / 3600000)); }
function idleAll(){ return {silver:Math.floor(hoursSince(S.idleAt) * RM.idleRate(S.vil.mead)), iron:Math.floor(hoursSince(S.prod.ironAt) * RM.mineRate(S.vil.mine)), runes:Math.floor(hoursSince(S.prod.runeAt) * RM.runeRate(S.vil.lookout))}; }
function collectAll(){
 const g = idleAll(); if (!g.silver && !g.iron && !g.runes) return null;
 S.silver += g.silver; S.iron += g.iron; S.runes += g.runes;
 const now = Date.now(); if (g.silver){ S.idleAt = now; S.stats.collects++; if (g.silver >= RM.idleRate(S.vil.mead) * RM.IDLE_CAP_H) FLAGS.fullCoffers = true; }
 if (g.iron) S.prod.ironAt = now; if (g.runes) S.prod.runeAt = now;
 save(); return g;
}
function canUpgrade(id){ const l = S.vil[id] || 0; return l < RM.bmax(id, S.vil) && afford(RM.buildCost(l, id)); }
function bldCard(id){ const b = RM.BUILDINGS.find(x => x.id === id); if (!b) return null; const l = S.vil[id] || 0, fx = bEffect(id, Math.max(1, l)); return {t:b.name + (l ? ', level ' + l : ', not built'), b:[b.desc, fx ? '<b>' + fx.big + '</b> ' + fx.what + (l ? '' : ' (at level 1)') : '', 'Tap it to build or upgrade.']}; }
// ---------- v3.0 LIVING VILLAGE: the layout and the iso view ----------
// S.layout {v:1, items:[{k, x, y}]}: every building has one spot, plus wall pieces. Built from the starter template the first time.
function ensureLayout(s){
 const ok = s.layout && s.layout.v === 1 && Array.isArray(s.layout.items);
 const known = new Set(RM.BUILDINGS.map(b => b.id).concat(RM.DECOR.filter(d => s.yule && s.yule.decor && s.yule.decor[d.id]).map(d => d.id)));
 let L = ok ? {v:1, items:s.layout.items.filter(i => i && known.has(i.k) && Number.isInteger(i.x) && Number.isInteger(i.y))} : null;
 if (!L){ s.layout = BASE.starterLayout(RM.BDEFS, RM.STARTER, RM.unlocked('wall', s.vil.hall)); return; }
 // drop anything that overlaps or sits off the grid, then make sure every building has a spot
 const clean = {v:1, items:[]};
 L.items.forEach(it => { const f = BASE.fpOf(RM.BDEFS, it.k); if (it.x >= 0 && it.y >= 0 && it.x + f[0] <= BASE.W && it.y + f[1] <= BASE.H && BASE.fits(clean, it, RM.BDEFS)) clean.items.push({k:it.k, x:it.x, y:it.y}); });
 RM.BUILDINGS.forEach(b => { if (b.id === 'wall' || clean.items.some(i => i.k === b.id)) return;
  const t = RM.STARTER.items.find(i => i.k === b.id), f = BASE.fpOf(RM.BDEFS, b.id);
  let spot = t && BASE.fits(clean, t, RM.BDEFS) ? {k:b.id, x:t.x, y:t.y} : null;
  for (let y = 0; !spot && y <= BASE.H - f[1]; y++) for (let x = 0; !spot && x <= BASE.W - f[0]; x++){ const c = {k:b.id, x, y}; if (BASE.fits(clean, c, RM.BDEFS)) spot = c; }
  if (spot) clean.items.push(spot); });
 s.layout = clean;
}
// the ground: paths from every door to the Hall and out of the gate, tiles taken by buildings
function villagePaths(L){
 const gr = BASE.grid(L, RM.BDEFS), hall = L.items.find(i => i.k === 'hall'), path = new Set(), busy = new Set();
 for (let i = 0; i < gr.g.length; i++) if (gr.g[i] >= 0) busy.add((i % gr.w) + ',' + Math.floor(i / gr.w));
 if (!hall) return {path, busy};
 const goal = [hall.x + 2, hall.y + 4], walk = (x, y) => gr.at(x, y) === -1;
 const doors = L.items.filter(i => i.k !== 'wall' && i.k !== 'hall' && !isDecor(i.k)).map(i => { const f = BASE.fpOf(RM.BDEFS, i.k); return [i.x + Math.floor(f[0] / 2), i.y + f[1]]; });
 const gate = RM.STARTER.gate; doors.push([gate[0][0], gate[0][1]]);
 doors.forEach(d => (BASE.path(gr, d, goal, walk) || []).forEach(([x, y]) => path.add(x + ',' + y)));
 gate.forEach(([gx, gy]) => { for (let y = gy; y < BASE.H; y++) path.add(gx + ',' + y); });
 return {path, busy};
}
function villageScene(){
 const L = vBattle && vBattle.L ? vBattle.L : vEdit ? vEdit.L : S.layout, VL = vBattle && vBattle.vil ? vBattle.vil : S.vil, parts = [];
 L.items.forEach((it, idx) => {
  const f = BASE.fpOf(RM.BDEFS, it.k), lv = VL[it.k] || 0;
  const ruin = vBattle && vBattle.dead.has(idx);
  if (isDecor(it.k)){ const d = ART.decor(it.k); parts.push({id:it.k, key:idx, x:it.x, y:it.y, fw:f[0], fh:f[1], boxes:d.boxes, lights:d.lights, smoke:d.smoke, top:d.top, tap:true}); return; }
  const bl = ruin ? (it.k === 'wall' ? {boxes:[[.35, .35, 0, .3, .3, .1, 23]], lights:[], smoke:[], top:.2} : ART.rubble(f[0], f[1])) : it.k === 'wall' ? ART.wallBlocks(lv, BASE.wallShape(vBattle ? {items:L.items.filter((w, j) => !vBattle.dead.has(j))} : L, it.x, it.y)) : ART.blocks(it.k, lv);
  const p = {id:it.k, key:idx, x:it.x, y:it.y, fw:f[0], fh:f[1], boxes:bl.boxes, lights:bl.lights, smoke:bl.smoke, top:bl.top, tap:true};
  if (it.k !== 'wall' && !vBattle){ const up = canUpgrade(it.k);
   p.label = `<i class="lvb${up ? ' up' : ''}">${lv || '+'}</i>${up ? '<b class="upa"></b>' : ''}<span>${BNAME[it.k]}</span>`; p.labelCls = 'bld' + (lv ? '' : ' empty'); }
  parts.push(p);
 });
 // The Whispering: after a long absence, claw marks on the palisade (same rule as the drawn map)
 if (Whisper.claws()){ const ws = parts.filter(p => p.id === 'wall'); [.2, .5, .8].forEach(f => { const w = ws[Math.floor(f * ws.length)]; if (w && S.vil.wall) w.boxes = w.boxes.concat([[.32, .9, .18, .05, .05, .42, 22], [.46, .9, .14, .05, .05, .48, 22], [.6, .9, .2, .05, .05, .4, 22]]); }); }
 if (vilRaise){ const p = parts.find(x => x.id === vilRaise); if (p) p.anim = true; vilRaise = null; }
 const g = villagePaths(L);
 if (snowOn() && !vEdit) addSnow(parts, g);
 return {w:BASE.W, h:BASE.H, ring:RM.STARTER.ring, path:g.path, busy:g.busy, parts, actors:vEdit || vBattle ? [] : villageActors(L)};
}
// v3.6.2 Yule snow: a white crust on the top face of the upper blocks of each building, and drifts on open ground.
// Cosmetic parts only (no key, no tap), so picking, edit and raids never see them.
function snowOn(){ return yuleOpen() && S.set.snow !== false; }
function addSnow(parts, g){
 parts.forEach(p => { if (!p.boxes || !p.boxes.length) return; const top = p.top || 1;
  const caps = p.boxes.filter(b => b[6] !== 11 && b[6] !== 9 && b[2] + b[5] >= top * .55 && b[3] > .08 && b[4] > .08).map(b => [b[0], b[1], b[2] + b[5], b[3], b[4], .035, 34]);
  if (caps.length) p.boxes = p.boxes.concat(caps.slice(0, 40)); });
 const rnd = BASE.rng(7), drifts = [], ring = RM.STARTER.ring;
 for (let i = 0; i < 160 && drifts.length < 80; i++){ const x = Math.floor(rnd() * BASE.W), y = Math.floor(rnd() * BASE.H), k = x + ',' + y;
  if (g.busy.has(k) || g.path.has(k)) continue; const inRing = x >= ring[0] && x < ring[2] && y >= ring[1] && y < ring[3];
  const w = .5 + rnd() * .5, d = .4 + rnd() * .6; drifts.push([x + rnd() * (1 - w), y + rnd() * (1 - d), 0, w, d, inRing ? .025 : .04, 34]); }
 if (drifts.length) parts.push({id:'snow', x:0, y:0, fw:1, fh:1, boxes:drifts, lights:[], smoke:[], top:.05, tap:false});
}
let vilRaise = null;
// ---------- v3.2 EDIT MODE: lay out your own village ----------
// vEdit {L, mode}: a working copy of the layout. Done checks it and saves; Cancel throws it away.
let vEdit = null;
function layoutMaxFor(vil){ const h = vil.hall || 1, m = {wall:RM.unlocked('wall', h)};
 m.tower = (vil.tower || 0) > 0 ? RM.unlocked('tower', h) : 1; m.pits = (vil.pits || 0) > 0 ? RM.unlocked('pits', h) : 1;
 RM.BUILDINGS.forEach(b => { if (m[b.id] == null) m[b.id] = 1; }); return m; }
function layoutMax(){ const m = layoutMaxFor(S.vil); RM.DECOR.forEach(d => { m[d.id] = S.yule.decor[d.id] ? 1 : 0; }); return m; }
function isDecor(k){ return typeof k === 'string' && k.slice(0, 2) === 'd_'; }
function layoutNeed(){ return RM.BUILDINGS.filter(b => b.id !== 'wall').map(b => b.id); }
function editCounts(){ const c = {}; vEdit.L.items.forEach(i => c[i.k] = (c[i.k] || 0) + 1); return c; }
function freeSpot(k){ const f = BASE.fpOf(RM.BDEFS, k), cx = 14 - Math.floor(f[0] / 2), cy = 14 - Math.floor(f[1] / 2);
 for (let r = 0; r < 28; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++){ if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
  const c = {k, x:cx + dx, y:cy + dy}; if (c.x >= 0 && c.y >= 0 && c.x + f[0] <= BASE.W && c.y + f[1] <= BASE.H && BASE.fits(vEdit.L, c, RM.BDEFS)) return c; }
 return null; }
function editRefresh(){ if (window.VIL) VIL.update(villageScene()); editBar(); }
const editHandlers = {
 movable:key => { const it = vEdit.L.items[key]; return !!it && it.k !== 'wall'; },
 canPlace:(key, x, y) => { const it = vEdit.L.items[key], f = BASE.fpOf(RM.BDEFS, it.k); return x >= 0 && y >= 0 && x + f[0] <= BASE.W && y + f[1] <= BASE.H && BASE.fits(vEdit.L, {k:it.k, x, y}, RM.BDEFS, key); },
 place:(key, x, y) => { const it = vEdit.L.items[key]; it.x = x; it.y = y; sfx('tap'); vibe(10); editRefresh(); },
 reject:() => { vibe([30, 40, 30]); const m = $('#vmap'); if (m){ m.classList.remove('shake'); void m.offsetWidth; m.classList.add('shake'); } },
 paint:(x, y) => { const c = editCounts(), max = layoutMax(); if (x < 0 || y < 0 || x >= BASE.W || y >= BASE.H) return;
  if ((c.wall || 0) >= max.wall){ if (!vEdit.warned){ vEdit.warned = 1; toast('No wall pieces left. A bigger Hall gives you more.'); } return; }
  const w = {k:'wall', x, y}; if (!BASE.fits(vEdit.L, w, RM.BDEFS)) return; vEdit.L.items.push(w); editRefresh(); },
 erase:(x, y) => { const i = vEdit.L.items.findIndex(it => it.k === 'wall' && it.x === x && it.y === y); if (i < 0) return; if (vEdit.sel && vEdit.sel.key >= i){ vEdit.sel = null; if (window.VIL) VIL.select(null); } vEdit.L.items.splice(i, 1); vEdit.warned = 0; editRefresh(); },
 // v3.4 placement info: tap or drag a building and the strip above the buttons says what matters for where it goes
 ring:key => { const it = vEdit && vEdit.L.items[key]; if (!it || it.k !== 'tower') return 0; return (S.vil.tower || 0) > 0 || (vEdit.sel && vEdit.sel.key === key) ? towerReach() : 0; },
 select:(key, x, y) => { if (!vEdit) return; vEdit.sel = key == null ? null : {key, x, y, ok:true}; placeInfo(); },
 hover:(key, x, y, ok) => { if (!vEdit) return; vEdit.sel = {key, x, y, ok}; placeInfo(); }
};
// ---------- v3.4 PLACEMENT FACTS: what a spot means in a raid, read from the same rules simRaid uses ----------
// tower reach is raidItem's own number (Lookout adds to it); an unbuilt tower shows its level 1 reach
function towerReach(){ return RM.raidItem({k:'tower', x:0, y:0}, Object.assign({}, S.vil, {tower:Math.max(1, S.vil.tower || 0)})).range; }
function rectGap(a, b){ const dx = Math.max(b.x - (a.x + a.w), 0, a.x - (b.x + b.w)), dy = Math.max(b.y - (a.y + a.h), 0, a.y - (b.y + b.h)); return Math.sqrt(dx * dx + dy * dy); }
function rectOf(it){ const f = BASE.fpOf(RM.BDEFS, it.k); return {x:it.x, y:it.y, w:f[0], h:f[1]}; }
// steps from the nearest map edge to stand next to a building: built walls cost 6 (they get broken, like the sim), other built buildings block
function walkCost(items, idx, walls){
 const W = BASE.W, H = BASE.H, N = W * H, occ = new Int16Array(N).fill(-1);
 items.forEach((it, i) => { if (i === idx || !(S.vil[it.k] > 0) || it.k === 'pits') return; BASE.cells(RM.BDEFS, it).forEach(([x, y]) => { if (x >= 0 && y >= 0 && x < W && y < H) occ[y * W + x] = i; }); });
 const cost = new Float64Array(N).fill(1e9), q = [];
 const stepOf = k => { const o = occ[k]; return o < 0 ? 1 : items[o].k === 'wall' ? (walls ? 6 : 1) : 0; };
 for (let x = 0; x < W; x++) for (const y of [0, H - 1]){ const k = y * W + x, c = stepOf(k); if (c && c < cost[k]){ cost[k] = c; q.push(k); } }
 for (let y = 0; y < H; y++) for (const x of [0, W - 1]){ const k = y * W + x, c = stepOf(k); if (c && c < cost[k]){ cost[k] = c; q.push(k); } }
 while (q.length){ let bi = 0; for (let i = 1; i < q.length; i++) if (cost[q[i]] < cost[q[bi]]) bi = i; const k = q.splice(bi, 1)[0], x = k % W, y = (k - x) / W;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){ const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const nk = ny * W + nx, c = stepOf(nk); if (!c) continue;
   if (cost[k] + c < cost[nk]){ if (cost[nk] === 1e9) q.push(nk); cost[nk] = cost[k] + c; } } }
 const r = rectOf(items[idx]); let best = 1e9;
 for (let y = r.y - 1; y <= r.y + r.h; y++) for (let x = r.x - 1; x <= r.x + r.w; x++){ if (x < 0 || y < 0 || x >= W || y >= H) continue; if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) continue; best = Math.min(best, cost[y * W + x]); }
 return best; }
function placeFacts(key, x, y){
 { const it0 = vEdit.L.items[key]; if (it0 && isDecor(it0.k)){ const d = RM.DECOR.find(z => z.id === it0.k); return {head:d ? d.n : 'Decoration', f:[['', 'A Yule decoration. Raiders walk straight past it, so it never changes a fight.']]}; } }
 const items = vEdit.L.items.map((it, i) => i === key ? {k:it.k, x, y} : it), it = items[key], k = it.k, lv = S.vil[k] || 0, f = [];
 const name = k === 'wall' ? 'Palisade piece' : (RM.BUILDINGS.find(b => b.id === k) || {}).name || k;
 const head = name + (lv ? ', level ' + lv : ', not built yet');
 const R = rectOf(it), reach = towerReach(), towers = items.map((t, i) => ({t, i})).filter(o => o.t.k === 'tower' && o.i !== key && (S.vil.tower || 0) > 0);
 const near = towers.filter(o => rectGap(rectOf(o.t), R) + 1.2 <= reach), covered = near.length;
 // fully covered when raiders on every side of it are in reach, not just the near edge
 const corner = (T, x, y) => rectGap(T, {x, y, w:0, h:0}), full = [[R.x - 1, R.y - 1], [R.x + R.w + 1, R.y - 1], [R.x - 1, R.y + R.h + 1], [R.x + R.w + 1, R.y + R.h + 1]].every(([x, y]) => near.some(o => corner(rectOf(o.t), x, y) <= reach));  // towers can share the job
 if (k === 'hall') f.push(['', 'The heart of the village. If it falls, you lose all your uncollected coffers. Raiders go for the closest building, so what stands around it buys time.']);
 else if (k === 'tower') f.push(['', 'Shoots the nearest raider within ' + (Math.round(reach * 10) / 10) + ' tiles. The bright ring is its reach.' + (lv ? '' : ' (Level 1 reach shown.)')]);
 else if (k === 'pits') f.push(['', 'Wounds each raider who walks over it, once. Crows fly over it. Best in the gap raiders use to get in.']);
 else if (k === 'wall') f.push(['', 'Raiders break it or go around. Leave one gap so they come in where your towers and pits wait.']);
 else f.push(['', 'Raiders hit the closest building first, so the outer ones take the first blows.']);
 if (!lv && k !== 'hall' && k !== 'wall'){ f.push(['warn', 'Not built yet, so raiders ignore it and it does nothing in a raid.']); }
 if (k === 'tower'){ const near = items.filter((b, i) => i !== key && b.k !== 'wall' && b.k !== 'pits' && b.k !== 'tower' && (S.vil[b.k] || 0) > 0 && rectGap(R, rectOf(b)) + 1.2 <= reach);
  const hall = near.some(b => b.k === 'hall');
  f.push([near.length ? 'good' : 'warn', near.length ? 'Covers ' + near.length + ' building' + (near.length > 1 ? 's' : '') + (hall ? ', including the Hall.' : '. Not the Hall.') : 'Covers none of your buildings here.']);
  f.push(['', 'Crows and wraiths go after towers first.']); }
 else if (k !== 'wall'){
  if ((S.vil.tower || 0) > 0) f.push([covered ? 'good' : 'warn', !covered ? 'No tower reaches this spot.' : full ? 'Inside the reach of ' + covered + ' tower' + (covered > 1 ? 's' : '') + '.' : 'Partly inside the reach of ' + covered + ' tower' + (covered > 1 ? 's' : '') + '. Raiders on the far side are out of range.']);
  if (k !== 'pits' && (S.vil.wall || 0) > 0){ const a = walkCost(items, key, true), b = walkCost(items, key, false);
   if (a < 1e8 && b < 1e8){ const d = Math.round(a - b); f.push([d >= 3 ? 'good' : 'warn', d >= 3 ? 'The wall costs raiders about ' + d + ' extra steps to get here.' : d > 0 ? 'The wall barely slows raiders on the way here.' : 'Raiders can walk straight here. The wall does not slow them.']); } } }
 else if (!(S.vil.wall > 0)) f.push(['warn', 'Your Palisade is not built yet, so these pieces do not stop anyone.']);
 return {head, f}; }
function placeInfo(){
 const el = $('#vinfo'); if (!el || !vEdit) return; const s = vEdit.sel;
 if (!s || !vEdit.L.items[s.key]){ el.innerHTML = '<p class="vhint">Tap a building to see what it does where it stands.</p>'; return; }
 const P = placeFacts(s.key, s.x, s.y);
 el.innerHTML = `<b class="vih">${P.head}</b>${s.ok === false ? '<p class="vf warn">It does not fit here.</p>' : ''}${P.f.map(([c, t]) => `<p class="vf ${c}">${t}</p>`).join('')}`; }
function editStart(){
 vEdit = {L:{v:1, items:S.layout.items.map(i => ({k:i.k, x:i.x, y:i.y}))}, mode:'move'};
 if (!S.flags) S.flags = {}; if (!S.flags.editTip){ S.flags.editTip = 1; save(); toast('Drag a building to move it. Use Walls to draw or erase the palisade. Two fingers move the map.', 5200); }
 renderVillage();
}
function editMode(m){ vEdit.mode = m; vEdit.sel = null; if (window.VIL) VIL.edit(m, editHandlers); editBar(); }  // erasing walls shifts item keys, so a pick never outlives a mode change
function editAdd(k){ const c = freeSpot(k); if (!c){ toast('No room. Move something first.'); return; } vEdit.L.items.push(c); sfx('tap'); const key = vEdit.L.items.length - 1; vEdit.sel = {key, x:c.x, y:c.y, ok:true}; if (window.VIL) VIL.select(key); editRefresh(); }
function editDone(){
 const v = editCheck(vEdit.L);
 if (!v.ok){ const why = {sealed:'Raiders need a way in. Leave a gap in the wall.', overlap:'Two things overlap. Move one of them.', bounds:'Something is off the edge.', count:'Too many ' + (BNAME[v.k] || v.k) + ' pieces.', missing:(BNAME[v.k] || v.k) + ' is missing.'}[v.why];
  toast(why, 3600); editHandlers.reject(); return; }
 S.layout = vEdit.L; vEdit = null; save(); sfx('up'); toast('Layout saved.'); if (netOn()) netPublish(); if (window.VIL) VIL.edit(null); renderVillage();
}
// decorations are plain ground to raiders, so the gap check runs without them; they still may not overlap or repeat
function editCheck(L){
 const v = BASE.validLayout({v:1, items:L.items.filter(i => !isDecor(i.k))}, RM.BDEFS, layoutMax(), layoutNeed(), 'hall'); if (!v.ok) return v;
 const max = layoutMax(), c = {};
 for (let i = 0; i < L.items.length; i++){ const it = L.items[i]; if (!isDecor(it.k)) continue; c[it.k] = (c[it.k] || 0) + 1;
  if (c[it.k] > (max[it.k] || 0)) return {ok:false, why:'count', k:it.k}; const f = BASE.fpOf(RM.BDEFS, it.k);
  if (it.x < 0 || it.y < 0 || it.x + f[0] > BASE.W || it.y + f[1] > BASE.H) return {ok:false, why:'bounds', k:it.k};
  if (!BASE.fits(L, it, RM.BDEFS, i)) return {ok:false, why:'overlap', k:it.k}; }
 return {ok:true}; }
function editCancel(){ vEdit = null; if (window.VIL) VIL.edit(null); renderVillage(); }
function editBar(){
 const el = $('#vedit'); if (!el) return;
 if (vBattle){ el.innerHTML = ''; return; }
 if (!vEdit){ el.innerHTML = `<button class="btn small ghost" id="vEditBtn">Edit layout</button>${(S.reports || []).length ? ' <button class="btn small ghost" id="vRepBtn">Battle reports</button>' : ''}`; const rb = $('#vRepBtn'); if (rb) rb.onclick = () => { sfx('tap'); reportsSheet(); }; $('#vEditBtn').onclick = () => { sfx('tap'); editStart(); }; return; }
 const c = editCounts(), max = layoutMax(), m = vEdit.mode;
 const extras = ['tower', 'pits'].filter(k => (c[k] || 0) < max[k]).map(k => `<button class="vtray" data-add="${k}">+ ${BNAME[k]} <small>${max[k] - (c[k] || 0)} left</small></button>`).join('')
  + RM.DECOR.filter(d => max[d.id] && !c[d.id]).map(d => `<button class="vtray yule" data-add="${d.id}">+ ${d.n}</button>`).join('');
 el.innerHTML = `<div class="row vsave" style="gap:8px;justify-content:center"><button class="btn small ghost" id="vCancel">Cancel</button><button class="btn small blood" id="vDone">Done</button></div><div class="vmodes"><button data-m="move" class="${m === 'move' ? 'on' : ''}">Move</button><button data-m="paint" class="${m === 'paint' ? 'on' : ''}">Draw walls</button><button data-m="erase" class="${m === 'erase' ? 'on' : ''}">Erase walls</button></div>
  <div class="vinfo" id="vinfo" aria-live="polite"></div><div class="vcount">Wall pieces <b>${c.wall || 0}</b> / ${max.wall}</div>${extras ? `<div class="vtrays">${extras}</div>` : ''}`;
 $$('#vedit .vmodes button').forEach(b => b.onclick = () => { sfx('tap'); editMode(b.dataset.m); });
 $$('#vedit .vtray').forEach(b => b.onclick = () => editAdd(b.dataset.add));
 $('#vCancel').onclick = () => { sfx('tap'); editCancel(); }; $('#vDone').onclick = editDone;
 placeInfo();
}
// ---------- v3.1 the village lives: villagers, guards on patrol, troops drilling ----------
function villagerCount(){ return Math.min(19, 4 + 3 * (S.vil.hall || 0)); }
function isNight(){ const o = window.VIL && VIL.getHour && VIL.getHour(), h = o != null ? o : new Date().getHours(); return h >= 20 || h < 6; }
function villageActors(L){
 const out = [], gr = BASE.grid(L, RM.BDEFS), walk = (x, y) => gr.at(x, y) === -1, at = k => L.items.find(i => i.k === k);
 const door = it => { const f = BASE.fpOf(RM.BDEFS, it.k); return [it.x + Math.floor(f[0] / 2), it.y + f[1]]; };
 const fig = kind => (fr, mode, torch) => ART.figure(kind, fr, mode, torch);
 const night = isNight(), built = Object.keys(ART.WORK).filter(k => (S.vil[k] || 0) > 0 && at(k));
 const homes = ['hall', 'barracks', 'mead', 'infirmary'].filter(k => (S.vil[k] || 0) > 0 && at(k));
 if (!homes.length) homes.push('hall');
 let n = built.length ? villagerCount() : 0; if (night) n = Math.ceil(n / 2);
 for (let i = 0; i < n; i++){
  const wk = built[i % built.length], w = ART.WORK[wk], wIt = at(wk); let hm = homes[(i * 7 + 3) % homes.length]; if (hm === wk) hm = homes.find(h => h !== wk) || 'hall';
  const hIt = at(hm); if (!hIt || !wIt) continue;
  const p = BASE.path(gr, door(hIt), door(wIt), walk); if (!p) continue;
  const route = p.map(([x, y]) => [x + .5 + (i % 3 - 1) * .18, y + .5 + ((i >> 1) % 3 - 1) * .18, 0]);
  route.push([wIt.x + w[0] + (i % 2 ? .22 : -.22) * (i > built.length - 1 ? 1 : 0), wIt.y + w[1], .16]);
  out.push({route, fig:fig(w[2]), speed:.75 + (i % 4) * .08, waitEnd:[2.5, 6], workEnd:[false, true], workFace:2, torch:night});
 }
 // guards walk the inside of the palisade
 const lv = S.vil.wall || 0, ring = RM.STARTER.ring;
 if (lv > 0){ const c = [[ring[0] + 1, ring[3] - 1], [ring[0] + 1, ring[1] + 1], [ring[2] - 1, ring[1] + 1], [ring[2] - 1, ring[3] - 1]];
  const guards = Math.min(3, 1 + Math.floor(lv / 2));
  for (let gi = 0; gi < guards; gi++){ const a = c[gi % 4], b = c[(gi + 1) % 4], p = BASE.path(gr, a, b, walk); if (!p) continue;
   out.push({route:p.map(([x, y]) => [x + .5, y + .5, 0]), fig:fig('guard'), speed:.6, waitEnd:[3, 3], workEnd:[false, false], torch:night}); } }
 // troops drill in front of the War Camp
 const camp = at('camp'); if (camp && (S.vil.camp || 0) > 0){
  const ar = S.army || {}, sk = (ar.skirmish && ar.skirmish.n) || 0, ga = (ar.garrison && ar.garrison.n) || 0, tot = Math.min(12, sk + ga);
  const kindOf = t => ({spear:'spear', bow:'bow', berserk:'axe'})[t] || 'spear';
  for (let k = 0; k < tot; k++){ const row = Math.floor(k / 6), col = k % 6, type = k < Math.min(sk, 12) ? (ar.skirmish || {}).type : (ar.garrison || {}).type;
   const x = camp.x - .3 + col * .6, y = camp.y + 3.35 + row * .55; if (gr.at(Math.floor(x), Math.floor(y)) > -1) continue;
   out.push({route:[[x, y, 0]], fig:fig(kindOf(type)), drill:true, faceAt:2}); }
 }
 return out;
}
// loads village-iso.js once (cached by the service worker), then mounts it in #vmap. Falls back to the drawn map.
function reduceMotion(){ return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || (S.set && S.set.fx === false); }
let vilLoading = null;
function loadVIL(){
 if (window.VIL) return Promise.resolve(true);
 if (vilLoading) return vilLoading;
 const ver = (document.querySelector('meta[name="build"]') || {}).content || '0';
 vilLoading = new Promise(res => { const sc = document.createElement('script'); sc.src = 'village-iso.js?v=' + ver; sc.onload = () => res(!!window.VIL); sc.onerror = () => { vilLoading = null; res(false); }; document.head.appendChild(sc); });
 return vilLoading;
}
function svgVillage(badges){
 const m = $('#vmap'); if (!m) return; const eb = $('#vedit'); if (eb) eb.remove(); m.classList.remove('iso'); m.innerHTML = ART.villageMap(S.vil, badges, Whisper.claws());
 $$('#vmap .bld').forEach(el => el.addEventListener('click', () => { sfx('tap'); buildingSheet(el.dataset.b); }));
}
function mountVillage(badges){
 const m = $('#vmap'); if (!m) return;
 const go = () => {
  if (!$('#vmap') || $('#vmap') !== m) return;
  const ok = window.VIL && VIL.mount(m, {mats:ART.MATS, reduce:reduceMotion(), figure:(k, f, md, t) => ART.figure(k, f, md, t), canAnimate:() => !$('#veil.on') && !$('#vision.on'), onTap:id => { if (Help.isOn()) return; sfx('tap'); if (isDecor(id)){ const d = RM.DECOR.find(x => x.id === id); toast(d ? d.n + '. ' + d.d : 'A decoration.'); return; } buildingSheet(id); }});
  if (!ok) return svgVillage(badges);
  m.classList.add('iso'); VIL.edit(vEdit ? vEdit.mode : null, editHandlers); VIL.update(villageScene());
 };
 if (window.VIL) go(); else loadVIL().then(ok => ok ? go() : svgVillage(badges));
}
function renderVillage(){
 const g = idleAll(), badges = {};
 RM.BUILDINGS.forEach(b => { badges[b.id] = {up:canUpgrade(b.id), name:BNAME[b.id]}; });
 const cap = RM.campCap(S.vil.camp), used = S.army.skirmish.n + S.army.garrison.n;
 const nr = nightState();
 let h = `<div class="vhead"><h2>The Village</h2><span class="hallb">Hall ${toRoman(S.vil.hall)}</span></div>
  <div id="vmap" class="iso"></div>
  <div id="vedit" class="vedit"></div>
  <div class="box coffers" id="coffers"><div class="cof">${['silver','iron','runes'].map(k => `<span>${ART.ICON[k]}<b>${fmt(g[k])}</b></span>`).join('')}</div><button class="btn blood small" id="collect" ${g.silver || g.iron || g.runes ? '' : 'disabled'}>Collect</button></div>
  <div class="vrow">
   <button class="box vcard ${nr.ready ? 'alarm' : ''}" id="nightCard"><div class="vic">&#5835;</div><b>Night Raid</b><small>${nr.locked ? 'After the first boss' : nr.ready ? 'The dead are here!' : 'Next in ' + nr.left}</small></button>
   <button class="box vcard" id="armyCard"><div class="vic">${ART.band(S.army.skirmish.type, 'mini')}</div><b>Troops</b><small>${used} / ${cap} mustered</small></button>
  </div>
  ${villageChips() ? `<div class="vsum"><div class="row" style="gap:6px;justify-content:center">${villageChips()}</div></div>` : ''}`;
 $('#panel').innerHTML = h;
 if (vEdit) $('#panel').classList.add('vediting'); else $('#panel').classList.remove('vediting');
 mountVillage(badges); editBar();
 $$('.vsum .vchip').forEach(c => c.onclick = () => { if (c.dataset.tip) toast(c.dataset.tip, 3000); });
 $('#collect').onclick = () => { const r = collectAll(); if (!r) return; sfx('coin'); toast('Collected ' + ['silver','iron','runes'].filter(k => r[k]).map(k => fmt(r[k]) + ' ' + (k === 'runes' ? 'runes' : k)).join(', ') + '.'); Coach.emit('collect'); renderVillage(); renderTop(); checkDeeds(); };
 $('#nightCard').onclick = () => { sfx('tap'); nightSheet(); };
 $('#armyCard').onclick = () => { sfx('tap'); armySheet(); };
}
function bEffect(id, l){
 const F = {
  hall:{big:'Level ' + Math.max(1, l), what:'every building can grow this high'},
  forge:{big:'+' + (8 * l) + '%', what:'damage for every warrior and troop'},
  altar:{big:'+' + (10 * l) + '%', what:'faster Rage and stronger Ultimates'},
  barracks:{big:'Cap ' + RM.levelCap(l), what:'warrior level cap, troops +' + (15 * l) + '% stronger' + (l < 1 ? ', Bowmen at Lv 1' : l < 3 ? ', Berserkers at Lv 3' : '')},
  mead:{big:RM.idleRate(l) + '/hr', what:'silver while away, +' + (5 * l) + '% life, ' + (10 + 6 * l) + '% raid rest'},
  mine:{big:RM.mineRate(l) + '/hr', what:'iron while away'},
  lookout:{big:RM.runeRate(l).toFixed(2).replace(/\.?0+$/, '') + '/hr', what:'bone runes while away, defenders +' + (2 * l) + ' speed'},
  camp:{big:RM.campCap(l) + ' troops', what:'room in your War Camp'},
  infirmary:{big:(15 * l) + '%', what:'of fallen troops saved after each fight'},
  wall:{big:'-' + (6 * l) + '%', what:'damage to defenders in a night raid or Arena'},
  tower:{big:(1 + Math.floor(l / 2)) + ' arrows', what:l ? 'each round, ' + Math.round((4 + 1.5 * l)) + '% of a target\'s life each' : 'shoots attackers every round'},
  pits:{big:(5 * l) + '%', what:'of every attacker\'s life, before the fight starts'},
 };
 return F[id] || {big:'', what:''};
}
function buildingSheet(id){
 const b = RM.BUILDINGS.find(x => x.id === id), l = S.vil[id] || 0, mx = RM.bmax(id, S.vil), c = RM.buildCost(l, id);
 const now = bEffect(id, l), nxt = bEffect(id, l + 1), atMax = l >= RM.VMAX, hallCap = !atMax && l >= mx;
 const art = id === 'wall' ? `<svg viewBox="-60 -50 120 90" width="150" height="110"><g>${[-40, -26, -12, 2, 16, 30].map((x, i) => `<path d="M${x} 30 L${x + 6} ${-10 - Math.max(1, l) * 4} L${x + 12} 30z" fill="#3a2a20" stroke="#6b5a44"/>`).join('')}</g></svg>`
  : `<svg viewBox="-60 -60 120 100" width="150" height="120"><g transform="scale(${0.9 + 0.08 * l})">${ART.building(id, Math.max(1, l))}</g></svg>`;
 sheet(`<button class="btn small close" id="xs">Close</button><div class="bsheet"><div class="bart">${art}</div><h3>${b.name}</h3><div class="pips" style="justify-content:center">${Array.from({length:RM.VMAX}, (_, i) => `<i class="pip ${i < l ? 'on' : ''} ${i >= mx ? 'capd' : ''}"></i>`).join('')}</div>
  <p class="bline">${b.desc}</p>
  <div class="nownext big"><div><small>NOW</small><b>${l ? now.big : 'Not built'}</b></div>${atMax ? '' : `<span class="arrow">&#8594;</span><div class="nx"><small>${l ? 'NEXT' : 'BUILD'}</small><b>${nxt.big}</b></div>`}</div>
  <p class="bwhat">${(atMax ? now : nxt).what}</p>${workshopHTML(id, l)}
  ${atMax ? '<p class="lockmsg">Fully built.</p>' : hallCap ? `<p class="lockmsg" style="color:#f0c060">Raise the Jarl's Hall to ${toRoman(l + 1)} first.</p><button class="btn wide" id="toHall">Go to the Hall</button>` : `<div class="costrow">${costHTML(c)}</div><button class="btn blood wide" id="bUp" ${afford(c) ? '' : 'disabled'}>${l ? 'Upgrade' : 'Build'}</button>`}</div>`);
 $('#xs').onclick = closeSheet;
 const th = $('#toHall'); if (th) th.onclick = () => buildingSheet('hall');
 wireWorkshop(id);
 const u = $('#bUp'); if (u) u.onclick = () => {
  const l0 = S.vil[id] || 0, c0 = RM.buildCost(l0, id); if (!afford(c0) || l0 >= RM.bmax(id, S.vil)) return;
  if (id === 'mead' || id === 'mine' || id === 'lookout') collectAll();
  const before = S.squad.map(w => RM.makeHero(w, S.owned[w], S.vil, S.equip[w], gfx(w)));
  pay(c0); S.vil[id] = l0 + 1; vilRaise = id; if (id === 'hall' && l0 + 1 >= 5) setTimeout(() => Vision.trigger('hall'), 400); if (!l0 && id === 'mine') S.prod.ironAt = Date.now(); if (!l0 && id === 'lookout') S.prod.runeAt = Date.now(); save(); sfx('up'); vibe([20, 30, 40]);
  renderVillage(); renderTop(); upgradeReveal(id, before); checkDeeds();
 };
}
function fortChips(F){
 if (!F) return '';
 const o = [];
 if (F.wall) o.push(`<span class="vchip" data-tip="Palisade: defenders take ${6 * F.wall}% less damage.">ᛜ -${6 * F.wall}%</span>`);
 if (F.tower) o.push(`<span class="vchip" data-tip="Archer Tower: ${1 + Math.floor(F.tower / 2)} arrows at attackers every round.">ᛊ x${1 + Math.floor(F.tower / 2)}</span>`);
 if (F.pits) o.push(`<span class="vchip" data-tip="Spike Pits: attackers lose ${5 * F.pits}% of their life before the fight.">ᚾ ${5 * F.pits}%</span>`);
 if (F.lookout) o.push(`<span class="vchip" data-tip="Lookout: defenders get +${2 * F.lookout} speed.">ᛚ +${2 * F.lookout}</span>`);
 return o.join('');
}
function myFort(){ return {side:'hero', tower:S.vil.tower || 0, wall:S.vil.wall || 0, pits:S.vil.pits || 0, lookout:S.vil.lookout || 0}; }

// ---------- TROOPS ----------
function bandFor(which, side){ const a = S.army[which]; return a.n > 0 ? RM.makeBand(a.type, a.n, S.vil, side || 'hero', (S.kit || {})[a.type] || 0) : null; }
function armySheet(){
 const cap = RM.campCap(S.vil.camp), used = S.army.skirmish.n + S.army.garrison.n;
 const sect = (which, title, blurb) => {
  const a = S.army[which];
  const types = RM.TROOPS.map(t => { const lock = (S.vil.barracks || 0) < t.needs, on = a.type === t.id;
   return `<button class="tcard ${on ? 'on' : ''} ${lock ? 'lock' : ''}" data-w="${which}" data-t="${t.id}">${ART.band(t.id, 'tart')}<b>${t.n}</b><small>${lock ? 'Barracks ' + t.needs : t.d}</small></button>`; }).join('');
  const t = RM.TROOPS.find(x => x.id === a.type), st = RM.bandStats(a.type, Math.max(1, a.n), S.vil, (S.kit || {})[a.type] || 0);
  const room = cap - used;
  const c1 = {silver:t.cost.silver, iron:t.cost.iron}, c5 = {silver:t.cost.silver * 5, iron:t.cost.iron * 5};
  return `<div class="armysec"><div class="row" style="justify-content:space-between"><div><div class="bname">${title}</div><div class="lockmsg">${blurb}</div></div><div class="bandn">${a.n}<small>${t.n}</small></div></div>
   <div class="tcards">${types}</div>
   <div class="row" style="justify-content:space-between;margin-top:8px"><span class="lockmsg">${a.n ? 'Band: ' + st.hp + ' life, ' + st.atk + ' attack' : 'Empty band'}</span>
   <span class="row" style="gap:6px"><button class="btn small" data-tr="${which}" data-k="1" ${room >= 1 && afford(c1) ? '' : 'disabled'}>+1 ${costHTML(c1)}</button><button class="btn small blood" data-tr="${which}" data-k="5" ${room >= 5 && afford(c5) ? '' : 'disabled'}>+5</button></span></div></div>`;
 };
 sheet(`<button class="btn small close" id="xs">Close</button><h3>Troops</h3><div class="capbar"><i style="width:${Math.min(100, 100 * used / cap)}%"></i><span>${used} / ${cap} in the War Camp</span></div>
  ${sect('skirmish', 'Skirmish Band', 'Fights beside your squad: saga, raids, bosses, Arena.')}
  ${sect('garrison', 'Garrison', 'Stays home and defends the village.')}
  <p class="lockmsg" style="margin-top:8px">Troops who fall in battle are gone. The Infirmary saves some of them.</p>`);
 $('#xs').onclick = closeSheet;
 $$('.tcard').forEach(b => b.onclick = () => {
  const w = b.dataset.w, t = b.dataset.t, a = S.army[w], def = RM.TROOPS.find(x => x.id === t);
  if ((S.vil.barracks || 0) < def.needs){ toast('Raise the Barracks to ' + def.needs + ' to train ' + def.n + '.'); return; }
  if (a.type === t) return;
  if (a.n > 0){ if (!b._armed){ b._armed = true; toast('Tap again to dismiss your ' + a.n + ' ' + RM.TROOPS.find(x => x.id === a.type).n + ' and switch.'); setTimeout(() => { b._armed = false; }, 2500); return; } a.n = 0; }
  a.type = t; save(); sfx('tap'); armySheet();
 });
 $$('[data-tr]').forEach(b => b.onclick = () => {
  const w = b.dataset.tr, k = +b.dataset.k, a = S.army[w], t = RM.TROOPS.find(x => x.id === a.type);
  const c = {silver:t.cost.silver * k, iron:t.cost.iron * k};
  if (RM.campCap(S.vil.camp) - (S.army.skirmish.n + S.army.garrison.n) < k || !afford(c)) return;
  pay(c); a.n += k; save(); sfx('up'); vibe(15); armySheet(); renderTop(); if ($('#hub').classList.contains('on') && TAB === 'village') renderVillage();
 });
}
// after a fight: count who is left, the Infirmary saves some of the fallen
function settleBand(which, unit){
 if (!unit) return '';
 const a = S.army[which], left = RM.survivors(unit), lost = Math.max(0, a.n - left);
 const saved = Math.min(lost, Math.floor(lost * 0.15 * (S.vil.infirmary || 0) + (lost && S.vil.infirmary ? 0.5 : 0)));
 a.n = left + saved; save();
 return lost ? `<p class="lockmsg">${RM.TROOPS.find(x => x.id === a.type).n}: ${lost} fell${saved ? ', ' + saved + ' saved by the Infirmary' : ''}. ${a.n} left.</p>` : '';
}

// ---------- v3.6 YULE: the Long Night event ----------
// Open on her phone until local midnight Dec 31 2026. UI only: nothing in the raid sim reads the date.
const YULE_END = new Date(2027, 0, 1).getTime();
function yuleNow(){ return Date.now(); }
function yuleOpen(){ return yuleNow() < YULE_END; }
const EMBER_ICON = '<svg class="ico" viewBox="0 0 20 20" width="18" height="18"><defs><radialGradient id="embg" cx=".5" cy=".6"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#9fe8ff"/><stop offset="1" stop-color="#1a4a6a"/></radialGradient></defs><path d="M10 1.5 C13 6 16 8 16 12 A6 6 0 0 1 4 12 C4 9 6 7.5 7 5 C8 7 9 7.5 9.5 7.5 C9.5 5.5 9.2 3.5 10 1.5z" fill="url(#embg)"/></svg>';
function emberHTML(n){ return `<span class="ember">${EMBER_ICON}${fmt(n)}</span>`; }
function yuleIdx(leg, s){ return leg * RM.STAGES + s; }
function yuleStrength(){ return frontier(); } // hunts track the realm she is fighting in now
function yuleCard(){
 const won = S.yule.won, total = RM.YULE.legs.length * RM.STAGES, done = won >= total;
 const nextLeg = Math.min(RM.YULE.legs.length - 1, Math.floor(won / RM.STAGES));
 return `<button class="box yulecard" id="yuleCard" aria-label="Open the Long Night"><div class="ysnow" aria-hidden="true"></div>
  <div class="row" style="flex-wrap:nowrap;gap:12px;position:relative"><div class="yart">${ART.foeArt('cat', RM.YULE.eye, true, RM.YULE.moon)}</div>
  <div style="flex:1;text-align:left"><div class="ytag">Yule event</div><div class="rname">The Long Night</div>
  <div class="rsub" style="margin:2px 0 6px">${done ? 'The Yule Cat is slain. Hunt again for Embers.' : won ? 'Next: ' + RM.YULE.legs[nextLeg].name + ', hunt ' + toRoman(won % RM.STAGES + 1) : 'The Wild Hunt is riding. Twelve hunts to the Yule Cat.'}</div>
  <div class="row" style="gap:10px;flex-wrap:wrap"><span class="ymeter"><i style="width:${Math.round(won / total * 100)}%"></i></span><small>${won} / ${total}</small>${emberHTML(S.yule.embers)}</div></div></div></button>`;
}
function yuleScreen(){
 if (!yuleOpen()){ toast('The Long Night is over.'); renderSaga(); return; }
 const won = S.yule.won;
 let h = `<button class="btn small close" id="xs">Close</button><div class="yscreen"><div class="ytag">Yule event</div><h3 style="margin:2px 0 4px">${RM.YULE.name}</h3>
  <p class="lockmsg" style="margin:0 0 8px">${RM.YULE.sub} Hunts grow with the realm you are fighting in. Ends when the year does.</p>
  <div class="row" style="justify-content:space-between;margin-bottom:10px;gap:8px"><b>Yule Embers</b><span class="row" style="gap:10px">${emberHTML(S.yule.embers)}<button class="btn small" id="traderBtn">Yule Trader</button></span></div>${huntBox()}`;
 RM.YULE.legs.forEach((L, leg) => {
  const open = won >= yuleIdx(leg, 0), c = Math.max(0, Math.min(RM.STAGES, won - yuleIdx(leg, 0)));
  h += `<div class="box realm yleg ${open ? '' : 'locked'}"><div class="rname">${toRoman(leg + 1)}. ${L.name}</div><div class="rsub">${open ? L.sub : 'Slay ' + RM.YULE.legs[leg - 1].boss.n.replace(/^The /, 'the ') + ' to go on.'}</div>`;
  if (open){
   h += '<div class="path">';
   for (let s = 0; s < RM.STAGES; s++){
    const boss = s === RM.STAGES - 1, done = s < c, next = s === c, lock = s > c;
    h += `${s ? '<div class="link"></div>' : ''}<button class="node ${boss ? 'boss' : ''} ${done ? 'done' : ''} ${next ? 'next' : ''} ${lock ? 'lock' : ''}" data-leg="${leg}" data-s="${s}" aria-label="${boss ? L.boss.n : 'Hunt ' + (s + 1)}"><span>${boss ? '&#5835;' : done ? '&#5833;' : toRoman(s + 1)}</span></button>`;
   }
   h += '</div>';
  }
  h += '</div>';
 });
 h += '</div>';
 sheet(h, 'ysheet');
 $('#xs').onclick = closeSheet;
 $('#traderBtn').onclick = () => { sfx('tap'); yuleTrader(); };
 const hw = $('#huntW'); if (hw) hw.onclick = () => { closeSheet(); startHunt(true); };
 const hq = $('#huntQ'); if (hq) hq.onclick = () => { closeSheet(); startHunt(false); };
 $$('.ysheet .node').forEach(n => n.onclick = () => { const leg = +n.dataset.leg, st = +n.dataset.s; if (yuleIdx(leg, st) > S.yule.won){ toast('Win the hunt before it first.'); return; } sfx('tap'); yulePrepare(leg, st); });
}
function yulePrepare(leg, st){
 if (!yuleOpen()){ toast('The Long Night is over.'); closeSheet(); toHub('saga'); return; }
 const L = RM.YULE.legs[leg], boss = st === RM.STAGES - 1, r = yuleStrength();
 const foes = RM.yuleEncounter(leg, st, r), first = yuleIdx(leg, st) >= S.yule.won, E = RM.yuleEmbers(leg, st, first), Lt = RM.loot(r, st);
 const sq = S.squad.map(id => `<div class="slot filled">${ART.heroArt(wdef(id).look)}<div class="nm">${wdef(id).name}</div><div class="lv">LV ${S.owned[id]}</div></div>`).join('') + '<div class="slot"></div>'.repeat(3 - S.squad.length);
 sheet(`<button class="btn small close" id="xs">Back</button><h3>${boss ? L.boss.n : L.name + ', hunt ' + toRoman(st + 1)}</h3>
  <p style="margin:0 0 10px">${boss ? L.boss.t + '. Every third turn it uses <b>' + L.boss.sig + '</b>: ' + L.boss.sigDesc + '. Below half life it becomes enraged.' : 'Facing: ' + foes.map(f => f.name).join(', ') + '.'}</p>
  <div class="squad">${sq}</div>
  <div class="row" style="justify-content:space-between;margin-bottom:12px"><span class="lockmsg">Reward: ${emberHTML(E)} ${costHTML({silver:Lt.silver, iron:Lt.iron})}</span><button class="btn small" id="chg">Change squad</button></div>
  <button class="btn blood wide" id="fightBtn">Hunt</button>`, 'ysheet');
 $('#xs').onclick = () => yuleScreen();
 $('#chg').onclick = () => { closeSheet(); go('warriors'); };
 $('#fightBtn').onclick = () => { closeSheet(); startYule(leg, st, foes); };
}
function startYule(leg, st, foes){ if (!yuleOpen()){ toast('The Long Night is over.'); closeSheet(); toHub('saga'); return; } CTX = {type:'yule', r:yuleStrength(), leg, s:st}; runFight(heroesFor(), foes || RM.yuleEncounter(leg, st, CTX.r)); }
function afterYule(res){
 const bandMsg = settleBand(CTX.bandKey, CTX.band), leg = CTX.leg, st = CTX.s, L = RM.YULE.legs[leg], idx = yuleIdx(leg, st);
 if (res === 'win'){
  const first = idx >= S.yule.won, E = RM.yuleEmbers(leg, st, first), Lt = RM.loot(CTX.r, st), boss = st === RM.STAGES - 1;
  S.yule.embers += E; S.yule.hunts++; S.silver += Lt.silver; S.iron += Lt.iron; S.stats.wins++;
  if (first) S.yule.won = idx + 1;
  if (boss){ if (!HERODOWN) S.stats.flawless++; if (BOSSULT) S.stats.ultKills++; }
  save(); sfx('win');
  const total = RM.YULE.legs.length * RM.STAGES, nx = idx + 1 < total ? {leg:Math.floor((idx + 1) / RM.STAGES), s:(idx + 1) % RM.STAGES} : null;
  const line = boss && first ? (leg + 1 < RM.YULE.legs.length ? RM.YULE.legs[leg + 1].name + ' is open.' : 'The Yule Cat is dead. The sun will come back.') : '';
  sheet(`<div class="result"><div class="lockmsg">${boss ? L.boss.n + ' is slain' : 'The snow goes quiet'}</div><div class="big">Victory</div>${line ? `<p>${line}</p>` : ''}
   <div class="loot"><div>${EMBER_ICON}+${fmt(E)}</div>${lootHTML({silver:Lt.silver, iron:Lt.iron})}</div>${bandMsg}
   <div class="row" style="justify-content:center"><button class="btn" id="rBack">The Long Night</button><button class="btn" id="rAgain">Again</button>${nx ? '<button class="btn blood" id="rNext">Next</button>' : ''}</div></div>`);
  $('#veil')._lock = true;
  $('#rBack').onclick = () => { closeSheet(); toHub('saga'); yuleScreen(); };
  $('#rAgain').onclick = () => { closeSheet(); startYule(leg, st); };
  const n = $('#rNext'); if (n) n.onclick = () => { closeSheet(); yulePrepare(nx.leg, nx.s); };
  checkDeeds();
 } else if (res === 'lose'){
  S.stats.losses++; save(); sfx('lose');
  sheet(`<div class="result"><div class="lockmsg">The snow covers them</div><div class="big" style="color:#a99">Fallen</div><p>Nothing is lost. Level up your warriors or try a hunt you have already won for Embers.</p>${bandMsg}
   <div class="row" style="justify-content:center"><button class="btn" id="rBack">The Long Night</button><button class="btn blood" id="rAgain">Retry</button></div></div>`);
  $('#veil')._lock = true;
  $('#rBack').onclick = () => { closeSheet(); toHub('saga'); yuleScreen(); };
  $('#rAgain').onclick = () => { closeSheet(); startYule(leg, st); };
 } else { toHub('saga'); yuleScreen(); }
}
// ---------- v3.6.2 THE WILD HUNT RIDES: an event raid on her village, called whenever she likes ----------
// Same sim as Night Raids (raidRecipe + BASE.simRaid), Yule raiders only. Never touches coffers or the night clock.
const HUNT_K = [2.0, 0.9, 0.6, 1.5, 0.92];  // per Hall level, huntsweep.js: about 65 to 80% held with the starter layout
function huntLocked(){ return S.cleared[0] < RM.STAGES; }
function huntHorde(){
 const r = nightRealm(), hall = Math.max(1, Math.min(5, S.vil.hall || 1)), list = [];
 RM.YULE.legs.forEach(L => { const f = RM.makeFoe(r, 2, L.foes[0], false, (0.85 + 0.08 * hall) * HORDE_K[hall - 1] * HUNT_K[hall - 1]); f.yule = true; list.push(f); });
 return RM.sprinkleElites(list, Math.max(1, r), 0.3);
}
function huntRecipe(){
 const heroes = S.squad.map(id => RM.makeHero(id, S.owned[id], S.vil, S.equip[id], gfx(id)));
 return RM.raidRecipe({vil:Object.assign({}, S.vil), layout:S.layout, heroes, band:bandFor('garrison'), foes:huntHorde(), seed:(Date.now() ^ Math.floor(Math.random() * 4294967295)) >>> 0, pack:nightPack()});
}
function huntEmbers(out){ const held = Math.max(0, Math.min(1, 1 - out.pct / 100)); return Math.round(20 + 40 * held) + (out.win ? 20 : 0); }
function settleHunt(R, out){
 const now = Date.now(), bandMsg = '';  // the Hunt costs nothing: the Garrison fights but nobody is lost
 const E = huntEmbers(out); S.yule.embers += E; S.yule.raids++;
 const rep = {at:now, kind:'hunt', by:'The Wild Hunt', recipe:R, result:out, loot:null, lost:null, band:bandMsg, embers:E};
 let hunts = 0; S.reports = [rep].concat(S.reports || []).filter(r => r.kind !== 'hunt' || ++hunts <= 3).slice(0, 10);  // hunts never push out friend or night raids
 save(); checkDeeds();
 return rep;
}
function startHunt(watch){
 if (!yuleOpen()){ toast('The Long Night is over.'); toHub('saga'); return; }
 if (huntLocked()) return;
 const R = huntRecipe(), out = BASE.simRaid(R).result, rep = settleHunt(R, out);
 if (watch) playReplay(rep, () => huntResult(rep, false)); else huntResult(rep, true);
}
function huntResult(rep, offerWatch){
 const o = rep.result, win = o.win;
 sfx(win ? 'win' : 'lose');
 sheet(`<div class="result"><div class="lockmsg">${win ? 'The Hunt rides on' : 'The Hunt rode through'}</div><div class="big" ${win ? '' : 'style="color:#a99"'}>${win ? 'Village Held' : 'Trampled'}</div>
  <p>${win ? 'The riders broke on your walls and went back into the storm.' : 'They tore down ' + o.pct + '% of the village. The Hunt takes nothing but pride: your coffers and troops are safe.'}</p>
  <div class="defgrid"><div><small>DAMAGE</small><b>${o.pct}%</b></div><div><small>RIDERS SLAIN</small><b>${o.kills} / ${o.raiders}</b></div></div>
  ${o.best ? `<p class="lockmsg">Best defender: <b style="color:#f0c060">${bestLine(o.best)}</b></p>` : ''}
  <div class="loot"><div>${EMBER_ICON}+${fmt(rep.embers)}</div></div>
  ${rep.band ? `<p class="lockmsg">${rep.band}</p>` : ''}
  <div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap">${offerWatch ? '<button class="btn" id="rWatch">Watch the raid</button>' : ''}<button class="btn" id="rVil">Village</button><button class="btn blood" id="rDone">The Long Night</button></div></div>`);
 $('#veil')._lock = true;
 const w = $('#rWatch'); if (w) w.onclick = () => { closeSheet(); playReplay(rep, () => huntResult(rep, false)); };
 $('#rVil').onclick = () => { closeSheet(); toHub('village'); };
 $('#rDone').onclick = () => { closeSheet(); toHub('saga'); yuleScreen(); };
}
function huntBox(){
 if (huntLocked()) return `<div class="box yhunt locked"><div class="rname">The Wild Hunt rides</div><div class="rsub">Once the Barrow-King falls, the Hunt can ride on your village.</div></div>`;
 return `<div class="box yhunt"><div class="row" style="flex-wrap:nowrap;gap:10px"><div class="yart">${ART.foeArt('rider', RM.YULE.eye, false, RM.YULE.moon)}</div><div style="flex:1"><div class="rname">The Wild Hunt rides</div>
  <div class="rsub" style="margin:2px 0 8px">Call it down on your village whenever you like. Riders, trolls and cats come for your layout. It takes no coffers and no troops; the more of the village holds, the more Embers it pays.</div></div></div>
  <div class="row" style="gap:8px"><button class="btn blood" style="flex:1" id="huntW">Watch it</button><button class="btn" style="flex:1" id="huntQ">Let it play out</button></div></div>`;
}
// ---------- v3.6.3 THE YULE TRADER ----------
const SLOT_LABEL = {weapon:'Weapon', armor:'Armor', charm:'Charm'};
function yuleTier(){ return Math.min(6, frontier() + 1); }
function ownsYule(id){ return S.gear.items.some(it => it.yule === id); }
function placeDecor(id){ // drops a bought decoration on the nearest free ground to the middle of the village
 const f = BASE.fpOf(RM.BDEFS, id), cx = 14 - Math.floor(f[0] / 2), cy = 14 - Math.floor(f[1] / 2), path = villagePaths(S.layout).path;
 const onPath = c => { for (let y = c.y; y < c.y + f[1]; y++) for (let x = c.x; x < c.x + f[0]; x++) if (path.has(x + ',' + y)) return true; return false; };
 for (let r = 0; r < 28; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++){ if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
  const c = {k:id, x:cx + dx, y:cy + dy}; if (c.x >= 0 && c.y >= 0 && c.x + f[0] <= BASE.W && c.y + f[1] <= BASE.H && BASE.fits(S.layout, c, RM.BDEFS) && !onPath(c)){ S.layout.items.push(c); return true; } }
 return false;
}
function yuleTrader(){
 if (!yuleOpen()){ toast('The Long Night is over.'); closeSheet(); return; }
 const t = yuleTier(), E = S.yule.embers;
 const fxLine = it => { const f = RM.itemFx(it), parts = []; if (f.atk) parts.push('+' + Math.round(f.atk * 100) + '% attack'); if (f.hp) parts.push('+' + Math.round(f.hp * 100) + '% life'); for (const k in f) if (RM.GEAR_FX[k]) parts.push(RM.GEAR_FX[k].d(f[k])); return parts.join(', '); };
 const gearRows = RM.YULE_GEAR.map(g => { const own = ownsYule(g.id), sample = RM.makeYuleItem(g, t);
  return `<div class="trow"><div class="trico">${ART.item(sample.slot, sample.kind, rarCol(sample))}</div><div class="tbody"><b>${g.n}</b><small class="tkind">${SLOT_LABEL[g.slot]} · Epic · tier ${t}</small><p>${g.d}</p><p class="tfx">${fxLine(sample)}</p></div>
   <button class="btn small ${own ? 'ghost' : E >= g.price ? 'blood' : ''}" data-buy="${g.id}" ${own ? 'disabled' : ''}>${own ? 'Owned' : emberHTML(g.price)}</button></div>`; }).join('');
 const decRows = RM.DECOR.map(d => { const own = !!S.yule.decor[d.id];
  return `<div class="trow"><div class="tbody"><b>${d.n}</b><small class="tkind">Decoration · ${d.fp[0]}x${d.fp[1]}</small><p>${d.d}</p></div>
   <button class="btn small ${own ? 'ghost' : E >= d.price ? 'blood' : ''}" data-dec="${d.id}" ${own ? 'disabled' : ''}>${own ? 'Owned' : emberHTML(d.price)}</button></div>`; }).join('');
 sheet(`<button class="btn small close" id="xs">Back</button><div class="ytag">Yule event</div><h3 style="margin:2px 0 4px">The Yule Trader</h3>
  <p class="lockmsg" style="margin:0 0 8px">She trades in Embers and asks no questions. Gear is made for the realm you are in now. Everything you buy is yours to keep after the Long Night.</p>
  <div class="row" style="justify-content:space-between;margin-bottom:10px"><b>Your Embers</b>${emberHTML(E)}</div>
  <div class="tsec">For your warriors</div>${gearRows}<div class="tsec">For your village</div>${decRows}`, 'ysheet tsheet');
 $('#xs').onclick = () => yuleScreen();
 $$('[data-buy]').forEach(b => b.onclick = () => { const g = RM.YULE_GEAR.find(x => x.id === b.dataset.buy); if (!g || ownsYule(g.id)) return;
  if (S.gear.items.length >= ARMORY_CAP){ toast('Your Armory is full. Sell something in Warriors first.'); return; }
  if (S.yule.embers < g.price){ toast('Not enough Embers yet. Hunts and the Wild Hunt pay more.'); return; }
  const it = addItem(RM.makeYuleItem(g, yuleTier())); if (!it) return;
  S.yule.embers -= g.price; S.yule.bought[g.id] = (S.yule.bought[g.id] || 0) + 1; save(); sfx('ult'); toast(g.n + ' is in your Armory. Equip it from Warriors.', 3600); yuleTrader(); });
 $$('[data-dec]').forEach(b => b.onclick = () => { const d = RM.DECOR.find(x => x.id === b.dataset.dec); if (!d || S.yule.decor[d.id]) return;
  if (S.yule.embers < d.price){ toast('Not enough Embers yet. Hunts and the Wild Hunt pay more.'); return; }
  S.yule.embers -= d.price; S.yule.decor[d.id] = 1; S.yule.bought[d.id] = 1; const placed = placeDecor(d.id); save(); sfx('up');
  toast(placed ? d.n + ' is in your village. Move it with Edit layout.' : d.n + ' is yours. Make room and place it from Edit layout.', 3800); yuleTrader(); });
}
// ---------- NIGHT RAIDS ----------
const NIGHT_MS = 8 * 3600000;
function nightState(){
 if (S.cleared[0] < RM.STAGES) return {locked:true};
 const left = S.night.next - Date.now();
 if (left <= 0) return {ready:true};
 const hh = Math.floor(left / 3600000), mm = hh ? Math.floor((left % 3600000) / 60000) : Math.max(1, Math.ceil(left / 60000));
 return {left:hh ? hh + 'h ' + mm + 'm' : mm + 'm'};
}
function nightRealm(){ return Math.max(0, raidRealm()); }
// v3.3: raids are fought on the map. Three kinds of the dead, each a pack; strength per Hall level from raidsweep.js (about 70% held with a sensible layout)
const HORDE_K = [2.5, 3.0, 3.2, 1.25, 1.45];
function nightPack(){ return 3 + Math.floor(((S.vil.hall || 1) - 1) / 2); }
function nightHorde(){
 const r = nightRealm(), hall = Math.max(1, Math.min(5, S.vil.hall || 1)), list = [];
 for (let i = 0; i < 3; i++) list.push(RM.makeFoe(r, 2, RM.REALMS[r].foes[i % 3], false, (0.85 + 0.08 * hall) * HORDE_K[hall - 1]));
 return RM.sprinkleElites(list, Math.max(1, r), 0.3);
}
function nightRecipe(){
 const heroes = S.squad.map(id => RM.makeHero(id, S.owned[id], S.vil, S.equip[id], gfx(id)));
 return RM.raidRecipe({vil:Object.assign({}, S.vil), layout:S.layout, heroes, band:bandFor('garrison'), foes:nightHorde(), seed:(Date.now() ^ Math.floor(Math.random() * 4294967295)) >>> 0, pack:nightPack()});
}
function nightSheet(){
 const st = nightState(), r = nightRealm(), L = nightLoot();
 const gar = S.army.garrison;
 sheet(`<button class="btn small close" id="xs">Close</button><div class="bsheet"><div class="bart nightart">${ART.foeArt('draugr', RM.REALMS[r].eye, false, RM.REALMS[r].moon)}${ART.foeArt('draugr', RM.REALMS[r].eye, false, RM.REALMS[r].moon)}</div>
  <h3>Night Raid</h3><p class="bline">${st.locked ? 'Once the Barrow-King falls, the dead start coming for your village at night.' : 'The dead of ' + RM.REALMS[r].name.replace('The ', 'the ') + ' come for your village every 8 hours.'}</p>
  <div class="defgrid"><div><small>DEFENDERS</small><b>Your squad${gar.n ? ' + ' + gar.n + ' ' + RM.TROOPS.find(x => x.id === gar.type).n : ''}</b></div><div><small>WALLS AND TOWERS</small><b>${fortChips(myFort()) || 'None built'}</b></div></div>
  <p class="lockmsg">The dead come in from the forest and go for your buildings. Towers shoot, pits wound, your squad and Garrison fight by the Hall. Win: ${costHTML(L)}. Lose: they carry off part of your uncollected coffers, more the deeper they get.</p>
  ${st.locked ? '' : st.ready ? '<div class="row" style="gap:8px"><button class="btn blood" style="flex:1" id="defend">Watch it</button><button class="btn" style="flex:1" id="defendQ">Let it play out</button></div>' : `<button class="btn wide" disabled>Next raid in ${st.left}</button>`}
  ${(S.reports || []).length ? '<button class="btn small ghost wide" id="reportsBtn" style="margin-top:8px">Battle reports</button>' : ''}</div>`);
 $('#xs').onclick = closeSheet;
 const d = $('#defend'); if (d) d.onclick = () => { closeSheet(); startNight(true); };
 const dq = $('#defendQ'); if (dq) dq.onclick = () => { closeSheet(); startNight(false); };
 const rb = $('#reportsBtn'); if (rb) rb.onclick = () => { sfx('tap'); reportsSheet(); };
}
function nightLoot(){ const r = nightRealm(), L = RM.loot(r, 2); return {silver:Math.round(L.silver * 1.6), iron:Math.round(L.iron * 1.6), runes:4 + 2 * r}; }
function startNight(watch){
 if (!nightState().ready) return;
 const R = nightRecipe(), out = BASE.simRaid(R).result, rep = settleNight(R, out);
 if (watch) playReplay(rep, () => nightResult(rep, false)); else nightResult(rep, true);
}
// apply a raid's outcome: loot or losses, Garrison survivors, timers, the report
function settleNight(R, out){
 const r = nightRealm(), now = Date.now();
 S.night.next = now + NIGHT_MS;
 let loot = null, lost = null, bandMsg = '';
 // Garrison: survivors from the band's life left, the Infirmary saves some of the fallen
 const g = S.army.garrison;
 if (R.bandN && R.unitHp){ const heroes = R.defenders.filter(d => d.hero).length, left = out.defHp.slice(heroes).reduce((a, b) => a + b, 0), alive = Math.min(g.n, Math.ceil(left / R.unitHp));
  const fell = Math.max(0, g.n - alive), saved = Math.min(fell, Math.floor(fell * .15 * (S.vil.infirmary || 0) + (fell && S.vil.infirmary ? .5 : 0)));
  g.n = alive + saved; if (fell) bandMsg = RM.TROOPS.find(x => x.id === g.type).n + ': ' + fell + ' fell' + (saved ? ', ' + saved + ' saved by the Infirmary' : '') + '. ' + g.n + ' left.'; }
 if (out.win){ loot = nightLoot(); S.silver += loot.silver; S.iron += loot.iron; S.runes += loot.runes; S.night.wins++; loot.item = dropItem(Math.max(0, raidRealm()), 0.35, 1); }
 else { // they carry off part of what is waiting to be collected: as much as the share of the village they tore down, never less than half
  const f = out.coreDown ? 1 : Math.max(.5, out.pct / 100), before = idleAll();
  const keep = t => now - (now - t) * (1 - f);
  S.idleAt = keep(S.idleAt); S.prod.ironAt = keep(S.prod.ironAt); S.prod.runeAt = keep(S.prod.runeAt);
  const after = idleAll(); lost = {silver:before.silver - after.silver, iron:before.iron - after.iron, runes:before.runes - after.runes, pct:Math.round(f * 100)}; S.night.losses++; }
 const rep = {at:now, kind:'night', by:'The dead of ' + RM.REALMS[r].name.replace('The ', 'the '), recipe:R, result:out, loot:loot ? {silver:loot.silver, iron:loot.iron, runes:loot.runes} : null, lost, band:bandMsg, item:loot && loot.item ? loot.item : null};
 S.reports = [rep].concat(S.reports || []).slice(0, 10);
 save(); checkDeeds();
 return rep;
}
function bestLine(b){
 if (!b) return '';
 if (b.k) return (BNAME[b.k] || b.k) + ', ' + fmt(b.dealt) + ' damage';
 const w = RM.WARRIORS.find(x => 'h_' + x.look === b.look);
 return (w && b.hero ? w.name : b.look && b.look.startsWith('t_') ? RM.TROOPS.find(t => 't_' + t.id === b.look).n : 'Your defenders') + ', ' + fmt(b.dealt) + ' damage';
}
function nightResult(rep, offerWatch){
 const o = rep.result, win = o.win;
 sfx(win ? 'win' : 'lose'); setTimeout(() => Vision.trigger(win ? 'hold' : 'fall'), 300);
 sheet(`<div class="result"><div class="lockmsg">${win ? 'The gates held' : 'The dead got through'}</div><div class="big" ${win ? '' : 'style="color:#a99"'}>${win ? 'Village Held' : 'Overrun'}</div>
  <p>${win ? 'The night is quiet again.' : o.coreDown ? 'They tore down the Hall and took everything waiting to be collected.' : 'They tore down ' + o.pct + '% of the village and carried off ' + rep.lost.pct + '% of your uncollected coffers.'}</p>
  <div class="defgrid"><div><small>DAMAGE</small><b>${o.pct}%</b></div><div><small>DEAD SLAIN</small><b>${o.kills} / ${o.raiders}</b></div></div>
  ${o.best ? `<p class="lockmsg">Best defender: <b style="color:#f0c060">${bestLine(o.best)}</b></p>` : ''}
  ${rep.loot ? `<div class="loot">${lootHTML(Object.assign({}, rep.loot, rep.item ? {item:rep.item} : {}))}</div>` : rep.lost && (rep.lost.silver || rep.lost.iron || rep.lost.runes) ? `<p class="lockmsg">Lost: ${costHTML(rep.lost)}</p>` : ''}
  ${rep.band ? `<p class="lockmsg">${rep.band}</p>` : ''}
  <div class="row" style="justify-content:center;gap:8px">${offerWatch ? '<button class="btn" id="rWatch">Watch the raid</button>' : ''}<button class="btn blood" id="rDone">Back to the village</button></div></div>`);
 $('#veil')._lock = true;
 const w = $('#rWatch'); if (w) w.onclick = () => { closeSheet(); playReplay(rep, () => toHub('village')); };
 $('#rDone').onclick = () => { closeSheet(); toHub('village'); };
}
// ---------- BATTLE REPORTS + REPLAY (v3.3) ----------
function reportsSheet(){
 const R = S.reports || [];
 const rows = R.map((rp, i) => { const o = rp.result, old = rp.recipe.simVer !== BASE.SIM_VER, d = new Date(rp.at), mine = rp.kind === 'attack' || rp.kind === 'spar', good = mine ? !o.win : o.win;
  const head = mine ? (good ? 'Victory' : 'Repelled') : (good ? 'Held' : 'Overrun') + (rp.kind === 'arena' ? ' · friend raid' : rp.kind === 'hunt' ? ' · Wild Hunt' : '');
  return `<div class="repcard ${good ? 'won' : 'lost'} ${rp.kind === 'arena' ? 'arena' : ''}"><div class="row" style="justify-content:space-between"><b>${head}</b><small>${d.toLocaleDateString(undefined, {month:'short', day:'numeric'})} ${d.toLocaleTimeString(undefined, {hour:'numeric', minute:'2-digit'})}</small></div>
   <div class="lockmsg">${escH(rp.by)} · ${o.raiders} ${rp.kind === 'arena' ? 'attackers' : rp.kind === 'hunt' ? 'riders' : 'raiders'} · ${o.pct}% damage${rp.lost ? ' · lost ' + costHTML(rp.lost) : ''}${rp.embers ? ' · ' + emberHTML(rp.embers) : ''}</div>
   ${o.best && !mine ? `<div class="lockmsg">Best: ${bestLine(o.best)}</div>` : ''}
   ${old ? '<div class="lockmsg"><i>This raid was fought under older rules.</i></div>' : `<button class="btn small" data-watch="${i}">Watch</button>`}</div>`; }).join('');
 sheet(`<button class="btn small close" id="xs">Close</button><h3>Battle reports</h3><p class="lockmsg">Your last ${R.length} raid${R.length === 1 ? '' : 's'}: night raids, Wild Hunts, friends raiding you (red), and your own Arena raids. Watch one to see how a layout held.</p>${rows || '<p class="lockmsg">No raids yet.</p>'}`);
 $('#xs').onclick = closeSheet;
 $$('[data-watch]').forEach(b => b.onclick = () => { const rp = R[+b.dataset.watch]; closeSheet(); playReplay(rp, () => { toHub('village'); reportsSheet(); }); });
}
let vBattle = null;  // {rep, dead:Set of item keys torn down so far}
function playReplay(rep, done, mustShow){
 if (!rep || rep.recipe.simVer !== BASE.SIM_VER){ toast('This raid was fought under older rules.'); if (done) done(); return; }
 const R = rep.recipe, rec = BASE.simRaid(R, {record:true}), heroes = R.defenders;
 // v3.5: a replay draws the village it was fought on (a friend's, or yours as it stood then), not today's layout
 vBattle = {rep, dead:new Set(), done, frames:rec.frames, L:{v:1, items:R.items.map(it => ({k:it.k, x:it.x, y:it.y}))}, vil:R.vil || null, mustShow:!!mustShow};
 if (TAB !== 'village' || !$('#hub').classList.contains('on')) toHub('village'); else renderVillage();
 loadVIL().then(ok => {
  if (!ok || !window.VIL || !$('#vmap.iso')){ vBattle = null; if (done) done(); return; }
  const units = {}; R.attackers.forEach((a, i) => units[i] = {look:a.look, max:a.hp, side:'a', fly:a.fly}); heroes.forEach((d, i) => units[100 + i] = {look:d.look, max:d.hp, side:'d'});
  const items = R.items.map(it => { const top = it.role === 'wall' ? 1 : it.role === 'core' ? 2.3 : 1.4; return {key:it.key, x:it.x, y:it.y, fw:it.fw, fh:it.fh, top, max:it.role === 'trap' || it.role === 'plot' || it.role === 'wall' ? 0 : it.hp}; });
  battleHud(rep); VIL.fit();
  VIL.battle({frames:rec.frames, tick:BASE.TICK, units, items, speed:vBattle.speed || 1,
   onTick:i => { const f = rec.frames[i]; let changed = false; R.items.forEach((it, j) => { if (it.hp > 0 && f.b[j] <= 0 && !vBattle.dead.has(it.key)){ vBattle.dead.add(it.key); changed = true; } });
    if (changed){ VIL.update(villageScene()); sfx('hit'); }
    const left = f.u.filter(u => u[0] < 100 && u[6]).length, el = $('#bhudInfo'); if (el) el.textContent = Math.floor(i / 10) + 's · ' + left + (rep.kind === 'night' || !rep.kind ? ' of the dead left' : rep.kind === 'hunt' ? ' riders left' : ' raiders left'); },
   onEnd:() => endReplay()});
 });
}
function endReplay(){ if (!vBattle) return; const d = vBattle.done; vBattle = null; const h = $('#bhud'); if (h) h.remove(); if (window.VIL){ VIL.battle(null); VIL.update(villageScene()); } if (d) d(); }
function battleHud(rep){
 const m = $('#vmap'); if (!m || $('#bhud')) return;
 const h = document.createElement('div'); h.id = 'bhud'; const k = rep && rep.kind;
 const title = k === 'arena' ? escH(rep.by) : k === 'attack' ? 'Raid on ' + escH(rep.foe) : k === 'spar' ? 'Practice spar' : k === 'hunt' ? 'The Wild Hunt' : 'Night Raid';
 h.innerHTML = `<div class="bh-top"><b>${title}</b><span id="bhudInfo">0s</span></div><div class="bh-bot"><div class="bh-speed">${[1, 2, 4].map(x => `<button data-sp="${x}" class="${x === 1 ? 'on' : ''}">${x}x</button>`).join('')}</div><button class="bh-skip" id="bhSkip">Skip</button></div>`;
 m.appendChild(h);
 $$('#bhud [data-sp]').forEach(b => b.onclick = () => { $$('#bhud [data-sp]').forEach(x => x.classList.toggle('on', x === b)); vBattle.speed = +b.dataset.sp; VIL.battleSpeed(+b.dataset.sp); sfx('tap'); });
 $('#bhSkip').onclick = () => { sfx('tap'); VIL.battleSkip(); };
}

// ---------- WARBAND BOSS + ARENA ----------
// ---------- WARBAND ONLINE (v1.6, Firebase) ----------
// The web config is public by design; the Firestore rules are what protect the data.
const FIREBASE_CONFIG = {apiKey:'AIzaSyB6xIbkPwh_Gk3yZaCG2J1BawmIljgkEIM', authDomain:'ravenmarrow-99790.firebaseapp.com', projectId:'ravenmarrow-99790', storageBucket:'ravenmarrow-99790.firebasestorage.app', messagingSenderId:'947371899138', appId:'1:947371899138:web:5f12f67f117e12e1f6ea1b'};
const FB_V = '10.12.2', WB_LIFE_PER = 700;
function escH(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]); }
function cleanName(s){ return String(s || '').replace(/[^A-Za-z0-9 '\-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16); }
function cleanCode(s){ return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 20); }
function clampN(v, lo, hi){ v = Math.round(+v || 0); return Math.max(lo, Math.min(hi, v)); }
// anything that arrives from another phone is checked before the engine sees it
function cleanFx(fx){ const o = {}; if (!fx || typeof fx !== 'object') return o; for (const k in RM.FX_CAP){ const v = +fx[k]; if (isFinite(v) && v > 0) o[k] = Math.min(RM.FX_CAP[k], v); } return o; }
function cleanLineup(L){
 if (!L || !Array.isArray(L.squad)) return null;
 const vil = {}; RM.BUILDINGS.forEach(b => { vil[b.id] = clampN(L.vil && L.vil[b.id], 0, RM.VMAX); }); vil.hall = Math.max(1, vil.hall); RM.BUILDINGS.forEach(b => { if (b.id !== 'hall') vil[b.id] = Math.min(vil[b.id], RM.bmax(b.id, vil)); });
 const seen = new Set(), squad = L.squad.filter(s => s && wdef(s.id) && !seen.has(s.id) && seen.add(s.id)).slice(0, 4).map(s => ({id:s.id, lv:clampN(s.lv, 1, RM.levelCap(RM.VMAX)), relic:RM.RELICS.some(r => r.id === s.relic) ? s.relic : null, gx:cleanFx(s.gx)}));
 if (!squad.length) return null;
 const gt = L.garrison && RM.TROOPS.some(t => t.id === L.garrison.type) ? L.garrison.type : 'spear';
 const garrison = {type:gt, n:clampN(L.garrison && L.garrison.n, 0, RM.campCap(vil.camp)), kit:clampN(L.garrison && L.garrison.kit, 0, Math.min(RM.KIT_MAX, vil.camp))};
 return {squad, garrison, vil, fort:{tower:vil.tower, wall:vil.wall, pits:vil.pits, lookout:vil.lookout}, name:cleanName(L.name) || 'A rival'};
}
const NET = {state:'off', uid:null, err:'', api:null, cache:{players:[], hits:[], feed:[], at:0}, p:null, busy:false, lastTry:0};
function netOn(){ return !!FIREBASE_CONFIG && !!S.profile.group; }
function gpath(){ return 'groups/g_' + S.profile.group; }
NET.init = function(){
 if (NET.state === 'on') return Promise.resolve(true);
 if (NET.importFailed) return Promise.resolve(false);
 if (NET.p) return NET.p;
 NET.state = 'loading';
 NET.p = (async () => {
  try {
   if (window.RM_NET_MOCK){ NET.api = window.RM_NET_MOCK; NET.uid = await NET.api.signIn(); NET.state = 'on'; return true; }
   const base = 'https://www.gstatic.com/firebasejs/' + FB_V + '/';
   let A, U, F;
   try { [A, U, F] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')]); }
   catch (e){ NET.importFailed = true; throw e; } // the browser remembers a failed import until the page reloads
   const app = A.initializeApp(FIREBASE_CONFIG), auth = U.getAuth(app), db = F.getFirestore(app);
   const cred = await withTimeout(U.signInAnonymously(auth), 12000);
   NET.uid = cred.user.uid;
   NET.api = {
    setDoc:(p, d) => F.setDoc(F.doc(db, p), d, {merge:true}),
    delDoc:p => F.deleteDoc(F.doc(db, p)),
    list:async p => (await F.getDocs(F.collection(db, p))).docs.map(x => Object.assign({id:x.id}, x.data())),
    add:(p, d) => F.addDoc(F.collection(db, p), d),
    recent:async (p, n) => (await F.getDocs(F.query(F.collection(db, p), F.orderBy('at', 'desc'), F.limit(n)))).docs.map(x => Object.assign({id:x.id}, x.data())),
   };
   NET.state = 'on'; return true;
  } catch (e){ NET.state = 'err'; NET.err = String((e && e.message) || e); NET.p = null; return false; }
 })();
 return NET.p;
};
function withTimeout(p, ms){ return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]); }
function wbWeek(){ const w = weekId(); if (S.wb.wk !== w){ S.wb.wk = w; S.wb.wkPts = 0; S.wb.wkBest = 0; S.wb.wkTries = 0; } }
function myPower(){ return S.squad.reduce((a, id) => a + RM.power(id, S.owned[id], S.vil, S.equip[id], gfx(id)), 0); }
async function netPublish(){
 if (!netOn()) return false;
 const g = S.profile.group;
 if (!(await NET.init()) || S.profile.group !== g) return false;
 wbWeek();
 const L = defenseLineup(), gp = 'groups/g_' + g;
 try {
  await withTimeout(Promise.all([NET.api.setDoc(gp + '/players/' + NET.uid, {name:S.profile.name, lineup:{squad:L.squad, garrison:L.garrison, vil:L.vil, name:S.profile.name}, layout:packLayout(S.layout), power:myPower(), rating:S.arena.rating, wins:S.arena.wins, losses:S.arena.losses, at:Date.now(), v:VERSION}),
   NET.api.setDoc(gp + '/boss/' + S.wb.wk + '/hits/' + NET.uid, {name:S.profile.name, total:S.wb.wkPts, best:S.wb.wkBest, tries:S.wb.wkTries, at:Date.now()})]), 10000);
  return true;
 } catch (e){ NET.err = String((e && e.message) || e); return false; }
}
async function netRefresh(){
 if (!netOn() || NET.busy) return false;
 NET.busy = true; NET.lastTry = Date.now();
 try {
  const g = S.profile.group;
  if (!(await NET.init()) || S.profile.group !== g) return false;
  wbWeek();
  const wk = S.wb.wk, gp = 'groups/g_' + g;
  const [players, hits, feed] = await withTimeout(Promise.all([NET.api.list(gp + '/players'), NET.api.list(gp + '/boss/' + wk + '/hits'), NET.api.recent(gp + '/feed', 40).catch(() => [])]), 12000);
  if (S.profile.group !== g) return false;
  NET.cache = {players, hits, feed, at:Date.now(), wk, g};
  ingestArena(feed);
  return true;
 } catch (e){ NET.err = String((e && e.message) || e); NET.state = NET.state === 'on' ? 'on' : 'err'; return false; }
 finally { NET.busy = false; }
}
function netFeed(text, target, rec){ if (!netOn() || NET.state !== 'on') return; const d = {uid:NET.uid, name:S.profile.name, text:String(text).slice(0, 120), target:target || null, at:Date.now()}; if (rec) d.rec = rec; NET.api.add(gpath() + '/feed', d).catch(() => {}); }
// ---------- v3.5 ARENA ON REAL VILLAGES: layouts travel in the player doc, raids travel as recipes in the feed ----------
// A layout is packed as short tokens ("w12.4,t6.6,..."), about 6 characters a piece. A raid's recipe is packed without its
// buildings' numbers (those come back from the layout, the levels and kb/kh through raidItem), capped at 6 KB.
const LK = {hall:'h', mead:'m', mine:'n', lookout:'l', forge:'f', altar:'a', barracks:'b', camp:'c', infirmary:'i', wall:'w', tower:'t', pits:'p'}, LK_R = {};
Object.keys(LK).forEach(k => LK_R[LK[k]] = k);
function packLayout(L){ return (L && Array.isArray(L.items) ? L.items : []).filter(i => LK[i.k]).map(i => LK[i.k] + i.x + '.' + i.y).join(','); }  // v3.6.3: decorations stay on her phone
function unpackLayout(s){
 if (typeof s !== 'string' || !s || s.length > 3000) return null;
 return s.split(',').slice(0, 240).map(t => { const m = /^([a-z])(\d{1,2})\.(\d{1,2})$/.exec(t); return m && Object.prototype.hasOwnProperty.call(LK_R, m[1]) ? {k:LK_R[m[1]], x:+m[2], y:+m[3]} : null; }).filter(Boolean); }
// a rival's layout is checked like their lineup: counts clamped to what their Hall unlocks, overlaps and strays dropped,
// and anything that still fails the layout rules (a sealed Hall, a missing building) falls back to a starter village
function cleanLayout(raw, vil){
 const items = Array.isArray(raw) ? raw : unpackLayout(raw), fallback = () => ({L:BASE.starterLayout(RM.BDEFS, RM.STARTER, RM.unlocked('wall', vil.hall || 1)), starter:true});
 if (!items || !items.length) return fallback();
 const max = layoutMaxFor(vil), c = {}, L = {v:1, items:[]};
 for (const it of items.slice(0, 240)){
  if (!it || typeof it.k !== 'string' || !Object.prototype.hasOwnProperty.call(LK, it.k) || !Number.isInteger(it.x) || !Number.isInteger(it.y)) continue;
  const f = BASE.fpOf(RM.BDEFS, it.k); if (it.x < 0 || it.y < 0 || it.x + f[0] > BASE.W || it.y + f[1] > BASE.H || (c[it.k] || 0) >= max[it.k]) continue;
  const n = {k:it.k, x:it.x, y:it.y}; if (!BASE.fits(L, n, RM.BDEFS)) continue; L.items.push(n); c[it.k] = (c[it.k] || 0) + 1; }
 return BASE.validLayout(L, RM.BDEFS, max, layoutNeed(), 'hall').ok ? {L, starter:false} : fallback(); }
function cleanVil(v){ const vil = {}; RM.BUILDINGS.forEach(b => { vil[b.id] = clampN(v && v[b.id], 0, RM.VMAX); }); vil.hall = Math.max(1, vil.hall); RM.BUILDINGS.forEach(b => { if (b.id !== 'hall') vil[b.id] = Math.min(vil[b.id], RM.bmax(b.id, vil)); }); return vil; }
function clampF(v, lo, hi){ v = +v; return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : lo; }
const LOOKS_OK = new Set(RM.WARRIORS.map(w => 'h_' + w.look).concat(RM.TROOPS.map(t => 't_' + t.id)));
function cleanUnit(u, side){
 if (!u || typeof u !== 'object') return null; const look = String(u.look || ''), base = side === 'a' ? look.slice(2) : look;
 if ((side === 'a') !== look.startsWith('x_') || !LOOKS_OK.has(base)) return null;
 const o = {look, hero:!!u.hero, hp:clampN(u.hp, 1, 2e6), atk:clampN(u.atk, 0, 2e5), def:clampF(u.def, 0, 5000), speed:clampF(u.speed, .3, 3), range:clampF(u.range, .5, 3)};
 if (u.id && wdef(u.id)) o.id = u.id; if (u.band && RM.TROOPS.some(t => t.id === u.band)) o.band = u.band;
 if (side === 'a') Object.assign(o, {fly:false, prefer:'any', wallMult:clampF(u.wallMult, .5, 3), splash:0});
 return o; }
function packRecipe(R){
 const o = {v:1, s:R.simVer, seed:R.seed, lay:packLayout({items:R.items}), vil:R.vil, kb:R.kb, kh:R.kh, a:R.attackers, d:R.defenders, g:R.guard, u:R.unitHp, n:R.bandN};
 const t = JSON.stringify(o); return t.length <= 6000 ? t : null; }
function unpackRecipe(t){
 let o; try { o = typeof t === 'string' && t.length <= 6000 ? JSON.parse(t) : null; } catch (e){ o = null; }
 if (!o || typeof o !== 'object') return null;
 if (o.s !== BASE.SIM_VER) return {old:true};
 const vil = cleanVil(o.vil), lay = cleanLayout(o.lay, vil), kb = clampF(o.kb, .01, 1e4), kh = clampF(o.kh, .01, 1e4);
 const attackers = (Array.isArray(o.a) ? o.a : []).slice(0, 12).map(u => cleanUnit(u, 'a')).filter(Boolean), defenders = (Array.isArray(o.d) ? o.d : []).slice(0, 12).map(u => cleanUnit(u, 'd')).filter(Boolean);
 if (!attackers.length) return null;
 return {v:1, simVer:BASE.SIM_VER, kind:'arena', seed:clampN(o.seed, 0, 4294967295) >>> 0, kb, kh, vil, items:lay.L.items.map((it, i) => RM.raidItem(Object.assign({key:i}, it), vil, kb, kh)),
  attackers, defenders, guard:clampF(o.g, 0, .5), unitHp:clampN(o.u, 0, 1e6), bandN:clampN(o.n, 0, 999)}; }
function raidSeed(){ return (Date.now() ^ Math.floor(Math.random() * 4294967295)) >>> 0; }
// raids friends made on your village become red battle reports; each is fought again here, so what you watch is what this phone computes
function ingestArena(feed){
 if (!NET.uid || !Array.isArray(feed)) return 0;
 if (!S.flags) S.flags = {}; const seen = S.flags.arenaSeen = (S.flags.arenaSeen || []).slice(-40); let n = 0;
 feed.filter(e => e && e.target === NET.uid && e.uid !== NET.uid && typeof e.rec === 'string').forEach(e => {
  const key = String(e.uid).slice(0, 40) + ':' + clampN(e.at, 0, 9e15); if (seen.includes(key)) return; seen.push(key);
  if (n >= 3) { seen.pop(); return; }                                              // at most 3 re-fights per sync; the rest wait for the next one
  const last = (S.reports || []).find(r => r.kind === 'arena' && r.src && r.src.split(':')[0] === String(e.uid).slice(0, 40));
  if (last && Math.abs(last.at - clampN(e.at, 0, 9e15)) < 3600000) return;        // one report per raider per hour
  const R = unpackRecipe(e.rec); if (!R || R.old) return;
  const who = (NET.cache.players || []).find(p => p.id === e.uid);
  const out = BASE.simRaid(R).result;
  const at = clampN(e.at, 0, 9e15), now = Date.now();
  S.reports = [{at:at <= now && at > now - 30 * 86400000 ? at : now, kind:'arena', by:(cleanName(who ? who.name : e.name) || 'A rival') + '\'s raiders', src:key, recipe:R, result:out}].concat(S.reports || []).sort((a, b) => b.at - a.at).slice(0, 10); n++; });
 S.flags.arenaSeen = seen.slice(-40);
 if (n){ save(); toast(n === 1 ? 'A friend raided your village. Watch it in Battle reports.' : n + ' friends raided your village. Watch them in Battle reports.', 4200); }
 return n; }
// you raid a rival (or spar against your own village): your squad and Skirmish band attack their real layout
function arenaSheet(x){
 const L = x.L, lay = cleanLayout(x.p.layout, L.vil);
 sheet(`<button class="btn small close" id="xs">Close</button><div class="bsheet"><h3>Raid ${escH(L.name)}</h3>
  <p class="bline">Your squad${S.army.skirmish.n ? ' and ' + S.army.skirmish.n + ' ' + RM.TROOPS.find(t => t.id === S.army.skirmish.type).n + ' march' : ' marches'} on ${escH(L.name)}'s village. Their squad${L.garrison.n ? ' and Garrison' : ''} defend it, with their own walls and towers.</p>
  <p class="lockmsg">${lay.starter ? (x.p.layout ? 'Their layout did not check out, so you face a starter layout.' : 'They have not shared a layout yet (they may be on an older version), so you face a starter layout.') : 'You are raiding the layout they built.'} Win by tearing down half the village or the Hall.</p>
  <div class="row" style="gap:8px"><button class="btn blood" style="flex:1" id="aWatch">Watch it</button><button class="btn" style="flex:1" id="aQuick">Let it play out</button></div></div>`);
 $('#xs').onclick = closeSheet;
 $('#aWatch').onclick = () => { closeSheet(); arenaRaid(x, true, false); };
 $('#aQuick').onclick = () => { closeSheet(); arenaRaid(x, false, false); };
}
function arenaRaid(x, watch, practice){
 if (usedToday(S.arena, 5) <= 0){ toast('No Arena fights left today. They come back at midnight.'); return; }
 S.arena.used++;
 const L = x.L, lay = practice ? {L:S.layout} : cleanLayout(x.p.layout, L.vil);
 const defHeroes = L.squad.map(s => RM.makeHero(s.id, s.lv, L.vil, s.relic, s.gx));
 const defBand = L.garrison && L.garrison.n > 0 ? RM.makeBand(L.garrison.type, L.garrison.n, L.vil, 'hero', L.garrison.kit || 0) : null;
 const attHeroes = S.squad.map(id => RM.makeHero(id, S.owned[id], S.vil, S.equip[id], gfx(id))), attBand = bandFor('skirmish');
 const R = RM.arenaRecipe({vil:L.vil, layout:lay.L, attHeroes, attBand, defHeroes, defBand, seed:raidSeed()});
 const out = BASE.simRaid(R).result, rep = settleArena(R, out, x, practice);
 if (watch) playReplay(rep, () => arenaResult(rep, false), true); else arenaResult(rep, true);
}
function settleArena(R, out, x, practice){
 const win = !out.win, r = Math.max(0, raidRealm()), now = Date.now();
 let bandMsg = ''; const a = S.army.skirmish;
 if (R.attBandN && R.attUnitHp && a.n){ const nh = R.attackers.filter(u => u.hero).length, left = out.attHp.slice(nh).reduce((p, q) => p + q, 0), alive = Math.min(a.n, Math.ceil(left / R.attUnitHp));
  const fell = Math.max(0, a.n - alive), saved = Math.min(fell, Math.floor(fell * .15 * (S.vil.infirmary || 0) + (fell && S.vil.infirmary ? .5 : 0)));
  a.n = alive + saved; if (fell) bandMsg = RM.TROOPS.find(t => t.id === a.type).n + ': ' + fell + ' fell' + (saved ? ', ' + saved + ' saved by the Infirmary' : '') + '. ' + a.n + ' left.'; }
 const loot = win ? {silver:Math.round(90 * Math.pow(1.8, r)), iron:6 + 6 * r, runes:2 + r} : {silver:Math.round(25 * Math.pow(1.8, r)), iron:0, runes:0};
 S.silver += loot.silver; S.iron += loot.iron; S.runes += loot.runes;
 if (practice){ if (win) S.arena.sparW = (S.arena.sparW || 0) + 1; else S.arena.sparL = (S.arena.sparL || 0) + 1; }
 else { if (win){ S.arena.rating += 20; S.arena.wins++; } else { S.arena.rating = Math.max(0, S.arena.rating - 10); S.arena.losses++; } }
 const name = practice ? 'your own village' : x.L.name;
 const rep = {at:now, kind:practice ? 'spar' : 'attack', by:practice ? 'Practice spar' : 'You raided ' + name, foe:name, recipe:R, result:out, loot, band:bandMsg, practice};
 S.reports = [rep].concat(S.reports || []).slice(0, 10);
 save();
 if (!practice && netOn()){ netPublish(); netFeed(S.profile.name + (win ? ' raided ' + x.L.name + '\'s village and won.' : ' was driven off by ' + x.L.name + '\'s defenses.'), x.p.id, packRecipe(R)); }
 checkDeeds();
 return rep; }
function arenaResult(rep, offerWatch){
 const o = rep.result, win = !o.win;
 sfx(win ? 'win' : 'lose');
 sheet(`<div class="result"><div class="lockmsg">${rep.practice ? 'Practice spar' : escH(rep.foe) + '\'s village'}</div><div class="big" ${win ? '' : 'style="color:#a99"'}>${win ? 'Victory' : 'Repelled'}</div>
  <p>${o.coreDown ? 'Your raiders tore down the Hall.' : 'Your raiders tore down ' + o.pct + '% of the village.'} ${rep.practice ? 'A practice spar does not change your rating.' : 'Rating ' + S.arena.rating + (win ? ' (+20).' : ' (-10).')}</p>
  <div class="defgrid"><div><small>DAMAGE</small><b>${o.pct}%</b></div><div><small>DEFENDERS LEFT</small><b>${o.defendersLeft.length} / ${rep.recipe.defenders.length}</b></div></div>
  <div class="loot">${lootHTML(rep.loot)}</div>${rep.band ? `<p class="lockmsg">${rep.band}</p>` : ''}
  <div class="row" style="justify-content:center;gap:8px">${offerWatch ? '<button class="btn" id="rWatch">Watch the raid</button>' : ''}<button class="btn blood" id="rDone">Back to War</button></div></div>`);
 $('#veil')._lock = true;
 const w = $('#rWatch'); if (w) w.onclick = () => { closeSheet(); playReplay(rep, () => toHub('raid')); };
 $('#rDone').onclick = () => { closeSheet(); toHub('raid'); };
}
// players who left, switched phones or stopped playing stop counting after a week
function activePlayers(hits){ const hit = new Set((hits || []).map(h => h.id)); return NET.cache.players.filter(p => p.id === NET.uid || hit.has(p.id) || Date.now() - (+p.at || 0) < 7 * 86400000); }
function sharedBoss(){
 const wkOK = NET.cache.wk === S.wb.wk, raw = wkOK ? NET.cache.hits : [];
 const n = Math.max(1, activePlayers(raw).length), life = WB_LIFE_PER * n;
 const hits = raw.map(h => ({uid:h.id, name:cleanName(h.name) || 'Someone', total:clampN(h.total, 0, 1e7), best:clampN(h.best, 0, 1e7), tries:clampN(h.tries, 0, 999)}));
 const me = hits.find(h => h.uid === NET.uid); if (me) me.total = Math.max(me.total, S.wb.wkPts); else if (S.wb.wkPts) hits.push({uid:NET.uid, name:S.profile.name, total:S.wb.wkPts, best:S.wb.wkBest, tries:S.wb.wkTries});
 const dealt = hits.reduce((a, h) => a + h.total, 0);
 return {life, dealt, left:Math.max(0, life - dealt), pct:Math.max(0, 100 - dealt / life * 100), dead:dealt >= life, hits:hits.sort((a, b) => b.total - a.total)};
}
// plain-language reason a join failed, so problems on the Firebase side are easy to spot
function netWhy(){
 const e = String(NET.err || '');
 if (NET.importFailed) return 'The game could not download Firebase. Close it and open it again with signal.';
 if (/operation-not-allowed|admin-restricted/i.test(e)) return 'Anonymous sign-in is off in Firebase (Authentication, Sign-in method).';
 if (/permission|insufficient/i.test(e)) return 'Firebase refused the save. Check the Firestore Rules were published.';
 if (/not.?found|does not exist/i.test(e)) return 'The Firestore database is missing in Firebase.';
 if (/api.?key/i.test(e)) return 'Firebase did not accept the app key.';
 if (/timeout/i.test(e)) return 'Firebase did not answer. Check your signal, and that the Firestore database exists.';
 return 'Could not reach the warband.' + (e ? ' (' + escH(e.slice(0, 90)) + ')' : '');
}
function jErr(html){ const m = $('#jMsg'); if (!m) return; m.innerHTML = '<b style="color:#ff5468">' + html + '</b>'; m.classList.remove('jshake'); void m.offsetWidth; m.classList.add('jshake'); try { m.scrollIntoView({block:'center'}); } catch (e) {} sfx('lose'); vibe([30, 40, 30]); }
function joinSheet(){
 sheet(`<button class="btn small close" id="xs">Close</button><div class="joinbox"><div class="jart">${ART.raven ? ART.raven() : ''}</div><h3>Join your warband</h3>
  <p class="sub">Everyone in your group types the <b>same code</b>. You'll share one boss and raid each other's villages.</p>
  <label class="jl">Your name<input id="jName" maxlength="16" autocomplete="off" value="${escH(S.profile.name)}" placeholder="Shown to your group"></label>
  <label class="jl">Group code<input id="jCode" maxlength="20" autocomplete="off" autocapitalize="off" value="${escH(S.profile.group)}" placeholder="letters and numbers"></label>
  <p class="lockmsg" id="jMsg">Your group sees your name, warriors, village, Garrison, scores and fight news. Stored on Google Firebase.</p>
  <button class="btn blood wide" id="jGo">Join</button></div>`);
 $('#xs').onclick = closeSheet;
 $('#jGo').onclick = async () => {
  const name = cleanName($('#jName').value), code = cleanCode($('#jCode').value), msg = $('#jMsg');
  if (name.length < 2){ jErr('Pick a name, at least 2 letters.'); $('#jName').focus(); return; }
  if (code.length < 6){ jErr('The group code needs at least 6 letters or numbers (you have ' + code.length + ').'); $('#jCode').focus(); return; }
  if (NET.importFailed){ jErr(netWhy()); return; }
  const btn = $('#jGo'); btn.disabled = true; btn.textContent = 'Joining...';
  const prevG = S.profile.group, prevN = S.profile.name;
  if (prevG && prevG !== code && NET.state === 'on') NET.api.delDoc('groups/g_' + prevG + '/players/' + NET.uid).catch(() => {});
  S.profile.name = name; S.profile.group = code; save();
  const ok = await netPublish();
  if (!ok){ btn.disabled = false; btn.textContent = 'Try again'; jErr(netWhy()); S.profile.group = prevG; S.profile.name = prevN || name; save(); return; }
  if (prevG !== code) netFeed(name + ' joined the warband.');
  NET.cache = {players:[], hits:[], feed:[], at:0};
  sfx('up'); closeSheet(); toast('You joined the warband ' + code + '.'); await netRefresh(); if (TAB === 'raid') renderWar(); checkDeeds();
 };
}
function leaveWarband(){
 const g = S.profile.group; if (!g) return Promise.resolve();
 const path = 'groups/g_' + g + '/players/';
 const done = NET.init().then(ok => ok ? NET.api.delDoc(path + NET.uid) : null).catch(() => {});
 S.profile.group = ''; NET.cache = {players:[], hits:[], feed:[], at:0}; save(); toast('You left ' + g + '.');
 return done;
}
function rivalsSheet(){
 const rivals = activePlayers(NET.cache.wk === S.wb.wk ? NET.cache.hits : []).filter(p => p.id !== NET.uid).map(p => ({p, L:cleanLineup(Object.assign({}, p.lineup, {name:p.name}))})).filter(x => x.L);
 const left = usedToday(S.arena, 5);
 let h = `<button class="btn small close" id="xs">Close</button><h3>Raid a village</h3><p class="sub">The game fights for them: their squad, Garrison, walls and towers. Fights left today: ${left} of 5.</p>`;
 if (!rivals.length) h += `<p class="lockmsg" style="text-align:center;margin:20px 0">No rivals yet. Send your group the code <b style="color:#f0c060">${escH(S.profile.group)}</b>.</p>`;
 rivals.sort((a, b) => clampN(b.p.rating, 0, 99999) - clampN(a.p.rating, 0, 99999)).forEach((x, i) => {
  const L = x.L;
  h += `<div class="box rival"><div class="wart lineup">${L.squad.map(s => `<span>${ART.heroArt(wdef(s.id).look)}</span>`).join('')}</div><div class="wbody"><div class="bname">${escH(L.name)}</div>
   <div class="rchips"><span class="rchip">&#5835; ${clampN(x.p.power, 0, 1e6)}</span><span class="rchip">Rating ${clampN(x.p.rating, 0, 99999)}</span>${L.fort.wall ? `<span class="rchip">Wall ${L.fort.wall}</span>` : ''}${L.fort.tower ? `<span class="rchip">Tower ${L.fort.tower}</span>` : ''}${L.garrison.n ? `<span class="rchip">${L.garrison.n} ${RM.TROOPS.find(t => t.id === L.garrison.type).n.split(' ')[0]}</span>` : ''}</div>
   <button class="btn blood small rgo" data-i="${i}" ${left > 0 ? '' : 'disabled'}>Raid</button></div></div>`;
 });
 sheet(h);
 $('#xs').onclick = closeSheet;
 $$('.rgo').forEach(b => b.onclick = () => { const x = rivals[+b.dataset.i]; closeSheet(); arenaSheet(x); });
}
let CTX_RIVAL = null;
function feedHTML(){
 const f = NET.cache.feed.slice(0, 8);
 if (!f.length) return '';
 const ago = t => { const m = Math.max(0, Math.round((Date.now() - (+t || 0)) / 60000)); return m < 60 ? m + 'm' : m < 1440 ? Math.round(m / 60) + 'h' : Math.round(m / 1440) + 'd'; };
 return `<div class="box feed"><div class="bname">The warband</div>${f.map(e => `<div class="fline ${e.target === NET.uid ? 'me' : ''}"><span>${escH(String(e.text || '').slice(0, 120))}</span><i>${ago(e.at)}</i></div>`).join('')}</div>`;
}
function weekId(){ const d = new Date(); const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return t.getUTCFullYear() + '-W' + Math.ceil(((t - y) / 86400000 + 1) / 7); }
function weekBoss(){ const n = parseInt(weekId().split('W')[1], 10) || 1, r = n % RM.REALMS.length; return {r, def:RM.REALMS[r].boss}; }
function usedToday(o, max){ if (o.day !== today()){ o.day = today(); o.used = 0; } return max - o.used; }
function startBoss(){
 if (usedToday(S.wb, 3) <= 0){ toast('No attempts left today. They come back at midnight.'); return; }
 S.wb.used++; save();
 const wb = weekBoss(), r = Math.max(wb.r, 0), lvl = Math.max(0, raidRealm());
 const boss = RM.makeFoe(Math.max(lvl, 0), 3, wb.def, true, 1);
 boss.max = boss.hp = boss.max * 40; boss.atk = Math.round(boss.atk * 0.9); // a wall of life, not a one-shot machine
 boss.name = wb.def.n + ', Unbound'; boss.title = 'Warband Boss of the week';
 CTX = {type:'boss', r:wb.r, bossMax:boss.max};
 const h = heroesFor(); runFight(h, [boss], {roundLimit:8});
}
function defenseLineup(){ return {squad:S.squad.map(id => ({id, lv:S.owned[id], relic:S.equip[id] || null, gx:gfx(id)})), garrison:Object.assign({kit:(S.kit || {})[S.army.garrison.type] || 0}, S.army.garrison), fort:{tower:S.vil.tower || 0, wall:S.vil.wall || 0, pits:S.vil.pits || 0, lookout:S.vil.lookout || 0}, vil:Object.assign({}, S.vil), name:S.profile.name || 'You'}; }
function lineupFoes(L, shadow){
 const f = L.squad.map(s => { const h = RM.makeHero(s.id, s.lv, L.vil, s.relic, s.gx); h.side = 'foe'; h.uid = 'f_' + s.id; h.realm = 0; if (shadow) h.name = 'Shadow ' + h.name; return h; });
 if (L.garrison && L.garrison.n > 0){ const b = RM.makeBand(L.garrison.type, L.garrison.n, L.vil, 'foe', L.garrison.kit || 0); b.realm = 0; f.push(b); }
 return f;
}
function startArena(L, practice){
 if (usedToday(S.arena, 5) <= 0){ toast('No Arena fights left today. They come back at midnight.'); return; }
 S.arena.used++; save();
 if (practice) CTX_RIVAL = null;
 CTX = {type:'arena', r:2, foeName:practice ? 'your own shadow' : L.name, practice};
 runFight(heroesFor(), lineupFoes(L, practice), practice ? {roundLimit:15, pvp:3} : {fort:Object.assign({side:'foe'}, L.fort), roundLimit:15, pvp:3});
}
function renderWar(){
 const rr = raidRealm(), wb = weekBoss(), R = RM.REALMS[wb.r], left = usedToday(S.wb, 3), aleft = usedToday(S.arena, 5), joined = netOn();
 wbWeek();
 let h = `<h2>War</h2><p class="sub">Raids, the Warband Boss, and the Arena.</p>`;
 // warband banner
 if (!joined) h += `<div class="box wband"><div class="wbody"><div class="bname">Your warband</div><div class="bdesc">Join your friends with a group code. One shared boss, and raids on each other's villages.</div><button class="btn blood small" id="joinBtn">Join a warband</button></div></div>`;
 else {
  const st = NET.state === 'on' ? (NET.cache.at ? NET.cache.players.length + ' in the warband' : 'Gathering the warband...') : NET.state === 'err' ? (NET.importFailed ? 'No connection. Tap Refresh once you have signal.' : 'Offline. Your fights still count and send later.') : 'Connecting...';
  h += `<div class="box wband on"><div class="wbody"><div class="bname">Warband <span style="color:#f0c060">${escH(S.profile.group)}</span></div><div class="lockmsg">${escH(S.profile.name)} · ${st}</div></div><button class="btn small" id="wbRef">Refresh</button></div>`;
 }
 // raid card
 h += `<div class="box wcardx"><div class="wart">${ART.foeArt(rr >= 0 ? RM.REALMS[rr].boss.shape : 'draugr', rr >= 0 ? RM.REALMS[rr].eye : '#5ff0c0', true, rr >= 0 ? RM.REALMS[rr].moon : '#b3182a')}</div><div class="wbody"><div class="bname">Raid</div>
  <div class="bdesc">${rr < 0 ? 'Opens after the Barrow-King.' : '5 waves, wounds carry over, double loot.'}</div>
  <div class="lockmsg">${S.raid.best ? 'Best: ' + S.raid.best + ' of 5' : 'No raids yet'}</div>
  <button class="btn blood small" id="raidBtn" ${rr < 0 ? 'disabled' : ''}>Begin raid</button></div></div>`;
 // warband boss
 const SB = joined && NET.cache.at ? sharedBoss() : null;
 h += `<div class="box wcardx boss"><div class="wart">${ART.foeArt(wb.def.shape, R.eye, true, R.moon)}</div><div class="wbody"><div class="bname">Warband Boss</div>
  <div class="bdesc"><b style="color:#f0c060">${wb.def.n}, Unbound</b>. 8 rounds to hit as hard as you can.</div>
  <div class="wbar"><i style="width:${SB ? SB.pct.toFixed(1) : 100}%"></i><span>${SB ? (SB.dead ? 'Slain by the warband!' : Math.ceil(SB.pct) + '% of its life left') : joined ? 'Shared warband life' : 'Solo: join a warband to share it'}</span></div>
  <div class="lockmsg">This week: ${S.wb.wkPts} wounds · Attempts today: ${left} of 3</div>
  <button class="btn blood small" id="bossBtn" ${left > 0 && rr >= 0 ? '' : 'disabled'}>${rr >= 0 ? 'Fight' : 'After the first boss'}</button></div></div>`;
 if (SB && SB.hits.length){
  h += `<div class="box board"><div class="bname">Who hit hardest this week</div>${SB.hits.slice(0, 8).map((x, i) => `<div class="brow ${x.uid === NET.uid ? 'me' : ''}"><b>${i + 1}</b><span>${escH(x.name)}</span><i style="width:${Math.max(4, Math.round(x.total / Math.max(1, SB.hits[0].total) * 100))}%"></i><em>${x.total}</em></div>`).join('')}
   ${SB.dead && S.wb.claimed !== S.wb.wk && S.wb.wkPts > 0 ? '<button class="btn blood wide" id="claimBtn" style="margin-top:8px">Claim the warband spoils</button>' : SB.dead ? (S.wb.claimed === S.wb.wk ? '<p class="lockmsg" style="text-align:center">Spoils claimed. A new boss rises Monday.</p>' : '<p class="lockmsg" style="text-align:center">Slain. Land a hit this week to share the spoils.</p>') : ''}</div>`;
 }
 // arena
 const L = defenseLineup(), rivals = joined ? activePlayers(NET.cache.wk === S.wb.wk ? NET.cache.hits : []).filter(p => p.id !== NET.uid).length : 0;
 h += `<div class="box wcardx"><div class="wart lineup">${L.squad.map(s => `<span>${ART.heroArt(wdef(s.id).look)}</span>`).join('')}</div><div class="wbody"><div class="bname">Arena</div>
  <div class="bdesc">Raid a friend's village. Your squad, Garrison, walls and towers defend yours while you're away.</div>
  <div class="lockmsg">Rating ${S.arena.rating} · ${S.arena.wins} won, ${S.arena.losses} lost · Fights today: ${aleft} of 5</div>
  <div class="row" style="gap:6px"><button class="btn small blood" id="rivBtn" ${joined && rr >= 0 ? '' : 'disabled'}>${!joined ? 'Join to raid' : rr < 0 ? 'After the first boss' : rivals ? 'Raid a village (' + rivals + ')' : 'Raid a village'}</button><button class="btn small" id="sparBtn" ${aleft > 0 && rr >= 0 ? '' : 'disabled'}>Spar your shadow</button></div></div></div>`;
 if (joined) h += feedHTML();
 $('#panel').innerHTML = h;
 const b = $('#raidBtn'); if (b) b.onclick = () => { sfx('tap'); startRaid(rr); };
 $('#bossBtn').onclick = () => { sfx('tap'); startBoss(); };
 $('#sparBtn').onclick = () => { sfx('tap'); const L = cleanLineup(defenseLineup()); if (L) arenaRaid({L, p:{}}, true, true); };
 const jb = $('#joinBtn'); if (jb) jb.onclick = () => { sfx('tap'); joinSheet(); };
 const rf = $('#wbRef'); if (rf) rf.onclick = () => { sfx('tap'); if (NET.importFailed){ save(); location.reload(); return; } rf.disabled = true; rf.textContent = '...'; netPublish().then(netRefresh).then(() => { if (TAB === 'raid' && !B) renderWar(); }); };
 const rb = $('#rivBtn'); if (rb) rb.onclick = () => { sfx('tap'); if (!NET.cache.at){ toast('Still gathering the warband. Try again in a moment.'); return; } rivalsSheet(); };
 const cb = $('#claimBtn'); if (cb) cb.onclick = () => { const r = Math.max(0, raidRealm()), L2 = {silver:Math.round(400 * Math.pow(1.8, r)), iron:40 + 30 * r, runes:20 + 5 * r}; S.wb.claimed = S.wb.wk; S.silver += L2.silver; S.iron += L2.iron; S.runes += L2.runes; L2.item = dropItem(r, 1, 3, Math.random() < 0.3 ? 3 : 2, 1); setTimeout(() => Vision.trigger('warband'), 300); save(); sfx('win'); renderTop(); sheet(`<div class="result"><div class="lockmsg">The warband stands over the corpse</div><div class="big">Spoils</div><div class="loot">${lootHTML(L2)}</div><button class="btn blood" id="rDone">Take it</button></div>`); $('#rDone').onclick = () => { closeSheet(); renderWar(); }; };
 // background sync: refresh at most once a minute while the War tab is open
 if (joined && !NET.busy && Date.now() - (NET.lastTry || 0) > 60000){ netRefresh().then(ok => { if (ok && TAB === 'raid' && !B && !$('#veil').classList.contains('on')) renderWar(); else if (!ok && TAB === 'raid' && !B && NET.state === 'err' && !$('#veil').classList.contains('on')) renderWar(); }); }
}
function raidRealm(){ let r = -1; S.cleared.forEach((c, i) => { if (c >= RM.STAGES) r = i; }); return r; }

// ---------- BATTLE ----------
let B = null, CTX = null, TGT = null, PICK = null, FLEE = false, BID = 0, LASTKIND = '', BOSSULT = false, HERODOWN = false;
function heroesFor(withBand){ const h = S.squad.map(id => RM.makeHero(id, S.owned[id], S.vil, S.equip[id], gfx(id))); if (withBand !== false && S.tut.done){ const b = bandFor('skirmish'); if (b){ h.push(b); if (CTX){ CTX.band = b; CTX.bandKey = 'skirmish'; } } } return h; }
function startSaga(r, s, foes){ CTX = {type:'saga', r, s}; runFight(heroesFor(), foes || RM.encounter(r, s)); }
function startRaid(rr){
 CTX = {type:'raid', r:rr, wave:0, loot:{silver:0, iron:0, runes:0}};
 CTX.heroes = heroesFor();
 runFight(CTX.heroes, raidWave(rr, 0));
}
function raidWave(r, w){
 if (w === 4){ const b = RM.makeFoe(r, 3, RM.REALMS[r].boss, true, 1.15); const l = [b]; if (r >= 1) l.push(RM.makeFoe(r, 2, RM.pick(RM.REALMS[r].foes), false, 0.9)); return l; }
 const n = w < 2 ? 2 : 3, list = []; for (let i = 0; i < n; i++) list.push(RM.makeFoe(r, Math.min(2, w), RM.REALMS[r].foes[(w + i) % 3], false, 0.95 + w * 0.05)); return RM.sprinkleElites(list, r, 0.35);
}
async function runFight(heroes, foes, bopts){
 const my = ++BID; // a newer fight cancels any older loop still waiting on a timer
 if (PICK){ const r = PICK; PICK = null; r({sid:'strike'}); }
 heroes.forEach(h => { h.oldBones = h.passive === 'grimwald'; });
 B = new RM.Battle(heroes, foes, Object.assign({noTricks:!S.tut.done}, bopts || {})); FLEE = false; TGT = null; PICK = null; BOSSULT = false; LASTKIND = '';
 if (!(CTX && CTX.type === 'raid' && CTX.wave > 0)) HERODOWN = false; // raids remember a fall across waves
 setBG(CTX.type === 'yule' ? 'yule' : CTX.r); showScreen('battle');
 const R = CTX.type === 'yule' ? RM.YULE : RM.REALMS[CTX.r], bossF = foes.find(f => f.boss);
 const T = {yule:bossF || CTX.type !== 'yule' ? null : [RM.YULE.legs[CTX.leg].name, 'Hunt ' + toRoman(CTX.s + 1) + ' of ' + RM.STAGES], raid:['Raid: Wave ' + ((CTX.wave || 0) + 1) + ' of 5', R.name], night:['Night Raid', 'Hold the village'], boss:['Warband Boss', (bossF ? bossF.name : '') + ' · ' + B.roundLimit + ' rounds'], arena:['Arena', 'Against ' + (CTX.foeName || 'a rival')]}[CTX.type];
 $('#bn').textContent = T ? T[0] : bossF ? bossF.name : R.name;
 $('#bs').textContent = T ? T[1] : bossF ? bossF.title : 'Fight ' + toRoman(CTX.s + 1) + ' of ' + RM.STAGES;
 renderBattle(); syncToggles(); $('#vchips').innerHTML = (CTX.type === 'night' || CTX.type === 'arena') ? fortChips(B.fort) : villageChips(); $$('#vchips .vchip').forEach(c => c.onclick = () => toast(c.dataset.tip, 3000)); log(CTX.type === 'raid' ? 'The raid presses on.' : bossF ? 'The ground splits.' : 'Shapes move in the fog.');
 if (bossF){ await wait(300); $('#bossintro .a').textContent = bossF.name; $('#bossintro .b').textContent = bossF.title; const bi = $('#bossintro'); bi.classList.remove('on'); void bi.offsetWidth; bi.classList.add('on'); sfx('boss'); await wait(1600); }
 await Coach.battleStart();
 Whisper.fightStart(bossF);
 while (my === BID && !B.result() && !FLEE){
  const u = B.next();
  const rev = B.takeRoundEvents(); if (rev.length){ CUR = null; await playEvents(rev); updateUnits(); }
  if (CTX.type === 'boss') $('#bs').textContent = 'Round ' + Math.min(B.round, B.roundLimit) + ' of ' + B.roundLimit + ' · ' + fmt(B.dealt) + ' damage';
  if (!u || my !== BID || FLEE) break;
  if (!u.alive) continue;
  const st = B.startTurn(u);
  const pre = st.ev.filter(e => e.t !== 'stunned'); // poison ticks, passive heals, deaths at turn start
  if (pre.length){ CUR = null; await playEvents(pre); }
  if (my !== BID || FLEE) break;
  updateUnits();
  if (!u.alive) continue;
  if (st.stunned){ setActive(u); floatAt(u.uid, 'Stunned', 'txt'); await pace(750); continue; }
  setActive(u);
  let ev;
  if (u.troop || (u.side === 'foe' && !u.shape)){ showSkills(null); await pace(380); const c = B.auto(u); ev = B.use(u, c.sid, c.tuid); }
  else if (u.side === 'hero'){
   await Coach.heroTurn(u);
   let choice;
   const manual = !(S.set.auto && !Coach.forceManual());
   if (!manual){ showSkills(u, true); await pace(450); choice = B.auto(u); }
   else choice = await playerPick(u);
   if (FLEE || my !== BID) break;
   if (!B.canUse(u, choice.sid)) choice = B.auto(u);
   Whisper.beforeUse(u, choice.sid, manual);
   ev = B.use(u, choice.sid, choice.tuid || (TGT && TGT.alive ? TGT.uid : null));
   Whisper.afterUse();
   Coach.emit('used:' + RM.SKILLS[choice.sid].kind);
  } else { showSkills(null); await pace(420); ev = B.foeAct(u); }
  await playEvents(ev);
  updateUnits();
  if (FLEE || my !== BID) break;
  await pace(260); // breath between turns
  await Coach.afterAction(u, ev);
 }
 if (my !== BID) return;
 setActive(null); showSkills(null);
 if (FLEE){ S.stats.fled = (S.stats.fled || 0) + 1; Whisper.fightEnd(); const lostB = CTX && (CTX.type === 'saga' || CTX.type === 'yule') && CTX.band ? CTX.band.n - RM.survivors(CTX.band) : 0; toast('You fall back into the fog.' + (lostB > 0 ? ' ' + lostB + ' troops were lost.' : '')); afterFight('flee'); return; }
 await wait(400);
 if (my !== BID) return;
 afterFight(B.result());
}
function log(t){ $('#blog').textContent = t; }
function renderBattle(){
 $('#foes').innerHTML = B.foes.map(f => { const R = realmOf(f);
  const art = f.troop ? ART.band(f.band, 'fart') : f.shape ? ART.foeArt(f.shape, R.eye, f.boss, R.moon) : ART.heroArt(f.look).replace('class="art"', 'class="fart"');
  return `<div class="foe ${f.boss ? 'boss' : ''} ${f.affix ? 'elite' : ''} ${f.shape ? '' : 'rival'}" data-uid="${f.uid}" style="--rim:${f.affix ? '#f0c060aa' : f.shape ? R.moon + '66' : '#e0334a88'}">${art}<div class="hp"><i style="width:100%"></i></div><div class="fname">${f.name}</div></div>`; }).join('');
 $('#party').innerHTML = B.heroes.map(h => `<button class="card ${h.troop ? 'band' : ''}" data-uid="${h.uid}">${h.troop ? ART.band(h.band) : ART.heroArt(h.look)}<div class="buffs"></div><div class="nm">${h.troop ? RM.TROOPS.find(t => t.id === h.band).n.split(' ')[0] : h.name}</div><div class="bars"><div class="bar life"><i></i></div>${h.troop ? '<div class="bandct">x' + h.n + '</div>' : '<div class="bar rage"><i></i></div>'}</div></button>`).join('');
 $$('#foes .foe').forEach(el => el.onclick = () => { const f = B.foes.find(x => x.uid === el.dataset.uid); if (!f || !f.alive) return; TGT = f; sfx('tap'); updateUnits(); Coach.emit('target'); });
 $$('#party .card').forEach(el => el.onclick = () => { const f = Help.explain(el); });
 updateUnits();
}
const BUFFTXT = {shield:['ᛟ', 0], atkUp:['ᚹ', 0], defUp:['ᛇ', 0], taunt:['ᛇ!', 0], atkDown:['ᚺ', 1], stun:['✕', 1], enrage:['ᛞ', 1], dot:['☠', 1], blind:['◉', 1]};
function updateUnits(){
 if (!B) return;
 if (TGT && !TGT.alive) TGT = null;
 B.foes.forEach(f => { const el = document.querySelector(`.foe[data-uid="${f.uid}"]`); if (!el) return; el.querySelector('.hp i').style.width = (100 * f.hp / f.max) + '%'; el.classList.toggle('dead', !f.alive); el.classList.toggle('tgt', !!TGT && TGT.uid === f.uid); });
 B.heroes.forEach(h => { const el = document.querySelector(`.card[data-uid="${h.uid}"]`); if (!el) return; el.querySelector('.life i').style.width = (100 * h.hp / h.max) + '%';
  if (h.troop){ const c = el.querySelector('.bandct'); if (c) c.textContent = 'x' + RM.survivors(h); } else { el.querySelector('.rage i').style.width = h.rage + '%'; el.querySelector('.rage').classList.toggle('full', h.rage >= 100); }
  el.classList.toggle('dead', !h.alive);
  el.querySelector('.buffs').innerHTML = h.buffs.map(b => BUFFTXT[b.k] ? `<b class="${BUFFTXT[b.k][1] ? 'bad' : ''}">${BUFFTXT[b.k][0]}</b>` : '').join(''); });
}
function setActive(u){ $$('#party .card').forEach(c => c.classList.toggle('act', !!u && c.dataset.uid === u.uid)); }
function showSkills(u, autoMode){
 const el = $('#skills');
 if (!u){ el.innerHTML = [0, 1, 2].map(() => '<button class="sk wait"><em>&#5833;</em>&nbsp;</button>').join(''); return; }
 el.innerHTML = u.skills.map((sid, i) => {
  const s = RM.SKILLS[sid], ok = B.canUse(u, sid), cd = u.cds[sid] > 0 ? u.cds[sid] : 0;
  return `<button class="sk ${i === 2 ? 'ult' : ''} ${i === 2 && ok ? 'ready' : ''} ${autoMode ? 'wait' : ''}" data-sid="${sid}" ${ok ? '' : 'disabled'}><em>${s.rune}</em>${s.name.toUpperCase()}${cd ? `<span class="cdn">${cd}</span>` : ''}${i === 2 && !ok ? `<span class="cdn" style="font-size:12px">${Math.floor(u.rage)}%</span>` : ''}</button>`;
 }).join('');
}
function playerPick(u){
 return new Promise(res => {
  PICK = res;
  showSkills(u);
  log(u.name + '\'s turn. Choose a move.');
  $$('#skills .sk[data-sid]').forEach(b => b.onclick = () => { const sid = b.dataset.sid; if (!B.canUse(u, sid)) return; sfx('tap'); vibe(10); b.classList.add('pressed'); $$('#skills .sk').forEach(x => { x.onclick = null; if (x !== b) x.classList.add('wait'); }); PICK = null; res({sid, tuid:TGT && TGT.alive ? TGT.uid : null}); });
 });
}
function floatAt(uid, text, cls){
 const el = document.querySelector(`[data-uid="${uid}"]`); if (!el) return;
 const r = el.getBoundingClientRect(), a = $('#app').getBoundingClientRect();
 const f = document.createElement('div'); f.className = 'floatn ' + (cls || ''); f.textContent = text;
 const isFoe = el.classList.contains('foe');
 f.style.left = (r.left - a.left + r.width / 2 + (Math.random() * 30 - 15)) + 'px';
 f.style.top = (r.top - a.top + (isFoe ? r.height * 0.35 : 10)) + 'px';
 $('#app').appendChild(f); setTimeout(() => f.remove(), 950);
}
function flash(el, cls, ms){ if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); clearTimeout(el['_f' + cls]); el['_f' + cls] = setTimeout(() => el.classList.remove(cls), ms || 420); }
function shakeScreen(){ flash($('#battle'), 'shake'); }
const BUFFLOG_FOE = {shield:'The enemy raises a shield wall.', atkUp:'The enemy\'s blood runs hot.', atkDown:'An ill omen falls on your squad.', stun:'Ravens blind your squad.', taunt:'Their shield-bearer draws every eye.'};
const BUFFLOG = {shield:'The squad raises a shield wall.', atkUp:'The squad\'s blood runs hot.', atkDown:'An ill omen falls on the enemy.', stun:'The ravens blind them.', taunt:'Grimwald draws every eye.'};
// pacing: 1x is deliberate so every hit lands; 2x and 3x speed it up
function pace(ms){ return wait(ms / [1, 1.8, 3][Math.max(0, Math.min(2, S.set.speed - 1))]); }
function vibe(p){ try { if (S.set.sfx && navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
const FXCOL = {basic:'#f1e6d2', special:'#ff4a5a', ult:'#f0c060', sig:'#c040ff', heal:'#9fd8a0'};
// ---------- ATTACK STYLES (v1.4): every warrior and enemy moves differently, and no strike plays out the same twice ----------
const HSTYLE = {spear:'thrust', axe:'cleave', witch:'cast', bow:'shoot', hammer:'slam', raven:'flock', horn:'wave', drowned:'claw'};
const FSTYLE = {draugr:'claw', beast:'bite', bird:'dive', wraith:'scream', serpent:'strike', dragon:'breath'};
const RANGED = {cast:1, shoot:1, flock:1, wave:1, scream:1, breath:1};
const HCOL = {spear:'#e8dcc8', axe:'#ff4a3a', witch:'#5ff0c0', bow:'#cfe8a0', hammer:'#c8c0d8', raven:'#8fa6c8', horn:'#f0c060', drowned:'#3fd8c8'};
let CUR = null; // {src, style, v, col, side}
const R01 = () => Math.random();
const jit = (ms) => ms * (0.82 + R01() * 0.4);
const spd = () => [1, 1.8, 3][Math.max(0, Math.min(2, S.set.speed - 1))];
function centerOf(el, foeBias){
 const t = el.querySelector('.fart') || el;
 const r = t.getBoundingClientRect(), a = $('#app').getBoundingClientRect();
 return {x:r.left - a.left + r.width / 2, y:r.top - a.top + r.height * (foeBias ? .45 : .45), w:r.width, h:r.height};
}
function animEl(el, frames, ms, easing){ if (!el || !el.animate) return Promise.resolve(); try { const an = el.animate(frames, {duration:ms / spd(), easing:easing || 'cubic-bezier(.3,.7,.2,1)'}); return an.finished.catch(() => {}); } catch (e) { return Promise.resolve(); } }
// the attacker's body movement when it lets go of the move
function release(el, style, v, isHero){
 if (!el) return Promise.resolve();
 const m = R01() < .5 ? -1 : 1, d = jit(1);
 if (isHero){
  const lift = 'translateY(-16px) scale(1.06)';
  const F = {
   thrust:[[{transform:lift}, {transform:'translateY(-50px) scaleY(1.1)'}, {transform:'none'}], [{transform:lift}, {transform:'translateY(-40px)'}, {transform:'translateY(-20px)'}, {transform:'translateY(-46px)'}, {transform:'none'}]],
   cleave:[[{transform:lift}, {transform:`translate(${-8 * m}px,-24px) rotate(${-9 * m}deg)`}, {transform:`translate(${10 * m}px,-42px) rotate(${12 * m}deg)`}, {transform:'none'}], [{transform:lift}, {transform:'translateY(-34px) rotate(180deg) scale(1.08)'}, {transform:'translateY(-20px) rotate(360deg)'}, {transform:'none'}]],
   cast:[[{transform:lift, filter:'brightness(1)'}, {transform:'translateY(-30px) scale(1.1)', filter:'brightness(1.8)'}, {transform:'none', filter:'brightness(1)'}], [{transform:lift}, {transform:`translate(${6 * m}px,-26px) rotate(${4 * m}deg)`, filter:'brightness(1.7)'}, {transform:'none', filter:'brightness(1)'}]],
   shoot:[[{transform:lift}, {transform:'translateY(6px) scaleY(.92)'}, {transform:'translateY(-30px)'}, {transform:'none'}], [{transform:lift}, {transform:`translate(${-6 * m}px,2px) rotate(${-5 * m}deg)`}, {transform:'translateY(-26px)'}, {transform:'none'}]],
   slam:[[{transform:lift}, {transform:'translateY(-58px) scale(1.08)'}, {transform:'translateY(8px) scale(1.06,.9)'}, {transform:'none'}], [{transform:lift}, {transform:'translateY(-44px) rotate(-6deg)'}, {transform:'translateY(6px) rotate(3deg) scale(1.05,.92)'}, {transform:'none'}]],
   flock:[[{transform:lift}, {transform:`translate(${-8 * m}px,-28px)`}, {transform:`translate(${8 * m}px,-30px)`}, {transform:'none'}]],
   wave:[[{transform:lift, filter:'brightness(1)'}, {transform:'translateY(-22px) scale(1.14)', filter:'brightness(1.7)'}, {transform:'translateY(-18px) scale(1.04)'}, {transform:'none', filter:'brightness(1)'}]],
   claw:[[{transform:lift}, {transform:`translate(${12 * m}px,-40px) rotate(${7 * m}deg)`}, {transform:'none'}], [{transform:lift}, {transform:`translate(${-10 * m}px,-34px) rotate(${-6 * m}deg)`}, {transform:`translate(${10 * m}px,-38px) rotate(${6 * m}deg)`}, {transform:'none'}]],
  };
  const set = F[style] || F.thrust; return animEl(el, set[v % set.length], 340 * d);
 }
 const t = el.querySelector('.fart') || el;
 const G = {
  claw:[[{transform:'scale(1.08) translateY(6px)'}, {transform:`translate(${14 * m}px,26px) rotate(${8 * m}deg) scale(1.14)`}, {transform:'none'}], [{transform:'scale(1.08)'}, {transform:`translate(${-12 * m}px,20px) rotate(${-7 * m}deg) scale(1.1)`}, {transform:`translate(${12 * m}px,26px) rotate(${7 * m}deg) scale(1.12)`}, {transform:'none'}]],
  bite:[[{transform:'scale(1.08)'}, {transform:'scale(1.02,.86) translateY(8px)'}, {transform:'translateY(40px) scale(1.18)'}, {transform:'none'}]],
  dive:[[{transform:'none'}, {transform:'translateY(-36px) scale(.94)'}, {transform:'translateY(54px) scale(1.24)'}, {transform:'none'}], [{transform:'none'}, {transform:`translate(${-30 * m}px,-20px) rotate(${-14 * m}deg)`}, {transform:`translate(${20 * m}px,50px) rotate(${12 * m}deg) scale(1.2)`}, {transform:'none'}]],
  scream:[[{transform:'scale(1.06)'}, {transform:'translateX(-6px) scale(1.14)'}, {transform:'translateX(6px) scale(1.14)'}, {transform:'translateX(-4px) scale(1.12)'}, {transform:'none'}]],
  strike:[[{transform:'scale(1.06)'}, {transform:'scaleX(.88) translateY(-12px)'}, {transform:'translateY(44px) scale(1.16)'}, {transform:'none'}]],
  breath:[[{transform:'scale(1.06)'}, {transform:'translateY(-16px) scale(1.08)'}, {transform:'translateY(14px) scale(1.14)'}, {transform:'none'}]],
 };
 const set = G[style] || G.claw; return animEl(t, set[v % set.length], 420 * d);
}
// something that flies from attacker to target
async function projectile(srcEl, tgtEl, style, col){
 if (!srcEl || !tgtEl) return;
 const a = centerOf(srcEl), b = centerOf(tgtEl, true);
 const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
 const make = (cls, extra) => { const p = document.createElement('div'); p.className = 'proj ' + cls; p.style.cssText = `--c:${col};${extra || ''}`; $('#app').appendChild(p); return p; };
 const fly = (p, ms, delay, wob) => { const mid = {x:(a.x + b.x) / 2 + (wob || 0), y:(a.y + b.y) / 2 - 30 - R01() * 40}; return new Promise(res => setTimeout(() => { if (!p.animate){ p.remove(); return res(); } const an = p.animate([{transform:`translate(${a.x}px,${a.y}px) rotate(${ang}deg)`, opacity:.2}, {transform:`translate(${mid.x}px,${mid.y}px) rotate(${ang}deg)`, opacity:1, offset:.5}, {transform:`translate(${b.x}px,${b.y}px) rotate(${ang}deg)`, opacity:1}], {duration:ms / spd(), easing:'cubic-bezier(.4,.1,.6,1)'}); an.finished.then(() => { p.remove(); res(); }, () => { p.remove(); res(); }); }, delay / spd())); };
 const T = jit(300);
 switch (style){
  case 'shoot': await fly(make('arrow'), T * .7, 0, 0); break;
  case 'flock': await Promise.all([0, 1, 2].map(i => fly(make('bird'), T * (1 + i * .15), i * 70, (i - 1) * 50))); break;
  case 'wave': case 'scream': { const p = make('wring'); p.style.left = a.x + 'px'; p.style.top = a.y + 'px'; await new Promise(res => { if (!p.animate){ p.remove(); return res(); } const an = p.animate([{transform:'translate(-50%,-50%) scale(.3)', opacity:1, left:a.x + 'px', top:a.y + 'px'}, {transform:'translate(-50%,-50%) scale(1.6)', opacity:.2, left:b.x + 'px', top:b.y + 'px'}], {duration:T / spd(), easing:'ease-out'}); an.finished.then(() => { p.remove(); res(); }, () => { p.remove(); res(); }); }); break; }
  case 'breath': await Promise.all([0, 1, 2, 3, 4].map(i => fly(make('ember'), T * (.9 + R01() * .3), i * 40, (R01() - .5) * 60))); break;
  default: await fly(make('orb'), T, 0, (R01() - .5) * 40);
 }
}
// what the hit looks like when it lands
function impact(uid, style, col, big, crit){
 const el = document.querySelector(`[data-uid="${uid}"]`); if (!el) return;
 const c = centerOf(el, el.classList.contains('foe'));
 const put = (cls, css, life) => { const d = document.createElement('div'); d.className = cls; d.style.cssText = css; $('#app').appendChild(d); setTimeout(() => d.remove(), life || 650); return d; };
 const slash = (rot, dx, dy, bigger, delay) => setTimeout(() => put('slash ' + (bigger ? 'big' : ''), `left:${c.x + (dx || 0)}px;top:${c.y + (dy || 0)}px;--c:${col};--rot:${rot}deg`), delay || 0);
 const ring = (size) => put('iring', `left:${c.x}px;top:${c.y}px;--c:${col};--s:${size}`, 600);
 const huge = big || crit;
 const base = -35 + R01() * 70;
 switch (style){
  case 'thrust': case 'strike': slash(-80 + R01() * 20, 0, 0, huge); if (R01() < .5) slash(-95 + R01() * 20, 10, 6, false, 90); ring(.6); break;
  case 'cleave': slash(base, 0, 0, true); if (R01() < .55 || huge) slash(-base, 0, 8, huge, 110); break;
  case 'claw': case 'bite': { const n = style === 'bite' ? 2 : 3; for (let i = 0; i < n; i++) slash(style === 'bite' ? (i ? 20 : -20) : 55 + R01() * 10, (i - (n - 1) / 2) * 16, (i - 1) * 4, huge, i * 45); break; }
  case 'slam': ring(1.4); ring(.8); if (huge) shakeHard(); break;
  case 'dive': slash(base, 0, 0, huge); slash(base + 90, 0, 0, false, 70); break;
  case 'shoot': slash(-10 + R01() * 20, 0, 0, false); ring(.5); break;
  case 'cast': case 'wave': case 'scream': case 'breath': case 'flock': ring(huge ? 1.5 : 1); break;
  default: slash(base, 0, 0, huge);
 }
 const n = huge ? 14 : 7;
 for (let i = 0; i < n; i++){ const ang = R01() * Math.PI * 2, dist = 30 + R01() * (huge ? 80 : 45); put('spark', `left:${c.x}px;top:${c.y}px;--c:${col};--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist}px`, 650); }
 if (huge){ animEl($('#foes'), [{transform:'scale(1)'}, {transform:'scale(1.045)'}, {transform:'scale(1)'}], 300); }
}
function fxAt(uid, kind, crit){ impact(uid, kind === 'heal' ? 'cast' : 'cleave', FXCOL[kind] || FXCOL.basic, kind === 'ult', crit); }

function hurtFlash(big){ ATMO.noteFlash(); const h = $('#hurtflash'); h.classList.remove('on', 'big'); void h.offsetWidth; h.classList.add('on'); if (big) h.classList.add('big'); }
function shakeHard(){ flash($('#battle'), 'shakebig', 520); }
async function playEvents(ev){
 const my = BID; playEvents.n = (playEvents.n || 0) + 1;
 for (const e of ev){
  if (FLEE || my !== BID) return;
  const unit = B.all().find(x => x.uid === (e.u || e.tgt));
  switch (e.t){
   case 'act': {
    const u = B.all().find(x => x.uid === e.u); LASTKIND = e.kind;
    const el = document.querySelector(`[data-uid="${e.u}"]`);
    // wind-up: the attacker rears back and its rune flares
    if (el){ el.classList.add('windup'); }
    if (u.look && !u.troop){ const sk = RM.SKILLS[e.sid]; if (sk) floatAt(e.u, sk.rune, 'rune ' + e.kind); }
    if (e.kind === 'ult' && el) ATMO.charge(el, '#f0c060');
    if (e.kind === 'sig' && el) ATMO.smite(el, '#ff3a4a');
    if (e.kind === 'ult'){ const f = $('#ultflash'); f.querySelector('.ur').textContent = RM.SKILLS[e.sid].rune; f.querySelector('.un').textContent = e.name; f.style.animationDuration = (0.9 / [1, 1.8, 3][Math.max(0, Math.min(2, S.set.speed - 1))]) + 's'; f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); sfx('ult'); vibe([30, 40, 60]); log(u.name + ' unleashes ' + e.name + '!'); await pace(1000); }
    if (e.kind === 'sig'){ log(u.name + ' unleashes ' + e.name + '!'); sfx('boss'); shakeHard(); hurtFlash(true); vibe([60, 40, 90]); await pace(700); }
    else if (e.kind === 'trick'){ log(u.name + ' uses ' + e.name + '!'); sfx('buff'); floatAt(e.u, e.name, 'txt'); await pace(jit(520)); }
    else if (e.kind !== 'ult'){ log(u.name + (u.look && !u.troop ? ' uses ' + e.name + '.' : ' attacks.')); await pace(jit(u.side === 'hero' ? 360 : 460)); }
    const isH = u.side === 'hero';
    const style = u.troop ? ({spear:'thrust', bow:'shoot', berserk:'cleave'}[u.band] || 'thrust') : u.look && !u.shape ? (HSTYLE[u.look] || 'thrust') : (FSTYLE[u.shape] || 'claw');
    CUR = {src:e.u, style, v:Math.floor(R01() * 3), col:e.kind === 'ult' ? '#f0c060' : u.troop ? '#c9b38f' : u.look && !u.shape ? (HCOL[u.look] || '#f1e6d2') : (e.kind === 'sig' || e.kind === 'trick' ? '#c040ff' : realmOf(u).eye), side:u.side};
    if (el){ el.classList.remove('windup'); await release(el, style, CUR.v, isH); }
    await pace(jit(90)); break; }
   case 'dmg': {
    const el = document.querySelector(`[data-uid="${e.tgt}"]`); const isHero = unit && unit.side === 'hero';
    if (e.struct){ if (e.struct === 'tower'){ const anc = $('#fortAnchor'); anc.style.left = (unit.side === 'hero' ? 92 : 8) + '%'; await projectile(anc, el, 'shoot', '#f0c060'); impact(e.tgt, 'shoot', '#f0c060', false, false); } else impact(e.tgt, 'claw', '#8a6f4a', true, false); flash(el, 'hit'); floatAt(e.tgt, e.amt, isHero ? 'hurt' : ''); sfx('hit'); updateUnits(); await pace(300); break; }
    const cs = CUR && CUR.src === e.src ? CUR : {style:'cleave', col:isHero ? '#c040ff' : '#f1e6d2'};
    if (RANGED[cs.style]){ if (cs.flewAt !== e.src + ':' + playEvents.n){ cs.flewAt = e.src + ':' + playEvents.n; await projectile(document.querySelector(`[data-uid="${e.src}"]`), el, cs.style, cs.col); } else { projectile(document.querySelector(`[data-uid="${e.src}"]`), el, cs.style, cs.col); await pace(140); } }
    impact(e.tgt, cs.style, cs.col, e.big, e.crit);
    if (e.big || LASTKIND === 'ult') ATMO.zap(document.querySelector(`[data-uid="${e.src}"]`), el, cs.col === '#f0c060' ? '#ffd970' : cs.col, true);
    else if (e.crit) ATMO.burst(el, '#ffb347', 14);
    if (e.crit || e.big) ATMO.burst(el, cs.col, e.big ? 22 : 10, {speed:320});
    flash(el, 'hit'); floatAt(e.tgt, (e.crit ? e.amt + '!' : e.amt), e.crit ? 'crit' : isHero ? 'hurt' : '');
    sfx(isHero ? 'hurt' : e.crit ? 'crit' : 'hit');
    if (isHero){ hurtFlash(e.big); vibe(e.big ? 50 : 25); } else vibe(e.crit || e.big ? 35 : 12);
    if (e.crit || e.big) shakeHard(); else shakeScreen();
    updateUnits(); await pace(jit(e.big ? 260 : 400)); break; }
   case 'heal': ATMO.rise(document.querySelector(`[data-uid="${e.tgt}"]`), '#9fe8a0', 8); fxAt(e.tgt, 'heal'); floatAt(e.tgt, '+' + e.amt, 'heal'); sfx('heal'); updateUnits(); await pace(340); break;
   case 'self': floatAt(e.u, '-' + e.amt, 'hurt'); flash(document.querySelector(`[data-uid="${e.u}"]`), 'hit'); updateUnits(); await pace(220); break;
   case 'die': if (unit.boss && LASTKIND === 'ult') BOSSULT = true; if (unit.side === 'hero' && !unit.troop){ HERODOWN = true; if (unit.id){ S.stats.fell = S.stats.fell || {}; S.stats.fell[unit.id] = (S.stats.fell[unit.id] || 0) + 1; } } sfx('die'); if (unit.boss){ shakeHard(); vibe([80, 50, 120]); ATMO.burst(document.querySelector(`[data-uid="${unit.uid}"]`), '#ff8a3a', 40, {speed:380}); ATMO.flash('#ff6a3a', .35); } log(unit.name + (unit.side === 'hero' ? ' has fallen.' : ' is destroyed.')); updateUnits(); await pace(unit.boss ? 1100 : 650); break;
   case 'buff': { const side = e.by === 'foe' ? (e.side === 'foe' ? 'hero' : 'foe') : (e.side === 'foe' ? 'foe' : 'hero'), col = {shield:'#9fd0ff', atkUp:'#ff7a4a', atkDown:'#c040ff', stun:'#c9c2ff', taunt:'#f0c060'}[e.k] || '#f0c060'; (e.u ? [document.querySelector(`[data-uid="${e.u}"]`)] : B.all().filter(x => x.alive && x.side === side).map(x => document.querySelector(`[data-uid="${x.uid}"]`))).forEach(c => ATMO.rise(c, col, 7)); }
    sfx('buff'); log((e.by === 'foe' ? BUFFLOG_FOE[e.k] : BUFFLOG[e.k]) || ''); updateUnits(); await pace(500); break;
   case 'enrage': ATMO.smite(document.querySelector(`[data-uid="${e.u}"]`), '#ff2a3a'); floatAt(e.u, 'ENRAGED', 'crit'); log(unit.name + ' is enraged!'); sfx('boss'); shakeHard(); hurtFlash(true); vibe([60, 30, 60]); await pace(900); break;
   case 'revive': ATMO.rise(document.querySelector(`[data-uid="${e.u}"]`), '#f0e0a0', 16); fxAt(e.u, 'heal', true); floatAt(e.u, 'Rises!', 'heal'); log(unit.name + ' rises again.'); sfx('heal'); updateUnits(); await pace(600); break;
   case 'miss': if (e.read){ floatAt(e.tgt, 'Read', 'crit'); Whisper.readMiss(); } else floatAt(e.tgt, 'Miss', 'txt'); if (S.set.sfx) noise(.12, .12, 3000); { const el = document.querySelector(`[data-uid="${e.tgt}"]`); animEl(el && (el.querySelector('.fart') || el), [{transform:'none'}, {transform:'translateX(-18px) rotate(-3deg)'}, {transform:'none'}], 320); } await pace(jit(380)); break;
   case 'dot': floatAt(e.u, '-' + e.amt, 'dot'); flash(document.querySelector(`[data-uid="${e.u}"]`), 'hit'); sfx('hurt'); updateUnits(); await pace(360); break;
   case 'endure': floatAt(e.u, 'Endures!', 'crit'); log(unit.name + ' refuses to fall.'); sfx('boss'); updateUnits(); await pace(600); break;
   case 'afflict': floatAt(e.u, e.k === 'dot' ? 'Poisoned' : 'Blinded', 'txt'); log(unit.name + ' is ' + (e.k === 'dot' ? 'bleeding poison' : 'blinded') + '.'); updateUnits(); await pace(420); break;
   case 'hymn': floatAt(e.u, '+8 Rage', 'txt'); sfx('buff'); updateUnits(); await pace(300); break;
   case 'stunned': break;
  }
 }
}
function syncToggles(){
 $$('#autoT button').forEach(b => b.classList.toggle('on', (b.dataset.m === 'auto') === S.set.auto));
 $('#speedB').textContent = S.set.speed + 'x';
}
function setAuto(on){
 if (Coach.forceManual() && on){ toast('Finish this lesson first.'); return; }
 S.set.auto = on; save(); syncToggles(); sfx('tap'); Coach.emit('auto');
 if (on && PICK && B){ const act = B.heroes.find(h => document.querySelector(`.card.act[data-uid="${h.uid}"]`)); if (act){ const r = PICK; PICK = null; r(B.auto(act)); } }
}
function afterFight(res){
 Whisper.fightEnd();
 const R = RM.REALMS[CTX.r];
 if (CTX.type === 'night') return afterNight(res);
 if (CTX.type === 'yule') return afterYule(res);
 if (CTX.type === 'boss') return afterBoss(res);
 if (CTX.type === 'arena') return afterArena(res);
 const bandMsg = CTX.type === 'saga' ? settleBand(CTX.bandKey, CTX.band) : '';
 if (CTX.type === 'raid'){
  if (res === 'win'){
   const L = RM.loot(CTX.r, CTX.wave === 4 ? 3 : Math.min(2, CTX.wave), true);
   ['silver','iron','runes'].forEach(k => { CTX.loot[k] += L[k]; S[k] += L[k]; }); // banked right away
   const pre = {silver:L.silver, iron:L.iron, runes:L.runes};
   const DBr = dailyBlessing(L); if (DBr){ CTX.loot.blessed = true; ['silver','iron','runes'].forEach(k => CTX.loot[k] += L[k] - pre[k]); }
   if (CTX.wave === 4){ CTX.relic = rollRelic(CTX.r, 0.5); S.bossKills[CTX.r]++; if (BOSSULT) S.stats.ultKills++; if (!HERODOWN){ FLAGS.raidFlawless = true; S.stats.flawless++; } }
   save();
   CTX.wave++;
   if (CTX.wave < 5){
    const heal = 0.10 + 0.06 * S.vil.mead;
    CTX.heroes.forEach(h => { if (h.alive){ h.hp = Math.min(h.max, Math.round(h.hp + h.max * heal)); h.buffs = []; h.cds = {}; } });
    const el = sheet(`<div class="result"><div class="lockmsg">Wave ${CTX.wave} of 5 cleared</div><div class="big">The dead keep coming</div><p>Your squad catches its breath and heals ${Math.round(heal * 100)}%.</p><div class="loot">${lootHTML(CTX.loot)}</div><div class="row" style="justify-content:center"><button class="btn" id="rLeave">Leave with loot</button><button class="btn blood" id="rNext">Wave ${CTX.wave + 1}</button></div></div>`);
    $('#veil')._lock = true;
    $('#rNext').onclick = () => { closeSheet(); runFight(CTX.heroes, raidWave(CTX.r, CTX.wave)); };
    $('#rLeave').onclick = () => { closeSheet(); endRaid(false); };
    return;
   }
   endRaid(true); return;
  }
  if (res === 'lose' && B && B.foes.some(f => f.boss)) setTimeout(() => Vision.trigger('wipe'), 300);
  endRaid(false, res === 'lose'); return;
 }
 if (res === 'win'){
  const first = CTX.s >= S.cleared[CTX.r];
  const L = RM.loot(CTX.r, CTX.s);
  if (first && CTX.s === RM.STAGES - 1){ L.runes += 10; }
  S.silver += L.silver; S.iron += L.iron; S.runes += L.runes; S.stats.wins++;
  if (first) S.cleared[CTX.r] = CTX.s + 1;
  const bossDown = first && CTX.s === RM.STAGES - 1;
  if (bossDown) S.stats.bosses++;
  const hadBoss = B && B.foes.some(f => f.boss);
  if (hadBoss){ S.bossKills[CTX.r]++; if (!HERODOWN){ S.stats.flawless++; FLAGS.flawless = RM.REALMS[CTX.r].id; } if (BOSSULT) S.stats.ultKills++; }
  const DB = dailyBlessing(L);
  const REL = hadBoss ? rollRelic(CTX.r, first ? 1 : 0.4) : null;
  L.item = dropItem(CTX.r, hadBoss ? (first ? 1 : 0.5) : 0.08, hadBoss ? 2 : 0);
  if (hadBoss && first) setTimeout(() => Vision.trigger('boss' + CTX.r), 300); // first boss kill always drops gear, replays half the time
  save(); sfx('win'); if (REL) setTimeout(() => sfx('ult'), 500);
  const nextS = CTX.s + 1 < RM.STAGES ? {r:CTX.r, s:CTX.s + 1} : (CTX.r + 1 < RM.REALMS.length ? {r:CTX.r + 1, s:0} : null);
  sheet(`<div class="result"><div class="lockmsg">${bossDown ? R.boss.n + ' is destroyed' : 'The fog thins'}</div><div class="big">Victory</div>${bossDown ? `<p>${CTX.r + 1 < RM.REALMS.length ? RM.REALMS[CTX.r + 1].name + ' is open.' : 'You have broken every realm, for now.'}${CTX.r === 0 ? ' Raids are open.' : ''}</p>` : ''}<div class="loot">${lootHTML(L)}</div>${DB}${relicFoundHTML(REL)}${bandMsg}
   <div class="row" style="justify-content:center"><button class="btn" id="rBack">Saga</button><button class="btn" id="rAgain">Again</button>${nextS ? '<button class="btn blood" id="rNext">Next</button>' : ''}</div></div>`);
  $('#veil')._lock = true;
  $('#rBack').onclick = () => { closeSheet(); toHub('saga'); };
  $('#rAgain').onclick = () => { closeSheet(); startSaga(CTX.r, CTX.s); };
  const n = $('#rNext'); if (n) n.onclick = () => { closeSheet(); startSaga(nextS.r, nextS.s); };
  Coach.emit('victory');
  checkDeeds();
 } else if (res === 'lose'){
  S.stats.losses++; save(); sfx('lose');
  if (B && B.foes.some(f => f.boss)) setTimeout(() => Vision.trigger('wipe'), 300);
  sheet(`<div class="result"><div class="lockmsg">The fog closes</div><div class="big" style="color:#a99">Fallen</div><p>Level up your warriors, recruit new ones with bone runes, or build up the Forge. Replaying fights you already won earns silver.</p>${bandMsg}
   <div class="row" style="justify-content:center"><button class="btn" id="rBack">Saga</button><button class="btn" id="rWar">Warriors</button><button class="btn blood" id="rAgain">Retry</button></div></div>`);
  $('#veil')._lock = true;
  $('#rBack').onclick = () => { closeSheet(); toHub('saga'); };
  $('#rWar').onclick = () => { closeSheet(); toHub('warriors'); };
  $('#rAgain').onclick = () => { closeSheet(); startSaga(CTX.r, CTX.s); };
 } else toHub('saga');
}
function afterNight(res){
 const bandMsg = settleBand('garrison', CTX.band), win = res === 'win';
 S.night.next = Date.now() + NIGHT_MS;
 let L = null;
 if (win){ L = nightLoot(); S.silver += L.silver; S.iron += L.iron; S.runes += L.runes; S.night.wins++; L.item = dropItem(Math.max(0, raidRealm()), 0.35, 1); }
 else { const now = Date.now(); S.idleAt = now; S.prod.ironAt = now; S.prod.runeAt = now; S.night.losses++; }
 save(); sfx(win ? 'win' : 'lose');
 setTimeout(() => Vision.trigger(win ? 'hold' : 'fall'), 300);
 sheet(`<div class="result"><div class="lockmsg">${win ? 'The gates held' : 'The dead got through'}</div><div class="big" ${win ? '' : 'style="color:#a99"'}>${win ? 'Village Held' : 'Overrun'}</div>
  <p>${win ? 'The night is quiet again.' : 'They emptied your coffers. Walls, towers and a Garrison make the next night easier.'}</p>${L ? `<div class="loot">${lootHTML(L)}</div>` : ''}${bandMsg}
  <div class="row" style="justify-content:center"><button class="btn blood" id="rDone">Back to the village</button></div></div>`);
 $('#veil')._lock = true;
 $('#rDone').onclick = () => { closeSheet(); toHub('village'); };
 checkDeeds();
}
function afterBoss(res){
 const bandMsg = settleBand(CTX.bandKey, CTX.band), dealt = Math.round(B.dealt);
 const best = dealt > S.wb.best; if (best) S.wb.best = dealt; S.wb.total += dealt;
 wbWeek(); const pts = Math.round(1000 * dealt / (CTX.bossMax || 1)); S.wb.wkPts += pts; S.wb.wkTries++; if (pts > S.wb.wkBest) S.wb.wkBest = pts;
 if (netOn()){ netPublish().then(ok => { if (ok) netFeed(S.profile.name + ' wounded the boss for ' + pts + '.'); }); }
 const L = {silver:Math.round(dealt * 0.12), iron:Math.round(dealt * 0.012), runes:Math.min(15, 2 + Math.floor(dealt / 2500))};
 S.silver += L.silver; S.iron += L.iron; S.runes += L.runes; save(); sfx('win');
 sheet(`<div class="result"><div class="lockmsg">${CTX.type === 'boss' ? 'The boss withdraws, wounded' : ''}</div><div class="big">${fmt(dealt)}</div><p>damage dealt${best ? ', your best yet' : ''}.${netOn() ? ' <b style="color:#f0c060">' + pts + ' wounds</b> on the shared boss.' : ''} Attempts left today: ${usedToday(S.wb, 3)} of 3.</p>
  <div class="loot">${lootHTML(L)}</div>${bandMsg}<div class="row" style="justify-content:center"><button class="btn blood" id="rDone">Back to War</button></div></div>`);
 $('#veil')._lock = true;
 $('#rDone').onclick = () => { closeSheet(); toHub('raid'); };
 checkDeeds();
}
function afterArena(res){
 const bandMsg = settleBand(CTX.bandKey, CTX.band), win = res === 'win', r = Math.max(0, raidRealm());
 if (!CTX.practice){ if (win){ S.arena.rating += 20; S.arena.wins++; } else { S.arena.rating = Math.max(0, S.arena.rating - 10); S.arena.losses++; } }
 const rv = CTX_RIVAL; CTX_RIVAL = null;
 if (!CTX.practice && rv && netOn()){ netPublish(); netFeed(S.profile.name + (win ? ' raided ' + rv.name + '\'s village and won.' : ' was driven off by ' + rv.name + '\'s defenses.'), rv.uid); }
 else if (win) S.arena.sparW = (S.arena.sparW || 0) + 1; else S.arena.sparL = (S.arena.sparL || 0) + 1;
 const L = win ? {silver:Math.round(90 * Math.pow(1.8, r)), iron:6 + 6 * r, runes:2 + r} : {silver:Math.round(25 * Math.pow(1.8, r)), iron:0, runes:0};
 S.silver += L.silver; S.iron += L.iron; S.runes += L.runes; save(); sfx(win ? 'win' : 'lose');
 sheet(`<div class="result"><div class="lockmsg">${res === 'time' ? 'Time ran out, the defense holds' : CTX.foeName}</div><div class="big" ${win ? '' : 'style="color:#a99"'}>${win ? 'Victory' : 'Repelled'}</div>
  <p>${CTX.practice ? 'A practice spar. It does not change your rating.' : 'Rating ' + S.arena.rating + (win ? ' (+20).' : ' (-10).')}</p><div class="loot">${lootHTML(L)}</div>${bandMsg}
  <div class="row" style="justify-content:center"><button class="btn blood" id="rDone">Back to War</button></div></div>`);
 $('#veil')._lock = true;
 $('#rDone').onclick = () => { closeSheet(); toHub('raid'); };
 checkDeeds();
}
function endRaid(full, lost){
 const L = CTX.loot, waves = CTX.wave;
 const bandMsg = settleBand(CTX.bandKey, CTX.band);
 S.raid.runs++;
 if (waves > S.raid.best) S.raid.best = waves; if (full) S.raid.clears++;
 if (full && L) L.item = dropItem(CTX.r, 1, 3, null, 1); // raid clears drop one tier higher, so the last realm gives tier 6
 save(); setTimeout(checkDeeds, 400); sfx(full ? 'win' : lost ? 'lose' : 'coin');
 sheet(`<div class="result"><div class="lockmsg">${waves} of 5 waves</div><div class="big">${full ? 'Raid Cleared' : lost ? 'Overrun' : 'Withdrawn'}</div><p>${full ? 'The boss falls a second time. It will be back.' : 'You keep everything from the waves you cleared.'}${L.blessed ? ' Includes today\'s Daily Blessing.' : ''}</p><div class="loot">${lootHTML(L)}</div>${relicFoundHTML(CTX.relic)}${bandMsg}<button class="btn blood" id="rDone">Back to camp</button></div>`);
 $('#veil')._lock = true;
 $('#rDone').onclick = () => { closeSheet(); toHub('raid'); };
}
function lootHTML(L){ return ['silver','iron','runes'].map(k => L[k] ? `<div>${ART.ICON[k]}+${fmt(L[k])}</div>` : '').join('') + (L.item ? lootItemHTML(L.item) : ''); }
function toHub(tab){ B = null; showScreen('hub'); go(tab || 'saga'); }

// ---------- COACH (guided walkthrough) ----------
const Coach = (() => {
 let active = false, waitFor = null, resolveStep = null, target = null, rafT = null, lesson = false, step = 0;
 const TOTAL = 19;
 // split a line into words that fade in one after another; <b> words glow gold
 function words(html){ let i = 0; return html.replace(/(<b>.*?<\/b>|[^\s<]+)/g, w => `<span class="w" style="animation-delay:${(i++) * 55}ms">${w}</span>`); }
 const el = () => $('#coach');
 function place(){
  if (!active) return;
  const spot = el().querySelector('.spot'), bub = el().querySelector('.bub'), a = $('#app').getBoundingClientRect();
  const t = target && (typeof target === 'function' ? target() : $(target));
  if (t){ const r = t.getBoundingClientRect(); spot.classList.remove('none'); Object.assign(spot.style, {left:(r.left - a.left - 6) + 'px', top:(r.top - a.top - 6) + 'px', width:(r.width + 12) + 'px', height:(r.height + 12) + 'px'});
   const need = (bub.offsetHeight || 170) + 24, spaceBelow = a.bottom - r.bottom, spaceAbove = r.top - a.top;
   bub.classList.remove('nup', 'ndown');
   if (spaceBelow >= need && spaceBelow >= spaceAbove){ bub.style.top = (r.bottom - a.top + 20) + 'px'; bub.style.bottom = ''; bub.classList.add('nup'); }
   else if (spaceAbove >= need){ bub.style.top = ''; bub.style.bottom = (a.bottom - r.top + 20) + 'px'; bub.classList.add('ndown'); }
   else { bub.style.top = ''; bub.style.bottom = 'calc(16px + env(safe-area-inset-bottom))'; }
   const br = bub.getBoundingClientRect(); bub.style.setProperty('--nx', Math.max(18, Math.min(br.width - 18, r.left + r.width / 2 - br.left)) + 'px'); }
  else { spot.classList.add('none'); bub.classList.remove('nup', 'ndown'); bub.style.top = '30%'; bub.style.bottom = ''; }
  rafT = setTimeout(place, 250);
 }
 // show a coach step; resolves when waitFor event fires or Next is tapped
 function show(o){
  Help.off();
  if (o.story) return storyIntro();
  return new Promise(res => {
   active = true; target = o.target || null; waitFor = o.wait || null; resolveStep = res;
   step++;
   el().innerHTML = `<div class="spot"></div><div class="bub"><div class="seer">${ART.seer()}</div><div class="bt"><div class="who">The Seer</div><div class="tx">${words(o.text)}</div><div class="row">${o.skip === false ? '<span></span>' : '<button class="skip" id="cSkip">Skip guide</button>'}${waitFor ? '<span class="dowhat">' + (o.hint || 'Tap the glowing spot') + '</span>' : `<button class="btn small blood" id="cNext">${o.next || 'Next'}</button>`}</div></div><div class="prog"><i style="width:${Math.min(100, Math.round(100 * step / TOTAL))}%"></i></div></div>`;
   el().classList.add('on'); clearTimeout(rafT); place();
   const tx = el().querySelector('.tx'); el().querySelector('.bub').addEventListener('click', () => tx.classList.add('all'));
   const n = $('#cNext'); if (n) n.onclick = () => { sfx('tap'); done(); };
   const sk = $('#cSkip'); if (sk) sk.onclick = () => { finish(true); };
  });
 }
 function done(){ active = false; clearTimeout(rafT); el().classList.remove('on'); el().innerHTML = ''; const r = resolveStep; resolveStep = null; waitFor = null; target = null; if (r) r(); }
 // block taps outside the highlighted target while waiting for an action
 document.addEventListener('click', e => {
  if (!active) return;
  if (e.target.closest('#coach .bub')) return;
  const t = waitFor && target && (typeof target === 'function' ? target() : $(target));
  if (t && t.contains(e.target)) return;
  e.stopPropagation(); e.preventDefault();
 }, true);
 function emit(name){ if (active && waitFor && (waitFor === name || (Array.isArray(waitFor) && waitFor.includes(name)))) done(); }
 function finish(skipped){
  lesson = false; S.tut.done = true; S.tut.stage = 99; save();
  if (active) done();
  if (skipped){ toast('Guide skipped. How to Play is in the gear menu.'); if (B && !$('#battle').classList.contains('on')) {} }
 }
 const T = () => !S.tut.done;
 // hub flow
 async function intro(){
  if (!T()) return;
  if (S.tut.stage >= 2){ finish(false); return; }
  if (S.tut.stage <= 0){
   await show({who:'The Seer', text:'', story:true});
   if (!T()) return;
   await show({who:'The Seer', text:'Tap the <b>first mound</b> to begin.', target:'.node[data-r="0"][data-s="0"]', wait:'prepare'});
   if (!T()) return;
   S.tut.stage = 1; save(); lesson = true;
   await show({who:'The Seer', text:'Your squad: a <b>shield</b>, an <b>axe</b>, and a <b>healer</b>. Tap <b>Fight</b>.', target:'#fightBtn', wait:'fight'});
  }
 }
 async function battleStart(){
  if (!T() || S.tut.stage !== 1) return;
  lesson = true;
  await show({who:'The Seer', text:'Your squad. Fastest moves first. A <b>glowing card</b> means it is their move.', target:'#party', next:'Got it'});
 }
 let heroTurns = 0;
 async function heroTurn(u){
  if (!T() || !lesson) return;
  heroTurns++;
  if (heroTurns === 1){ PREP_PICK = {text:`<b>${u.name}</b>'s turn. Tap the <b>first rune</b> to attack.`, target:() => $('#skills .sk[data-sid]'), wait:'used:basic'}; }
  else if (heroTurns === 2){ PREP_PICK = {text:'The middle rune is a <b>special</b>: a bigger move, then it rests. Try it.', target:() => $$('#skills .sk[data-sid]')[1], wait:'used:special'}; }
  else if (heroTurns === 3){ u.rage = 100; updateUnits(); PREP_PICK = {text:'The red bar is <b>Rage</b>. It is full now. Tap the <b>gold rune</b>.', target:() => $$('#skills .sk[data-sid]')[2], wait:'used:ult'}; }
  else if (heroTurns === 4){ await show({who:'The Seer', text:'Tap an <b>enemy</b> to pick who gets hit.', target:'#foes', next:'Got it'}); PREP_PICK = null; }
  else if (heroTurns === 5){ await show({who:'The Seer', text:'<b>Auto</b> fights for you, and fights smart. Flip it on any time.', target:'#autoT', next:'Got it'}); lesson = false; PREP_PICK = null; }
 }
 let PREP_PICK = null;
 // called from playerPick path: coach the skill buttons after they render
 const origPick = playerPick;
 playerPick = function(u){ const p = origPick(u); if (PREP_PICK){ const o = PREP_PICK; PREP_PICK = null; setTimeout(() => show(Object.assign({who:'The Seer', skip:true}, o)), 60); } return p; };
 async function afterAction(){ }
 function forceManual(){ return T() && lesson; }
 async function afterVictory(){
  if (!T() || S.tut.stage !== 1) return;
  S.tut.stage = 2; lesson = false; save();
  await show({who:'The Seer', text:'Wins drop <b>silver</b>, <b>iron</b> and <b>runes</b>. Spend them at camp.', next:'Go on'});
  if (!T()) return;
  closeSheet(); toHub('saga');
  await show({who:'The Seer', text:'Open your <b>Warriors</b>.', target:'.tab[data-tab="warriors"]', wait:'tab:warriors'});
  if (!T()) return;
  await show({who:'The Seer', text:'Tap <b>Bjorn</b>. He hits hardest.', target:'.wcard[data-id="bjorn"]', wait:'sheet:bjorn'});
  if (!T()) return;
  const lvb = $('#lvBtn');
  if (lvb) lvb.scrollIntoView({block:'center'});
  if (lvb && !lvb.disabled) await show({who:'The Seer', text:'Spend silver. <b>Level him up</b>.', target:'#lvBtn', wait:'levelup'});
  else await show({who:'The Seer', text:'Silver levels warriors up, <b>right here</b>.', next:'Go on'});
  if (!T()) return;
  closeSheet();
  await show({who:'The Seer', text:'Grey warriors wait to be <b>recruited</b> with runes.', target:'.grid', next:'Go on'});
  if (!T()) return;
  await show({who:'The Seer', text:'Now the <b>Village</b>.', target:'.tab[data-tab="village"]', wait:'tab:village'});
  if (!T()) return;
  await show({who:'The Seer', text:'Your village earns <b>while you are away</b>. Collect it here.', target:'#coffers', next:'Go on'});
  if (!T()) return;
  await show({who:'The Seer', text:'Each <b>building</b> opens to show what it does. Walls and towers <b>defend</b> you.', target:'#vmap', next:'Go on'});
  if (!T()) return;
  await show({who:'The Seer', text:'<b>War</b>: raids, the weekly <b>boss</b>, and the <b>Arena</b>.', target:'.tab[data-tab="raid"]', wait:'tab:raid'});
  if (!T()) return;
  await show({who:'The Seer', text:'They open after the <b>first boss</b>. Back to the <b>Saga</b>.', target:'.tab[data-tab="saga"]', wait:'tab:saga'});
  if (!T()) return;
  await show({who:'The Seer', text:'That is all. <b>How to Play</b> lives in the gear. Go break the <b>Barrow-King</b>.', next:'Begin', skip:false});
  finish(false);
  setTimeout(maybeInstallNudge, 600);
 }
 function replay(){ S.tut = {done:false, stage:0}; heroTurns = 0; step = 0; save(); closeSheet(); toHub('saga'); setTimeout(intro, 300); }
 return {show, emit, intro, battleStart, heroTurn, afterAction, forceManual, afterVictory, replay, finish, isOn:() => active};
})();
// hook coach to warrior sheet + victory
const _ws = warriorSheet; warriorSheet = function(id){ _ws(id); Coach.emit('sheet:' + id); };
const _emit = Coach.emit; Coach.emit = function(n){ _emit(n); if (n === 'victory') Coach.afterVictory(); };

// ---------- RELICS (v1.2) ----------
function relicDef(id){ return RM.RELICS.find(r => r.id === id); }
function rollRelic(r, chance){
 if (Math.random() > chance) return null;
 const left = RM.RELICS.filter(x => x.realm === r && !S.relics[x.id]);
 if (!left.length) return null;
 const got = left[0]; S.relics[got.id] = Date.now(); return got;
}
function relicFoundHTML(rel){ return rel ? `<div class="box" style="border-color:#d9a441;margin:0 0 12px;text-align:left"><div class="row" style="flex-wrap:nowrap;gap:10px"><div class="brune" style="color:#f0c060;text-shadow:0 0 10px #d9a441">${rel.g}</div><div><div class="lockmsg" style="color:#f0c060">Relic found</div><div class="bname">${rel.n}</div><div class="bdesc" style="margin:0">${rel.d} Equip it from a warrior's page.</div></div></div></div>` : ''; }
function relicPicker(wid){
 const owned = RM.RELICS.filter(r => S.relics[r.id]);
 const holder = rid => Object.keys(S.equip).find(w => S.equip[w] === rid);
 let h = `<button class="btn small close" id="xs">Back</button><h3>Relic for ${wdef(wid).name}</h3><p style="margin:0 0 8px;font-size:14px">One relic per warrior. Taking one from another warrior leaves them empty-handed.</p>`;
 if (!owned.length) h += '<p class="lockmsg">No relics yet. Bosses drop them.</p>';
 owned.forEach(r => { const who = holder(r.id); h += `<button class="skillrow" data-rel="${r.id}" style="width:100%;background:none;border:none;border-bottom:1px solid #2a1e18;text-align:left;color:inherit;${S.equip[wid] === r.id ? 'box-shadow:inset 3px 0 0 #d9a441' : ''}"><em class="u">${r.g}</em><span style="flex:1"><b>${r.n}</b> <span class="lockmsg">${who ? (who === wid ? 'equipped' : 'held by ' + wdef(who).name) : ''}</span><div>${r.d}</div></span></button>`; });
 if (S.equip[wid]) h += '<button class="btn wide" id="unequip" style="margin-top:10px">Take it off</button>';
 sheet(h);
 $('#xs').onclick = () => warriorSheet(wid);
 $$('[data-rel]').forEach(b => b.onclick = () => { const rid = b.dataset.rel; const who = holder(rid); if (who) delete S.equip[who]; S.equip[wid] = rid; save(); sfx('buff'); toast(wdef(wid).name + ' takes up the ' + relicDef(rid).n + '.'); warriorSheet(wid); renderWarriors(); });
 const u = $('#unequip'); if (u) u.onclick = () => { delete S.equip[wid]; save(); sfx('tap'); warriorSheet(wid); renderWarriors(); };
}

// ---------- DAILY BLESSING (v1.1) ----------
function today(){ const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function blessingAmt(){ const r = frontier(); return {silver:Math.round(160 * Math.pow(1.8, r)), iron:12 + 10 * r, runes:6 + 2 * r}; }
function blessingPreview(){ const b = blessingAmt(); return Object.keys(b).map(k => `<span class="cost">${ART.ICON[k]}${fmt(b[k])}</span>`).join(' '); }
// call on a win; returns result-sheet HTML if the blessing paid out
function dailyBlessing(L){
 if (S.daily.last === today()) return '';
 const b = blessingAmt();
 S.silver += b.silver; S.iron += b.iron; S.runes += b.runes; S.daily.last = today(); S.daily.total++;
 if (L){ L.silver += b.silver; L.iron += b.iron; L.runes += b.runes; }
 return `<p class="lockmsg" style="color:#f0c060;margin:-6px 0 12px">Daily Blessing included: ${Object.keys(b).map(k => `<span class="cost">${ART.ICON[k]}${fmt(b[k])}</span>`).join(' ')}</p>`;
}

// ---------- DEEDS / ACHIEVEMENTS (v1.1) ----------
const FLAGS = {};
const maxLv = () => Math.max(...Object.values(S.owned));
const DEEDS = [
 {id:'first', n:'First Blood', d:'Win your first fight.', r:3, ok:() => S.stats.wins >= 1},
 {id:'b0', n:'The Mound Breaks', d:'Defeat the Barrow-King.', r:5, ok:() => S.bossKills[0] >= 1},
 {id:'b1', n:'Hound Muzzled', d:'Defeat Garm.', r:8, ok:() => S.bossKills[1] >= 1},
 {id:'b2', n:'Half a Queen', d:'Defeat the Hel-Maiden.', r:10, ok:() => S.bossKills[2] >= 1},
 {id:'b3', n:'Root Rot', d:'Defeat Nidhogg.', r:12, ok:() => S.bossKills[3] >= 1},
 {id:'b4', n:'World Ender, Ended', d:'Defeat Jormungandr.', r:20, ok:() => S.bossKills[4] >= 1},
 {id:'flaw', n:'Not a Scratch Worth Mentioning', d:'Beat any boss with no warrior falling.', r:6, ok:() => S.stats.flawless >= 1},
 {id:'garmflaw', n:'Good Dog', d:'Beat Garm without anyone falling.', r:12, ok:() => FLAGS.flawless === 'ironwood'},
 {id:'ultkill', n:'Saved the Best for Last', d:'Finish a boss with an Ultimate.', r:6, ok:() => S.stats.ultKills >= 1},
 {id:'recruit1', n:'New Blood', d:'Recruit your first new warrior.', r:4, ok:() => Object.keys(S.owned).length >= 4},
 {id:'recruit8', n:'The Full Hall', d:'Recruit all eight warriors.', r:20, ok:() => Object.keys(S.owned).length >= RM.WARRIORS.length},
 {id:'lv10', n:'Seasoned', d:'Raise a warrior to level 10.', r:6, ok:() => maxLv() >= 10},
 {id:'lv20', n:'Hardened', d:'Raise a warrior to level 20.', r:12, ok:() => maxLv() >= 20},
 {id:'build3', n:'Stone on Stone', d:'Raise any building to level 3.', r:5, ok:() => Object.values(S.vil).some(v => v >= 3)},
 {id:'build5', n:'The Long Hall', d:'Fully build every building.', r:25, ok:() => Object.values(S.vil).every(v => v >= RM.VMAX)},
 {id:'coffers', n:'Patience Pays', d:'Collect a full Mead Hall (10 hours of silver).', r:5, ok:() => !!FLAGS.fullCoffers},
 {id:'raid3', n:'Still Standing', d:'Survive three raid waves.', r:6, ok:() => S.raid.best >= 3},
 {id:'raid5', n:'Raider', d:'Clear a full raid.', r:10, ok:() => S.raid.clears >= 1},
 {id:'raidflaw', n:'Nobody Stays Down', d:'Clear a full raid with no warrior falling.', r:15, ok:() => !!FLAGS.raidFlawless},
 {id:'relic5', n:'Cursed Collector', d:'Find five relics.', r:8, ok:() => RM.RELICS.filter(x => S.relics[x.id]).length >= 5},
 {id:'relic15', n:'The Hoard', d:'Find all fifteen relics.', r:30, ok:() => RM.RELICS.every(x => S.relics[x.id])},
 {id:'night1', n:'Hold the Gate', d:'Win a night raid.', r:6, ok:() => S.night.wins >= 1},
 {id:'night10', n:'Ten Long Nights', d:'Win ten night raids.', r:15, ok:() => S.night.wins >= 10},
 {id:'hall3', n:'A Proper Village', d:'Raise the Jarl\'s Hall to III.', r:8, ok:() => S.vil.hall >= 3},
 {id:'army20', n:'A Real Warband', d:'Muster 20 troops at once.', r:6, ok:() => S.army.skirmish.n + S.army.garrison.n >= 20},
 {id:'boss5k', n:'Wound the Unbound', d:'Deal 5,000 damage to a Warband Boss in one fight.', r:8, ok:() => S.wb.best >= 5000},
 {id:'warband', n:'Shield Brothers', d:'Join a warband.', r:5, ok:() => netOn()},
 {id:'arena1', n:'First Blood in the Ring', d:'Win an Arena fight.', r:5, ok:() => S.arena.wins + (S.arena.sparW || 0) >= 1},
 {id:'w100', n:'A Hundred Graves', d:'Win 100 fights.', r:15, ok:() => S.stats.wins >= 100},
];
let deedQueue = [], deedShowing = false;
function checkDeeds(){
 let got = 0;
 DEEDS.forEach(d => { if (!S.ach[d.id]){ let ok = false; try { ok = d.ok(); } catch (e) {} if (ok){ S.ach[d.id] = Date.now(); S.runes += d.r; got++; deedQueue.push(d); } } });
 Object.keys(FLAGS).forEach(k => delete FLAGS[k]);
 if (got){ save(); renderTopSafe(); showDeeds(); }
}
async function showDeeds(){
 if (deedShowing) return; deedShowing = true;
 await wait(2400); // let the toast that caused it finish first
 while (deedQueue.length){
  while (Coach.isOn() || !$('#hub').classList.contains('on') && !$('#battle').classList.contains('on')) await wait(1000);
  if (deedQueue.length > 2){ const all = deedQueue.splice(0); sfx('up'); toast(all.length + ' deeds done: +' + all.reduce((a, d) => a + d.r, 0) + ' runes. See the Journal.', 3400); await wait(3600); continue; }
  const d = deedQueue.shift(); sfx('up'); toast('Deed done: ' + d.n + '  (+' + d.r + ' runes)', 2600); await wait(2900);
 }
 deedShowing = false;
}

// ---------- SAGA JOURNAL (v1.1) ----------
const LORE = {
 barrow:{realm:'The oldest mounds were dug by people in a hurry. They buried their chieftain sitting up, with his sword across his knees, and left before the last stone was set. He has been waiting for someone to finish the job ever since.',
  boss:'The Barrow-King wears the crown he was buried in, and the cold he was buried with. He does not hate the living. He simply does not remember what they are for.'},
 ironwood:{realm:'The Ironwood grows east of everything. Its trees ring like struck shields when the wind moves them, and the wolves there are born with iron in their teeth.',
  boss:'Garm is chained at the mouth of a cave that leads down to Hel. The chain is long, and lately it has been getting longer. His chest is red with whatever he ate last.'},
 helgate:{realm:'Nothing grows near the Gate of Hel, and nothing rots there either. The dead who arrive wait in a long, quiet line. Some of them have stopped waiting.',
  boss:'One side of her face is a young woman. The other side is what happens to a young woman in the ground. She rules the dead who died in their beds, and she wants more of them.'},
 roots:{realm:'Below the world, the roots of the great tree hang in the dark like the ribs of something huge. They are wet. They are chewed. They are getting thinner.',
  boss:'Nidhogg gnaws the root of the world and eats the bodies of oathbreakers. When it runs out of oathbreakers, it is not picky.'},
 drowned:{realm:'Every ship that never came home ended up here, along with its crew. The sea is cold, dark, and crowded.',
  boss:'Jormungandr is long enough to circle the whole world and bite its own tail. When it lets go, the oceans rise. It has started to let go.'},
};
function plural(n, w){ return n + ' ' + w + (n === 1 ? '' : 's'); }
function journalSheet(tab){
 tab = tab || 'saga';
 const done = Object.keys(S.ach).length;
 let body = '';
 if (tab === 'saga'){
  RM.REALMS.forEach((R, r) => {
   const open = realmOpen(r), kills = S.bossKills[r] || 0, Lr = LORE[R.id] || {};
   body += `<div class="box ${open ? '' : 'locked'}"><div class="rname" style="font-family:cinzeldec;font-size:15px">${toRoman(r + 1)}. ${open ? R.name : 'Unknown realm'}</div>`;
   if (open) body += `<p style="margin:4px 0 8px;font-size:14px">${Lr.realm || ''}</p>`;
   if (kills){ body += `<div class="row" style="flex-wrap:nowrap;gap:10px;align-items:flex-start"><div class="foe" style="width:84px;height:100px;flex:none;max-width:none;--rim:${R.moon}88">${ART.foeArt(R.boss.shape, R.eye, true, R.moon)}</div><div><div class="bname">${R.boss.n}</div><div class="lockmsg">${R.boss.t} · beaten ${kills} time${kills > 1 ? 's' : ''}</div><p style="margin:4px 0 0;font-size:14px">${Lr.boss || ''}</p></div></div>`; }
   else if (open) body += `<div class="lockmsg">${R.boss.n}: not yet beaten. This page stays blank until you do.</div>`;
   body += '</div>';
  });
 } else if (tab === 'visions'){
  body = visionsHTML();
 } else if (tab === 'relics'){
  const n = RM.RELICS.filter(x => S.relics[x.id]).length;
  body = `<p class="lockmsg" style="margin:0 0 6px">${n} of ${RM.RELICS.length} found</p>` + RM.REALMS.map((R, r) => `<div class="lockmsg" style="margin:10px 0 2px;color:#c9b38f">${R.boss.n}</div>` + RM.RELICS.filter(x => x.realm === r).map(x => { const g = S.relics[x.id]; const who = Object.keys(S.equip).find(w => S.equip[w] === x.id); return `<div class="skillrow" style="opacity:${g ? 1 : .45}"><em class="${g ? 'u' : ''}">${g ? x.g : '?'}</em><span style="flex:1"><b>${g ? x.n : 'Unknown relic'}</b> ${who ? `<span class="lockmsg">held by ${wdef(who).name}</span>` : ''}<div>${g ? x.d : 'Still in ' + R.boss.n + '\'s keeping.'}</div></span></div>`; }).join('')).join('');
 } else {
  body = DEEDS.map(d => { const g = S.ach[d.id]; return `<div class="skillrow" style="opacity:${g ? 1 : .55}"><em class="${g ? 'u' : ''}">${g ? '&#5835;' : '&#5833;'}</em><span style="flex:1"><b>${d.n}</b> <span class="lockmsg">+${d.r} runes</span><div>${d.d}${g ? ' <span style="color:#9fd8a0">Done.</span>' : ''}</div></span></div>`; }).join('');
 }
 sheet(`<button class="btn small close" id="xs">Close</button><h3>Saga Journal</h3>
  <p class="lockmsg" style="margin:0 0 10px">${plural(S.stats.wins, 'win')} · ${plural(S.stats.bosses, 'realm')} broken · ${done} of ${DEEDS.length} deeds · ${plural(S.daily.total, 'blessing')}</p>
  <div class="toggle" style="margin:0 0 12px;display:inline-flex"><button data-j="saga" class="${tab === 'saga' ? 'on' : ''}">REALMS</button><button data-j="relics" class="${tab === 'relics' ? 'on' : ''}">RELICS</button><button data-j="visions" class="${tab === 'visions' ? 'on' : ''}">VISIONS</button><button data-j="deeds" class="${tab === 'deeds' ? 'on' : ''}">DEEDS</button></div>${body}`);
 $('#xs').onclick = closeSheet;
 $$('[data-j]').forEach(b => b.onclick = () => { sfx('tap'); journalSheet(b.dataset.j); });
 $$('.vtile:not(.locked)').forEach(b => b.onclick = () => { sfx('tap'); if (b.querySelector('.vimg.none')){ toast('This scene has not been painted yet.'); return; } Vision.play(b.dataset.v); });
}

// ---------- SETTINGS / HOW TO PLAY / BACKUP ----------
function settingsSheet(){
 const inst = installable();
 sheet(`<button class="btn small close" id="xs">Close</button><h3>Settings</h3>
  <div class="stat"><span>SOUND EFFECTS</span><button class="btn small" id="tSfx">${S.set.sfx ? 'On' : 'Off'}</button></div>
  <div class="stat"><span>MUSIC</span><button class="btn small" id="tMus">${S.set.music ? 'On' : 'Off'}</button></div>
  <div class="stat"><span>INTRO</span><button class="btn small" id="tIntro">Watch the intro</button></div>
  <div class="stat"><span>LET HER IN</span><button class="btn small" id="tWh">${S.set.whisper !== false ? 'On' : 'Off'}</button></div>
  <div class="stat"><span>WEATHER &amp; MAGIC</span><button class="btn small" id="tFx">${S.set.fx !== false ? 'On' : 'Off'}</button></div>${yuleOpen() ? `
  <div class="stat"><span>VILLAGE SNOW</span><button class="btn small" id="tSnow">${S.set.snow !== false ? 'On' : 'Off'}</button></div>` : ''}
  <div class="row" style="margin:14px 0 6px"><button class="btn" id="howBtn">How to play</button><button class="btn" id="tutBtn">Replay guide</button></div>
  <div class="row" style="margin:6px 0"><button class="btn" id="newBtn">What's new</button><button class="btn" id="updBtn">${UPD.ready ? 'Update now' : 'Check for updates'}</button></div>
  ${inst ? '<div class="row" style="margin:6px 0"><button class="btn blood" id="instBtn">Install on this phone</button></div>' : ''}
  <h3 style="margin-top:16px;font-size:15px">Warband</h3>
  <p style="margin:2px 0 8px;font-size:14px">${netOn() ? 'You are <b>' + escH(S.profile.name) + '</b> in <b style="color:#f0c060">' + escH(S.profile.group) + '</b>. Your group sees your name, warriors and relics, village and Garrison, scores and fight news. It is stored on Google Firebase, nothing else leaves this phone.' : 'Not in a warband. Everything stays on this phone.'}</p>
  <div class="row">${netOn() ? '<button class="btn" id="wbName">Change name</button><button class="btn" id="wbLeave">Leave warband</button>' : '<button class="btn blood" id="wbJoin">Join a warband</button>'}</div>
  <h3 style="margin-top:16px;font-size:15px">Your save</h3>
  <p style="margin:2px 0 8px;font-size:14px">${storageOK ? 'Progress saves to this phone automatically. Copy a backup code now and then, so a cleared browser never costs you the saga.' : '<b style="color:#e0334a">This browser is not saving.</b> Install the game or copy a backup code before closing.'}</p>
  <div class="row"><button class="btn" id="bkBtn">Copy backup code</button><button class="btn" id="rsBtn">Restore</button></div>
  <div class="row" style="margin-top:16px;justify-content:space-between"><button class="btn small" id="wipe">Erase save</button><button class="ghost" id="verTap" style="margin:0">Ravenmarrow ${VERSION} · ${BUILD_DATE}</button></div>`);
 S.set.seenInstall = true; save(); renderTop();
 $('#xs').onclick = closeSheet;
 $('#tSfx').onclick = () => { S.set.sfx = !S.set.sfx; save(); sfx('tap'); settingsSheet(); };
 $('#tIntro').onclick = () => { closeSheet(); showScreen('title'); Intro.play(); };
 $('#tWh').onclick = () => { S.set.whisper = S.set.whisper === false; save(); sfx('tap'); settingsSheet(); };
 $('#tFx').onclick = () => { S.set.fx = S.set.fx === false; save(); ATMO.toggle(S.set.fx); sfx('tap'); settingsSheet(); };
 const tSn = $('#tSnow'); if (tSn) tSn.onclick = () => { S.set.snow = S.set.snow === false; save(); sfx('tap'); if (window.VIL && TAB === 'village') VIL.update(villageScene()); settingsSheet(); };
 $('#tMus').onclick = () => { S.set.music = !S.set.music; save(); S.set.music ? musicOn() : musicOff(); settingsSheet(); };
 $('#howBtn').onclick = () => howSheet(0);
 $('#tutBtn').onclick = () => Coach.replay();
 $('#newBtn').onclick = () => whatsNew(true);
 $('#updBtn').onclick = () => { if (UPD.ready) applyUpdate(); else checkUpdate(true); };
 const ib = $('#instBtn'); if (ib) ib.onclick = installFlow;
 { const wj = $('#wbJoin'); if (wj) wj.onclick = () => joinSheet(); const wn = $('#wbName'); if (wn) wn.onclick = () => joinSheet(); const wl = $('#wbLeave'); if (wl) wl.onclick = () => { if (wl.dataset.sure){ leaveWarband(); closeSheet(); if (TAB === 'raid') renderWar(); } else { wl.dataset.sure = 1; wl.textContent = 'Tap again to leave'; } }; }
 $('#bkBtn').onclick = copyBackup;
 $('#rsBtn').onclick = restoreSheet;
 $('#verTap').onclick = () => toast('Ravenmarrow ' + VERSION + ' · ' + BUILD_DATE);
 let armed = false; $('#wipe').onclick = e => { if (!armed){ armed = true; e.target.textContent = 'Tap again to erase'; setTimeout(() => { armed = false; const w = $('#wipe'); if (w) w.textContent = 'Erase save'; }, 3000); return; } const out = S.profile.group ? withTimeout(leaveWarband(), 4000).catch(() => {}) : Promise.resolve(); e.target.textContent = 'Erasing...'; out.then(() => { store.del(SAVE_KEY); S = freshSave(); save(); closeSheet(); location.reload(); }); };
}
// cinematic opening: one line at a time over the scene
function storyIntro(){
 if ($('#story')) return Promise.resolve();
 return new Promise(res => {
  const d = document.createElement('div'); d.id = 'story';
  const L = ['The barrows have opened.', 'The dead are walking.', 'Down toward the villages.', 'You lead the last squad willing to go back in.'];
  d.innerHTML = L.map((t, i) => `<p style="animation-delay:${0.3 + i * 1.1}s">${t}</p>`).join('') + `<button class="btn blood" style="animation-delay:${0.3 + L.length * 1.1}s">Take up the spear</button><button class="skipst">Skip</button>`;
  $('#app').appendChild(d); sfx('boss');
  let ended = false;
  const end = () => { if (ended) return; ended = true; sfx('tap'); d.classList.add('out'); setTimeout(() => { d.remove(); res(); }, 400); };
  d.querySelector('.btn').onclick = end; d.querySelector('.skipst').onclick = end;
 });
}
// How to Play: swipeable picture cards, one idea each
function mini(){
 const rune = (g, cls, label) => `<span class="msk ${cls || ''}"><em>${g}</em>${label}</span>`;
 const node = (c, g) => `<span class="mnode ${c}"><span>${g}</span></span>`;
 return [
  {t:'The Saga', p:`<div class="mrow">${node('done', '&#5833;')}<i class="mlink"></i>${node('done', '&#5833;')}<i class="mlink"></i>${node('next', 'III')}<i class="mlink"></i>${node('boss', '&#5835;')}</div>`, l:['Each realm: <b>3 fights</b>, then a <b>boss</b>.', 'Beat the boss to open the next realm.', 'Replay old fights for more loot.']},
  {t:'Turns', p:`<div class="mrow"><span class="mcard">${ART.heroArt('axe')}</span><span class="mcard act">${ART.heroArt('spear')}</span><span class="mcard">${ART.heroArt('witch')}</span></div>`, l:['Fastest moves first.', 'A <b>glowing card</b> is taking its turn.', 'Tap an enemy to <b>target</b> it.']},
  {t:'Three Runes', p:`<div class="mrow">${rune('&#5846;', '', 'BASIC')}${rune('&#5854;', '', 'SPECIAL')}${rune('&#5835;', 'ult', 'ULTIMATE')}</div>`, l:['<b>Basic</b>: use it every turn.', '<b>Special</b>: a bigger move, then it rests.', '<b>Gold</b>: the Ultimate.']},
  {t:'Rage', p:`<div class="mbar"><i></i></div><div class="mbar full"><i></i></div>`, l:['Acting and getting hit fill the <b>red bar</b>.', 'A full bar turns <b>gold</b>.', 'Gold means the Ultimate is ready.']},
  {t:'Auto or Manual', p:`<div class="mrow"><span class="mtog"><b class="on">AUTO</b><b>MANUAL</b></span><span class="mtog"><b>2x</b></span></div>`, l:['<b>Auto</b> fights for you, and fights smart.', 'Switch to <b>Manual</b> when a boss gets hard.', 'Speed up to <b>3x</b>.']},
  {t:'Bosses', p:`<div class="mboss">${ART.foeArt('draugr', '#5ff0c0', true, '#b3182a')}</div>`, l:['Every <b>3rd turn</b>: a hit on everyone.', 'Below half life: <b>enraged</b>.', 'Save shields and Ultimates for that.']},
  {t:'Enemy Tricks', p:`<div class="mrow"><span class="mb" style="color:#9acd32">&#9760;<small>POISON</small></span><span class="mb">&#9673;<small>BLIND</small></span><span class="mb gold">&#5835;<small>ELITE</small></span></div>`, l:['Some enemies <b>poison</b> or <b>blind</b> you.', '<b>Gold names</b> are elites: tougher, nastier.', 'Norn\'s Weave <b>cleanses</b> curses.']},
  {t:'Warriors & Relics', p:`<div class="mrow"><span class="mcard act">${ART.heroArt('raven')}</span><span class="mrelic">&#5847;</span></div>`, l:['<b>Silver</b> levels up. <b>Runes</b> recruit.', 'Each warrior has a <b>passive</b> trait.', 'Bosses drop <b>relics</b>. One per warrior.']},
  {t:'The Village', p:`<div class="mrow"><svg viewBox="-50 -55 100 90" width="110" height="96">${ART.building('hall', 3)}</svg></div>`, l:['Tap any <b>building</b> on the map.', 'The <b>Jarl\'s Hall</b> caps every other level.', 'Collect what it <b>earns</b> while you are away.']},
  {t:'Troops', p:`<div class="mrow"><span class="mcard" style="width:90px">${ART.band('spear')}</span><span class="mcard" style="width:90px">${ART.band('bow')}</span></div>`, l:['Train troops in the <b>War Camp</b>.', '<b>Skirmish Band</b> fights beside your squad.', '<b>Garrison</b> stays home and defends.']},
  {t:'Night Raids', p:`<div class="mrow"><svg viewBox="-50 -55 100 90" width="90" height="80">${ART.building('tower', 3)}</svg><svg viewBox="-50 -40 100 70" width="90" height="70">${ART.building('pits', 3)}</svg></div>`, l:['Every <b>8 hours</b> the dead come. Tap <b>Defend</b>.', '<b>Walls, towers, pits</b> and Garrison fight back.', 'Lose and they <b>empty your coffers</b>.']},
  {t:'Warband & Arena', p:`<div class="mrow"><span class="mb gold">&#5835;<small>BOSS</small></span><span class="mb">&#5854;<small>ARENA</small></span></div>`, l:['<b>Boss</b>: 8 rounds, hit as hard as you can.', '<b>Arena</b>: raid a friend\'s village.', '<b>Join</b> with your group\'s code in War.']},
  {t:'Raids', p:`<div class="mrow">${[1, 2, 3, 4].map(() => '<span class="mpip on"></span>').join('')}<span class="mpip boss"></span></div>`, l:['<b>Five waves</b> in a row.', 'Wounds carry over. <b>Double silver and iron</b>.', 'Keep everything you earned.']},
  {t:'Every Day', p:`<div class="mrow"><span class="mb gold">&#5835;<small>BLESSING</small></span><span class="mb">${ART.ICON.book}<small>JOURNAL</small></span></div>`, l:['Your <b>first win</b> each day pays extra.', 'The <b>Journal</b> holds lore, relics, deeds.', 'Missing a day costs nothing.']},
  {t:'Stuck?', p:`<div class="mrow"><span class="mb">&#8635;<small>REPLAY</small></span><span class="mb">&#8679;<small>LEVEL</small></span><span class="mb">&#5839;<small>FORGE</small></span></div>`, l:['Replay old fights for <b>silver</b>.', 'Level your <b>weakest</b> warrior.', 'Bring a <b>healer</b> to bosses.']},
 ];
}
function howSheet(start){
 const C = mini(); let i = (typeof start === 'number' && start >= 0 && start < C.length) ? start : 0;
 const draw = () => {
  const c = C[i];
  const html = `<button class="btn small close" id="xs">Close</button><div class="how" id="howCard">
   <div class="hpic">${c.p}</div><h3>${c.t}</h3><ul>${c.l.map(x => `<li>${x}</li>`).join('')}</ul>
   <div class="hdots">${C.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
   <div class="row" style="justify-content:space-between"><button class="btn small" id="hPrev" ${i ? '' : 'disabled'}>Back</button><span class="lockmsg">${i + 1} of ${C.length}</span><button class="btn small blood" id="hNext">${i < C.length - 1 ? 'Next' : 'Done'}</button></div></div>`;
  const open = $('#veil').classList.contains('on') && $('#veil .howsheet');
  if (open){ open.innerHTML = html; } else { sheet(html, 'howsheet'); if (!i) Whisper.seerLie(); }
  $('#xs').onclick = closeSheet;
  $('#hPrev').onclick = () => { if (i){ i--; sfx('tap'); draw(); } };
  $('#hNext').onclick = () => { sfx('tap'); if (i < C.length - 1){ i++; draw(); } else closeSheet(); };
  const card = $('#howCard'); let x0 = null;
  let y0 = 0;
  card.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, {passive:true});
  card.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) < Math.abs(dy) * 1.3) return; if (dx < -45 && i < C.length - 1){ i++; sfx('tap'); draw(); } else if (dx > 45 && i){ i--; sfx('tap'); draw(); } });
 };
 draw();
}
function copyBackup(){
 const code = 'RVM1.' + btoa(unescape(encodeURIComponent(JSON.stringify(S))));
 const done = () => toast('Backup code copied. Paste it somewhere safe, like a note.');
 if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, () => showCode(code)); else showCode(code);
}
function showCode(code){ sheet(`<button class="btn small close" id="xs">Close</button><h3>Backup code</h3><p>Press and hold to copy all of it.</p><textarea readonly>${code}</textarea>`); $('#xs').onclick = closeSheet; }
function restoreSheet(){
 sheet(`<button class="btn small close" id="xs">Close</button><h3>Restore</h3><p>Paste a backup code. This replaces your current progress.</p><textarea id="rsTxt" placeholder="RVM1..."></textarea><button class="btn blood wide" id="rsGo" style="margin-top:10px">Restore</button>`);
 $('#xs').onclick = closeSheet;
 $('#rsGo').onclick = () => {
  try { const t = $('#rsTxt').value.trim(); if (!t.startsWith('RVM1.')) throw 0; const o = JSON.parse(decodeURIComponent(escape(atob(t.slice(5))))); S = migrate(o); ensureLayout(S); save(); closeSheet(); toast('Saga restored.'); toHub('saga'); }
  catch (e) { toast('That code did not work. Check that all of it was pasted.'); }
 };
}
function whatsNew(force){
 const seen = S.seenVer;
 const list = force ? CHANGELOG : CHANGELOG.filter(c => vNum(c.v) > vNum(seen));
 S.seenVer = VERSION; save();
 if (!list.length) return false;
 sheet(`<button class="btn small close" id="xs">Close</button><h3>${force ? 'Chronicle of changes' : 'A new chapter'}</h3>${list.map(c => `<h4 style="font-family:cinzeldec;color:#f0c060;margin:12px 0 2px">Version ${c.v} · ${c.d}</h4><ul style="margin:0;padding-left:18px">${c.notes.map(n => `<li>${n}</li>`).join('')}</ul>`).join('')}`);
 $('#xs').onclick = closeSheet; return true;
}
function vNum(v){ const p = String(v).split('.').map(Number); return (p[0] || 0) * 10000 + (p[1] || 0) * 100 + (p[2] || 0); }

// ---------- INSTALL ----------
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; renderTopSafe(); });
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function installable(){ return !isStandalone() && (!!deferredPrompt || isIOS()); }
function installFlow(){
 if (deferredPrompt){ deferredPrompt.prompt(); deferredPrompt.userChoice.finally(() => { deferredPrompt = null; closeSheet(); }); return; }
 sheet(`<button class="btn small close" id="xs">Close</button><h3>Install Ravenmarrow</h3><p>On iPhone, in Safari:</p><ol><li>Tap the <b>Share</b> button (the square with an arrow pointing up).</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol><p>Ravenmarrow then opens full screen from its own icon, works without signal, and updates itself when a new chapter is ready.</p><p class="lockmsg">On Android, in Chrome: tap the three dots, then <b>Install app</b> or <b>Add to Home screen</b>.</p>`);
 $('#xs').onclick = closeSheet;
}
function maybeInstallNudge(){ if (installable() && !S.set.nudged){ S.set.nudged = true; save(); const b = $('#banner'); b.querySelector('.t').textContent = 'Put Ravenmarrow on your home screen. It plays offline and updates itself.'; b.querySelector('.go').textContent = 'Install'; b.querySelector('.go').onclick = () => { b.classList.remove('on'); installFlow(); }; b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 12000); } }
function renderTopSafe(){ if ($('#hub').classList.contains('on')) renderTop(); }

// ---------- UPDATES ----------
const UPD = {reg:null, ready:false};
function updateBanner(){
 UPD.ready = true; renderTopSafe();
 const b = $('#banner'); b.querySelector('.t').textContent = 'A new chapter of Ravenmarrow has arrived.'; b.querySelector('.go').textContent = 'Update';
 b.querySelector('.go').onclick = applyUpdate; b.classList.add('on');
}
function applyUpdate(){
 save();
 const w = UPD.reg && UPD.reg.waiting;
 if (w){ w.postMessage('skipWaiting'); setTimeout(() => location.reload(), 1500); }
 else location.reload();
}
async function checkUpdate(manual){
 // 1) ask the service worker to look for a new version
 if (UPD.reg){ try { await UPD.reg.update(); } catch (e) {} if (UPD.reg.waiting){ updateBanner(); if (manual) toast('A new chapter is ready.'); return; } }
 // 2) compare the live page's build number with this one
 try {
  const r = await fetch(location.pathname + '?check=' + Date.now(), {cache:'no-store'}); const t = await r.text();
  const m = t.match(/<meta name="build" content="([^"]+)"/);
  if (m && m[1] !== VERSION){ if (vNum(m[1]) > vNum(VERSION)){ updateBanner(); if (manual) toast('Version ' + m[1] + ' is ready.'); return; } }
  if (manual) toast('You have the newest chapter (' + VERSION + ').');
 } catch (e) { if (manual) toast('Could not reach the update server. Try again with signal.'); }
}
function initSW(){
 if (!('serviceWorker' in navigator) || location.protocol !== 'https:') return;
 const hadCtrl = !!navigator.serviceWorker.controller;
 navigator.serviceWorker.register('sw.js', {updateViaCache:'none'}).then(reg => {
  UPD.reg = reg;
  if (reg.waiting && navigator.serviceWorker.controller) updateBanner();
  reg.addEventListener('updatefound', () => { const nw = reg.installing; if (!nw) return; nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) updateBanner(); }); });
 }).catch(() => {});
 let reloaded = false;
 navigator.serviceWorker.addEventListener('controllerchange', () => { if (reloaded || !hadCtrl) return; reloaded = true; location.reload(); });
 setInterval(() => checkUpdate(false), 30 * 60 * 1000);
 document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible'){ checkUpdate(false); renderTopSafe(); } });
 setTimeout(() => checkUpdate(false), 4000);
}

// ---------- BOOT ----------
function boot(){
 // ash
 $('#ash').innerHTML = Array.from({length:26}, () => `<i style="left:${Math.random() * 100}%;animation-duration:${8 + Math.random() * 10}s;animation-delay:${-Math.random() * 18}s;opacity:${.2 + Math.random() * .4}"></i>`).join('');
 $('#ravenMark').innerHTML = ART.raven();
 $('#gearBtn').innerHTML = ART.ICON.gear + '<span class="dot" id="gearDot"></span>';
 ATMO.init();
 Whisper.init();
 Help.init();
 setBG(0);
 if (!S.set.introSeen) Intro.play(); else titleReveal();
 $('#startBtn').textContent = S.tut.done || S.stats.wins ? 'Continue the saga' : 'Begin the saga';
 $('#startBtn').onclick = () => { ac(); sfx('boss'); Whisper.onOpen(); setTimeout(() => Vision.pending(), 2500); if (S.set.music) musicOn(); showScreen('hub'); go('saga'); setTimeout(() => { if (!S.tut.done) Coach.intro(); else whatsNew(false); }, 350); setTimeout(checkDeeds, 600); };
 $('#howTitle').onclick = () => { ac(); howSheet(); };
 $('#introTitle').onclick = () => { ac(); Intro.play(); };
 $$('.tab').forEach(t => t.onclick = () => { sfx('tap'); go(t.dataset.tab); });
 $('#gearBtn').onclick = () => { sfx('tap'); settingsSheet(); };
 $('#bookBtn').innerHTML = ART.ICON.book; $('#bookBtn').onclick = () => { sfx('tap'); journalSheet(); };

 $('#fleeB').onclick = () => { FLEE = true; if (PICK){ const r = PICK; PICK = null; r({sid:'strike'}); } };
 $$('#autoT button').forEach(b => b.onclick = () => setAuto(b.dataset.m === 'auto'));
 $('#speedB').onclick = () => { S.set.speed = S.set.speed >= 3 ? 1 : S.set.speed + 1; save(); syncToggles(); sfx('tap'); };
 $('#banner .x').onclick = () => $('#banner').classList.remove('on');
 if (!storageOK) toast('This browser is not saving progress. Install the game or use a backup code.', 5000);
 initSW();
 setInterval(renderTopSafe, 60000);
}
boot();
