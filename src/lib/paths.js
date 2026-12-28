import siteConfig from '../config/siteConfig.js';

/**
 * One address form for the whole site: every page URL ends with "/".
 *
 * Each page is published as <route>/index.html. The host only opens that file
 * when the address ends with "/"; without it the request falls through to the
 * catch-all rule and the visitor, WhatsApp and Google receive the homepage.
 * Links, canonical tags, structured data and the sitemap all go through these
 * two helpers so the two forms cannot drift apart again.
 */

/** "/fiyatlar" → "/fiyatlar/". Files, external URLs, query and hash are kept. */
export const withSlash = (to) => {
  if (typeof to !== 'string' || !to.startsWith('/') || to.startsWith('//')) return to;
  const end = to.search(/[?#]/);
  const path = end === -1 ? to : to.slice(0, end);
  const suffix = end === -1 ? '' : to.slice(end);
  const isFile = /\.[a-z0-9]+$/i.test(path);
  return path.endsWith('/') || isFile ? to : `${path}/${suffix}`;
};

/** Absolute address of a page, for canonical tags, structured data and the sitemap. */
export const pageUrl = (path = '/') => `${siteConfig.url}${withSlash(path)}`;
