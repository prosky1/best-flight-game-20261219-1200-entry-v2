// Central mutable state for one SQUALLRUNNER session.
import { AIRCRAFT, SORTIES } from './data-sorties.js';

export const W = 1280, H = 720;
export const S = {
  screen: 'menu', // menu | fly | approach | debrief
  sortieIdx: 3, aircraftIdx: 0, ownedRefits: new Set([0, 3, 12]),
  credits: 2400, featsDone: new Set([0, 1, 5, 11]),
  t: 0, shake: 0, msg: '', msgT: 0, radio: '', radioT: 0,
  // flight
  bank: 0, pitch: 0, px: 0, py: 0, speed: 132, alt: 2400, heading: 56,
  throttle: 0.78, fuel: 96, fuelMax: 150, hull: 100, hullMax: 100,
  score: 0, combo: 1, comboBest: 1, timer: 97, gatesDone: 0, gatesTotal: 8,
  gate: null, gateDist: 1, front: null, decision: null, lift: 0,
  pushes: 0, diverts: 0, misses: 0, cleanStreak: 0, landed: null,
  objectives: [true, true, false], paused: false, muted: false,
  approachX: 0, approachY: 0, vs: 0,
};
export const sortie = () => SORTIES[S.sortieIdx];
export const aircraft = () => AIRCRAFT[S.aircraftIdx];

export function resetFlight(idx = S.sortieIdx) {
  const so = SORTIES[idx], ac = aircraft();
  S.sortieIdx = idx; S.screen = 'fly';
  S.bank = -0.42; S.pitch = 0.05; S.px = 0; S.py = 0;
  S.speed = ac.speed; S.alt = 2400; S.heading = 56; S.throttle = 0.78;
  S.fuelMax = ac.fuel + (S.ownedRefits.has(4) ? 60 : S.ownedRefits.has(3) ? 30 : 0);
  S.fuel = Math.round(S.fuelMax * 0.64);
  S.hullMax = ac.hull + (S.ownedRefits.has(1) ? 30 : S.ownedRefits.has(0) ? 15 : 0);
  S.hull = S.hullMax;
  S.score = 0; S.combo = 1; S.comboBest = 1; S.timer = so.time;
  S.gatesDone = 0; S.gatesTotal = so.gates; S.misses = 0; S.cleanStreak = 0;
  S.pushes = 0; S.diverts = 0; S.decision = null; S.front = null; S.landed = null;
  S.objectives = [false, false, false]; S.paused = false;
  spawnGate(true);
}
let seed = 7;
export const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
export function spawnGate(first = false) {
  S.gate = { x: first ? 0.08 : (rnd() - 0.5) * 0.9, y: first ? -0.05 : (rnd() - 0.5) * 0.7 };
  S.gateDist = 1;
}
export function say(text, radio = false) {
  if (radio) { S.radio = text; S.radioT = 6; } else { S.msg = text; S.msgT = 3.2; }
}
