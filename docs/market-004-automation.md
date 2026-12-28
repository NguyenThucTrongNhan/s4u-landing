# MARKET-004 — AI Automation landing pages
Date: 2026-12-28. Scope: a proposed, bilingual marketing addition, not a release.

## Public experience
- Vietnamese: `/ai-automation`; English: `/en/ai-automation`. Separate routes with language links and client-rendered page metadata.
- Preserve the original product-focused homepage, LawFirm, Document Platform and existing contact flow. Add navigation and a homepage introduction to the two horizontal services.
- The new portfolio is **reference design / proposed pilot**, not customer case studies or working integration evidence. No testimonials, unverified metrics, paid-pilot claims or unsupported compliance promises.
- Service CTA selects CRM or document automation, then focuses the discovery form. A general CTA leaves the choice open. Language switching is navigation; drafts are not persisted.
- Required: full name, email, organization, short workflow problem and data-use acknowledgment. Approximate volume/timeline optional. Do not include confidential material or records about others. No uploads.
- An encoded mailto link opens the visitor's email app with an editable draft. Nothing is sent, queued, booked or stored by this page. The public contact email is reused from SITE config. No analytics or automatic submission. If no email handler is present, manual email is the fallback.

## Pre-release review
1. Verify desktop and small mobile layouts, keyboard focus/navigation, VI/EN copy, service select and valid/invalid form behavior.
2. Verify the two new routes, canonical/hreflang metadata, sitemap, and navigation back to the existing site. Current Vercel build emits a browser SPA; hosting-level crawlability, prerender/SSR and HTTP behavior remain separate deployment checks.
3. Confirm the existing product/demo/article routes remain functional. Test live email receipt with an explicitly approved non-sensitive test from the owner's mail client; merely opening a draft does not demonstrate delivery.
4. Owner approves marketing claims, privacy notice and CTA before publication. Merge only upon explicit approval.
5. Preserve the separate .NET lead reception service decision in `lead-api-contract-proposal.md`. Automatic lead collection is a later release: approved origin, server validation, rate limiting, abuse prevention, durable acceptance, access/retention and accurate operational status must be agreed before enabling it.
6. Replace reference designs with verified demo evidence only after the distinct POC acceptance gates. Do not include real client material without permission.

## Repeatable smoke verification

Run from `frontend`: `npm ci`, `npm run build`, then `npm start` (or serve the production browser bundle with SPA route fallback). In another terminal use a locally available Playwright installation:
```sh
# Use a temporary test-tool directory (no application dependency changes).
npm install --prefix /tmp/s4u-market004-test playwright
/tmp/s4u-market004-test/node_modules/.bin/playwright install chromium
PLAYWRIGHT_MODULE=/tmp/s4u-market004-test/node_modules/playwright \
  M4_PREVIEW_URL=http://localhost:4224 node scripts/market-004-smoke.cjs
```
Optional environment variables: `M4_SCREENSHOT_DIR` for desktop/mobile screenshots, `CHROMIUM_EXECUTABLE` for an existing compatible Chromium. Use synthetic inputs only. The script reads the prepared mailto URL without opening/sending it, so it cannot demonstrate mailbox delivery.

## Local verification evidence (2026-12-28)

- Installed the repository's pinned frontend dependencies with `npm ci` and built `npm run build`; production SPA build passed, with existing unused-TypeScript-file warnings. No application dependency or lockfile change.
- Production browser bundle served locally with SPA fallback; portable smoke test passed 10 checks: VI direct route/metadata; EN switch/metadata; service preselection/focus; invalid email and missing acknowledgment; valid encoded mailto; FAQ and locale reset; original LawFirm, Document Platform and demo navigation; VI mobile 360px; EN mobile 360px; no page runtime errors on tested paths.
- Reviewed desktop English and mobile Vietnamese renders. No document upload, real email send, billing, CRM integration or production release was performed.
- Pending: owner acceptance, real mailbox receipt, deployment-host/domain verification, accessibility/audit beyond the smoke coverage and SSR/prerender verification. POC evidence pending.
