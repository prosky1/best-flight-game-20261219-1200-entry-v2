# SQUALLRUNNER — 9 sorties, 27 objectives, every front is a wager

[![make.fun bounty](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/prosky1/best-flight-game-20261219-1200-entry-v2/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/prosky1/best-flight-game-20261219-1200-entry-v2/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

A golden-hour coastal courier flight game. You fly mail along a squall-beaten
coast for dispatcher **Mara Voss (Tidewatch)**: thread glowing gates to build a
combo multiplier against the clock, ride sea-breeze lift to save fuel, and at
every squall front make the call — **1 PUSH THROUGH** (hull damage, clock
saved, combo kept) or **2 DIVERT WIDE** (fuel burned, clock lost, combo reset).
Fuel and hull are decisions, not decoration. Finish each sortie with a graded
final approach (PAPI lights, runway threshold) and a debrief ledger.

## Content

- 9 sorties, 27 objectives (3 checked per sortie)
- 3 aircraft: Kestrel K-2, Albatross A-9, Dart D-1
- 18 refits across 6 bays, 24 feats, 4 squall fronts, 8 sea-breeze lifts
- Six lit analog gauges (SPD / ALT / HDG / V/S / FUEL / HULL) with giant numerals
- Timer, score and combo always on screen; radio dispatcher with a name

## Play

Open `game/index.html` in a desktop browser, or serve it:

```
node serve.ts        # http://localhost:8080
```

Controls: arrow keys / WASD roll and pitch, E/Q throttle, **1/2** answer the
front (or click the panel), Enter confirm, Tab cycle sortie, P pause, M mute,
Space to land on final approach.

Screenshot states: `?shot=cover`, `?shot=approach`, `?shot=strait`,
`?shot=debrief`.

## Hand-in

`node main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` via the vendored make.fun library.
