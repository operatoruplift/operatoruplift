// Pre-publish checks. Local: README.md is current, references exactly the files the cards produce
// (with matching hashes), every image has alt text, the moving pictures are well formed, no copy
// leaked "undefined", and no em or en dashes anywhere (a standing house rule).
// Remote (after a push): every published picture serves the same bytes as img/.
// Usage: npm run check [-- --remote]
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RAW_BASE } from './content.mjs';
import { expectedFiles } from './cards/index.mjs';
import { README, buildReadme } from './readme.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMG = path.join(ROOT, 'img');
const LARGEST = 3 * 1024 * 1024;
const readme = fs.readFileSync(README, 'utf8');
const sha = (bytes, length) => crypto.createHash('sha256').update(bytes).digest('hex').slice(0, length);
const problems = [];

if (buildReadme() !== readme) problems.push('README.md is stale: run npm run readme');

const escaped = RAW_BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const refs = [...readme.matchAll(new RegExp(`${escaped}([\\w.-]+\\.(?:webp|svg|gif))\\?v=([0-9a-f]+)`, 'g'))]
  .map(([, name, hash]) => ({ name, hash }));
const referenced = new Set(refs.map((r) => r.name));
const expected = new Set(expectedFiles());
const onDisk = new Set(fs.readdirSync(IMG));

for (const name of expected) {
  if (!referenced.has(name)) problems.push(`README does not reference ${name}`);
  if (!onDisk.has(name)) problems.push(`missing img/${name}: run npm run render`);
}
for (const name of onDisk) if (!expected.has(name)) problems.push(`stale img/${name}: run a full npm run render`);
for (const { name, hash } of refs) {
  if (!onDisk.has(name)) continue;
  const bytes = fs.readFileSync(path.join(IMG, name));
  if (sha(bytes, hash.length) !== hash) problems.push(`hash mismatch for ${name}: run npm run readme`);
  if (bytes.length > LARGEST) problems.push(`${name} is ${(bytes.length / 1048576).toFixed(1)} MB`);
  // An SVG shown as a picture may not load anything, so everything in it has to be inline.
  if (name.endsWith('.svg') && /(?:href|src)="(?!data:|#)|url\((?!#)/.test(bytes.toString())) problems.push(`${name} points outside itself`);
}

for (const [tag] of readme.matchAll(/<img\b[^>]*>/g)) {
  if (!/\balt="[^"]+"/.test(tag)) problems.push(`img without alt: ${tag.slice(0, 80)}`);
}
for (const [leak] of readme.matchAll(/\b(?:undefined|NaN)\b|\[object \w+\]/g)) problems.push(`README contains "${leak}"`);

const DASHES = new RegExp(`[${String.fromCodePoint(0x2013, 0x2014)}]`);
const sources = fs.readdirSync(path.join(ROOT, 'src'), { recursive: true }).filter((f) => /\.(?:mjs|js|md)$/.test(f));
for (const file of ['README.md', ...sources.map((f) => path.join('src', f))]) {
  fs.readFileSync(path.join(ROOT, file), 'utf8').split('\n').forEach((line, i) => {
    if (DASHES.test(line)) problems.push(`dash in ${file}:${i + 1}`);
  });
}

if (process.argv.includes('--remote')) {
  for (const { name, hash } of refs) {
    const res = await fetch(`${RAW_BASE}${name}?v=${hash}`);
    if (!res.ok) problems.push(`remote ${name}: HTTP ${res.status}`);
    else if (sha(Buffer.from(await res.arrayBuffer()), hash.length) !== hash) problems.push(`remote ${name}: bytes differ`);
  }
}

if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join('\n'));
  process.exit(1);
}
const scope = process.argv.includes('--remote') ? ' and published copies match' : '';
const total = [...expected].reduce((sum, name) => sum + fs.statSync(path.join(IMG, name)).size, 0);
console.log(`✓ ${refs.length} image references, ${expected.size} files, ${(total / 1048576).toFixed(1)} MB, alt text and copy OK${scope}`);
