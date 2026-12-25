import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { unzipSync } from 'fflate';
// Isolated M15 preview branch; does not alter the production branch.
const archiveName = 'reef-ai-current-20261225-m15.zip';
const archive = readFileSync(new URL(`./${archiveName}`, import.meta.url));
const files = unzipSync(archive);
for (const [name, data] of Object.entries(files)) {
  const path = resolve(process.cwd(), name);
  if (!path.startsWith(process.cwd() + '/')) throw new Error(`Unsafe archive path: ${name}`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
}
console.log(`Extracted ${Object.keys(files).length} isolated Reef files from ${archiveName}.`);
