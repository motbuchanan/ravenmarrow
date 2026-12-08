# Ravenmarrow handoff

Version 3.6.3 · written Dec 8 2026

## 1. What this is
Ravenmarrow is a gothic Norse boss-battle PWA. Mot built it as a gift for his coworker Robbie, who plays a mobile Viking strategy RPG, plus 3 or 4 coworkers in her warband. It is live at https://motbuchanan.github.io/ravenmarrow/ (repo motbuchanan/ravenmarrow, flat files at the root).

The deployed game is one built file, index.html, plus village-iso.js (new in 3.0). build.py generates index.html from six source files: base.js, engine.js, art.js, ui.js, style.css and shell.html. It also copies village-iso.js into dist.
- Always edit the sources and rebuild.
- Never hand-patch dist/index.html.

The latest project is the **Yule event, the Long Night** (ravenmarrow-yule-brief.md and ravenmarrow-yule-plan.md with its ledger, both in this zip). All 3 phases are done (3.6 to 3.6.3). It ends by itself at local midnight Dec 31 2026.

Before that: the **Living Village**, a 5-phase plan (ravenmarrow-village-plan.md, brief in ravenmarrow-village-brief.md). It started as Caleb's idea: draw the village with The Keep's isometric block engine, let players lay it out, and fight raids on it. All 5 phases are done (3.0 to 3.5).

The base engine (base.js plus village-iso.js) is meant to be reused for Mot's next game: a Clash of Clans style game for Michael, themed around rap and hip-hop crews fighting over neighborhoods. That is a separate project with its own handoff (turf-handoff.zip, TURF-HANDOFF.md).

## 2. Current state
- **Last delivered:** 3.6.3 · Dec 8 2026. Mot uploads each version himself, so confirm what is live first (re-entry step 1).
  - 3.6: Yule card on the Saga and the Long Night screen: 12 hunts in 3 legs (Yule Lads to Grýla, Wild Hunt to the Hunt-Lord, Long Dark to the Yule Cat), new foe shapes troll, rider, cat, Yule Embers.
  - 3.6.1: the Yule Cat's face redrawn (Mot said it looked strange).
  - 3.6.2: the Wild Hunt rides: an event raid on her layout, called any time, no coffers, no troops (3.6.3), no clock; village snow with a Settings switch.
  - 3.6.3: the Yule Trader: 6 fixed Epic gear pieces and 6 code-drawn decorations for Embers; review fixes; the event ends Jan 1.
  - 3.0 (Phase 1): iso block village with a starter layout. 3.1 (Phase 2): villagers, guards, troops, raise animation, controls fix. 3.2 (Phase 3): edit layout. 3.3 (Phase 4): Night Raids on the map with battle reports.
  - 3.4: tap a building in Edit layout for placement facts (tower reach rings, coverage, wall delay), more figure detail, zoom floor 2.4, lod.
  - 3.4.1: forgiving taps (badge and name pick, empty plot + catches within 34 px, 12 px tap slop, pad only when no real box is hit).
  - 3.5 (Phase 5): Arena on real villages. Layouts published in the player doc, raids on rivals' real layouts, friend raids arrive as red reports re-fought on the receiving phone, practice spar on your own layout, cheat-proofing (cleanLayout, cleanUnit, cleanVil, 6 KB recipe cap).
- **Earlier versions (summary):**
  - Core game: 5 realms with bosses, 8 warriors, raids, achievements.
  - 1.5: village, troops, night raids. 1.6: Firebase warbands (join codes, shared weekly boss, rivals, feed). 1.7: atmosphere and effects. 1.8: The Whispering.
  - 1.9: tap-to-know and help mode. 2.0: gear, Armory, Equip Best. 2.1: title screen and intro. 2.2: Visions (11 event scenes and a gallery).
- **Verified on 3.5 (Nov 19):**
  - Node: basecheck.js, raidsweep.js, arenasweep.js pass (Arena mirror match: attacker wins 43 to 49% at every Hall).
  - Browser: vil1 to vil6, v35check (two phones and a cheater on a mock store), smoke, v15check, v16check, v22, v22b, g20, ev all pass. 0 console errors.
  - break-it ran on 3.4, 3.4.1 and 3.5 with a separate reviewer; every Break and Fix was resolved.
- **Mot's phone tests (Yule):** Robbie is enjoying 3.5 (Dec 8). 3.6: the Yule Cat's face looked strange, fixed in 3.6.1 ("Better"). 3.6.2 and 3.6.3 not reported yet.
- **Mot's phone tests (village):** 3.0 liked; 3.1 controls fixed; 3.2 and 3.3 good (drag, pinch, raids easy to follow, 1x fine, figures wanted more detail, done in 3.4). 3.4: the + on empty plots was hard to tap (fixed in 3.4.1). 3.5 not yet reported; he is waiting for the warband to play it.
- **Untested:** frame rate on a real iPhone; live two-phone Arena on real Firebase (mock store only).

## 3. Locked decisions (do not reopen)
**Yule event (Mot, Dec 8 2026)**
- Dark Norse Yule, never cheery Christmas. Solo only (no Firebase work). Gear and decorations both. Everything open from day one, no calendar gating inside the event.
- It disappears on Jan 1 (yuleOpen(): local date < Jan 1 2027, UI only, never in the sim). Bought gear and placed decorations stay.
- Hunt raids take no coffers, no troops and no Night Raid time. Hunt reports are capped at 3 in S.reports.
- Decorations are cosmetic: role 'plot' in raids, never in packLayout (Arena publish and packed recipes), gap check runs without them (editCheck).

**Living Village (Mot, Nov 18 2026)**
- **Free placement.** Players lay out their own buildings and walls. Layout is strategy.
- **Building counts:**
  - One of each core building.
  - The Hall level unlocks extra towers, pits and wall pieces through UNLOCKS: towers 1/1/2/2/3, pits 1/1/2/2/3, walls 80/92/104/116/128.
  - Extras appear only once that building is built.
- **Position decides raids.** Night Raids and Arena defense are fought on the map. Saga, boss and Warband Boss fights stay turn-based.
- **Battle reports are recipe replays.** A report saves {layout, attackers, defenders, seed}, and Watch re-runs the sim. Never record frames into the save.
- **The sim must stay deterministic:**
  - No Math.random, Math.sin/cos/exp/pow or Date inside simRaid.
  - Only rng(seed), plain arithmetic and sqrt, with positions rounded every tick.
  - If you change fight rules, bump SIM_VER. Old reports then show "This raid was fought under older rules" and hide Watch.
- **Arena (Phase 5):**
  - Attacks run themselves. Hands-on troop placement waits for Michael's game.
  - Layouts are shared through Firebase and checked and clamped like cleanLineup.
  - Arena raids on her produce red reports.
- **Retuning is allowed.** Mot agreed. Losses should stay about as painful as before.
- **Losing a raid** takes the share of uncollected coffers matching the damage: at least half, and all of it if the Hall falls. The old full wipe is gone.

**Renderer and art**
- **Blocks only.** The village, buildings, villagers, raiders and defenders are code-drawn boxes, including the figures. No sprite image files.
- **Picking uses each part's real boxes**, not the footprint bounding box. With bounding boxes, the tall Hall stole taps from the Mead Hall behind it.
- **Drags grab the ground.** groundAt() under the finger stays under the finger, and pinch and wheel zoom toward the fingers. Do not go back to screen-delta math; it was mirrored on one axis.
- **Hold-to-explain stays off the map canvas.** Help-mode taps still explain buildings. A slow drag start used to pop a card.
- **The village opens fitted to the whole wall** (VIL.fit), and a double-tap on empty ground re-fits. The frame is aspect 1 : 0.86, at most 60vh.
- **Idle rendering is throttled:**
  - About 24 fps, slower if a frame costs more, about 33 fps during a battle.
  - Paused when the tab is hidden, the canvas is hidden or the map is off-screen.
  - Keep it this way for battery.
- **The WebGL2 fallback is the old SVG map** (svgVillage). The edit button is removed there.

**Carried from 2.x**
- **Art:**
  - Game art is drawn in code.
  - Images exist only for the icons, the title and intro (rm-title, rm-eye, rm-barrow, rm-hel, rm-realms, rm-squad) and the 11 scenes (rm-ev-*). The Yule monsters, raiders and decorations are code-drawn too.
  - These names are fixed. Never rename them.
- **Gift build rules:** no real money, no loot boxes, no timers that push paying. Version shown in Settings only. Nothing suggestive.
- **The Whispering:** uses only in-game data plus coarse time of day and battery or orientation. It is skippable and can be switched off ("Let her in"). Claw marks now also show on the iso palisade.
- **Equip Best:** a global greedy search over gearScore. Do not change the weights without a test run.
  - Weights: crit .6, rage 1, spd .015, leech 1.6, start .001, regen 8, ult 1, guard 3.2.
- **Arena:** fought on the map since 3.5 (arenaRecipe). The old turn-based startArena/afterArena code with Battle opt `pvp:3` is still in ui.js but no longer reached from the War tab.
- **Firebase:**
  - Anonymous auth with Firestore `groups/g_<code>/{players, boss/<week>/hits, feed}`, SDK 10.12.2 loaded by dynamic import.
  - FIREBASE_CONFIG in ui.js is the one allowed key. The Firestore rules protect the data.

## 4. Open items (in order)
1. **Confirm the live version.** The Settings badge should read 3.6.3 · Dec 8 2026. If not, Mot uploads index.html, sw.js and ROADMAP.md from ravenmarrow.zip (3.6.3). village-iso.js did not change since 3.5.
1b. **Yule feedback from Robbie.** Knobs: leg strength k in RM.YULE (.96/.98/1.03, yulebal.js), HUNT_K per Hall in ui.js (huntsweep.js), Embers in RM.yuleEmbers and huntEmbers, trader prices in YULE_GEAR and DECOR. Open question for Mot: Hunts pay 20 to 80 Embers each with no timer, so the trader can be emptied in about 20 Hunts.
1c. **After Jan 1 2027** the Yule code can stay (it hides itself) or be removed in a later version; gear items with a `yule` id and `d_*` layout items must keep working either way.
2. **Warband feedback on Arena raids.** Balance knobs: ARENA_TUNE in engine.js (attHp, attAtk, bldHp, towerDmg, hallK per defender Hall). Night raids: HORDE_K. Tune with arenasweep.js / raidsweep.js first.
3. **Known limits worth fixing if they bite:** each sync reads the latest 40 feed posts, so an old raid can slip past a player who rarely syncs (a where('target') query avoids this but needs no orderBy, or a composite index Mot would create). Defenders stay posted near the Hall, so attackers can win by damage while every defender survives.
4. **Parked by Mot (Nov 19 2026):** building proximity bonuses. Do not build them unless he asks.
5. **Expansion queue from ROADMAP.md:** Realm VI, warrior stars and ascension, a weekly hunt boss, more warriors, haptics.
6. **The ROADMAP's "Open question" line about proximity bonuses** should be changed to "parked" in the next zip.

## 5. Gotchas
- **Build:**
  - build.py now reads fonts.css from the working folder (path already fixed). It also inlines base.js, stripping its module.exports line, and copies art/* and village-iso.js into dist.
  - Pull the .webp and .png art from the live repo into art/ before building.
- **Version bump:** every change updates all of these, in step:
  - VER and DATE in build.py.
  - sw.js `__VER__`, which becomes cache `ravenmarrow-v<VER>`. CORE includes `./village-iso.js?v=__VER__`.
  - A new CHANGELOG entry at the top of ui.js.
  - Use the real current date.
- **village-iso.js loading:**
  - Loaded on demand by loadVIL() as `village-iso.js?v=<meta build>`. The query string must match the CORE entry, or offline breaks.
  - Always ship it whenever it changes. Ship index.html and sw.js every version.
- **Storage:**
  - Save key `ravenmarrow.save` v:1.
  - New fields: S.layout {v:1, items:[{k,x,y}]} (ensureLayout() on load and restore), S.reports (last 10), S.flags.editTip.
  - `ravenmarrow.seen` stays separate.
- **Scene objects:**
  - villageScene() builds parts. Each part has a `key` (its layout item index), and edit and battle code depend on it.
  - vEdit (edit copy) and vBattle (replay state, the torn-down set) change what the scene draws. Both are cleared when leaving the Village tab.
- **Shader materials:**
  - The shader takes 40 materials: ART.MATS 0 to 37, with 32 green and 33 red for the edit ghost and life bars, 34 snow, 35 ice glow, 36 straw, 37 evergreen (3.6.2).
  - Adding more needs no shader change up to 40.
- **Figures** are scaled 1.35x inside figure() and raider() so they read on a phone.
- **Old tests:** v15check.py opens building sheets with buildingSheet(id), because the map is a canvas now.
- **CSS class names:** `.tart` belongs to the title screen; the trader icon is `.trico`. Check for a clash before adding a short class name.
- **Tests that run a Night Raid** must close the Vision overlay (`#vision.on .iskip`) before tapping anything else.
- **Playwright:**
  - Run the browser tests one at a time. In parallel under software WebGL they time out and give false failures.
  - Re-query `#vmap` after any renderVillage(), because the element is replaced.
- **Raid tuning:**
  - Node, `node raidsweep.js '{"heroAtk":2.6}'`. Tune keys: pack, foeHp, foeAtk, heroAtk, heroHp, bldHp, towerDmg.
  - Building life scales to the horde's hit power, and tower and trap damage to one raider's life (kb and kh in raidRecipe). Without that, realm 4 flattened a Hall in seconds.
  - Current results with the starter layout: Hall 1 100%, Hall 2 79%, Hall 3 75%, Hall 4 68%, Hall 5 73%.
- **Sim internals:**
  - Defender units must have `delay:0`. With it undefined they never joined the fight, the bug that made the first sweep 0%.
  - simRaid result defHp lists heroes first, then band units. settleNight() uses this order for Garrison survivors.
- **Carried from 2.x:**
  - `node --check` every source after every edit.
  - Tests skip the intro (`typeof Intro !== 'undefined' && Intro.running()`, click #iSkip). Seed saves after `save=()=>{}`.
  - Close `#vision.on .iskip` before tapping #rDone.
  - Join errors stay loud (jErr/netWhy).
- **Before delivery:**
  - break.py and fitcheck.py from the motbuchanan/site repo's tools folder.
  - A separate reviewer agent (the break-it skill).
  - No em dashes in visible text.
- **Delivery to Mot:**
  - A zip of only the changed files, flat, stable names. HTML always goes in a zip.
  - Images and GIFs go as file cards, never inline.
  - Never commit or push.

## 6. File map
- **Live:** https://motbuchanan.github.io/ravenmarrow/
- **Raw files:** https://raw.githubusercontent.com/motbuchanan/ravenmarrow/main/<file>
- **Repo root:**
  - index.html, sw.js, village-iso.js, manifest.json
  - icon-192.png, icon-512.png, apple-touch-icon.png
  - rm-title, rm-eye, rm-barrow, rm-hel, rm-realms, rm-squad (.webp)
  - rm-ev-* (.webp, 11 scenes)
  - ROADMAP.md, README.md, .nojekyll
- **Sources (in this zip):**
  - base.js: reusable base engine (grid, placement, paths, validation, raid sim). Node-testable, with no Ravenmarrow names in it.
  - engine.js: game rules, plus BDEFS, UNLOCKS, STARTER, RAID_SHAPE, RAID_TUNE and raidRecipe.
  - art.js: code-drawn art plus MATS, blocks, wallBlocks, figure, raider, rubble and WORK.
  - ui.js: everything else. Sections include LIVING VILLAGE, EDIT MODE, NIGHT RAIDS, BATTLE REPORTS + REPLAY, WARBAND ONLINE.
  - village-iso.js: the renderer.
  - style.css, shell.html, build.py, sw.js (template), fonts.css.
- **Tests (in this zip):**
  - basecheck.js, raidsweep.js, arenasweep.js, yulecheck.js, yulebal.js, huntsweep.js (Node).
  - yule1.py (hunts), yule2.py (Wild Hunt, snow), yule3.py (trader, decorations, Jan 2, review fixes).
  - vil1.py to vil6.py (village phases, placement facts, tap targets), v35check.py (Arena on real villages, two phones and a cheater).
  - smoke.py, v15check.py, v16check.py, v22.py, v22b.py, g20.py, g20x.py, eb.py, h19.py, wh18.py, ev.py, sim.js.
- **Plan and brief (in this zip):** ravenmarrow-yule-plan.md and ravenmarrow-yule-brief.md (Yule event, with ledger), ravenmarrow-village-plan.md and ravenmarrow-village-brief.md (Living Village).
- **Working dir used:** /home/claude/rm (sources), dist/ (build), art/ (images), shots/ (test screenshots).

## 7. People
- **Mot:** builder and owner. Uploads every change from his phone and tests on a Galaxy S20 FE.
- **Robbie:** the gift recipient and main player, probably on an iPhone. Likes viking, goth and horror. Her early note: she leveled the village but couldn't tell it did anything. That is the reason for the Living Village.
- **Caleb:** coworker. The iso-village idea was his.
- **Michael:** coworker. A Clash of Clans fan who plays Ravenmarrow, and the recipient of the next game.
- **The warband:** 3 or 4 coworkers on Firebase.

## 8. Re-entry instructions
1. Fetch https://raw.githubusercontent.com/motbuchanan/ravenmarrow/main/index.html and confirm it contains `name="build" content="3.6.3"`. If it is older, tell Mot to upload the 3.6.3 files (index.html, sw.js, ROADMAP.md) before anything else.
2. Unzip this handoff into a working folder. Download the repo's .webp and .png files into art/.
3. Run `python3 build.py`, then `node --check` on every source, then `node basecheck.js` and `node raidsweep.js`. Also `node arenasweep.js`, `node yulecheck.js` and `node huntsweep.js`. Serve dist with `python3 -m http.server 8765 -d dist` and run vil4.py, v35check.py, yule1.py, yule2.py and yule3.py one at a time. All should pass. The rebuilt dist/index.html should match the live file byte for byte.
4. Read the Locked decisions above and ROADMAP.md. Ask Mot what Robbie said about the Yule event before changing anything.
