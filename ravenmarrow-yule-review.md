# Ravenmarrow 3.6.3 break report / Tested Dec 8 2026 · phone, iPad, storage blocked, landscape

The Breaker run had 0 crashes, 0 console errors, 0 overflow and 0 em dashes on phone, iPad, storage blocked and landscape. Fit check: 0 problems. But its taps never got past the title, intro and How to play screens (see last_steps and the PNGs), so none of the Yule screens were tap-tested. Everything below comes from reading the code and running the Node sweeps.

## Breaks (a real person gets stuck or loses something)
1. Wild Hunt reports push friend raids and night raids out of Battle reports. A Hunt can be called with no timer, and every Hunt adds a report to the same 10-slot list. About ten quick "Let it play out" taps wipe a friend's red raid report before she has watched it. Where: ui.js settleHunt, `S.reports = [rep].concat(...).slice(0, 10)`. Fix: keep only the newest 2 or 3 hunt reports (drop older 'hunt' entries first), or give hunts their own short list.

## Fix (real defect, not blocking)
1. Free silver with a full Armory. With 80 items and 120+ Embers, each tap on a Yule gear button calls addItem, which sells the new item for silver (up to about 1,400 at tier 5) and returns null. The trader then skips the Ember charge, so she can tap forever for silver. Where: ui.js yuleTrader, `[data-buy]` handler (`if (!it){ save(); yuleTrader(); return; }`) with addItem at ui.js:359. Fix: before making the item, check `S.gear.items.length >= ARMORY_CAP`, show "Your Armory is full. Sell something first.", and stop.
2. The Wild Hunt kills Garrison troops. The brief says "losing costs nothing but a smaller payout". The plan says garrison losses settle like Night Raids, and the code does that. With no timer, spamming Hunts drains the Garrison while the result text says only "your coffers are safe". Where: ui.js settleHunt (the `g.n = alive + saved` line). Fix: Mot decides. Either skip the troop losses for hunts, or say "troops can fall" on the Hunt box.
3. Fleeing a Long Night hunt loses Skirmish troops without saying so. afterYule settles the band on every outcome, but the flee toast only counts lost troops when CTX.type is 'saga', and the yule flee path drops bandMsg. Where: ui.js:2009 flee toast and afterYule's final `else` branch. Fix: add `|| CTX.type === 'yule'` to the toast check, or skip settleBand on flee.
4. A decoration can make Done refuse a layout with the wrong message. validLayout's "sealed" check counts decorations as solid. A Yule goat sitting in the only wall gap gets "Raiders need a way in. Leave a gap in the wall", even though raiders walk through decorations. placeDecor can also drop a new piece onto that spot without asking. Where: base.js reachable via editDone. ui.js placeDecor. Fix: in editDone, run validLayout on the items with decorations filtered out (keep the overlap check on the full list), and skip spots on the path set in placeDecor.

## Improve (polish or feel)
1. After midnight on Dec 31, a fight that is still running keeps the event going: the Again, Retry and Next buttons call startYule and yulePrepare with no yuleOpen() check. An open Long Night sheet's nodes still work too, and its Hunt buttons close the sheet with no message. Add a yuleOpen() guard there with the "The Long Night is over." toast.
2. The help rule for `.node` (ui.js:502) reads `RM.REALMS[+el.dataset.r]` and would throw on Long Night nodes, which have data-leg instead. Today the veil blocks both hold-to-learn and the ? button, so it can't be reached. Make the rule `.node[data-r]` so it never can.
3. Hunts pay 20 to 80 Embers per instant tap, so everything in the trader (about 1,090 Embers) can be bought in about 20 taps. That matches "whenever she likes", but it may empty the trader in one sitting.
4. Yule gear is labelled Epic but has one affix, the same as a random Epic of that tier, so the only gain is the chosen affix. Fine, just worth knowing.

## Not a problem (checked and cleared, one line each)
- Window: YULE_END is new Date(2027,0,1), local midnight. After it, the Saga card, yuleScreen, startHunt, the trader and the snow switch are gated, and snowOn() turns the snow off.
- Replaying a 'hunt' report after Jan 1 works: it has no date checks, and r_troll, r_rider and r_cat draw through ART.figure's raider().
- reportsSheet, battleHud and the replay tick text all handle kind 'hunt'. The Arena dedup only looks at 'arena' reports.
- The Hunt never touches coffers (loot and lost are null) or S.night.
- migrate(): a 3.5 save gets S.yule and set.snow. Embers are clamped from 0 to 1e6 and won from 0 to 12. bought and decor are reset if they are garbage. The decor list is filtered to known ids.
- Gear `yule` ids are kept only if they match YULE_GEAR. All six kinds are valid GEAR_KINDS, so migrate won't change them. itemName handles the missing name.
- ensureLayout keeps only owned decorations, puts them after buildings so buildings win any overlap, and drops one that is off the grid.
- In raids, decorations become role 'plot' with hp 0 (not solid, not scored), the same as an unbuilt building.
- packLayout filters through LK and cleanLayout only accepts LK keys, so no decorations reach netPublish, packRecipe or a friend still on 3.5. lineup.vil and gfx carry no new keys.
- Sim: base.js is byte-identical to 3.5 and SIM_VER is still 1. The new RAID_SHAPE entries are knob values only. raidsweep, arenasweep, huntsweep, basecheck and yulecheck all pass, and the fights repeat exactly.
- Battle 'yule': setBG('yule'), realmOf() for foe art and colours, and CTX.r is always a real realm (frontier), so afterFight's REALMS[CTX.r] is safe. Win, lose and flee all route correctly. Next never opens a locked hunt.
- Trader: double taps are blocked by ownsYule and S.yule.decor. Short on Embers gives a toast. Tier is frontier+1, capped at 6. Equip best treats Yule gear like any other item.
- Edit layout: decorations can be moved, the tray offers owned and unplaced ones, layoutMax counts them, placeFacts and a tap show the decoration's own text, and villagePaths and villageActors skip them.
- build.py says 3.6.3 / Dec 8 2026, and dist/index.html matches a fresh build. dist/sw.js cache is ravenmarrow-v3.6.3. CHANGELOG has entries for 3.6 to 3.6.3.
- No em dashes or curly quotes in the sources. localStorage is wrapped in try/catch. Sounds only play after a tap. The snowfall CSS respects reduced motion.
- External hosts: www.gstatic.com (Firebase SDK, only when the warband is on). The w3.org string is the SVG namespace, not a request. The test run contacted none.
