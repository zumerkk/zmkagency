import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { siteConfig } from '../src/config/siteConfig.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf-8');
const { phone, phoneDisplay } = siteConfig.contact;

test('the number people read is the number the link dials', () => {
  assert.match(phone, /^\+905\d{9}$/);
  assert.equal(`+9${phoneDisplay.replaceAll(' ', '')}`, phone);
});

// index.html cannot import siteConfig, so its copies are checked here.
test('index.html carries the same phone number', () => {
  const page = read('index.html');
  assert.deepEqual([...new Set(page.match(/\+90\d{10}/g))], [phone]);
  assert.ok(page.includes(`<a href="tel:${phone}">${phoneDisplay}</a>`));
});

test('no component writes a dialling link by hand', () => {
  const sources = readdirSync(new URL('../src', import.meta.url), { recursive: true }).filter((name) => /\.jsx?$/.test(name));
  assert.deepEqual(sources.filter((name) => /tel:\+?\d/.test(read(`src/${name.replaceAll('\\', '/')}`))), []);
});
