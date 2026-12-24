/**
 * Bundles the page's two scripts into dist/, three.js included, and stamps
 * index.html with a version, so that no browser ever mixes files of two
 * releases.
 *
 *   npm run build             once
 *   npm run build -- --watch  again after every change
 *
 * GitHub Pages serves the repository as it is, so dist/ is committed.
 */

import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const root = new URL('../', import.meta.url);

const options = {
  absWorkingDir: fileURLToPath(root),
  entryPoints: { reef: 'src/main.js', opening: 'src/opening/picture.js' },
  outdir: 'dist',
  bundle: true,
  format: 'esm',
  minify: true,
  target: 'es2022',
};

/** A short hash of everything the page loads. */
async function version(scripts) {
  const hash = createHash('sha256');
  for (const { contents } of scripts) hash.update(contents);
  for (const name of (await readdir(new URL('assets/', root))).sort()) {
    hash.update(await readFile(new URL(`assets/${name}`, root)));
  }
  return hash.digest('hex').slice(0, 8);
}

/** The finished files, by path, without writing them. */
export async function build() {
  const { outputFiles } = await esbuild.build({ ...options, write: false });
  const scripts = outputFiles.sort((a, b) => a.path.localeCompare(b.path));
  const stamp = await version(scripts);
  const page = await readFile(new URL('index.html', root), 'utf8');
  return {
    'index.html': page.replace(/\?v=\w+/g, `?v=${stamp}`),
    ...Object.fromEntries(
      scripts.map(({ path, text }) => [`dist/${path.split(/[\\/]/).at(-1)}`, text]),
    ),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--watch')) {
    await (await esbuild.context({ ...options, logLevel: 'info' })).watch();
  } else {
    await mkdir(new URL('dist/', root), { recursive: true });
    for (const [path, text] of Object.entries(await build())) {
      await writeFile(new URL(path, root), text);
      console.log(`${path}  ${(Buffer.byteLength(text) / 1024).toFixed(0)} KB`);
    }
  }
}
