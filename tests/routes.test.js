import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { localSeoData } from '../src/data/localSeoData.js';
import { INDEXED, UNLISTED, SHELL_ONLY, REDIRECTS } from '../scripts/routes.mjs';
import { withSlash } from '../src/lib/paths.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf-8');
const pages = new Set([...INDEXED, ...UNLISTED, ...SHELL_ONLY]);
const sources = readdirSync(new URL('../src', import.meta.url), { recursive: true })
  .filter((name) => /\.jsx?$/.test(name))
  .map((name) => `src/${name.replaceAll('\\', '/')}`);

test('every address is listed once and ends with a slash', () => {
  const all = [...INDEXED, ...UNLISTED, ...SHELL_ONLY, ...Object.keys(REDIRECTS)];
  assert.equal(new Set(all).size, all.length);
  assert.deepEqual(all.filter((route) => withSlash(route) !== route), []);
});

// Without a file of its own a route shows the wrong page, or a 404, on a
// direct visit.
test('every route in App.jsx is published', () => {
  const routes = [...read('src/App.jsx').matchAll(/<Route path="(\/[^":*]*)"/g)].map((m) => withSlash(m[1]));
  assert.ok(routes.length > 20);
  assert.deepEqual(routes.filter((route) => !pages.has(route) && !(route in REDIRECTS)), []);
});

test('old addresses forward straight to a page', () => {
  assert.deepEqual(Object.values(REDIRECTS).filter((to) => !pages.has(to)), []);
});

test('internal links in the source point at a published page', () => {
  const broken = ['index.html', ...sources].flatMap((file) => [...read(file).matchAll(/\b(?:to|href|slug)(?:=|: ?)["'](\/[^"'#?]*)/g)]
    .map((match) => match[1])
    .filter((link) => !/\.[a-z0-9]+$/i.test(link) && !pages.has(withSlash(link)))
    .map((link) => `${file}: ${link}`));
  assert.deepEqual(broken, []);

  const related = localSeoData.flatMap((page) => page.relatedLinks ?? []).map((link) => `/${link.slug}/`);
  assert.deepEqual(related.filter((link) => !pages.has(link)), []);
});

// Only Link adds the slash; a plain <a> to a page reloads the site as well.
test('components link to pages with Link, not with <a>', () => {
  const components = sources.filter((file) => file.endsWith('.jsx'));
  assert.deepEqual(components.filter((file) => /<a\b[^>]*\bhref=["'{`]+\/(?!\/)/.test(read(file))), []);
});

// Links in articles are plain HTML, so the Link component cannot add the slash.
test('links inside articles already use the final address', () => {
  const links = [...read('src/data/blogData.js').matchAll(/href="(\/[^"#?]*)/g)].map((match) => match[1]);
  assert.ok(links.length > 0);
  assert.deepEqual(links.filter((link) => !pages.has(link)), []);
});
