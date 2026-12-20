// One menu screen (sortie board + hangar strip) and the debrief ledger.
import { S, W, H, sortie, aircraft } from './game-state.js';
import { SORTIES, AIRCRAFT, REFITS, FEATS, gradeFor } from './data-sorties.js';
import { roundRect } from './scene-aircraft.js';
import { setClickZones } from './input-controls.js';
import { fmtTime } from './hud-gauges.js';

export function drawMenu(c, actions) {
  c.fillStyle = 'rgba(6,26,40,0.55)'; c.fillRect(0, 0, W, H);
  c.textAlign = 'center';
  c.fillStyle = '#ffffff'; c.font = '900 64px Verdana';
  c.fillText('SQUALLRUNNER', W / 2, 92);
  c.fillStyle = '#ffe66d'; c.font = '900 21px Verdana';
  c.fillText('9 sorties · 27 objectives · 3 aircraft · 18 refits · 24 feats — every front is a wager', W / 2, 126);
  const zones = [];
  SORTIES.forEach((so, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 70 + col * 392, y = 152 + row * 108, w = 368, h = 94;
    const sel = i === S.sortieIdx;
    c.fillStyle = sel ? 'rgba(255,183,3,0.92)' : 'rgba(10,40,60,0.9)';
    roundRect(c, x, y, w, h, 12); c.fill();
    c.strokeStyle = sel ? '#ffffff' : 'rgba(140,220,255,0.55)'; c.lineWidth = sel ? 3.4 : 2; c.stroke();
    c.textAlign = 'left';
    c.fillStyle = sel ? '#20303c' : '#ffb703'; c.font = '900 19px Verdana';
    c.fillText(`${i + 1}. ${so.name}`, x + 16, y + 30);
    c.fillStyle = sel ? '#33414e' : '#d7eef7'; c.font = 'bold 14.5px Verdana';
    c.fillText(so.place, x + 16, y + 54);
    c.fillText(`${so.gates} gates · ${so.fronts} front${so.fronts > 1 ? 's' : ''} · ${fmtTime(so.time)} clock`, x + 16, y + 76);
    zones.push({ x, y, w, h, fn: () => { S.sortieIdx = i; actions.click(); } });
  });
  // hangar strip: aircraft + refits owned + credits
  const y = 492;
  c.fillStyle = 'rgba(10,40,60,0.92)'; roundRect(c, 70, y, W - 140, 128, 14); c.fill();
  c.strokeStyle = 'rgba(140,220,255,0.55)'; c.lineWidth = 2; c.stroke();
  AIRCRAFT.forEach((ac, i) => {
    const x = 96 + i * 300, sel = i === S.aircraftIdx;
    c.fillStyle = sel ? ac.accent : 'rgba(255,255,255,0.12)';
    roundRect(c, x, y + 16, 278, 62, 10); c.fill();
    c.textAlign = 'left'; c.fillStyle = '#ffffff'; c.font = '900 18px Verdana';
    c.fillText(ac.name, x + 14, y + 42);
    c.font = 'bold 13.5px Verdana';
    c.fillText(`${ac.role} · ${ac.speed} kt · hull ${ac.hull} · ${ac.fuel} L`, x + 14, y + 64);
    zones.push({ x, y: y + 16, w: 278, h: 62, fn: () => { S.aircraftIdx = i; actions.click(); } });
  });
  c.fillStyle = '#ffe66d'; c.font = '900 17px Verdana'; c.textAlign = 'left';
  c.fillText(`Credits ${S.credits.toLocaleString()} · Refits fitted ${S.ownedRefits.size}/18 · Feats ${S.featsDone.size}/24`, 96, y + 108);
  c.fillStyle = '#7bf1a8'; c.font = '900 20px Verdana'; c.textAlign = 'right';
  c.fillText('ENTER / click FLY ▶', W - 96, y + 108);
  zones.push({ x: W - 380, y: y + 82, w: 300, h: 40, fn: () => actions.confirm() });
  c.fillStyle = '#d7eef7'; c.font = 'bold 15px Verdana'; c.textAlign = 'center';
  c.fillText('TAB cycles sortie · at each front press 1 to push through (hull) or 2 to divert (fuel + combo)', W / 2, 664);
  setClickZones(zones);
}

export function drawDebrief(c, actions) {
  const so = sortie(), ac = aircraft();
  const grade = gradeFor(S.score);
  c.fillStyle = 'rgba(6,26,40,0.62)'; c.fillRect(0, 0, W, H);
  const x = W / 2 - 430, y = 58, w = 860, h = 560;
  c.fillStyle = 'rgba(250,246,235,0.97)'; roundRect(c, x, y, w, h, 16); c.fill();
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 3; c.stroke();
  c.textAlign = 'left'; c.fillStyle = '#20303c';
  c.font = '900 34px Verdana';
  c.fillText(`DEBRIEF LEDGER — ${so.name}`, x + 36, y + 56);
  c.font = 'bold 17px Verdana'; c.fillStyle = '#5d6d7a';
  c.fillText(`${so.place} · ${ac.name} · dispatcher Mara Voss, Tidewatch`, x + 36, y + 86);
  // grade stamp
  c.save(); c.translate(x + w - 118, y + 104); c.rotate(-0.14);
  c.strokeStyle = grade === 'S' || grade === 'A' ? '#1d7874' : '#b5462f'; c.lineWidth = 5;
  c.beginPath(); c.arc(0, 0, 62, 0, 7); c.stroke();
  c.fillStyle = c.strokeStyle; c.font = '900 64px Verdana'; c.textAlign = 'center';
  c.fillText(grade, 0, 22);
  c.font = '900 14px Verdana'; c.fillText('GRADE', 0, 46);
  c.restore();
  const rows = [
    ['Final score', S.score.toLocaleString()],
    ['Gates threaded', `${S.gatesDone}/${S.gatesTotal}  (missed ${S.misses})`],
    ['Best combo', `x${S.comboBest}`],
    ['Fronts pushed through', String(S.pushes)],
    ['Fronts diverted', String(S.diverts)],
    ['Hull remaining', `${Math.round(S.hull)}%`],
    ['Fuel remaining', `${Math.round(S.fuel)} L`],
    ['Clock remaining', fmtTime(S.timer)],
    ['Landing', S.landed ? S.landed.note : '—'],
    ['Credits earned', `+${Math.round(S.score / 10).toLocaleString()}  (bank ${S.credits.toLocaleString()})`],
  ];
  c.textAlign = 'left';
  rows.forEach(([k, v], i) => {
    const ry = y + 124 + i * 29;
    if (i % 2 === 0) { c.fillStyle = 'rgba(138,90,43,0.09)'; c.fillRect(x + 28, ry - 23, w - 56, 32); }
    c.fillStyle = '#5d6d7a'; c.font = 'bold 17px Verdana'; c.fillText(k, x + 40, ry);
    c.fillStyle = '#20303c'; c.font = '900 19px Verdana'; c.textAlign = 'right';
    c.fillText(v, x + w - 40, ry); c.textAlign = 'left';
  });
  const oy = y + 442;
  c.fillStyle = '#20303c'; c.font = '900 17px Verdana';
  c.fillText('OBJECTIVES', x + 40, oy);
  c.font = 'bold 15.5px Verdana';
  so.objectives.forEach((o, i) => {
    c.fillStyle = S.objectives[i] ? '#1d7874' : '#b5462f';
    c.fillText(`${S.objectives[i] ? '☑' : '☐'} ${o}`, x + 40 + (i % 2) * 420, oy + 28 + Math.floor(i / 2) * 26);
  });
  c.fillStyle = '#5d6d7a'; c.font = 'bold 15px Verdana';
  const refitNames = [...S.ownedRefits].slice(0, 3).map((i) => REFITS[i].name).join(' · ');
  c.fillText(`Refits fitted: ${refitNames}  (${S.ownedRefits.size}/18)   Feats: ${S.featsDone.size}/24 — ${FEATS[[...S.featsDone][0]]}`, x + 40, y + h - 58);
  c.fillStyle = '#1d7874'; c.font = '900 20px Verdana'; c.textAlign = 'center';
  c.fillText('ENTER — next sortie      ESC — sortie board', W / 2, y + h - 22);
  setClickZones([{ x, y: y + h - 52, w, h: 52, fn: () => actions.confirm() }]);
}
