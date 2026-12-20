// The hero aircraft: big, banked, three-quarter rear view, sunlit white and
// orange courier plane with a mail pod, spinning prop disc and nav lights.
import { S, W, H, aircraft } from './game-state.js';

export function drawAircraft(c) {
  const ac = aircraft();
  const cx = W / 2 + S.px * 190;
  const cy = (S.screen === 'approach' ? H * 0.5 : H * 0.6) + S.py * 90 + Math.sin(S.t * 2.1) * 4;
  const scale = S.screen === 'approach' ? 0.92 : 1.12;
  c.save();
  c.translate(cx, cy);
  c.rotate(S.bank * 0.72);
  c.scale(scale, scale);
  // soft shadow ellipse on the sea far below (drawn in plane space, offset)
  c.fillStyle = 'rgba(10,50,70,0.25)';
  c.beginPath(); c.ellipse(26, 168, 190, 22, 0, 0, 7); c.fill();

  // far wing (left, raised by the bank) with orange tip
  wing(c, -1, ac);
  // tailplane + fin
  c.fillStyle = ac.color;
  c.beginPath(); c.moveTo(-16, 58); c.lineTo(-96, 96); c.lineTo(-84, 112); c.lineTo(-8, 82); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(16, 58); c.lineTo(96, 96); c.lineTo(84, 112); c.lineTo(8, 82); c.closePath(); c.fill();
  c.fillStyle = ac.accent;
  c.beginPath(); c.moveTo(-7, 66); c.lineTo(0, -6); c.lineTo(13, 62); c.closePath(); c.fill();
  c.fillStyle = '#ffffff'; c.font = '900 17px Verdana'; c.textAlign = 'center';
  c.fillText('SR', 3, 44);
  // fuselage, tapered, sunlit top
  const body = c.createLinearGradient(-46, 0, 46, 0);
  body.addColorStop(0, '#cfd8dc'); body.addColorStop(0.42, ac.color);
  body.addColorStop(0.75, '#ffffff'); body.addColorStop(1, '#b9c6cc');
  c.fillStyle = body;
  c.beginPath();
  c.moveTo(0, -118);
  c.bezierCurveTo(40, -104, 48, -46, 42, 18);
  c.bezierCurveTo(38, 66, 22, 96, 0, 104);
  c.bezierCurveTo(-22, 96, -38, 66, -42, 18);
  c.bezierCurveTo(-48, -46, -40, -104, 0, -118);
  c.fill();
  // cheatline stripe
  c.strokeStyle = ac.accent; c.lineWidth = 11;
  c.beginPath(); c.moveTo(-40, 6); c.quadraticCurveTo(0, 26, 40, 6); c.stroke();
  // canopy glass with sun glint
  const glass = c.createLinearGradient(-30, -108, 30, -40);
  glass.addColorStop(0, '#bfe9ff'); glass.addColorStop(0.5, '#2e7fb8'); glass.addColorStop(1, '#144a73');
  c.fillStyle = glass;
  c.beginPath(); c.ellipse(0, -72, 27, 38, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.85)';
  c.beginPath(); c.ellipse(-11, -88, 8, 16, -0.5, 0, 7); c.fill();
  // pilot silhouette
  c.fillStyle = '#12303f';
  c.beginPath(); c.arc(2, -66, 10, 0, 7); c.fill();
  c.fillRect(-7, -58, 18, 16);
  // near wing (right) over the fuselage
  wing(c, 1, ac);
  // mail pod under the belly
  c.fillStyle = '#8a5a2b';
  roundRect(c, -30, 74, 60, 34, 7); c.fill();
  c.fillStyle = '#ffffff'; c.font = '900 15px Verdana';
  c.fillText('POST', 0, 97);
  c.strokeStyle = '#5d3c17'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-30, 84); c.lineTo(30, 84); c.stroke();
  // prop disc at the nose (seen edge-on from behind: a bright arc)
  c.strokeStyle = 'rgba(240,248,255,0.75)'; c.lineWidth = 5;
  c.beginPath(); c.ellipse(0, -120, 58, 10, 0, 0, 7); c.stroke();
  c.fillStyle = '#20303c';
  c.beginPath(); c.arc(0, -118, 9, 0, 7); c.fill();
  // exhaust shimmer + nav lights
  c.fillStyle = '#ff3b30'; c.beginPath(); c.arc(-268, -34, 6, 0, 7); c.fill();
  c.fillStyle = '#2ee66b'; c.beginPath(); c.arc(268, -34, 6, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.9)';
  if (Math.sin(S.t * 6) > 0.4) { c.beginPath(); c.arc(0, 102, 5, 0, 7); c.fill(); }
  c.restore();
}

function wing(c, dir, ac) {
  const g = c.createLinearGradient(0, 0, dir * 280, 0);
  g.addColorStop(0, ac.color); g.addColorStop(0.8, '#eef3f1'); g.addColorStop(1, ac.accent);
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(dir * 26, -22);
  c.lineTo(dir * 272, -52);
  c.quadraticCurveTo(dir * 288, -50, dir * 284, -34);
  c.lineTo(dir * 268, -16);
  c.lineTo(dir * 34, 26);
  c.closePath(); c.fill();
  c.strokeStyle = 'rgba(32,48,60,0.35)'; c.lineWidth = 2; c.stroke();
  // aileron line + registration
  c.strokeStyle = 'rgba(32,48,60,0.45)';
  c.beginPath(); c.moveTo(dir * 120, -2); c.lineTo(dir * 262, -24); c.stroke();
  c.save();
  c.translate(dir * 168, -16); c.rotate(dir * -0.06);
  c.fillStyle = '#20303c'; c.font = '900 19px Verdana'; c.textAlign = 'center';
  c.fillText(dir > 0 ? 'SR-9' : 'POST', 0, 6);
  c.restore();
}

export function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
