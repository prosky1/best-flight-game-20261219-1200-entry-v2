// Decision panel (the wager), objective checklist, radio dispatcher strip.
import { S, W, H, sortie } from './game-state.js';
import { DISPATCHER } from './data-sorties.js';
import { roundRect } from './scene-aircraft.js';
import { setClickZones } from './input-controls.js';
import { chooseDecision } from './weather-fronts.js';

export function drawChecklist(c) {
  const so = sortie();
  c.fillStyle = 'rgba(8,32,48,0.88)';
  roundRect(c, 16, 14, 356, 150, 14); c.fill();
  c.strokeStyle = 'rgba(140,220,255,0.5)'; c.lineWidth = 2; c.stroke();
  c.textAlign = 'left';
  c.fillStyle = '#ffb703'; c.font = '900 17px Verdana';
  c.fillText(`SORTIE ${S.sortieIdx + 1}/9 · ${so.name.toUpperCase()}`, 32, 42);
  c.fillStyle = '#ffffff'; c.font = 'bold 16px Verdana';
  c.fillText(so.place, 32, 66);
  c.font = '15px Verdana';
  so.objectives.forEach((o, i) => {
    const done = S.objectives[i] || (i === 0 && S.gatesDone > 0);
    c.fillStyle = done ? '#7bf1a8' : '#d7eef7';
    c.fillText(`${done ? '☑' : '☐'} ${o}`, 32, 94 + i * 24);
  });
}

export function drawRadio(c) {
  if (!S.radio && S.screen !== 'fly') return;
  const text = S.radio || `${DISPATCHER.name}, ${DISPATCHER.call}: on frequency.`;
  c.fillStyle = 'rgba(8,32,48,0.9)';
  roundRect(c, 16, 176, 540, 44, 10); c.fill();
  c.strokeStyle = '#ffb703'; c.lineWidth = 2; c.stroke();
  // dispatcher portrait chip
  c.fillStyle = '#e4572e'; c.beginPath(); c.arc(44, 198, 17, 0, 7); c.fill();
  c.fillStyle = '#ffffff'; c.font = '900 15px Verdana'; c.textAlign = 'center';
  c.fillText('MV', 44, 203);
  c.textAlign = 'left'; c.font = 'bold 15.5px Verdana'; c.fillStyle = '#ffffff';
  c.fillText(text, 72, 203, 472);
}

export function drawDecision(c) {
  const d = S.decision;
  if (!d) { setClickZones([]); return; }
  const x = W - 452, y = 96, w = 436, h = 252;
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 22;
  c.fillStyle = 'rgba(10,26,40,0.94)';
  roundRect(c, x, y, w, h, 16); c.fill();
  c.shadowBlur = 0;
  c.strokeStyle = '#ff8c42'; c.lineWidth = 3.4; c.stroke();
  c.textAlign = 'left';
  c.fillStyle = '#ff8c42'; c.font = '900 25px Verdana';
  c.fillText(`⚠ ${d.name} AHEAD`, x + 22, y + 40);
  c.fillStyle = '#ffffff'; c.font = 'bold 16px Verdana';
  c.fillText(`Decide in ${Math.ceil(d.window)} s — no call means divert`, x + 22, y + 66);
  // countdown bar
  c.fillStyle = 'rgba(255,255,255,0.18)'; roundRect(c, x + 22, y + 76, w - 44, 9, 4); c.fill();
  c.fillStyle = d.window < 3 ? '#ff3b30' : '#ffb703';
  roundRect(c, x + 22, y + 76, (w - 44) * Math.max(0, d.window / 11), 9, 4); c.fill();
  // option 1: push
  option(c, x + 18, y + 98, w - 36, 64, '#7a2d12', '#ff8c42',
    '1  PUSH THROUGH', `Hull −${d.pushHull}% · clock +18 s · combo x${S.combo} kept`);
  // option 2: divert
  option(c, x + 18, y + 172, w - 36, 64, '#0d3b4c', '#4cc9f0',
    '2  DIVERT WIDE', `Fuel −${d.divertFuel} L · clock −24 s · combo resets`);
  c.restore();
  setClickZones([
    { x: x + 18, y: y + 98, w: w - 36, h: 64, fn: () => chooseDecision(1) },
    { x: x + 18, y: y + 172, w: w - 36, h: 64, fn: () => chooseDecision(2) },
  ]);
}
function option(c, x, y, w, h, bg, edge, title, sub) {
  c.fillStyle = bg; roundRect(c, x, y, w, h, 12); c.fill();
  c.strokeStyle = edge; c.lineWidth = 2.6; c.stroke();
  c.fillStyle = '#ffffff'; c.font = '900 24px Verdana'; c.textAlign = 'left';
  c.fillText(title, x + 18, y + 30);
  c.font = 'bold 16.5px Verdana'; c.fillStyle = '#ffe9d2';
  c.fillText(sub, x + 18, y + 54);
}

export function drawMessage(c) {
  if (S.msgT <= 0 || !S.msg) return;
  c.save(); c.globalAlpha = Math.min(1, S.msgT);
  c.font = '900 27px Verdana'; c.textAlign = 'center';
  const wdt = c.measureText(S.msg).width + 52;
  c.fillStyle = 'rgba(8,32,48,0.9)';
  roundRect(c, W / 2 - wdt / 2, 92, wdt, 48, 12); c.fill();
  c.strokeStyle = '#7bf1a8'; c.lineWidth = 2.4; c.stroke();
  c.fillStyle = '#ffffff'; c.fillText(S.msg, W / 2, 125);
  c.restore();
}

export function drawControlsHint(c) {
  c.fillStyle = 'rgba(8,32,48,0.75)';
  roundRect(c, W - 470, H - 44, 454, 32, 9); c.fill();
  c.fillStyle = '#d7eef7'; c.font = 'bold 14.5px Verdana'; c.textAlign = 'center';
  c.fillText('←→ roll · ↑↓ pitch · E/Q throttle · 1/2 front call · P pause · M mute', W - 243, H - 23);
}
