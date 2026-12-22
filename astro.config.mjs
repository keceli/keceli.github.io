import { defineConfig } from 'astro/config';
import { cpSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('./public/', import.meta.url));
const isPrivate = path => path.endsWith('.local.pdf');
let publicDir = source;

// Astro serves and copies the entire public directory, including Git-ignored files.
// When there are private copies, stage only the distributable files for dev and build.
if (readdirSync(join(source, 'papers')).some(isPrivate)) {
  publicDir = mkdtempSync(join(tmpdir(), 'research-hub-public-'));
  const staging = publicDir;
  process.once('exit', () => rmSync(staging, { recursive: true, force: true }));
  cpSync(source, publicDir, { recursive: true, filter: path => !isPrivate(path) });
}

export default defineConfig({
  site: 'https://keceli.github.io',
  output: 'static',
  publicDir,
});
