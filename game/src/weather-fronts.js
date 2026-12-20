// Squall fronts: the wager. A front forces a timed 1/2 decision with real
// numbers attached — hull and clock if you push, fuel and combo if you divert.
import { S, say, sortie } from './game-state.js';
import { DISPATCHER, FRONTS } from './data-sorties.js';
import { sfx } from './audio-synth.js';

let frontTimer = 18, frontsLeft = 2;
export function armFronts() { frontTimer = 16; frontsLeft = sortie().fronts; }
export function forceFront() { openDecision(); }

function openDecision() {
  const wind = sortie().wind;
  const pushHull = Math.round(14 + wind * 7);
  S.decision = {
    name: FRONTS[(S.pushes + S.diverts) % FRONTS.length],
    window: 8 + (S.ownedRefits.has(13) ? 3 : 0),
    pushHull: S.ownedRefits.has(1) ? Math.round(pushHull * 0.7) : pushHull,
    pushTime: -40, // seconds saved vs diverting (shown as clock swing)
    divertFuel: Math.round(22 * (S.ownedRefits.has(4) ? 0.8 : 1)),
    divertTime: 55,
  };
  say(DISPATCHER.lines.front, true);
  sfx.alarm();
}

export function chooseDecision(which) {
  const d = S.decision; if (!d) return;
  S.decision = null;
  if (which === 1) {
    S.hull = Math.max(1, S.hull - d.pushHull);
    S.timer += 18; S.pushes++; S.shake = 1.2; S.score += 600 * S.combo;
    say(`PUSHED THROUGH — hull −${d.pushHull}%, clock +18 s, combo kept`, false);
    say(DISPATCHER.lines.push, true); sfx.thunder();
  } else {
    S.fuel = Math.max(0, S.fuel - d.divertFuel);
    S.timer -= 24; S.diverts++; S.combo = 1;
    say(`DIVERTED — fuel −${d.divertFuel} L, clock −24 s, combo reset`, false);
    say(DISPATCHER.lines.divert, true); sfx.divert();
  }
}

export function updateWeather(dt) {
  // sea-breeze lift columns drift through; riding one saves fuel
  S.lift = Math.max(0, S.lift - dt * 0.5);
  if (Math.random() < dt * 0.05 && S.screen === 'fly') {
    S.lift = 1; say(DISPATCHER.lines.lift, true);
  }
  if (S.screen !== 'fly' || S.decision) return;
  if (frontsLeft > 0) {
    frontTimer -= dt;
    if (frontTimer <= 0) { frontsLeft--; frontTimer = 34; openDecision(); }
  }
  if (S.decision) { /* handled below */ }
}
export function tickDecision(dt) {
  if (!S.decision) return;
  S.decision.window -= dt;
  if (S.decision.window <= 0) chooseDecision(2); // no call = the front decides: divert
}
