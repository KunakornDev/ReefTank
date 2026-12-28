/**
 * Makes assets/rock.bin:  node tools/rock/make.mjs
 *
 * Needs Blender's Python module (pip install bpy). The shape comes from
 * src/sim/terrain.js, so run it again after any change there.
 */

import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sandHeight } from '../../src/sim/terrain.js';
import { buildRockGeometry } from './base.mjs';

const work = await mkdtemp(join(tmpdir(), 'rock-'));
const base = join(work, 'base.json');
const out = fileURLToPath(new URL('../../assets/rock.bin', import.meta.url));

const geometry = buildRockGeometry();
const sand = [];
for (let k = 0; k <= 24; k++) {
  for (let i = 0; i <= 28; i++) {
    const x = -2.5 + (i / 28) * 5;
    const z = -2.1 + (k / 24) * 4.2;
    sand.push([x, sandHeight(x, z), z]);
  }
}
await writeFile(
  base,
  JSON.stringify({
    positions: Array.from(geometry.attributes.position.array),
    indices: Array.from(geometry.index.array),
    sand,
    sandColumns: 29,
  }),
);
execFileSync('python3', [fileURLToPath(new URL('detail.py', import.meta.url)), base, out], {
  stdio: 'inherit',
});
await rm(work, { recursive: true });
console.log(`assets/rock.bin  ${((await readFile(out)).length / 1024).toFixed(0)} KB`);
