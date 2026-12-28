import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { siteConfig } from '../src/config/siteConfig.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf-8');
const { phone, phoneDisplay, whatsapp, whatsappDisplay } = siteConfig.contact;

test('the number people read is the number the link dials', () => {
  assert.match(phone, /^\+905\d{9}$/);
  assert.equal(`+9${phoneDisplay.replaceAll(' ', '')}`, phone);
  assert.equal(`https://wa.me/9${whatsappDisplay.replaceAll(' ', '')}`, whatsapp);
});

// index.html cannot import siteConfig, so its copies are checked here.
test('index.html carries the same phone number', () => {
  const page = read('index.html');
  assert.deepEqual([...new Set(page.match(/\+90\d{10}/g))], [phone]);
  assert.ok(page.includes(`<a href="tel:${phone}">${phoneDisplay}</a>`));
});

test('no component writes a dialling or WhatsApp number by hand', () => {
  const sources = readdirSync(new URL('../src', import.meta.url), { recursive: true })
    .map((name) => name.replaceAll('\\', '/'))
    .filter((name) => /\.jsx?$/.test(name) && name !== 'config/siteConfig.js');
  assert.deepEqual(sources.filter((name) => /tel:\+?\d|wa\.me\/\d/.test(read(`src/${name}`))), []);
});
