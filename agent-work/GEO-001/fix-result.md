# GEO-001 — Fix result, CI cycle 1
Date 2027-01-01 ICT; reviewed failing head b45cf83785f5e9ccb6f73627084311b179c426c3.
Run https://github.com/NguyenThucTrongNhan/s4u-landing/actions/runs/53102833139, job 164439426023.
F-004 (P1, AC-003/004/005): ChromeHeadless runtime reported SyntaxError: meta[property=og:url] is not a valid selector. The exception occurred before stale article schema cleanup in unknown-route navigation, yielding additional assertion failures and a timeout.
Validated cause: Angular Meta.removeTag expects a CSS selector; the colon in the unquoted attribute value is invalid in browser CSS selectors.
Fix: quote the value in Seo.setPage, add explicit assertion that OG URL is removed on invalid navigation; no content or behavior unrelated to metadata changed.
Reverification after fix: npm run build PASS (11 routes), npm run test:geo PASS 14/14, npx tsc --project tsconfig.spec.json --noEmit PASS. GitHub browser runtime recheck pending.
Disposition: fix implemented; F-004 remains pending CI and independent re-review. Do not merge.

## Browser coverage follow-up (2027-01-01 ICT)
F-002: new Playwright production-artifact browser checks cover hydration, canonical, direct topic queries, CTA navigation, and mailto generation without sending mail. No application feature changes; CI execution/re-review pending. Hosted HTTP and redirects remain separate and not satisfied by local test server.
