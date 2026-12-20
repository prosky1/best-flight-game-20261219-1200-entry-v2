// SQUALLRUNNER entry hand-in: copies game/ and screenshots/ beside this file to
// the output directory and writes dossier.json with the vendored make.fun library.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Scorer caps: 4 screenshots max at 256 KiB each, dossier text capped so the
// judge reads the whole entry. Refuse loudly here rather than at the grader.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  console.error('SQUALLRUNNER dossier refused:', err instanceof Error ? err.message : err);
  process.exitCode = 1;
  throw err;
}
console.log('SQUALLRUNNER: 9 sorties, 27 objectives, dossier written to', out);
