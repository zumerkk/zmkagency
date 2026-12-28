import test from 'node:test';
import assert from 'node:assert/strict';
import { withSlash, pageUrl } from '../src/lib/paths.js';

test('page addresses end with a slash', () => {
  assert.equal(withSlash('/fiyatlar'), '/fiyatlar/');
  assert.equal(withSlash('/services/lokal-seo'), '/services/lokal-seo/');
  assert.equal(withSlash('/fiyatlar/'), '/fiyatlar/');
  assert.equal(withSlash('/'), '/');
});

test('query and hash stay behind the slash', () => {
  assert.equal(withSlash('/blog?kategori=seo'), '/blog/?kategori=seo');
  assert.equal(withSlash('/hizmetler#web'), '/hizmetler/#web');
  assert.equal(withSlash('/hizmetler/#web'), '/hizmetler/#web');
});

test('files, external addresses and non-strings are left alone', () => {
  for (const to of ['/og-image.jpg', '/assets/index-1a.js', 'https://wa.me/90', '//cdn.example.com/x', 'tel:+90', '#main', undefined, -1]) {
    assert.equal(withSlash(to), to);
  }
});

test('absolute page addresses use the same form', () => {
  assert.equal(pageUrl(), 'https://zmkagency.com/');
  assert.equal(pageUrl('/iletisim'), 'https://zmkagency.com/iletisim/');
});
