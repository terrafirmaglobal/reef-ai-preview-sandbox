import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { unzipSync } from 'fflate';
// Build exact isolated version AH: reef-forward framing with naturally spaced fish schools.
const archiveName = 'reef-ai-current-20261218-ah.zip';
const archive = readFileSync(new URL(`./${archiveName}`, import.meta.url));
const files = unzipSync(archive);
for (const [name, data] of Object.entries(files)) {
  const path = resolve(process.cwd(), name);
  if (!path.startsWith(process.cwd() + '/')) throw new Error(`Unsafe archive path: ${name}`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
}
console.log(`Extracted ${Object.keys(files).length} isolated Reef files from ${archiveName}.`);
