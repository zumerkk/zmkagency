/**
 * Every address the site answers to, in one place.
 *
 * The host has no router. A direct visit, a WhatsApp preview or Google gets
 * the right page only if a file exists for that address, so
 * scripts/prerender.mjs writes one file per entry below and builds the sitemap
 * from INDEXED. Services, local pages and blog posts come from the same data
 * files the pages read: adding a post needs no change here. A new <Route> in
 * App.jsx does — tests/routes.test.js fails until it is listed.
 *
 * All addresses end with "/"; src/lib/paths.js explains why.
 */
import { blogData } from '../src/data/blogData.js';
import { localSeoData } from '../src/data/localSeoData.js';
import { serviceDetails, slugAliases } from '../src/data/serviceDetailData.js';

/** Pages for visitors and search engines. These make up the sitemap. */
export const INDEXED = [
  '/',
  '/hakkimizda/',
  '/hizmetler/',
  '/fiyatlar/',
  '/iletisim/',
  '/calismalar/',
  '/marka/',
  '/dijital/',
  '/yazilim/',
  '/studio/',
  '/zmk-360/',
  '/blog/',
  '/esnaf-paket/',
  '/zmk-spesiyel/',
  '/kirikkale-dijital-cozumler/',
  ...Object.keys(serviceDetails).map((slug) => `/services/${slug}/`),
  ...localSeoData.map(({ slug }) => `/${slug}/`),
  ...blogData.map(({ slug }) => `/blog/${slug}/`),
];

/** Real pages that are marked noindex, so they stay out of the sitemap. */
export const UNLISTED = ['/legal/privacy/', '/legal/terms/', '/thank-you/'];

/** The admin panel: published as the bare app, its content is never saved. */
export const SHELL_ONLY = ['/admin/', '/admin/login/'];

/**
 * Old address → current address, for links that were indexed or printed.
 * Each becomes a small page that forwards at once, because the redirects in
 * App.jsx only run after the whole app has loaded and search engines may never
 * see them.
 */
export const REDIRECTS = {
  '/vision/': '/hakkimizda/',
  '/pricing/': '/fiyatlar/',
  '/contact/': '/iletisim/',
  '/portfolio/': '/calismalar/',
  '/services/': '/hizmetler/',
  '/login/': '/admin/login/',
  ...Object.fromEntries(
    Object.entries(slugAliases).map(([alias, slug]) => [`/services/${alias}/`, `/services/${slug}/`]),
  ),
};
