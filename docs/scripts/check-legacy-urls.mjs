// Checks the built site:
// 1. Every page URL published by the former Sphinx site (tests/legacy-urls.txt)
//    still exists, either as a page or as a redirect page.
// 2. Every redirect page points to a file that exists.
// 3. Every internal link in every page points to a file that exists.
// Usage: node scripts/check-legacy-urls.mjs [distDir]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, posix, relative } from 'node:path';

// Same default as astro.config.mjs; CI sets DOCS_BASE for forks.
const BASE = `${(process.env.DOCS_BASE ?? '/charites').replace(/\/$/, '')}/`;
const docsDir = new URL('..', import.meta.url).pathname;
const distDir = process.argv[2] ?? join(docsDir, 'dist');
const errors = [];

/** Resolves a URL found in `fromFile` to a file path in distDir, or null if external. */
function resolveInDist(fromFile, url) {
  if (/^[a-z]+:/i.test(url) || url.startsWith('//') || url.startsWith('#')) return null;
  const path = decodeURI(url.split('#')[0].split('?')[0]);
  if (path === '') return null;
  let target;
  if (path.startsWith('/')) {
    if (!path.startsWith(BASE)) return { error: `outside base ${BASE}` };
    target = join(distDir, path.slice(BASE.length));
  } else {
    target = join(dirname(fromFile), path);
  }
  if (target.endsWith('/') || (existsSync(target) && statSync(target).isDirectory())) {
    target = join(target, 'index.html');
  }
  return { target };
}

function htmlFiles(dir) {
  return readdirSync(dir, { recursive: true })
    .filter((name) => name.endsWith('.html'))
    .map((name) => join(dir, name));
}

const legacy = readFileSync(join(docsDir, 'tests/legacy-urls.txt'), 'utf8')
  .split('\n')
  .map((line) => line.trim())
  .filter(Boolean);
for (const path of legacy) {
  if (!existsSync(join(distDir, path))) errors.push(`legacy URL missing: ${path}`);
}

const files = htmlFiles(distDir);
let redirects = 0;
let links = 0;
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const name = relative(distDir, file);
  const refresh = html.match(/<meta http-equiv="refresh" content="\d+;url=([^"]+)"/);
  const urls = refresh
    ? [refresh[1]]
    : [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map((m) => m[1]);
  if (refresh) redirects++;
  for (const url of urls) {
    const resolved = resolveInDist(file, url);
    if (!resolved) continue;
    links++;
    if (resolved.error) errors.push(`${name}: ${url} is ${resolved.error}`);
    else if (!existsSync(resolved.target)) {
      errors.push(`${name}: ${refresh ? 'redirect' : 'link'} to ${url} not found (${posix.normalize(relative(distDir, resolved.target))})`);
    }
  }
}

if (errors.length > 0) {
  console.error(`${errors.length} problem(s) in ${distDir}:`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}
console.log(`OK: ${legacy.length} legacy URLs, ${redirects} redirects, ${links} internal links checked in ${files.length} pages.`);
