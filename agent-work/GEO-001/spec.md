# GEO-001 — Website AI readiness
Status: Implementation proposed; draft PR only
Goal: Make current approved public content accessible in initial HTML with consistent canonical and structured metadata.
IN: Angular 20 static prerender, Vercel static routing, sitemap/robots, canonical and page/schema metadata, automated verification.
OUT: Production deploy, merge, DNS, Search Console registration, new content, lead API, pricing, customer claims, actual AI rankings.
Authorization: Owner requested GEO-001 on 2027-01-01; separate branch, evidence and draft PR, no merge/deploy production.
Constraint: Preserve approved published articles, visible UI and mailto demo flow; D-01/D-02/D-05 unchanged.
| AC | Observable expected behavior | Verification |
|---|---|---|
| AC-001 | 11 public routes have meaningful initial HTML without executing JS | Production build and raw artifact checks |
| AC-002 | One current sitemap, crawler access and no retired/unknown URL in sitemap | Artifact tests |
| AC-003 | Unique titles and absolute canonical + OG URLs; invalid pages noindex and no stale schema | Artifact and unit checks |
| AC-004 | Organization, BlogPosting and SoftwareApplication JSON-LD match published content; no fabricated offers/ratings | Artifact and unit checks |
| AC-005 | Existing links, CTA context, retired-route redirects and unknown route behavior preserved | Unit tests, artifact checks, human hosted smoke |
| AC-006 | Draft PR only, no merge/production deployment | GitHub branch/PR verification |
Human: Hosted preview after approval; inspect HTTP status, crawler headers, canonical, demo topic and email preparation on desktop/mobile. No actual email send needed.
