# GEO-001 — Implementation result
Date: 2027-01-01 (Asia/Ho_Chi_Minh). Implementer: ChatGPT.
Base main: 617334db70137cd7c06bb8309b3aaa17294d92e3. Tested implementation commit: 9bfc61263b9829ddfd762686e81e658ead577917.
## Audit
- Browser builder and Vercel catch-all rewrite returned SPA shell by configuration; source index had no rendered page.
- Legacy SSR builder referenced missing tsconfig.server.json; server.ts had obsolete product/article/course routes, placeholder domain and synthetic lastmod every request. Static sitemap reflected current catalog.
- SEO used document location origin for JSON-LD (could be localhost/preview), generic product titles, no product schema, and retained organization schema between pages.
- Approved article titles changed in November; existing routing spec expected old titles. Updated assertions to current approved H1s, not article copy.
## Implementation
- Angular application builder, static output with 11 prerendered routes; published slugs from existing services; no server runtime required. Preserve static hosting, use real Vercel redirects for retired routes, custom noindex 404, no catch-all home rewrite; CSR shell noindex.
- Single static sitemap including privacy page, aligned canonical root trailing slash; remove old dynamic sitemap/robots handlers.
- Explicit canonical path and stable SITE.origin, correct OG URL and JSON-LD, visible headline for articles, product-specific Vietnamese metadata and truthful SoftwareApplication facts; clear stale page schema on navigation. No claims, prices, ratings or product capability changes.
- Added 14 artifact checks and SEO regression; PR-only CI build/test workflow with read-only contents permission, no deploy steps. Existing UI, article text and mailto form unchanged.
## Executed checks
- Reconstructed frontend from exact GitHub blobs after direct clone failed TLS; npm ci --no-audit --no-fund PASS (936 packages).
- npm run build PASS (11 prerendered routes; final initial bundle 336.41 kB, estimated transfer 96.86 kB).
- npm run test:geo PASS 14/14 on final build. Includes sitemap, body content in app-root, titles, canonical, OG, robots, JSON-LD, CTA, route configuration, noindex shell and 404.
- npx tsc --project tsconfig.spec.json --noEmit PASS.
- CHROME_BIN=/usr/bin/chromium npm test -- --watch=false --browsers=ChromeHeadless attempted; test bundles compiled; runtime BLOCKED (missing /usr/lib/chromium/chromium executable). Not a confirmed product defect; CI runtime pending.
- Git blob identity: 130 unchanged and 20 modified frontend files compared against remote commit tree; no mismatch.
## Limits
No hosted HTTP/preview check, Vercel platform behavior, real indexation, ranking, lead delivery or actual browser hydration verified. Existing article content and product facts untouched. No merge/production deployment.

## Browser E2E extension (2027-01-01 ICT)
Added pinned playwright-core 1.57.0 and npm run test:geo:browser in PR-only CI after existing tests. Serves production dist/frontend/browser via ephemeral loopback origin; blocks unrelated network requests. Five tests hold JS to see raw prerendered heading/canonical, release JS and check hydration node reuse, direct demo topic selection for both products, client-side product CTA routing, demo canonical and stale product schema cleanup, valid mailto recipient/subject/body and unsupported topic fallback. The test never sends email. Local build, 14 artifact checks and TypeScript passed; Chrome executable unavailable locally, so browser execution is delegated to CI. Local server does NOT emulate Vercel routing.
