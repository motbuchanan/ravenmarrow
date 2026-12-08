# Ravenmarrow Living Village Plan v1.0 (Nov 18 2026)

**Goal:** turn the village tab into a block-built isometric village she lays out herself. Buildings visibly grow, villagers live in it, and every raid is fought on the map and saved as a replayable battle report.

**For:** Robbie, plus the warband (including Michael). "They love it" means she opens Village just to look at it, shows off her layout, and watches replays to see whether her towers held.

**Brief:** ravenmarrow-village-brief.md (Nov 18 2026, builder questions answered).

**Approach:** a new renderer ports The Keep's iso technique to a small village grid. A content-free base engine handles the grid, placement, pathfinding, raid sim and replays. Ravenmarrow's buildings, art and names sit on top. Night Raids and Arena defense move from turn-based math to the map sim. Saga and boss fights don't change.

## Files
Sources live in the handoff layout. build.py inlines them into dist/index.html unless marked separate.
- **base.js (new, inlined):** the reusable engine, with no Ravenmarrow names in it: grid, footprints, placement checks, wall joining, pathfinding, seeded RNG, raid sim, recipe and replay. It exports `BASE` for Node tests.
- **village-iso.js (new, separate flat file):** the WebGL2 village renderer. It's loaded only when the Village tab opens. build.py copies it to dist, and sw.js precaches it.
- **engine.js:** building definitions gain footprints, the per-Hall unlock table and sim stats for towers, walls, pits and troops. Turn-based raid math is retired for village defense.
- **art.js:** code-drawn pixel sprites for villagers, raiders and defenders, plus block recipes per building per level.
- **ui.js:** village screen, edit mode, building sheets, Night Raid flow, Arena flow, reports list and replay player, migrate(), CHANGELOG, help RULES for new UI.
- **style.css / shell.html:** village chrome, edit bar, report cards and replay controls.
- **build.py:** VER/DATE bump, add base.js to the inline list, copy village-iso.js to dist.
- **sw.js:** add village-iso.js to CORE.
- **ROADMAP.md:** shipped entries per phase, and the locked decisions updated.
- **Tests (new):** basecheck.js (Node: placement, paths, sim determinism) and vil1.py through vil5.py (Playwright, one per phase).

## Global constraints
- Version runs 3.0 to 3.4, one per phase. Each phase bumps VER/DATE in build.py and sw.js `__VER__`, adds a CHANGELOG entry at the top of ui.js, and uses the real current date. The version shows in Settings only.
- Save stays at `ravenmarrow.save` v:1. New fields: `S.layout` and `S.reports`. migrate() fills them, and old saves keep every level, troop and coffer amount.
- Grid: 28x28 tiles. Footprints: hall 4x4; mead, mine, lookout, forge, altar, barracks, camp and infirmary 3x3; tower and pits 2x2; wall 1x1. A gate gap is required in the starter ring only.
- `S.layout = {v:1, items:[{k, x, y}]}`, where k is a building id, or `wall`, `tower` or `pits`. Each extra tower or pit gets its own item, and all copies share the building's level.
- Hall unlocks (Hall 1 to 5): towers 1/1/2/2/3, pits 1/1/2/2/3, wall pieces 24/36/48/60/72.
- Seeded RNG: `BASE.rng(seed)`, a mulberry32 stream. Nothing in the sim calls Math.random. The sim uses fixed-step ticks (10 per sim second) and integer or rounded math only, so a recipe replays the same on every phone.
- `SIM_VER` constant. A report stores it. If a replay's SIM_VER doesn't match, show "This raid was fought under older rules", keep the summary, and hide Watch.
- Locked rules hold: no image sprites (everything is drawn in code), no money or pay timers, nothing suggestive, FX respect reduced motion and the Weather & Magic setting, and every scene and replay can be skipped.
- Targets: iPhone Safari (WebGL2) and Mot's S20 FE. Hold 50+ fps on the village with all villagers moving. If WebGL2 or a context is missing, fall back to the current ART.villageMap SVG.
- Firebase: no new collections. Each player's layout goes in their own player doc. Arena reports ride in feed entries carrying the writer's uid. Recipes are capped at 6 KB.
- Delivery: a flat zip of changed files only (index.html, sw.js, village-iso.js when changed, ROADMAP.md). Run `node --check` on every source after every edit. Run the existing smoke.py and ev.py each phase. Run break-it before Phase 5 ships.

## Review focus
1. **Robbie's real save.** Her current levels, troops and coffers have to survive migrate() and land in a sensible starter layout. Owner: Phase 1 (migrate test on a seeded 2.2 save).
2. **Panning vs. moving buildings.** Lunch-break thumbs will drag the map. Buildings only move in edit mode, never from a pan. Owner: Phase 3.
3. **iPhone app switching.** A WebGL context gets lost when she switches apps or locks the phone, and the village must come back without a reload. Owner: Phase 1 (simulate `webglcontextlost`).
4. **Stale cache after an update.** The new index.html must not run against an old village-iso.js. The file is loaded as `village-iso.js?v=<VER>` and is in CORE. Owner: Phase 1.
5. **Friends on old versions.** An Arena rival with no saved layout gets an auto-placed starter layout from their levels, and a recipe from a newer SIM_VER doesn't crash an older phone. Owner: Phase 5.

---

### Phase 1: The village in blocks (gate: Mot tries it before Phase 2)

**Delivers:** the Village tab shows an isometric, lit, block-built village with all built buildings in a starter layout. Each level looks clearly different. She can pan and pinch-zoom, and tapping a building opens its existing sheet. Upgrading swaps in the new look. It follows the sun and moon by local time, with the blood moon at night.

**Files:** create base.js and village-iso.js. Change engine.js, art.js, ui.js, style.css, build.py, sw.js and ROADMAP.md.

**Provides:**
- `BASE.grid(w,h)`, `BASE.fits(layout, item, defs)`, `BASE.starterLayout(vil, defs, unlocks)`
- `VIL.mount(el, opts)`, `VIL.update(state)`, `VIL.onTap(fn)`, `VIL.unmount()`
- `ART.blocks(id, level)` returns a list of `[x,y,z,w,d,h,mat]` boxes

Steps:
- [ ] Add a footprint `fp` and a sim block to each BUILDINGS entry, plus the `UNLOCKS` table, in engine.js.
- [ ] `BASE.starterLayout` places the Hall in the center, everything else in two rings, and towers and pits at the corners. Walls form a ring with a south gate, using as many pieces as her old wall level would buy under the unlock table.
- [ ] migrate(): if `S.layout` is missing, set it to `BASE.starterLayout(S.vil, …)`.
- [ ] `ART.blocks(id, level)` gives each building 5 visible steps. Level 1 is sod, wattle and a thatched roof. Level 2 adds torches and a fence. Level 3 adds a stone footing and plank roof. Level 4 adds banners and carved posts. Level 5 adds gold trim and dragon-head gables. Each building keeps its own silhouette: the Hall is a longhouse, the Lookout tall, the Mine has a cave mouth, the Forge an anvil yard, the Altar a standing-stone circle.
- [ ] village-iso.js ports render-iso.js's block faces, corner AO, sun and moon light, fog and lantern pools. It uses an orthographic camera at The Keep's angle, pan and pinch with limits, and tap picking. It redraws only on change or while something animates.
- [ ] ui.js renderVillage(): try VIL. On failure or no WebGL2, fall back to the old SVG. Taps call the existing buildingSheet(id).
- [ ] Handle `webglcontextlost`/`restored` by rebuilding buffers.
- [ ] **Prove it:** basecheck.js (starter layout: no overlaps, everything in bounds, gate open for every Hall level 1 to 5). vil1.py loads a seeded copy of a 2.2 save with mixed levels, checks levels and coffers are unchanged, and checks every building is tappable. It saves screenshots at Hall 1, Hall 3, Hall 5, and Hall 5 at night, sent as file cards. Then a forced context loss and recovery, 0 console errors, smoke.py and ev.py passing, and an fps readout above 50 in a headless phone-size viewport.
- [ ] **Ship:** v3.0, zip of index.html, sw.js, village-iso.js and ROADMAP.md.

### Phase 2: The village lives (gate)

**Delivers:** villagers walk the paths between buildings and work there (a smith hammering at the Forge, miners with carts, scouts on the Lookout, a priest at the Altar, guards walking the wall). Garrison and skirmish troops drill in the War Camp. Upgrading shows scaffolding and blocks rising for about 3 seconds before the new level appears. More villagers appear as the Hall grows.

**Files:** change base.js, village-iso.js, art.js, ui.js and ROADMAP.md.

**Depends on:** `BASE.grid`, `VIL.update`, `ART.blocks`.

**Provides:**
- `BASE.path(grid, from, to)` (A* on tiles, walls block, the gate passes)
- `ART.sprite(kind, frame)`, 8x12 pixel figures with 4 walk frames and 2 work frames
- `VIL.build(id, fromL, toL)` (the construction animation)

Steps:
- [ ] Villager count is 4 + 3 per Hall level, capped at 19. Each villager is tied to a building, loops between home and work, and pauses to do its work animation.
- [ ] Guards walk the wall-top tiles. Troop sprites stand in the camp with counts shown by figure count (at most 12 drawn).
- [ ] Night: villagers carry torches that light the ground, and fewer are out.
- [ ] Reduced motion: villagers stand at their posts and the construction animation is replaced by a crossfade.
- [ ] **Prove it:** basecheck.js (paths found between every building pair in the starter layout, none crossing walls). vil2.py checks the upgrade animation ends with the new level shown, saves a clip as a GIF and a day and night screenshot as file cards, and checks fps stays above 50 with 19 villagers.
- [ ] **Ship:** v3.1.

### Phase 3: Lay it out yourself (gate)

**Delivers:** an Edit button opens edit mode. She drags buildings, towers and pits with a green or red footprint outline, and paints or erases walls by dragging along tiles. Walls join into corners and runs on their own. Extra towers, pits and wall pieces appear in a tray as the Hall unlocks them. Done saves the layout. Cancel puts everything back.

**Files:** change base.js, village-iso.js, ui.js, style.css and ROADMAP.md.

**Depends on:** `BASE.fits`, `BASE.path`.

**Provides:**
- `BASE.wallShape(layout, x, y)` (joins to neighbors)
- `BASE.validLayout(layout, vil, unlocks)` (no overlaps, in bounds, counts within unlocks, Hall reachable from the map edge)
- `S.layout` written only on Done

Steps:
- [ ] Outside edit mode a drag always pans. Inside edit mode, a drag that starts on a building moves it, and a drag on empty ground pans.
- [ ] A building can't be dropped on an invalid spot. It snaps back with a short shake.
- [ ] If the Hall is sealed off by walls, Done is refused with "Raiders need a way in. Leave a gap."
- [ ] Add a help RULE and a Seer coach step the first time she opens Edit.
- [ ] **Prove it:** basecheck.js (validLayout rejects overlaps, out of bounds, over-count, and a sealed Hall; wallShape covers all 16 neighbor cases). vil3.py drags a building to a new spot and reloads (it persists), drags onto an occupied spot (it snaps back), pans outside edit mode (layout unchanged), and sends before and after screenshots as file cards.
- [ ] **Ship:** v3.2.

### Phase 4: Raids on the map and battle reports (gate)

**Delivers:** Night Raids are fought on her layout. The dead come in from the map edge, path to targets, and break walls. Towers fire arrows, pits wound, and her squad and garrison fight from inside. She chooses Fight now (watch it live) or Let it play out (result plus a report). Every raid adds a report card (raiders, damage percent, loot lost, best defender) with Watch at 1x, 2x or 4x and Skip. She keeps the last 10.

**Files:** change base.js, engine.js, village-iso.js, art.js, ui.js, style.css and ROADMAP.md.

**Depends on:** `BASE.path`, `BASE.validLayout`, `S.layout`.

**Provides:**
- `BASE.simRaid(recipe)` returns `{events, result}`. The recipe is `{v, simVer, seed, layout, levels, attackers:[{type, n, lvl}], defenders:{squad:[…], garrison:{…}}}`.
- `BASE.replay(recipe, onTick)`
- `S.reports`, each `{at, kind:'night'|'arena', by, recipe, result}`, newest first, max 10
- `REPORTS.show(i)`

Steps:
- [ ] Sim units have hp, dps, range, speed and a target preference: raiders prefer the nearest building, berserkers prefer defenses, archers outrange spearmen. Walls have hp by level and towers have range by level. Heroes enter as strong defender units built from makeHero stats and gear fx.
- [ ] Damage percent comes from building hp destroyed. The Hall falling is a loss. Loot lost scales with damage percent, replacing the old all-or-nothing coffers wipe. That's a retune Mot agreed to, kept about as painful.
- [ ] Night Raid entry (ui.js around line 1082, runFight with myFort) switches to the sim. The existing Vision triggers (hold/fall) stay on win and loss.
- [ ] Retune nightHorde size with a sim.js sweep so a player at each Hall level, with a sensible layout, wins about 70% of the time.
- [ ] **Prove it:** basecheck.js (the same recipe run twice gives an identical event hash, 200 random recipes, no infinite runs, every raid ends within 90 sim seconds). The sim.js sweep table is saved in the ledger. vil4.py runs a Night Raid, watches it at 4x to the end, and checks the replay result matches the report. It also checks Skip, the 11th report dropping the oldest, and the SIM_VER mismatch message, and sends a mid-replay screenshot plus a GIF as file cards.
- [ ] **Ship:** v3.3.

### Phase 5: Arena on real villages (gate, then break-it)

**Delivers:** in the Arena she picks a rival and a band, and the raid plays out on the rival's actual layout, watchable or skippable. Raids on her by friends show up as red report cards she can watch. Rivals who haven't updated get a starter layout built from their levels.

**Files:** change base.js, ui.js and ROADMAP.md.

**Depends on:** `BASE.simRaid`, `BASE.validLayout`, `S.reports`, `REPORTS.show`.

**Provides:**
- `cleanLayout(L, levels)` (next to cleanLineup: clamps counts to unlocks, drops overlaps, falls back to the starter layout)
- The player doc gains `layout` and `levels`
- A feed entry gains `recipe` (6 KB cap, otherwise result only)

Steps:
- [ ] Publish the layout and levels whenever Done is pressed in edit mode, and on connect.
- [ ] The Arena attack builds the recipe from the attacker's band and the rival's cleaned layout and defense lineup, runs the sim, applies rating +20/-10 as today, and writes a feed entry with the recipe.
- [ ] On refresh, feed entries that target her become reports with kind 'arena', skipping any already present by timestamp and uid.
- [ ] Practice spar fights her own layout with no rating, as today.
- [ ] **Prove it:** v16check.py extended with a mock store: two phones and a cheater (oversized layout, extra towers, a giant recipe). Pass means the cheater's layout is clamped, the giant recipe is dropped to a result-only entry, phone B sees a red report it can watch with a result matching phone A, and a rival with no layout gets a starter layout. Then smoke.py, ev.py and all earlier vil checks, then break-it (the Breaker plus a separate reviewer) with every Break fixed.
- [ ] **Ship:** v3.4. ROADMAP adds a "Base engine" section that names what lives in base.js and what's Ravenmarrow content, for Michael's game.

---

## Ledger
- Plan v1.0 written Nov 18 2026. Approved by Mot Nov 18 2026.
- Phase 1: complete, v3.0, Nov 18 2026. Proof: basecheck.js passed (starter layouts at Hall 1 to 5: no overlaps, on grid, every building present, gate and every door reach the Hall; rng repeatable; wall joins). vil1.py passed: a 2.2-era save keeps every level, troop and coffer amount; all 11 buildings open their sheet from a tap on the iso map; drag pans without opening anything; a forced WebGL context loss recovers; leaving and returning remounts; FX off still draws; 0 console errors. Regression: smoke, ev (11 scenes), v15check, v16check, v22, v22b, g20 all pass. Screenshots: Hall 1 day, Hall 5 day, Hall 5 night, dusk close-up.
- Ruling: wall unlocks raised to 80/92/104/116/128 (plan said 24 to 72) | a ring around the starter village needs 74 pieces | cost if wrong: Phase 3 tray counts change, nothing saved depends on it yet.
- Ruling: one tower and one pit in the layout for now; extra copies from the Hall unlocks arrive with the Phase 3 tray | today's raid math reads one tower level, so extra towers would only be decoration | cost if wrong: none.
- Ruling: BASE.path and BASE.wallShape built in Phase 1 (planned for Phases 2 and 3) | dirt paths and joined palisades needed them | cost if wrong: none, same names.
- Ruling: the village opens zoomed out to fit the whole wall, and the frame is shorter (aspect 1 : 0.86, max 60% of the screen) | at the planned zoom, the Forge and Spike Pits sat off-screen on a phone | cost if wrong: one number in fit().
- Ruling: the fps proof moves to Mot's phone | headless Chrome draws WebGL in software (2 to 10 fps for everyone), so it can't measure phone speed. Measured instead: 95k vertices per frame, and idle animation drops to about 24 fps, slows further on slow phones, and stops when the tab, app or map is out of sight | cost if wrong: if it stutters on her iPhone, cut the forest ring and the shadow map size first.
- Ruling: v15check.py opens building sheets with buildingSheet(id) | the old SVG map elements are gone | cost if wrong: none.
- Fix (between Phases 1 and 2, from Mot's phone test): sideways panning was mirrored. Drags now keep the ground under the finger, pinch and wheel zoom toward the fingers, double-tap on empty ground fits the village. Proof: a drag of (80,0), (0,60) and (60,40) px moves the Hall exactly that far on screen; wheel and pinch zoom leave the point under the fingers within 2 px.
- Phase 2: complete, v3.1, Nov 18 2026. Proof: basecheck.js passed (every building pair has a walk, none crossing a wall, Hall 1 to 5). vil2.py passed: 31 actors at Hall 5 (19 villagers, guards, 12 troops), villagers walking and working, the Mead Hall raise ends at level 4 with the animation cleared, the night crowd thins (22) with torches, FX off stands everyone still, 0 errors. Regression: vil1, v15check, ev passed.
- Ruling: figures are block people, not 8x12 pixel sprites | flat pixel sprites would look pasted on beside lit blocks, and boxes share the renderer and shadows | cost if wrong: swap figure() only.
- Ruling: guards patrol just inside the palisade, not on top | a stake wall has no walkway | cost if wrong: route height only.
- Ruling: with FX off, a raised building swaps in at once instead of crossfading | the block shader has no transparency | cost if wrong: none.
- Phase 3: complete, v3.2, Nov 18 2026. Proof: basecheck.js passed (validLayout catches a sealed gate). vil3.py passed (every check in its header). Regression: vil1, vil2, v15check, ev and smoke all passed.
- Ruling: one-time tip toast instead of a Seer coach step | the Seer coach drives the tutorial's step counter, and a stray step there could knock the tutorial out of order | cost if wrong: swap to Coach.show later.
- Ruling: picking tests each building's real blocks | the bounding box let the tall Hall steal taps and drags from the Mead Hall behind it | cost if wrong: none.
- Ruling: hold-to-explain is off on the map canvas (help mode taps still explain) | in testing, a slow start to a pan popped a card mid-drag | cost if wrong: none.
- Ruling: extra towers and pits only count in raids from Phase 4 | today's raid math reads one level per building | cost if wrong: none, Phase 4 replaces that math.
- Phase 4: complete, v3.3, Nov 18 2026. Proof: raidsweep.js passed (the same recipe gives the same fight hash; 200 random recipes all end inside 90 s). Sweep with the starter layout: Hall 1 100% held, Hall 2 79%, Hall 3 75%, Hall 4 68%, Hall 5 73%; average fight 23 to 69 s at 1x. vil4.py passed (watched at 4x to the end, replay hash matches the report, Let it play out offers Watch, Skip ends a replay, reports capped at 10, an old-rules report hides Watch, villagers return). Regression: basecheck, vil1, vil2, vil3, v15check, v16check, v22, v22b, g20, ev and smoke all passed.
- Ruling: the replay re-runs the recipe and plays it at any speed; Watch it and Let it play out both run the sim first, so the result is decided before a frame plays | one code path, and the result can't change between watching and not watching | cost if wrong: none.
- Ruling: building life scales to the horde's hit power and tower and trap damage to one raider's life | without it, realm 4 raiders flattened a Hall in seconds while realm 0 never dented it | cost if wrong: retune the two factors.
- Ruling: Hall 1 holds 100% | a Hall 1 player has barely any buildings, and raids only start after the first boss, so very few players meet a Hall 1 raid | cost if wrong: raise HORDE_K[0].
- Ruling: three kinds of the dead per raid, in packs of 3 to 5 by Hall level, instead of a 4th foe at Hall 4 | the 4th foe made Hall 4 a cliff (6% held) | cost if wrong: a HORDE_K number.
- Ruling: the camera follows the fighting until a finger touches the map | at the full-village zoom, the raiders were too small to follow | cost if wrong: none.
