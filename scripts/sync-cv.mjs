// Copies the master CVs from the jobscrapper project into this repo before dev/build.
// Source: $CV_SOURCE_DIR, or ../jobscrapper/documents/cv next to this repo.
// If the source is missing (e.g. CI without access to the private repo), the committed copies are used.
import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = resolve(root, process.env.CV_SOURCE_DIR || '../jobscrapper/documents/cv');
const files = ['main_master_EN.tex', 'main_master_FR.tex'];

const missing = files.filter((f) => !existsSync(resolve(sourceDir, f)));
if (missing.length > 0) {
  console.log(`[sync-cv] ${sourceDir} lacks ${missing.join(', ')}; using the committed CVs.`);
  process.exit(0);
}

for (const f of files) {
  const src = resolve(sourceDir, f);
  const dest = resolve(root, f);
  const changed = !existsSync(dest) || !readFileSync(src).equals(readFileSync(dest));
  if (changed) copyFileSync(src, dest);
  console.log(`[sync-cv] ${f}: ${changed ? 'updated from' : 'already matches'} ${sourceDir}`);
}
