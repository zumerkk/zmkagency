#!/usr/bin/env node
/**
 * Post-build step: gives every address in scripts/routes.mjs its own file.
 *
 * 1. Every address first gets a working file: the app shell for pages, a
 *    forwarding page for old addresses, 404.html for unknown ones. The sitemap
 *    is written here too.
 * 2. A headless browser then opens each page and replaces the shell with the
 *    finished HTML.
 *
 * The order matters. The host answers 404 where there is no file, so a page
 * that cannot be rendered must fall back to the shell, which still works in a
 * browser, instead of disappearing.
 *
 * Usage: node scripts/prerender.mjs (after `vite build`)
 */

import { createServer } from 'http';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { INDEXED, UNLISTED, SHELL_ONLY, REDIRECTS } from './routes.mjs';
import { pageUrl } from '../src/lib/paths.js';

const DIST_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const PORT = 4173;

// Browsers working side by side. Separate browsers, not tabs of one: a tab in
// the background starves react-helmet's commit cycle and keeps a stale <title>.
const BROWSERS = 3;

// The clean SPA shell, read once before anything overwrites dist/index.html.
// Serving a rendered page as the fallback would leak its title and meta tags
// into every page rendered after it.
const SHELL = readFileSync(join(DIST_DIR, 'index.html'), 'utf-8');

// Third parties that must not run during a build: they would count visits that
// never happened, and leave script tags in the saved HTML that load them a
// second time for every real visitor.
const BLOCKED_HOSTS = /(^|\.)(googletagmanager\.com|google-analytics\.com|analytics\.google\.com|doubleclick\.net)$|^(firestore|firebase|firebaseinstallations)\.googleapis\.com$/;

/** "/blog/x/" → dist/blog/x/index.html, "/404.html" → dist/404.html */
function save(address, html) {
    const file = join(DIST_DIR, address.endsWith('/') ? `${address}index.html` : address);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html, 'utf-8');
}

const redirectPage = (target) => `<!doctype html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <title>Sayfa taşındı | ZMK Agency</title>
  <meta http-equiv="refresh" content="0; url=${target}" />
  <link rel="canonical" href="${pageUrl(target)}" />
</head>
<body>
  <p>Bu sayfa taşındı: <a href="${target}">${pageUrl(target)}</a></p>
</body>
</html>
`;

function sitemap() {
    const date = new Date().toISOString().split('T')[0];
    const main = ['/hizmetler/', '/calismalar/', '/iletisim/', '/blog/'];
    const urls = INDEXED.map((route) => `  <url>
    <loc>${pageUrl(route)}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : main.includes(route) ? '0.9' : '0.8'}</priority>
  </url>`);
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}

function publishEveryAddress() {
    for (const route of [...INDEXED, ...UNLISTED, ...SHELL_ONLY, '/404.html']) save(route, SHELL);
    for (const [from, to] of Object.entries(REDIRECTS)) save(from, redirectPage(to));
    save('/sitemap.xml', sitemap());
}

// Simple static file server for the dist directory
function createStaticServer(port) {
    return new Promise((resolve) => {
        const mime = {
            '.html': 'text/html',
            '.js': 'application/javascript',
            '.css': 'text/css',
            '.json': 'application/json',
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.gif': 'image/gif',
            '.svg': 'image/svg+xml',
            '.ico': 'image/x-icon',
            '.webp': 'image/webp',
            '.woff': 'font/woff',
            '.woff2': 'font/woff2',
            '.ttf': 'font/ttf',
        };

        const server = createServer((req, res) => {
            let url = req.url.split('?')[0];
            let filePath = join(DIST_DIR, url);

            // Try to serve real static assets directly (never prerendered .html)
            try {
                if (existsSync(filePath) && !filePath.endsWith('/') && !filePath.endsWith('.html')) {
                    const ext = '.' + filePath.split('.').pop();
                    const contentType = mime[ext] || 'application/octet-stream';
                    const content = readFileSync(filePath);
                    res.writeHead(200, { 'Content-Type': contentType });
                    res.end(content);
                    return;
                }
            } catch { /* fall through */ }

            // For all route requests, serve the clean SPA shell
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(SHELL);
        });

        server.listen(port, () => {
            console.log(`📡 Static server running on http://localhost:${port}`);
            resolve(server);
        });
    });
}

/** Opens one page and returns its finished HTML. */
async function render(browser, route) {
    const page = await browser.newPage();
    try {
        await page.setRequestInterception(true);
        page.on('request', (request) => {
            if (BLOCKED_HOSTS.test(new URL(request.url()).hostname)) request.abort();
            else request.continue();
        });

        await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'networkidle0', timeout: 30000 });

        // Wait extra time for React to render and animations to settle
        await page.waitForSelector('#root', { timeout: 10000 });
        await new Promise(r => setTimeout(r, 2000));

        // Save the page only once react-helmet has written this page's own
        // canonical tag. Until then <head> still belongs to the shell.
        await page.waitForFunction(
            (address) => document.querySelector('link[rel="canonical"]')?.href === address,
            { timeout: 8000 },
            pageUrl(route),
        );

        // Scroll the full page before serialising.
        //
        // Scroll-revealed sections are hidden until an
        // IntersectionObserver fires. Serialising without scrolling
        // would bake `opacity: 0` into the static HTML for everything
        // below the fold. This also forces lazy-loaded images to
        // resolve so their markup is captured.
        await page.evaluate(async () => {
            // The site sets `html { scroll-behavior: smooth }`. Left on,
            // every scrollTo below would start an animation that the next
            // call retargets, so the page would never actually traverse
            // and the reveals would never fire. Force instant scrolling.
            const root = document.documentElement;
            const previous = root.style.scrollBehavior;
            root.style.scrollBehavior = 'auto';

            const step = window.innerHeight * 0.8;
            const height = () => root.scrollHeight;
            for (let y = 0; y < height(); y += step) {
                window.scrollTo(0, y);
                await new Promise((r) => setTimeout(r, 120));
            }
            window.scrollTo(0, 0);
            root.style.scrollBehavior = previous;
        });
        await new Promise((r) => setTimeout(r, 600));

        // Drop the tags the inline Tag Manager loader and Firebase added while
        // rendering; both add them again in the visitor's browser.
        await page.evaluate(() => {
            document.querySelectorAll('script[src*="googletagmanager.com"], script[src*="google-analytics.com"]')
                .forEach((script) => script.remove());
        });

        return await page.content();
    } finally {
        await page.close();
    }
}

async function prerender() {
    publishEveryAddress();

    // Imported here, not at the top: where Chromium is missing this throws, and
    // by now every address already has a working file.
    const { default: puppeteer } = await import('puppeteer');
    const openBrowser = () => puppeteer.launch({
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            // Keep rAF/timers alive in background pages, otherwise
            // react-helmet-async never flushes <title>/<meta>
            '--disable-background-timer-throttling',
            '--disable-backgrounding-occluded-windows',
            '--disable-renderer-backgrounding'
        ]
    });
    const browsers = await Promise.all(Array.from({ length: BROWSERS }, openBrowser));
    const server = await createStaticServer(PORT);

    // Any address the app does not know renders the "not found" page.
    const jobs = [...INDEXED, ...UNLISTED].map((route) => [route, route]);
    jobs.push(['/404/', '/404.html']);

    console.log(`🚀 Pre-rendering ${jobs.length} pages...\n`);

    const failed = [];
    const queue = [...jobs];
    await Promise.all(browsers.map(async (browser) => {
        while (queue.length > 0) {
            const [route, address] = queue.shift();
            try {
                save(address, await render(browser, route));
                console.log(`  ✅ ${address}`);
            } catch (err) {
                failed.push(address);
                console.error(`  ❌ ${address}: ${err.message}`);
            }
        }
        await browser.close();
    }));
    server.close();

    console.log(`\n🏁 ${jobs.length - failed.length}/${jobs.length} pages rendered, ${Object.keys(REDIRECTS).length} redirects, ${INDEXED.length} sitemap entries.`);
    if (failed.length > 0) {
        console.log(`   ❌ Published as the app shell instead: ${failed.join(', ')}`);
    }
}

prerender().catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
});
