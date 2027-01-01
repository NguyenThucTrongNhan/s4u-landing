import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const build = 'dist/frontend/browser';
const origin = 'https://solution4u.top';
const expected = new Map([
  ['/', 'Quản lý công việc và tài liệu'],
  ['/articles', 'Nguyễn Thúc Trọng Nhân'],
  ['/products', 'LawFirm'],
  ['/products/lawfirm', 'Công ty và văn phòng luật'],
  ['/products/document-platform', 'Doanh nghiệp cần quản lý'],
  ['/demo', 'Website không xác nhận đã tiếp nhận'],
  ['/about', 'S4U'],
  ['/privacy-policy', 'Thông tin dữ liệu liên hệ'],
  ['/articles/quan-ly-vu-viec-va-deadline', 'Quản lý hồ sơ vụ việc'],
  ['/articles/tai-lieu-ngu-canh-va-phan-quyen', 'Vì sao một thư mục dùng chung'],
  ['/articles/ai-tai-lieu-chon-bai-toan-va-kiem-chung', 'Đưa AI vào xử lý tài liệu'],
]);
const read = path => readFileSync(join(build, path), 'utf8');
const htmlFor = route => read(join(route.slice(1), 'index.html'));
const attr = (tag, name) => tag?.match(new RegExp('\\b' + name + '="([^"]*)"'))?.[1];
const tags = (html, name) => [...html.matchAll(new RegExp('<' + name + '\\b[^>]*>', 'gi'))].map(m => m[0]);
const schema = (html, id) => {
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  const matches = scripts.filter(m => attr(m[1], 'id') === id && attr(m[1], 'type') === 'application/ld+json');
  assert.equal(matches.length, 1, id);
  return JSON.parse(matches[0][2]);
};

test('published sitemap contains exactly the 11 current canonical routes; robots allows retrieval', () => {
  const xml = read('sitemap.xml');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(new Set(urls), new Set([...expected.keys()].map(r => origin + r)));
  assert.equal(urls.length, expected.size);
  assert.match(read('robots.txt'), /User-agent: \*\s+Allow: \/\s+Sitemap: https:\/\/solution4u\.top\/sitemap\.xml/);
  assert.equal(xml, readFileSync('public/sitemap.xml', 'utf8'));
});

for (const [route, phrase] of expected) {
  test('raw prerendered HTML: ' + route, () => {
    const html = htmlFor(route);
    const body = html.match(/<app-root\b[^>]*>([\s\S]*?)<\/app-root>/i)?.[1];
    assert.ok(body?.includes(phrase), 'content must be in app-root, not just metadata or JS');
    assert.match(body, /<h1\b[^>]*>[\s\S]+?<\/h1>/i);
    assert.ok(!body.includes('Không tìm thấy trang'));
    const canonical = tags(html, 'link').filter(t => attr(t, 'rel') === 'canonical');
    assert.equal(canonical.length, 1);
    assert.equal(attr(canonical[0], 'href'), origin + route);
    const metas = tags(html, 'meta');
    const meta = (name, key = 'name') => metas.find(m => attr(m, key) === name);
    assert.equal(attr(meta('robots'), 'content'), 'index, follow');
    assert.equal(attr(meta('og:url', 'property'), 'content'), origin + route);
    assert.ok(attr(meta('description'), 'content')?.length > 20);
    assert.ok(html.match(/<title>([^<]+)<\/title>/i)?.[1]);
  });
}

test('unique page titles and accurate structured data without invented commercial claims', () => {
  const titles = [...expected.keys()].map(r => htmlFor(r).match(/<title>([^<]+)<\/title>/i)[1]);
  assert.equal(new Set(titles).size, expected.size);
  const org = schema(htmlFor('/'), 'org-schema');
  assert.equal(org['@type'], 'Organization');
  assert.equal(org.alternateName, 'Solution4U');
  assert.equal(org.url, origin + '/');
  for (const route of ['/products/lawfirm', '/products/document-platform']) {
    const html = htmlFor(route);
    const product = schema(html, 'product-schema');
    assert.equal(product['@type'], 'SoftwareApplication');
    assert.equal(product.url, origin + route);
    assert.equal(product.offers, undefined);
    assert.equal(product.aggregateRating, undefined);
    assert.match(html, /\/demo\?product=/);
    assert.ok(html.includes(route.endsWith('lawfirm') ? 'Phần mềm quản lý công ty luật' : 'Quản lý tài liệu và AI'));
  }
  for (const route of [...expected.keys()].filter(r => r.startsWith('/articles/'))) {
    const html = htmlFor(route);
    const article = schema(html, 'article-schema');
    assert.equal(article['@type'], 'BlogPosting');
    assert.equal(article.url, origin + route);
    assert.equal(article.author.name, 'Nguyễn Thúc Trọng Nhân');
    assert.equal(article.datePublished, '2026-11-28');
    assert.ok(html.includes(article.headline));
    assert.match(html, /\/demo\?product=/);
  }
});

test('static hosting keeps valid route HTML and rejects unknown slugs; legacy aliases redirect to demo', () => {
  const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
  assert.equal(config.outputDirectory, build);
  assert.equal(config.cleanUrls, true);
  assert.equal(config.trailingSlash, false);
  assert.equal(config.rewrites, undefined);
  for (const source of ['/contact', '/pricing', '/register', '/login', '/subscriptions', '/subscriptions/:path*']) {
    assert.ok(config.redirects.some(r => r.source === source && r.destination === '/demo'));
  }
  assert.ok(!existsSync(join(build, 'products/missing/index.html')));
  assert.ok(!existsSync(join(build, 'articles/missing/index.html')));
  assert.match(read('404.html'), /name="robots" content="noindex, follow"/);
  assert.match(read('index.csr.html'), /name="robots" content="noindex, follow"/);
});
