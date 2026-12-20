// Six lit analog gauges in a row + giant numerals: SPD ALT HDG V/S FUEL HULL.
import { S, W, H } from './game-state.js';
import { roundRect } from './scene-aircraft.js';

const fmtTime = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;
export { fmtTime };

export function drawGaugeRow(c) {
  const gauges = [
    { label: 'SPD kt', value: Math.round(S.speed), frac: S.speed / 200, color: '#ffb703' },
    { label: 'ALT ft', value: Math.round(S.alt).toLocaleString(), frac: S.alt / 5200, color: '#4cc9f0' },
    { label: 'HDG °', value: String(Math.round(S.heading)).padStart(3, '0'), frac: S.heading / 360, color: '#f1fa8c' },
    { label: 'V/S fpm', value: (S.vs >= 0 ? '+' : '') + Math.round(S.vs), frac: 0.5 + S.vs / 3600, color: '#7bf1a8' },
    { label: 'FUEL L', value: Math.round(S.fuel), frac: S.fuel / S.fuelMax, color: S.fuel < 30 ? '#ff3b30' : '#ffd166' },
    { label: 'HULL %', value: Math.round(S.hull), frac: S.hull / S.hullMax, color: S.hull < 35 ? '#ff3b30' : '#06d6a0' },
  ];
  const bw = 118, gap = 10, total = gauges.length * bw + (gauges.length - 1) * gap;
  const x0 = (W - total) / 2, y0 = H - 146;
  // panel backing
  c.fillStyle = 'rgba(8,32,48,0.88)';
  roundRect(c, x0 - 14, y0 - 46, total + 28, 140, 14); c.fill();
  c.strokeStyle = 'rgba(140,220,255,0.5)'; c.lineWidth = 2; c.stroke();
  gauges.forEach((g, i) => {
    const cx = x0 + i * (bw + gap) + bw / 2, cy = y0 + 34, r = 40;
    // giant numeral above the dial
    c.fillStyle = g.color; c.font = '900 30px Verdana'; c.textAlign = 'center';
    c.fillText(String(g.value), cx, y0 - 12);
    c.font = 'bold 13px Verdana'; c.fillStyle = '#bfe6f2';
    c.fillText(g.label, cx, cy + r + 18);
    // dial face
    c.fillStyle = '#0e2c40'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
    c.strokeStyle = '#8cd8ff'; c.lineWidth = 2.4; c.stroke();
    // ticks + lit arc
    for (let t = 0; t <= 10; t++) {
      const a = Math.PI * 0.75 + t / 10 * Math.PI * 1.5;
      c.strokeStyle = t / 10 <= g.frac ? g.color : 'rgba(160,200,220,0.4)';
      c.lineWidth = t % 5 === 0 ? 3.4 : 1.8;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * (r - 9), cy + Math.sin(a) * (r - 9));
      c.lineTo(cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3));
      c.stroke();
    }
    const a = Math.PI * 0.75 + Math.max(0, Math.min(1, g.frac)) * Math.PI * 1.5;
    c.strokeStyle = '#ffffff'; c.lineWidth = 3.6;
    c.beginPath(); c.moveTo(cx, cy);
    c.lineTo(cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12)); c.stroke();
    c.fillStyle = g.color; c.beginPath(); c.arc(cx, cy, 5.5, 0, 7); c.fill();
  });
}

export function drawTopBar(c) {
  // timer + score + combo, big and readable at thumbnail size
  c.fillStyle = 'rgba(8,32,48,0.88)';
  roundRect(c, W / 2 - 300, 14, 600, 66, 14); c.fill();
  c.strokeStyle = 'rgba(140,220,255,0.5)'; c.lineWidth = 2; c.stroke();
  c.textAlign = 'center';
  c.fillStyle = S.timer < 30 ? '#ff6b5e' : '#ffffff';
  c.font = '900 40px Verdana';
  c.fillText(fmtTime(S.timer), W / 2 - 190, 60);
  c.font = 'bold 13px Verdana'; c.fillStyle = '#bfe6f2';
  c.fillText('CLOCK', W / 2 - 190, 30);
  c.fillStyle = '#ffe66d'; c.font = '900 40px Verdana';
  c.fillText(S.score.toLocaleString(), W / 2 + 30, 60);
  c.font = 'bold 13px Verdana'; c.fillStyle = '#bfe6f2';
  c.fillText('SCORE', W / 2 + 30, 30);
  const comboPulse = 1 + Math.max(0, Math.sin(S.t * 6)) * 0.06;
  c.save(); c.translate(W / 2 + 218, 46); c.scale(comboPulse, comboPulse);
  c.fillStyle = S.combo >= 4 ? '#ff8c42' : '#7bf1a8';
  c.font = '900 42px Verdana'; c.fillText(`x${S.combo}`, 0, 14);
  c.restore();
  c.font = 'bold 13px Verdana'; c.fillStyle = '#bfe6f2';
  c.fillText('COMBO', W / 2 + 218, 30);
}
