/** Writes down where the ground and the corals are, for the scene scripts. */

import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as T from '../../src/sim/terrain.js';
import { CORALS, POLYP_MATS } from '../../src/sim/layout.js';
process.chdir(fileURLToPath(new URL('./work/', import.meta.url)));

const nx = 401,
  nz = 337;
const s = new Float32Array(nx * nz);
for (let k = 0; k < nz; k++)
  for (let i = 0; i < nx; i++)
    s[k * nx + i] = T.sandHeight(-2.5 + (5 * i) / (nx - 1), -2.1 + (4.2 * k) / (nz - 1));
fs.writeFileSync('sand.f32', Buffer.from(s.buffer));
const g = T.ROCK_GRID;
fs.writeFileSync('rockgrid.f32', Buffer.from(g.values.buffer));
fs.writeFileSync(
  'layout.json',
  JSON.stringify(
    {
      grid: { cell: g.cell, nx: g.nx, ny: g.ny, nz: g.nz, origin: g.origin },
      anemone: T.ANEMONE_SITE,
      corals: CORALS.map((c) => ({ ...c, y: T.groundHeight(c.x, c.z, c.fromY ?? 4) })),
      mats: POLYP_MATS.map((c) => ({ ...c, y: T.groundHeight(c.x, c.z, c.fromY) })),
    },
    null,
    1,
  ),
);
