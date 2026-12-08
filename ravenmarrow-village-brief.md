# Ravenmarrow: Living Village brief

**Date:** Nov 18 2026
**Status:** Builder questions answered Nov 18 2026 (Mot agreed to all four recommendations). Next step is the phased plan.
**Current live version:** Ravenmarrow 2.2 (Nov 17 2026), motbuchanan.github.io/ravenmarrow/

## Intent and why
Robbie's main village complaint was that she leveled it up and couldn't tell it did anything. Caleb's idea is to draw the village with The Keep's isometric block engine. Buildings visibly grow and improve, villagers walk around, and she can see the place come alive.

Mot also wants this to be the base-building engine for his next game: a Clash of Clans style game for Michael. So it gets built once as a reusable engine, with the Ravenmarrow look on top.

## Who it's for
- **Robbie** (main player): probably on iPhone. She plays short bursts at lunch and longer sessions when she has time. She likes viking, goth and horror, and loves Vikingard raids.
- **The warband** (3 or 4 coworkers on Firebase), including **Michael**, a big Clash of Clans fan.
- **Future:** the Clash-style game for Michael reuses the engine with a new theme.

**What "she loves it" looks like:** she opens the village tab just to look at it. She shows people her layout. She watches a raid replay to see whether her towers held.

## What exists now (v2.2)
- SVG village map (ART.villageMap) with 12 buildings at fixed slots, levels 0 to 5. The Jarl's Hall caps every other building. The palisade is a ring of stakes.
- Night Raids every 8 hours, and Arena defense (friends raid your saved lineup through Firebase). Both are resolved by the turn-based battle engine: squad + garrison band + fort effects (tower arrows each round, wall damage cut, pits opening damage, lookout speed). Building position plays no part.
- Firebase is live (project ravenmarrow-99790, anonymous auth). Each player writes only their own docs. Defense lineups are cleaned and clamped by cleanLineup.
- Visions cinematics, ATMO weather (village embers and fireflies), help mode, tap-to-know cards, backup codes.
- Save: localStorage `ravenmarrow.save`, and migrate() fills in new fields.
- The source is engine.js, art.js, ui.js, style.css and shell.html. build.py turns them into one index.html. Mot sent the sources on Nov 18 2026 (ravenmarrow-handoff.zip, v2.2), and live was confirmed at 2.2 the same day. Edit the sources only, never dist.

## Goals
1. **Iso village.** The village tab becomes an isometric block-built village in the style of The Keep: sun and moonlight, shadows, the blood-moon gothic look, fog and embers. The camera pans and pinch-zooms, and taps select buildings.
2. **Buildings that visibly grow.** All 12 buildings are generated from blocks, and every level adds something you can see (size, materials, roof, banners, torches, carvings, gold at 5). Upgrading shows construction happening (scaffolding and blocks going up) before the new level appears.
3. **Villagers.** Small sprites walk paths between buildings, doing work that matches the building (smith at the forge, miners, scouts, guards on the walls). More villagers appear as the village grows. Troops in the camp are visible.
4. **Free placement.** She places buildings, walls and towers on a grid: drag to place, a green or red footprint outline, and walls that join up automatically. Her layout is her strategy. It saves as grid positions.
5. **Battle reports.** Every raid on her village is saved as a short recipe (her layout, the attackers, a random seed). The result applies right away. A report card shows who raided, the outcome, loot lost and the best defender, with **Watch** (replays the raid on the iso map at 1x, 2x or 4x) and **Skip**. She keeps her last 10 reports.
6. **Reusable engine.** The engine (grid, placement, pathfinding, raid sim, replay, renderer) is kept separate from the Ravenmarrow content (buildings, art, names), so Michael's game can swap the skin.

## Non-goals
- No live, real-time attacks. All attacks are worked out from saved recipes, the same way Clash does it.
- The Clash-style game for Michael, its theme and its city-territory map. That's a separate project after this one.
- No changes to Saga fights, bosses, warriors or gear.
- No Minecraft-style free block building. Players place buildings, not individual blocks.

## Anti-goals (failure even if it works)
- It looks like a generic Clash clone instead of gothic Ravenmarrow.
- It stutters or drains the battery on her iPhone.
- It breaks existing saves, or she loses her current village levels.
- Managing the village becomes a chore for lunch-break play.
- A replay doesn't match its report.

## Constraints and standing rules
- Flat files at the repo root, no subfolders. The update flow is: bump build meta, CHANGELOG, and the sw.js CACHE name.
- Every new file goes in the sw.js offline list.
- migrate() turns the old fixed slots into starting grid positions, and keeps every level, troop and coffer amount.
- Gift-build rules: no real money, no pay timers, nothing suggestive, version shown in Settings only.
- Firebase rules stay the same: each player writes only their own docs, and anything shared gets validated and clamped.
- Must run well on iPhone Safari (WebGL2) and on Mot's Galaxy S20 FE.
- Mot's vibe-code standards, the anti-AI rulebook for any player-facing copy, and break-it before delivery.

## Approaches considered
**Renderer**
- A. Copy The Keep's render-iso.js as is. Rejected: it's built around a 512x512 walkable heightfield and a camera that follows a player, so most of it is dead weight here.
- **B. Port the technique (picked, my recommendation).** Write a new village renderer that reuses The Keep's approach (WebGL2 block faces, corner shading, sun and moon light, fog, warm lantern pools, iso camera) on a small village grid with its own pan and zoom camera.
- C. 2D canvas iso sprites. Cheaper, but loses the lit block look that makes the idea worth doing.

**Battle reports**
- **Recipe replay (picked by Mot):** save layout + attackers + seed, and re-run the same sim to watch. Saves are tiny, it can be sent through Firebase later, and it's how Clash replays work. It requires battle code that comes out the same every time.
- Frame recording. Rejected: saves would be huge and it wouldn't carry over to multiplayer.

## What Mot decided
- Caleb's idea is approved: the iso village with growing buildings and villagers.
- Players place their own buildings and walls. Layout is strategy.
- It's built as the reusable engine the Clash-style game will share.
- Raids are viewable afterward as a battle report she can watch or skip.
- The next game after this is the Clash-style game for Michael.
- **Position decides raids (Nov 18).** Night Raids and Arena defense become a real fight on the map. Raiders walk in, pick targets and break walls. Towers shoot what's in range, and pits hurt whoever steps on them. The squad and garrison defend from inside the village. This replaces the turn-based raid math for village defense. Saga, boss and Warband Boss fights stay turn-based.
- **Building counts (Nov 18).** Keep one of each core building. The Hall level unlocks extra towers, pits and wall pieces, Clash style. Her current wall level becomes a starter ring of wall pieces she can rearrange.
- **Arena (Nov 18).** Attacks run themselves: the attacker picks a band and the sim plays it out. Arena raids on her produce battle reports too. Layouts are shared through Firebase and checked and clamped the same way cleanLineup handles lineups now. Hands-on troop placement waits for Michael's game.
- **Source (Nov 18).** Work from the handoff sources (v2.2), not the live built file.

## Left to the builder
Grid size, block scale, villager count caps, the exact per-level visual steps for each building, camera limits, replay UI layout, and performance budgets.

## My calls (flagged, Mot can override)
- Last 10 reports kept. Replay speeds 1x, 2x and 4x.
- The village renderer is a separate flat file loaded only on the Village tab, so the rest of the game stays fast.
- If WebGL2 is missing, the current SVG map is the fallback.
- It ships in phases, and he tries each one on his phone before the next.
- Raid difficulty gets retuned once layout matters, keeping losses about as painful as they are now (Mot agreed Nov 18).
- The raid sim uses its own seeded random numbers, so replays match. The current Math.random raid math is retired for village defense.
- Villagers and building details are drawn in code (pixel art defined in the source), which keeps the locked rule against image sprites.
- The new renderer ships as its own flat file next to index.html (village-iso.js). build.py copies it into dist and sw.js precaches it.
- Older friends' saves without a layout get an auto-placed starter layout, so Arena still works while people update.
