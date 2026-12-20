// Tiny WebAudio synth: engine hum, gate chimes, thunder, radio squelch.
import { S } from './game-state.js';
let ctx = null, engine = null;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', vol = 0.12, slide = 0) {
  if (S.muted) return; const c = ac(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), c.currentTime + dur);
  g.gain.setValueAtTime(vol, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
  o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + dur);
}
function noise(dur, vol = 0.2, low = 400) {
  if (S.muted) return; const c = ac(); if (!c) return;
  const buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = low;
  const g = c.createGain(); g.gain.value = vol;
  src.connect(f).connect(g).connect(c.destination); src.start();
}
export const sfx = {
  gate(clean) { tone(clean ? 880 : 660, 0.18, 'triangle', 0.14); setTimeout(() => tone(clean ? 1320 : 990, 0.22, 'triangle', 0.12), 70); },
  miss() { tone(220, 0.3, 'sawtooth', 0.07, -90); },
  alarm() { tone(1175, 0.14, 'square', 0.06); setTimeout(() => tone(1175, 0.14, 'square', 0.06), 180); },
  thunder() { noise(1.1, 0.32, 220); tone(58, 0.9, 'sine', 0.2, -20); },
  divert() { tone(520, 0.25, 'triangle', 0.1, 160); noise(0.4, 0.06, 900); },
  land() { noise(0.35, 0.12, 600); tone(392, 0.4, 'triangle', 0.1); setTimeout(() => tone(587, 0.5, 'triangle', 0.1), 140); },
  click() { tone(740, 0.06, 'triangle', 0.08); },
  engine(throttle) {
    if (S.muted) return; const c = ac(); if (!c) return;
    if (!engine) {
      engine = c.createOscillator(); const g = c.createGain();
      engine.type = 'sawtooth'; g.gain.value = 0.016;
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 320;
      engine.connect(f).connect(g).connect(c.destination); engine.start();
    }
    engine.frequency.value = 62 + throttle * 55;
  },
};
