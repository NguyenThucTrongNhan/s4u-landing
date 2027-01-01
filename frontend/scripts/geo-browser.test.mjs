import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright-core';

// Serve the exact production artifact on loopback. This is not a Vercel emulator:
// provider routing/redirects and hosted response headers must be checked separately.
const root = resolve('dist/frontend/browser');
const origin = 'https://solution4u.top';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript',
  '.css': 'text/css', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
let server, browser, base;
before(async () => {
  server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      let file = resolve(root, '.' + pathname);
      if (file !== root && !file.startsWith(root + sep)) {
        res.writeHead(400).end();
        return;
      }
      try {
        if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
        const content = await readFile(file);
        res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(content);
      } catch {
        res.writeHead(404, { 'Content-Type': types['.html'] }).end(await readFile(resolve(root, '404.html')));
      }
    } catch {
      res.writeHead(400).end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  base = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({ headless: true, ...(process.env.CHROME_BIN
    ? { executablePath: process.env.CHROME_BIN } : { channel: 'chrome' }) });
});
after(async () => {
  try { await browser?.close(); }
  finally { if (server) await new Promise(resolve => server.close(resolve)); }
});

async function withPage(fn) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', msg => {
    if (msg.type() === 'error' && /NG\d{4}|hydration/i.test(msg.text())) errors.push(msg.text());
  });
  let releaseScripts;
  const scriptsReady = new Promise(resolve => { releaseScripts = resolve; });
  await page.route('**/*', async route => {
    if (new URL(route.request().url()).origin !== base) return route.abort();
    if (route.request().resourceType() === 'script') await scriptsReady;
    return route.continue();
  });
  try {
    await fn(page, releaseScripts);
    assert.deepEqual(errors, [], 'no application or hydration errors');
  } finally {
    releaseScripts();
    await context.close();
  }
}

async function startHydration(page, release, path, canonical) {
  const response = await page.goto(base + path, { waitUntil: 'commit' });
  assert.equal(response.status(), 200);
  // Hold JS, verify server HTML really contains the page, then release it.
  const h1 = page.locator('app-root h1').first();
  await h1.waitFor({ state: 'visible' });
  assert.ok((await h1.textContent()).trim());
  await page.evaluate(() => {
    window.__geoPrerenderedH1 = document.querySelector('app-root h1');
    window.__geoDocument = document;
  });
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), canonical);
  release();
  await page.waitForLoadState('load');
}

async function assertHydrated(page) {
  // The prerendered element should survive; the interactive form below also
  // demonstrates JS booted, rather than merely rendering an untouched document.
  assert.equal(await page.evaluate(() =>
    window.__geoPrerenderedH1 === document.querySelector('app-root h1')), true,
    'hydration must reuse the prerendered heading');
}

async function assertDemo(page, topic) {
  await page.waitForFunction(topic =>
    document.querySelector('select[name=interest]')?.value === topic, topic);
  const form = page.locator('form.demo-form');
  const link = form.locator('a[href^="mailto:"]');
  await form.locator('input[name=fullName]').fill('GEO Smoke');
  await form.locator('input[name=email]').fill('geo-smoke@example.invalid');
  await form.locator('input[name=company]').fill('Synthetic Test');
  await form.locator('textarea[name=message]').fill('Smoke test only');
  await link.waitFor({ state: 'visible' });
  const uri = new URL(await link.getAttribute('href'));
  assert.equal(uri.protocol, 'mailto:');
  assert.equal(uri.pathname, 'nhan.nguyen@solution4u.top');
  assert.equal(uri.searchParams.get('subject'), 'Yêu cầu demo S4U: ' + topic);
  assert.match(uri.searchParams.get('body'), new RegExp('Quan tâm: ' + topic));
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), origin + '/demo');
  assert.equal(await page.locator('#product-schema').count(), 0);
  // Never click the mailto link or send any email.
}

for (const topic of ['lawfirm', 'document-platform']) {
  test('direct demo URL hydrates and prepares correct mailto: ' + topic, { timeout: 45000 }, async () => {
    await withPage(async (page, release) => {
      await startHydration(page, release, '/demo?product=' + topic, origin + '/demo');
      await assertDemo(page, topic);
      await assertHydrated(page);
    });
  });
  test('product prerender hydrates and CTA navigates to demo: ' + topic, { timeout: 45000 }, async () => {
    await withPage(async (page, release) => {
      const path = '/products/' + topic;
      await startHydration(page, release, path, origin + path);
      const schema = await page.locator('#product-schema').textContent();
      assert.equal(JSON.parse(schema).url, origin + path);
      await assertHydrated(page);
      await page.locator('.sidebar-cta a').click();
      await page.waitForURL(base + '/demo?product=' + topic);
      await assertDemo(page, topic);
      assert.equal(await page.evaluate(() => window.__geoDocument === document), true,
        'CTA should navigate within the hydrated document');
    });
  });
}

test('unsupported topic defaults to LawFirm; invalid form cannot prepare mailto', { timeout: 45000 }, async () => {
  await withPage(async (page, release) => {
    await startHydration(page, release, '/demo?product=not-a-product', origin + '/demo');
    assert.equal(await page.locator('form.demo-form a[href^="mailto:"]').count(), 0);
    await assertDemo(page, 'lawfirm');
    await assertHydrated(page);
  });
});
