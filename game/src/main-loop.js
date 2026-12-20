// SQUALLRUNNER main loop: world, aircraft, HUD, screens, shot presets.
import { S, W, H, resetFlight, say } from './game-state.js';
import { DISPATCHER } from './data-sorties.js';
import { updateFlight } from './flight-physics.js';
import { updateWeather, tickDecision, armFronts, forceFront } from './weather-fronts.js';
import { drawWorld, drawGateRing, drawLiftColumn } from './scene-sky-sea.js';
import { drawAircraft } from './scene-aircraft.js';
import { drawGaugeRow, drawTopBar } from './hud-gauges.js';
import { drawChecklist, drawRadio, drawDecision, drawMessage, drawControlsHint } from './hud-panels.js';
import { drawMenu, drawDebrief } from './screens-menu-debrief.js';
import { initInput } from './input-controls.js';
import { sfx } from './audio-synth.js';

const canvas = document.getElementById('game');
const c = canvas.getContext('2d');

const actions = {
  click: () => sfx.click(),
  confirm() {
    sfx.click();
    if (S.screen === 'menu') { resetFlight(S.sortieIdx); armFronts(); say(DISPATCHER.lines.start, true); }
    else if (S.screen === 'debrief') {
      const next = Math.min(8, S.sortieIdx + 1);
      resetFlight(next); armFronts(); say(DISPATCHER.lines.start, true);
    }
  },
  back() { if (S.screen !== 'menu') { S.screen = 'menu'; S.decision = null; } },
  cycle() { if (S.screen === 'menu') S.sortieIdx = (S.sortieIdx + 1) % 9; },
};
initInput(canvas, actions);

// Deterministic screenshot states (?shot=cover|approach|strait|debrief).
const shot = new URLSearchParams(location.search).get('shot');
function applyShot(name) {
  if (name === 'cover') {
    resetFlight(3); armFronts();
    S.gatesDone = 5; S.score = 8450; S.combo = 3; S.comboBest = 4;
    S.timer = 97; S.fuel = 96; S.hull = 82; S.bank = -0.42; S.speed = 141; S.alt = 2640;
    S.objectives = [true, true, false]; S.gateDist = 0.42; S.gate = { x: 0.08, y: -0.05 };
    forceFront();
  } else if (name === 'approach') {
    resetFlight(0); armFronts();
    S.screen = 'approach'; S.gatesDone = 6; S.score = 11200; S.combo = 4;
    S.timer = 64; S.fuel = 58; S.hull = 88; S.bank = 0.1; S.speed = 104; S.alt = 720;
    S.approachX = 0.06; S.approachY = 0.02; S.gateDist = 0.55;
    S.objectives = [true, true, true];
    say(DISPATCHER.lines.final, true);
    say('FINAL APPROACH — two whites, two reds, runway ahead', false);
  } else if (name === 'strait') {
    resetFlight(6); armFronts();
    S.gatesDone = 6; S.score = 13900; S.combo = 5; S.comboBest = 5;
    S.timer = 121; S.fuel = 74; S.hull = 67; S.bank = 0.46; S.speed = 152; S.alt = 3180;
    S.heading = 118; S.lift = 1; S.gateDist = 0.3; S.gate = { x: -0.22, y: 0.14 };
    S.objectives = [true, false, true];
    say('CLEAN GATE +4,500 — combo x5', false);
    say(DISPATCHER.lines.lift, true);
  } else if (name === 'debrief') {
    resetFlight(3); armFronts();
    S.gatesDone = 8; S.misses = 0; S.score = 14650; S.combo = 4; S.comboBest = 6;
    S.pushes = 1; S.diverts = 1; S.hull = 71; S.fuel = 44; S.timer = 38;
    S.objectives = [true, true, true];
    S.landed = { ok: true, note: 'GREASED LANDING +2,400' };
    S.screen = 'debrief';
  }
}
if (shot) applyShot(shot);
window.__squall = { S, resetFlight, forceFront, applyShot };

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  S.t += dt;
  if (!S.paused && (S.screen === 'fly' || S.screen === 'approach')) {
    if (!shot) { updateFlight(dt); updateWeather(dt); tickDecision(dt); sfx.engine(S.throttle); }
  }
  S.msgT = Math.max(0, S.msgT - dt);
  S.radioT = Math.max(0, S.radioT - dt);
  c.save();
  if (S.shake > 0) c.translate((Math.random() - 0.5) * S.shake * 14, (Math.random() - 0.5) * S.shake * 10);
  drawWorld(c);
  drawLiftColumn(c);
  drawGateRing(c);
  drawAircraft(c);
  c.restore();
  if (S.screen === 'menu') drawMenu(c, actions);
  else if (S.screen === 'debrief') { drawTopBar(c); drawDebrief(c, actions); }
  else {
    drawChecklist(c); drawTopBar(c); drawDecision(c);
    drawRadio(c); drawMessage(c); drawGaugeRow(c); drawControlsHint(c);
    if (S.paused) {
      c.fillStyle = 'rgba(6,26,40,0.6)'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#ffffff'; c.font = '900 48px Verdana'; c.textAlign = 'center';
      c.fillText('PAUSED — P to resume', W / 2, H / 2);
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
