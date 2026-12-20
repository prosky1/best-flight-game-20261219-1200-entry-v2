// Golden-hour coastal world: bright sky, sun glitter on the sea, a green
// headland with a lit runway, harbour town, lighthouse and the squall wall.
import { S, W, H } from './game-state.js';

export function drawWorld(c) {
  const horizon = H * 0.52 - S.py * 26;
  const sky = c.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, '#7ec8e8'); sky.addColorStop(0.45, '#bfe6f2');
  sky.addColorStop(0.78, '#ffe3ae'); sky.addColorStop(1, '#ffb26b');
  c.fillStyle = sky; c.fillRect(0, 0, W, horizon + 2);
  // sun + glow, right of the ring
  const sunX = W * 0.78, sunY = horizon - 92;
  const glow = c.createRadialGradient(sunX, sunY, 8, sunX, sunY, 190);
  glow.addColorStop(0, 'rgba(255,244,200,0.95)'); glow.addColorStop(0.25, 'rgba(255,205,120,0.55)');
  glow.addColorStop(1, 'rgba(255,180,90,0)');
  c.fillStyle = glow; c.fillRect(sunX - 200, sunY - 200, 400, 400);
  c.fillStyle = '#fff6d8'; c.beginPath(); c.arc(sunX, sunY, 34, 0, 7); c.fill();
  // clouds, warm-lit
  c.fillStyle = 'rgba(255,250,240,0.92)';
  for (let i = 0; i < 9; i++) {
    const cx = ((i * 173 + S.t * (4 + i)) % (W + 260)) - 130;
    const cy = 46 + (i % 4) * 44, s = 0.7 + (i % 3) * 0.35;
    cloud(c, cx, cy, s);
  }
  // squall wall on the left when a decision is live (or always looming far)
  drawSquall(c, horizon, S.decision ? 1 : 0.45);
  // sea
  const sea = c.createLinearGradient(0, horizon, 0, H);
  sea.addColorStop(0, '#f7b267'); sea.addColorStop(0.18, '#3d9db8');
  sea.addColorStop(0.55, '#1d7a9e'); sea.addColorStop(1, '#125e82');
  c.fillStyle = sea; c.fillRect(0, horizon, W, H - horizon);
  // sun glitter path
  c.fillStyle = 'rgba(255,220,150,0.5)';
  for (let i = 0; i < 46; i++) {
    const y = horizon + 8 + i * 7.5;
    const wdt = 26 + i * 4.6, x = sunX + Math.sin(i * 2.7 + S.t * 2) * (10 + i * 1.6);
    c.fillRect(x - wdt / 2, y, wdt, 2.4);
  }
  // whitecaps
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.6;
  for (let i = 0; i < 34; i++) {
    const x = (i * 211 + S.t * 22) % W, y = horizon + 26 + (i * 53) % 300;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 4, x + 30, y); c.stroke();
  }
  drawHeadland(c, horizon);
  drawBoats(c, horizon);
}

function cloud(c, x, y, s) {
  c.beginPath();
  c.ellipse(x, y, 74 * s, 20 * s, 0, 0, 7);
  c.ellipse(x - 44 * s, y + 7 * s, 48 * s, 15 * s, 0, 0, 7);
  c.ellipse(x + 48 * s, y + 6 * s, 54 * s, 16 * s, 0, 0, 7);
  c.fill();
  c.fillStyle = 'rgba(255,183,120,0.35)';
  c.beginPath(); c.ellipse(x, y + 13 * s, 70 * s, 10 * s, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,250,240,0.92)';
}

function drawSquall(c, horizon, strength) {
  const x0 = -40, wdt = 330 * strength + 90;
  const g = c.createLinearGradient(x0, 0, x0 + wdt, 0);
  g.addColorStop(0, 'rgba(43,62,88,0.92)'); g.addColorStop(0.75, 'rgba(71,96,122,0.72)');
  g.addColorStop(1, 'rgba(120,150,175,0)');
  c.fillStyle = g; c.fillRect(x0, 0, wdt, horizon + 130);
  // rain streaks
  c.strokeStyle = 'rgba(200,225,245,0.4)'; c.lineWidth = 1.4;
  for (let i = 0; i < 60; i++) {
    const x = ((i * 47 + S.t * 130) % (wdt * 0.92));
    const y = (i * 89 + S.t * 320) % (horizon + 110);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 7, y + 26); c.stroke();
  }
  // dark cloud billows along the top of the wall
  c.fillStyle = 'rgba(52,72,98,0.95)';
  for (let i = 0; i < 6; i++) {
    c.beginPath();
    c.ellipse(30 + i * 58 * strength, 54 + (i % 2) * 30, 86, 34, 0, 0, 7); c.fill();
  }
}

function drawHeadland(c, horizon) {
  // green headland sweeping in from the right with the runway on it
  c.fillStyle = '#4e9a51';
  c.beginPath();
  c.moveTo(W * 0.58, horizon + 6);
  c.quadraticCurveTo(W * 0.8, horizon - 26, W, horizon - 8);
  c.lineTo(W, H * 0.78);
  c.quadraticCurveTo(W * 0.78, H * 0.72, W * 0.66, H * 0.66);
  c.quadraticCurveTo(W * 0.56, H * 0.58, W * 0.58, horizon + 6);
  c.fill();
  c.fillStyle = '#67b45e';
  c.beginPath();
  c.moveTo(W * 0.66, horizon + 2);
  c.quadraticCurveTo(W * 0.85, horizon - 18, W, horizon - 4);
  c.lineTo(W, H * 0.6); c.quadraticCurveTo(W * 0.8, H * 0.56, W * 0.68, H * 0.52);
  c.closePath(); c.fill();
  // sandy beach edge
  c.strokeStyle = '#f2d492'; c.lineWidth = 7;
  c.beginPath(); c.moveTo(W * 0.58, horizon + 8);
  c.quadraticCurveTo(W * 0.56, H * 0.6, W * 0.67, H * 0.67); c.stroke();
  drawRunway(c, horizon);
  // harbour town blocks + lighthouse
  const cols = ['#fff4e0', '#ffd9a8', '#f7b267', '#e8f4ff', '#ffb4a2'];
  for (let i = 0; i < 16; i++) {
    const x = W * 0.845 + (i % 6) * 30, y = horizon + 58 + Math.floor(i / 6) * 26;
    c.fillStyle = cols[i % cols.length]; c.fillRect(x, y, 22, 15 + (i % 3) * 6);
    c.fillStyle = '#b5462f'; c.beginPath();
    c.moveTo(x - 2, y); c.lineTo(x + 11, y - 8); c.lineTo(x + 24, y); c.fill();
  }
  const lx = W * 0.63, ly = horizon - 6;
  for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#e4572e' : '#ffffff'; c.fillRect(lx, ly - 14 - i * 13, 15, 13); }
  c.fillStyle = '#20303c'; c.fillRect(lx - 2, ly - 72, 19, 9);
  c.fillStyle = 'rgba(255,240,170,0.85)';
  c.beginPath(); c.moveTo(lx + 8, ly - 68); c.lineTo(lx - 120, ly - 44); c.lineTo(lx - 120, ly - 84); c.fill();
}

export function drawRunway(c, horizon) {
  // perspective runway strip on the headland, threshold lights lit
  const near = S.screen === 'approach';
  const cx = near ? W * 0.5 - S.approachX * 130 : W * 0.76;
  const topY = near ? horizon + 6 : horizon + 16;
  const botY = near ? H * 0.8 : H * 0.64;
  const topW = near ? 58 : 26, botW = near ? 340 : 120;
  c.fillStyle = '#33414e';
  c.beginPath();
  c.moveTo(cx - topW, topY); c.lineTo(cx + topW, topY);
  c.lineTo(cx + botW, botY); c.lineTo(cx - botW, botY); c.closePath(); c.fill();
  // centreline dashes
  c.fillStyle = '#ffffff';
  for (let i = 0; i < 7; i++) {
    const f = i / 7, y = topY + (botY - topY) * f, wdt = 2 + f * (near ? 13 : 6);
    c.fillRect(cx - wdt / 2, y, wdt, 4 + f * 16);
  }
  // threshold + edge lights
  for (let i = 0; i <= 10; i++) {
    const f = i / 10, y = topY + (botY - topY) * f;
    const half = topW + (botW - topW) * f;
    c.fillStyle = '#ffe66d';
    c.beginPath(); c.arc(cx - half - 4, y, 2.6 + f * 2.6, 0, 7); c.fill();
    c.beginPath(); c.arc(cx + half + 4, y, 2.6 + f * 2.6, 0, 7); c.fill();
  }
  c.fillStyle = '#7bf1a8';
  for (let i = -3; i <= 3; i++) { c.beginPath(); c.arc(cx + i * topW * 0.3, topY - 3, 3.4, 0, 7); c.fill(); }
  // PAPI lights left of threshold
  if (near) {
    const err = S.approachY;
    for (let i = 0; i < 4; i++) {
      c.fillStyle = (i < 2 - Math.round(err * 2)) ? '#ffffff' : '#ff3b30';
      c.fillRect(cx - topW - 150 + i * 17, topY + 30, 13, 9);
    }
    c.fillStyle = '#ffffff'; c.font = 'bold 15px Verdana';
    c.fillText('PAPI', cx - topW - 150, topY + 62);
  }
}

function drawBoats(c, horizon) {
  for (let i = 0; i < 5; i++) {
    const x = 120 + i * 150 + Math.sin(S.t * 0.6 + i) * 6;
    const y = horizon + 120 + (i % 3) * 58;
    c.fillStyle = '#ffffff';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 34); c.lineTo(x + 20, y - 2); c.closePath(); c.fill();
    c.fillStyle = '#e4572e'; c.fillRect(x - 16, y, 38, 6);
    c.strokeStyle = 'rgba(255,255,255,0.6)'; c.beginPath();
    c.moveTo(x - 16, y + 8); c.lineTo(x - 44, y + 14); c.stroke();
  }
}

export function drawGateRing(c) {
  if (S.screen !== 'fly' || !S.gate) return;
  const f = 1 - S.gateDist;
  const gx = W / 2 + S.gate.x * 430 * (0.4 + f * 0.6);
  const gy = H * 0.42 + S.gate.y * 240 * (0.4 + f * 0.6);
  const r = 34 + f * 118;
  const pulse = 1 + Math.sin(S.t * 5) * 0.03;
  c.save();
  c.shadowColor = '#ffb703'; c.shadowBlur = 26;
  c.strokeStyle = '#ffb703'; c.lineWidth = 13;
  c.beginPath(); c.arc(gx, gy, r * pulse, 0, 7); c.stroke();
  c.shadowBlur = 0;
  c.strokeStyle = '#fff3c4'; c.lineWidth = 4;
  c.beginPath(); c.arc(gx, gy, r * pulse - 9, 0, 7); c.stroke();
  // chevrons on the ring
  c.fillStyle = '#ffffff';
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + S.t * 0.4;
    c.save(); c.translate(gx + Math.cos(a) * r, gy + Math.sin(a) * r); c.rotate(a);
    c.fillRect(-3, -9, 6, 18); c.restore();
  }
  c.fillStyle = '#ffffff'; c.font = '900 34px Verdana'; c.textAlign = 'center';
  c.fillText(String(S.gatesDone + 1), gx, gy + 12);
  c.font = 'bold 15px Verdana';
  c.fillText(`GATE ${S.gatesDone + 1}/${S.gatesTotal}`, gx, gy - r - 16);
  c.restore();
}

export function drawLiftColumn(c) {
  if (S.lift <= 0) return;
  const x = W * 0.3, base = H * 0.78;
  c.save(); c.globalAlpha = 0.5 * S.lift;
  const g = c.createLinearGradient(0, base, 0, 130);
  g.addColorStop(0, 'rgba(160,240,255,0)'); g.addColorStop(1, 'rgba(160,240,255,0.75)');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(x - 46, base); c.lineTo(x - 20, 140); c.lineTo(x + 20, 140); c.lineTo(x + 46, base); c.fill();
  c.globalAlpha = 1; c.fillStyle = '#eafcff'; c.font = 'bold 16px Verdana'; c.textAlign = 'center';
  c.fillText('▲ SEA-BREEZE LIFT', x + 30, 246);
  c.restore();
}
