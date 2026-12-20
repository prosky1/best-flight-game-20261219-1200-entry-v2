// Arcade flight model: bank turns you, pitch trades speed for altitude,
// throttle burns fuel, gates pay combo, the runway grades your landing.
import { S, aircraft, say, spawnGate, sortie } from './game-state.js';
import { DISPATCHER } from './data-sorties.js';
import { keys } from './input-controls.js';
import { sfx } from './audio-synth.js';

export function updateFlight(dt) {
  const ac = aircraft();
  const rollIn = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  const pitchIn = (keys.up ? 1 : 0) - (keys.down ? 1 : 0);
  S.bank += (rollIn * 0.85 * ac.agility - S.bank) * Math.min(1, dt * 3.2);
  S.pitch += (pitchIn * 0.5 - S.pitch) * Math.min(1, dt * 2.6);
  if (keys.throttleUp) S.throttle = Math.min(1, S.throttle + dt * 0.5);
  if (keys.throttleDown) S.throttle = Math.max(0.25, S.throttle - dt * 0.5);

  const targetSpeed = ac.speed * (0.72 + S.throttle * 0.55) - S.pitch * 38;
  S.speed += (targetSpeed - S.speed) * Math.min(1, dt * 0.8);
  S.vs = S.pitch * 1400 + S.lift * 620 - (S.speed < 95 ? 500 : 0);
  S.alt = Math.max(120, Math.min(5200, S.alt + S.vs * dt / 60));
  S.heading = (S.heading + S.bank * 26 * dt + 360) % 360;
  S.px = Math.max(-1, Math.min(1, S.px + S.bank * dt * 0.85));
  S.py = Math.max(-1, Math.min(1, S.py - S.pitch * dt * 0.9));
  S.px *= 1 - dt * 0.12; S.py *= 1 - dt * 0.12;

  const burn = (0.55 + S.throttle * 1.5) * (S.lift > 0 && S.throttle < 0.6 ? 0.45 : 1);
  S.fuel = Math.max(0, S.fuel - burn * dt);
  if (S.fuel <= 0) { S.throttle = 0.25; }
  S.timer -= dt;
  S.shake = Math.max(0, S.shake - dt * 1.4);

  if (S.screen === 'fly') updateGate(dt);
  if (S.screen === 'approach') updateApproach(dt);
  if (S.timer <= 0 && !S.landed) finishSortie(false, 'OUT OF TIME — the ledger closes without you');
  if (S.hull <= 1 && S.pushes > 0 && !S.landed) { /* hull floor keeps the wager survivable */ }
}

function updateGate(dt) {
  S.gateDist -= dt * (S.speed / 150) * 0.34;
  if (S.gateDist > 0) return;
  const dx = S.px - S.gate.x, dy = S.py - S.gate.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.34) {
    const clean = dist < 0.16;
    S.combo = Math.min(8, S.combo + (clean ? 1 : 0));
    S.comboBest = Math.max(S.comboBest, S.combo);
    const pts = Math.round((clean ? 900 : 550) * S.combo);
    S.score += pts; S.gatesDone++; S.cleanStreak = clean ? S.cleanStreak + 1 : 0;
    say(clean ? `CLEAN GATE +${pts.toLocaleString()} — combo x${S.combo}` : `GATE +${pts.toLocaleString()}`, false);
    say(DISPATCHER.lines.gate, true); sfx.gate(clean);
  } else {
    S.misses++; S.combo = 1; S.cleanStreak = 0;
    say('GATE MISSED — combo reset to x1', false);
    say(DISPATCHER.lines.miss, true); sfx.miss();
  }
  if (S.gatesDone + S.misses >= S.gatesTotal) {
    S.screen = 'approach'; S.approachX = 0.25; S.approachY = 0.3;
    say(DISPATCHER.lines.final, true);
  } else spawnGate();
}

function updateApproach(dt) {
  S.approachX += (S.bank * 0.5 - S.approachX) * dt * 0.7;
  S.approachY += ((-S.pitch * 0.8) - S.approachY) * dt * 0.7;
  S.gateDist = Math.max(0, S.gateDist - dt * 0.08);
  if (keys.land || S.gateDist <= 0) {
    const err = Math.hypot(S.approachX, S.approachY);
    const quality = err < 0.18 ? 'GREASED' : err < 0.4 ? 'FIRM' : 'HARD';
    const bonus = quality === 'GREASED' ? 2400 : quality === 'FIRM' ? 1300 : 400;
    S.score += bonus + Math.round(S.fuel * 12) + Math.round(S.hull * 9);
    finishSortie(true, `${quality} LANDING +${bonus.toLocaleString()}`);
  }
}

export function finishSortie(landed, note) {
  if (S.landed) return;
  S.landed = { ok: landed, note };
  const so = sortie();
  S.objectives = [
    S.gatesDone >= Math.min(so.gates, S.gatesTotal),
    S.comboBest >= 3 || S.pushes > 0,
    landed && S.fuel >= 25,
  ];
  S.credits += Math.round(S.score / 10);
  S.screen = 'debrief';
  say(DISPATCHER.lines.land, true);
  sfx.land();
}
