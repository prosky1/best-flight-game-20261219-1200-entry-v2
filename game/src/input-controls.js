// Keyboard + mouse. 1/2 answer the front; arrows/WASD fly; E/Q throttle.
import { S } from './game-state.js';
import { chooseDecision } from './weather-fronts.js';

export const keys = { left:false, right:false, up:false, down:false, throttleUp:false, throttleDown:false, land:false };
export let clickZones = [];
export const setClickZones = (z) => { clickZones = z; };

const MAP = {
  ArrowLeft:'left', KeyA:'left', ArrowRight:'right', KeyD:'right',
  ArrowUp:'up', KeyW:'up', ArrowDown:'down', KeyS:'down',
  KeyE:'throttleUp', KeyQ:'throttleDown', Space:'land',
};
export function initInput(canvas, actions) {
  addEventListener('keydown', (e) => {
    if (MAP[e.code]) { keys[MAP[e.code]] = true; e.preventDefault(); }
    if (e.code === 'Digit1') chooseDecision(1);
    if (e.code === 'Digit2') chooseDecision(2);
    if (e.code === 'KeyP') S.paused = !S.paused;
    if (e.code === 'KeyM') S.muted = !S.muted;
    if (e.code === 'Enter') actions.confirm();
    if (e.code === 'Escape') actions.back();
    if (e.code === 'Tab') { e.preventDefault(); actions.cycle(); }
  });
  addEventListener('keyup', (e) => { if (MAP[e.code]) keys[MAP[e.code]] = false; });
  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) * (canvas.width / r.width);
    const y = (e.clientY - r.top) * (canvas.height / r.height);
    for (const z of clickZones) {
      if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) { z.fn(); return; }
    }
  });
}
