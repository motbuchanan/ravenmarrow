# Ravenmarrow Yule Plan v1.0 (Dec 8 2026)

**Goal:** a dark Norse Yule event in Ravenmarrow: twelve hunt fights, Wild Hunt raids on her village, and a Yule trader for gear and decorations. Open until Jan 1 2027.

**For:** Robbie, solo, in short bursts during finals. "She loves it" means she checks what the Hunt did to her village, runs the hunts to the Yule Cat, and decorates her layout.

**Brief:** ravenmarrow-yule-brief.md (approved Dec 8 2026, plus the Jan 1 end date).

**Approach:** a Yule card on the Saga tab opens a Yule screen. Hunts reuse the turn-based Battle with a Yule pseudo-realm for sky and colors. Hunt raids reuse raidRecipe and simRaid with three new raider shapes that use only the existing shape knobs. The trader sells fixed, chosen items for Embers.

## Files
- **engine.js:** YULE data (sky, three legs, foes, bosses), TRICKS and RAID_SHAPE entries for troll, rider and cat, yuleEncounter(), YULE_GEAR, DECOR.
- **art.js:** foeArt cases and raider() cases for troll, rider and cat. Decoration blocks. New MATS 34 to 37 (snow, ice glow, straw, evergreen).
- **ui.js:** the Yule card, yuleScreen(), CTX.type 'yule' win/lose flow, huntRecipe() and settleHunt(), the trader sheet, decoration placing in Edit layout, snow in villageScene(), the Settings switch, migrate() for S.yule, CHANGELOG, help RULES.
- **style.css:** Yule card, Yule screen, trader rows.
- **build.py, sw.js:** VER/DATE bump each phase.
- **village-iso.js:** untouched unless a phase proves it must change. If it changes, it ships and its `?v=` must match CORE.
- **Tests (new):** yulecheck.js (Node), yule1.py, yule2.py, yule3.py (Playwright).

## Global constraints
- Versions are 3.6 (Phase 1), 3.6.1 (Phase 2) and 3.6.2 (Phase 3), each with a CHANGELOG entry and the real date.
- Save stays `ravenmarrow.save` v:1.
  - New field: `S.yule = {embers:0, won:0, best:[], hunts:0, raids:0, bought:{}, decor:{}}`. `won` counts hunts cleared, 0 to 12.
  - New setting: `S.set.snow = true`.
- The window check is `yuleOpen()`, which is true while `new Date() < new Date(2027, 0, 1)` (local time). It's used in the UI only, never in base.js or simRaid.
- No Math.random, Date or trig inside simRaid. SIM_VER stays 1. Old reports keep their Watch button.
- No new image files. Everything is code-drawn.
- Delivery is a flat zip of changed files: index.html and sw.js every phase, plus ROADMAP.md. Never commit or push.
- No em dashes in visible text. Test widths: 320 px and 390 px.

## Review focus
1. **Her 3.5 save:** loads with all gear, layout and coffers intact, and S.yule is filled in. Owned by Phase 1.
2. **Stale cache after the update:** the SW cache name changes every phase, and the update badge reloads onto the new build. Owned by Phase 1, rechecked every phase.
3. **Arena for friends still on 3.5:** decorations must never reach the published layout or a sent recipe. Owned by Phase 3.
4. **After Jan 1:** the card, hunts, Hunt raids and trader are gone. Gear and decorations stay and still work, and nothing throws. Owned by Phase 3 (clock faked in the test).
5. **Lunch-burst play:** quitting mid-fight costs nothing, Embers land only on a result, and every Yule sheet fits a 320 px phone. Owned by Phases 1 and 3.

### Phase 1: Yule Hunts (3.6)  (gate: Mot tries it)
**Delivers:** a Yule card on the Saga tab and a Yule screen with twelve hunts in three legs (the Yule Lads to Grýla, the Wild Hunt to the Hunt-Lord, the long dark to the Yule Cat). Winning pays Embers.

**Provides:**
- `RM.YULE`, `RM.yuleEncounter(leg, s, r)`, `yuleOpen()`, `S.yule.embers`, `S.yule.won`.
- Foe shapes `troll`, `rider` and `cat` in foeArt, TRICKS and FSTYLE.

**Steps:**
- [ ] **RM.YULE:** `{name:'The Long Night', sky, moon:'#cfe8ff', eye:'#7fe0ff', legs:[{name, foes:[3 defs], boss}, x3]}` in engine.js.
  - Leg 1: Yule Lads, foes troll / troll / bird. Boss Grýla (troll).
  - Leg 2: Wild Hunt, foes rider / beast / wraith. Boss the Hunt-Lord (rider).
  - Leg 3: the long dark, foes cat / wraith / troll. Boss the Yule Cat (cat).
- [ ] **TRICKS:**
  - troll `{n:'Boulder', d:'smashes everyone', aoe:.5}`
  - rider `{n:'Ride Down', d:'tramples', k:'dot', v:.06, t:3, mult:1.15}`
  - cat `{n:'Pounce', d:'blinds', k:'blind', mult:1.1}`
  - Matching FSTYLE: troll 'claw', rider 'bite', cat 'bite'. Restyle later if a style reads wrong.
- [ ] **yuleEncounter(leg, s, r):** the same shape as encounter() (2 or 3 foes, or a boss plus 1). It uses makeFoe on realm r = max(0, raidRealm()) with a leg bump of mult 1.0, 1.08, 1.16, so the hunts track her progress.
- [ ] **foeArt** cases troll, rider and cat in art.js. They must read at 84 px on a phone.
- [ ] **Yule card** at the top of renderSaga when yuleOpen(), with a snowfall CSS layer. **yuleScreen()** draws three leg paths of four nodes, opening in order, plus an Embers counter.
- [ ] **CTX.type 'yule':** startYule(leg, s) uses runFight with the visuals from RM.YULE (sky, moon and eye routed through one helper, `fightRealm()`, that runFight and the foe renderer use).
- [ ] **Win:** first clear pays 30 + 10 x leg Embers, or 80 for a boss. A replay pays a third. Silver and iron come from loot(r, s). Lose: nothing lost.
- [ ] **migrate():** fills S.yule and S.set.snow. A 3.5 save loads clean.
- [ ] **Prove it:**
  - `node yulecheck.js` passes: 12 encounters build, boss stages have a boss, strength rises by leg, and payouts match the table.
  - yule1.py passes: open the card, win a hunt with a seeded strong save, Embers rise, they persist after reload, and a 3.5 save migrates.
  - Regression: smoke, v15check, vil4 and raidsweep pass. 0 console errors. Screenshots of the card, the screen and the three bosses go to Mot as file cards.
- [ ] **Ship:** 3.6, zip of index.html, sw.js and ROADMAP.md.

### Phase 2: The Wild Hunt rides (3.6.1)  (gate: Mot tries it)
**Delivers:** a "Call the Hunt" button on the Yule screen. The Hunt raids her village on her layout, she can watch it or let it play out, and it saves a report. Snow covers the village, with a Settings switch.

**Depends on:** RM.YULE, shapes from Phase 1.

**Provides:** `huntRecipe()`, `settleHunt()`, report kind `'hunt'`, raider looks `r_troll`, `r_rider`, `r_cat`, and `S.set.snow`.

**Steps:**
- [ ] **RAID_SHAPE entries:**
  - troll `{speed:.7, range:.8, prefer:'any', wallMult:2.6, hpMul:1.4}`
  - rider `{speed:1.7, range:.8, prefer:'def', wallMult:1, hpMul:.9}`
  - cat `{speed:1.4, range:.8, prefer:'any', wallMult:1.2, hpMul:1.1}`
  - These are knob values only, no new sim code.
- [ ] **raider() cases** troll, rider (horse plus rider, spectral) and cat (big black cat, glowing eyes), with walk and work frames.
- [ ] **huntRecipe():** like nightRecipe, but the horde is three Yule foes (one per leg, scaled to S.yule.won) with HUNT_K tuned by sweep to roughly a 60 to 75% hold.
- [ ] **settleHunt(R, out):**
  - Never touches coffers or the night timer.
  - Embers are round(20 + 40 x held share), plus 20 on a win.
  - Garrison losses are settled like Night Raids.
  - The report `{kind:'hunt', by:'The Wild Hunt', ...}` is added to S.reports, and reportsSheet shows "Hunt".
  - No timer: she can call it again right away.
- [ ] **Snow:** when `yuleOpen() && S.set.snow`, villageScene adds snow caps (MATS 34) to roofs and a few ground drifts. These are cosmetic parts with no `key`, so picking and edit ignore them. The Settings switch is "Village snow".
- [ ] **Prove it:**
  - `node huntsweep.js`: repeatable, all fights end in time, and hold rates print per Hall.
  - raidsweep and arenasweep are unchanged.
  - yule2.py: call the Hunt, watch it, the report saves, Watch replays it, coffers are unchanged, Embers rise, and old night reports still show Watch.
  - A GIF of a Hunt raid and a snow screenshot go to Mot as file cards.
- [ ] **Ship:** 3.6.1. Add village-iso.js to the zip only if it changed.

### Phase 3: The Yule trader (3.6.2, final)  (gate: Mot hands it to Robbie)
**Delivers:** a trader on the Yule screen that sells Yule gear and decorations for Embers. Decorations are placed in Edit layout. On Jan 1 the event disappears and her gear and decorations stay.

**Depends on:** S.yule.embers, yuleOpen().

**Provides:** `RM.YULE_GEAR`, `RM.DECOR`, item field `yule`, and layout keys `d_*`.

**Steps:**
- [ ] **RM.YULE_GEAR:** 6 fixed pieces:
  - Weapons: Frost-Bitten Axe, Hunt-Spear.
  - Armor: Yule-Cat Furs, Grýla's Hide.
  - Charms: Ember of the Long Night (regen), Hunt-Horn (rage).
  - Each has fixed affixes and Epic rarity (r:3). Tier is set at purchase to the frontier tier.
  - The `yule` id is kept through migrate(), and itemName() uses the Yule name.
  - Equip Best weights are untouched.
- [ ] **RM.DECOR:** 6 pieces, all bought once:
  - d_log (Yule log fire, 1x1), d_goat (straw Yule goat, 2x2), d_bough (evergreen boughs, 1x1), d_lantern (rune lantern, 1x1), d_wreath (bone-and-candle wreath, 1x1), d_tree (sacred evergreen, 2x2).
  - BDEFS footprints are added. The sim sees them as role 'plot' (hp 0, not solid), so raids are unchanged.
- [ ] **Trader sheet:** rows show name, what it does, a price in Embers, and Buy or Owned. Prices are tuned so a full clear plus a few raids buys about everything.
- [ ] **Edit layout:** owned decorations appear in the palette and are placed and moved like buildings. Local layout cleaning (ensureLayout and LK) accepts `d_*`.
- [ ] **Arena safety:** decorations are stripped from netPublish's layout and from any recipe packed by packRecipe. The test uses the mock store from v35check.
- [ ] **After Jan 1:** the card, hunts, Hunt and trader are hidden. Gear and decorations stay.
- [ ] **Prove it:**
  - yule3.py:
    - Buy one gear piece and one decoration.
    - Equip Best still runs and no warrior gets weaker.
    - Place the decoration, reload, and it's still there.
    - A night raid with decorations gives the same result as without them for the same seed.
    - The published layout has no `d_` keys.
    - With a faked clock of Jan 2, the event is gone, gear and decorations work, and there are 0 console errors.
  - Full regression, one test at a time: vil1 to vil6, v35check, smoke, v15check, v16check, v22, v22b, g20, ev, yule1, yule2.
  - break.py and fitcheck.py, then break-it with a separate reviewer. Every Break and Fix is resolved.
- [ ] **Ship:** 3.6.2, the final zip, the refreshed handoff zip with this plan's ledger, and the ROADMAP proximity line changed to "parked".

## Ledger
- Brief approved Dec 8 2026. Ruling: event ends Jan 1 per Mot (after approval) | it replaces "stays in Events" | cost if wrong: unhide with one date change.
- Ruling: earned gear and placed decorations survive Jan 1 | Mot didn't say they vanish | cost if wrong: hide decorations after Jan 1 in villageScene.
- Phase 1: complete, 3.6, Dec 8 2026, proof: yulecheck.js passed; yulebal.js bosses ~85/75/65% at realms 2 to 4; yule1.py passed (real taps, 30 then 10 Embers, reload keeps them, 3.5 save migrates, 320 px fit, 0 errors); smoke, v15check, vil4 pass; raidsweep, arenasweep, basecheck pass.
- Ruling: leg strength .96/.98/1.03 instead of 1/1.08/1.16 | the first values made the Yule Cat a 5 to 13% wall | cost if wrong: one number per leg.
- Ruling: runFight title for hunts built lazily | an eager lookup broke every non-Yule fight in testing (caught by v15check) | cost if wrong: none.
- Fix: 3.6.1, Dec 8 2026, the Yule Cat's face redrawn after Mot's phone check. Ruling: Phase 2 ships as 3.6.2 and Phase 3 as 3.6.3 | every touch bumps the version | cost if wrong: none.
- Phase 2: complete, 3.6.2, Dec 8 2026, proof: huntsweep.js 80/69/72/65/69% held, repeatable; raidsweep, arenasweep, basecheck, yulecheck pass; yule2.py passed (real tap, 4x watch GIF, replay hash matches, coffers and night clock untouched, Embers paid, reports list it, night reports keep Watch, snow switch, no snow in edit); vil4 and v35check pass.
- Ruling: HUNT_K is per Hall, not one number | a single value gave 6% to 100% held across Halls | cost if wrong: five numbers.
- Ruling: Mot said keep building, so Phase 3 starts without waiting on a phone check of 3.6.2 | his target is done today | cost if wrong: phone feedback lands on 3.6.3 instead.
- Phase 3: complete, 3.6.3, Dec 8 2026, proof: yule3.py passed (trader real taps, gear kept through Equip Best, decorations placed and kept after reload, same-seed raid identical with and without decorations, no decorations in packLayout, edit Done, Jan 2 gone with gear and decor kept, 320 px fit, plus review-fix checks); Breaker 0 crashes on phone, iPad, storage blocked, landscape; fitcheck 0 problems; separate reviewer: 1 Break and 4 Fixes, all fixed.
- Ruling: the Wild Hunt costs no troops | brief says losing costs nothing but a smaller payout, and Hunts have no timer | cost if wrong: restore the Garrison settle in settleHunt.
- Ruling: Hunt payout left at 20 to 80 Embers per instant raid | reviewer notes the trader can be emptied in about 20 Hunts; Mot's call | cost if wrong: one formula.
