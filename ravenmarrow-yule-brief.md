# Ravenmarrow: Yule event brief

**Date:** Dec 8 2026
**Status:** Approved by Mot Dec 8 2026 (no date tie, ship today or tomorrow).
**Current live version:** Ravenmarrow 3.5 (Nov 19 2026). The handoff sources rebuild byte for byte to the live index.html, sw.js and village-iso.js (checked Dec 8).
**Target version:** 3.6

## Intent and why
A limited-time dark Norse Yule event for Ravenmarrow. The Wild Hunt rides on Robbie's village, and she rides out to hunt Yule monsters in themed fights. She earns an event currency and spends it on Yule gear for her warriors and Yule decorations for her village.

Why now: it's December, she's enjoying the game, and Vikingard's big seasonal events are the part of that game she loves. When Yule is over, the event stays in an Events section so she can go back for more.

## Who it's for
- **Robbie**, playing solo. She's in finals right now, so she plays in short bursts, but she may binge it once she has time.
- She is the only active player right now, so there are no warband features in this event.

**What "she loves it" looks like:** she opens the game to see what the Hunt did to her village. She shows off her Yule-decorated layout. She clears the hunts through to the Yule Cat and goes back to the trader for the gear she still wants.

## Goals
1. **Yule hunts:** a themed event path of monster fights and bosses, fought in the existing battle system (Auto and Manual).
2. **Wild Hunt raids:** event raids fought on her own village layout in the existing raid sim, with battle reports she can watch.
3. **Yule Embers** (working name): an event currency earned from hunts and Hunt raids.
4. **The Yule trader:** spend Embers on items she chooses: Yule gear (weapons, armor, charms) and Yule village decorations.
5. **Atmosphere:** snow, a cold aurora sky on event screens, and snow on the village during the season.
6. **Ends Jan 1 (Mot, Dec 8):** the hunts, Hunt raids and trader are open until midnight Dec 31 2026 on her phone, then disappear. She keeps everything she earned.

## Non-goals
- No warband or Firebase features. No shared boss, no shared tally.
- No new warriors, no Realm VI, no changes to the regular Saga or regular Night Raids.
- No building proximity bonuses (parked by Mot Nov 19).

## Anti-goals (fails even if it works)
- **Cheery Christmas:** no Santa, candy canes, elves or bright red and green. It's horror-tinged Norse Yule, in the same art language as the rest of the game.
- **Pressure:** no countdown nags, no daily login streaks to keep, no "last chance" pushes, nothing that feels like a paid game. The gift rules still hold: no money, no loot boxes.
- **Breaking the game:** Yule gear must not make the regular Saga trivial or quietly beat everything she already owns.
- **Slow bursts:** nothing in it may need a long session to make progress. Every hunt and raid should fit a lunch break.

## Constraints (standing rules)
- **Art:** code-drawn, like every other foe, figure and building. The images in the game are only the icons, title, intro and the 11 Visions scenes, and the image names never change.
- **Raid sim:** must stay deterministic. No Math.random, Math.sin/cos/exp/pow or Date inside simRaid. If fight rules change, bump SIM_VER.
- **Saves:** the save stays `ravenmarrow.save` v:1. New state goes under `S.yule`, filled in by migrate(), and old saves keep everything.
- **Build and deploy:** edit sources and rebuild, never hand-patch dist. Bump VER/DATE, sw.js `__VER__` and the CHANGELOG together, and use the real date. Ship a flat zip of changed files only.
- **Checks:** before delivery, Node sweeps, Playwright tests (one at a time), break-it with a separate reviewer, and no em dashes in visible text.
- **Version** shows in Settings only. The badge is tappable to check for updates (already built).

## Approaches considered
1. **Its own Yule section with an event currency and trader.** Picked by Mot (Dec 8). The trader gives her a reason to return. Choosing items keeps it clear of loot boxes, and it has a natural home after the season.
2. **Folded into existing screens:** a Yule realm on the Saga map, with drops from fights. Rejected: no event home to return to, and random drops edge toward loot boxes.
3. **Reskin only.** Rejected: no new monsters and nothing to collect.

## What Mot decided (Dec 8 2026)
- **Theme:** dark Norse Yule (the Yule Cat, the Wild Hunt, the Yule Lads).
- **Raids both ways:** the Wild Hunt raids her village, and she rides out on themed hunts.
- **Solo only.** She's the only one playing right now.
- **Rewards:** both gear and village decorations.
- **No calendar gating:** the whole event is open from day one so she can run it straight through.
- **After Yule:** it stays in a special Events section, replayable.
- **No start date.** Hand it to her when it's ready. Target: done today or tomorrow.
- **It disappears on Jan 1** (said after approving; this replaces "stays in an Events section").
- **Approach 1:** own section, event currency, trader.
- She's enjoying 3.5 so far.

## Left to the builder
- Exact fight counts, numbers, prices and Ember payouts, tuned with a sweep.
- Code-drawn art for the new monsters and decorations.
- Copy and names inside the event, following the game's voice.

## My calls (Claude, flagged; Mot can change any)
1. **Where it lives:** a Yule card at the top of the Saga tab opens the event screen. No new tab, so the tab bar stays four wide on a phone. On Jan 1 the card is gone.
2. **Hunt structure: "The Twelve Nights."** Twelve fights in three legs of four, each leg ending in a boss, the same shape as a realm:
   - Leg 1: the Yule Lads, ending in **Grýla**, their troll mother.
   - Leg 2: the riders of the Wild Hunt, ending in **the Hunt-Lord**.
   - Leg 3: the long dark, ending in **the Yule Cat**.

   Nothing is held back by date. Fights open in order as she wins them, the same as the Saga, so she can run all twelve in one sitting.
3. **Difficulty scales to her:** hunt strength follows her furthest cleared realm and squad power, so it's a fair fight whether she's mid-Saga or done.
4. **New monster shapes:** troll (the Lads and Grýla), rider (the Wild Hunt) and cat (the Yule Cat), each code-drawn for battle and as a raider figure on the village map. Their raid behavior uses the existing shape knobs (speed, range, flying, wall damage), so **fight rules don't change and SIM_VER stays.**
5. **Wild Hunt raids:** an event raid she can call from the event screen whenever she likes, with no timer. It's separate from regular Night Raids, which keep their 8-hour clock. A Hunt raid **never takes her coffers.** It pays Embers by how much of the village holds, so losing costs nothing but a smaller payout. Each raid saves a normal battle report.
6. **Embers:** first clears pay well, and replays and repeat raids pay less but never nothing, so "going back for more" keeps working after the season.
7. **Yule gear:** a fixed, named set sold at the trader. She chooses the exact item, nothing is rolled, so it is not a loot box. Its tier follows her progress, and its power is in line with Epic gear of that tier, so it's a good piece but not a must-have. There are no set bonuses, so Equip Best keeps working unchanged. The Equip Best weights stay put.
8. **Decorations:** cosmetic only, placed in Edit layout like buildings:
   - Yule log fire, straw Yule goat, evergreen boughs, rune lanterns, a bone-and-candle wreath and a sacred evergreen.
   - In raids they behave like empty ground (no life, no blocking), so they never change a fight.
   - Snow on roofs and ground shows automatically during the season, with a switch in Settings.
9. **Window:** open from install until Jan 1 2027 (her phone's local date, checked in the UI only, never in the sim). Afterward she keeps her Yule gear, placed decorations and any leftover Embers have no use. Village snow follows the window, with a Settings switch to turn it off.
10. **One release (3.6),** built in phases with a proof check each, so Mot can phone-test a middle build if he wants.
11. **Decorations stay on her phone.** They're stripped from the layout published for Arena, so any warband phone still on 3.5 reads her layout cleanly, and Arena sync doesn't change. Friends raiding her see her real defenses without the decor. She shows off her village by showing her phone.
