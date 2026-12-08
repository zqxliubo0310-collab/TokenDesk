# Deploy notes (updated 2026-12-05 23:00, Asia/Singapore)

The site is live at https://tokendesk.vercel.app (production).

- Vercel team: yamada-project (team_yVxWQhg1vhYIfwBCpPtlBSWN)
- Project: `tokendesk` (prj_g6wGwDciMTRLktdExOl5986v6Zyd), renamed from `tokendesk-preview`.
- Domains: `tokendesk.vercel.app` (free vercel.app subdomain). The auto alias is `tokendesk-yamada-project.vercel.app`. There is no custom domain.
- Vercel Authentication (SSO protection) is OFF for this project only.
- Production deployment: dpl_5dFSPA8piCEw7kVqZDxVk4Hwc78p
- Deploy method: Vercel connector, `upload_file` for each file in `www/`, then `create_deployment` with target `production`. No Git integration.
- The older deployments dpl_2sAFFBUkiT37jBtCLAJrCmiyKpEB and dpl_CqowzumrHaf8ZVcSKdVyeWmhEhNp still serve the old preview copy at their tokendesk-preview-* URLs.
  - Those pages are noindex.
  - Delete them in the Vercel dashboard if they are not wanted.

## Redeploy
1. Run `npm install && npm run build`. That writes `www/`. Set `SITE_URL` if the domain changes.
2. Recommended: once the GitHub repo exists, connect it to the Vercel project with these settings:
   - Build command `npm run build`
   - Output directory `www`
   - Framework: Other

## Production redeploy — 2026-12-06 (Asia/Tokyo)

- Deployment: `dpl_41AUvNBRQn7YnYt9Ch7w2vfy2hh1`
- URL alias: https://tokendesk.vercel.app (target production)
- Method: Vercel MCP `upload_file` × 31 + `create_deployment` (team `team_yVxWQhg1vhYIfwBCpPtlBSWN`, project `tokendesk`)
- Git: pushed to https://github.com/zqxliubo0310-collab/TokenDesk `main` @ `a022306`
- New pages: /docs, /docs/openai-compatible, /docs/verify-model, /enterprise, /resellers, /faq + 4 blog posts

## Production deploy 2026-12-06 (Asia/Shanghai)

- Merged PR #1 (`seo-first-batch-pages`) → main (`9d1a9bf`).
- Built `www/` (46 sitemap URLs including 22 new SEO pages).
- Production deployment: **dpl_2LubuLhPUJkNKYRyc2eegpWUgch7**
- Alias: https://tokendesk.vercel.app (READY). Method: Vercel MCP `upload_file` ×55 + `create_deployment` target=production.

## Production deploy 2026-12-06 (Asia/Shanghai) — PR #2

- Merged PR #2 (`seo-gso-layout-improvements`) → main (`86b30ce`).
- Built `www/` (74 sitemap URLs: prior SEO pages + 28 `/models/*`).
- Corrected sheet rates live: Azure official relay 40%, Azure official key 60%, OpenAI official relay 68%, OpenAI official key 70%, OpenAI pool 10%, Claude AWS Bedrock A 65% / B 70%, enterprise-subscription relay 85%, ccmax 30%. No public AWSB official key.
- Production deployment: **dpl_GzckP8hEMomsdkmXN6cu1bjmpj7g**
- Alias: https://tokendesk.vercel.app (READY). Method: Vercel MCP `upload_file` ×85 + `create_deployment` target=production.

## Production deploy 2026-12-06 (Asia/Shanghai) — PR #3

- Merged PR #3 (`seo-long-tail-aliases-schema`) → main (`26328b4`).
- 28 `/[slug]-api-pricing` → `/models/[slug]` 308 redirects via `vercel.json`; sitemap stays on canonical `/models/*` only.
- FAQPage / pricing ItemList+Offer schema + visible “Official list prices checked 5 Dec 2026” banners.
- Production deployment: **dpl_AKo5jCuxzxYSRTRq5s9HnqNbi81g**
- Alias: https://tokendesk.vercel.app (READY). Method: Vercel MCP `upload_file` ×85 + `create_deployment` target=production.

## Production deploy 2026-12-08 (Asia/Shanghai) — PR #4

- Branch/PR: `seo-rank-push-actions` → https://github.com/zqxliubo0310-collab/TokenDesk/pull/4 (`91ca172`)
- SERP model titles (best non-pool $/1M + % of list), p2 blog conversion CTAs + article sticky quote bar, nested Offer `PriceSpecification`, `REPLACE_WITH_YOUR_KEY` placeholders, `docs-backlink-drafts.md`
- Production deployment: **dpl_B3bEWVzuHjSySKPi4va2egAy9b6e**
- Alias: https://tokendesk.vercel.app (READY). Method: Vercel MCP `upload_file` ×85 + `create_deployment` target=production.
- Live check: `/models/gpt-5-6-sol` title `gpt-5.6-sol API Pricing: $2.00/1M Input (40% Official Rate via Azure) | TokenDesk`; PriceSpecification in JSON-LD; rate-limits blog CTAs + sticky bar present.

## Production deploy 2026-12-08 (Asia/Shanghai) — PR #6 (five SEO blog posts)

- Merged PR #6 (`blog-five-seo-posts`) → main (`2565c06`).
- Posts p11–p15 + Article/FAQPage JSON-LD; `docs-blog-distribution-drafts.md` (X/HN only).
- `build.mjs` keeps `buildCommand` / `outputDirectory: www` in generated `vercel.json`.
- Production deployment: **dpl_3y44FyaNQ5Jg4FVyx5fvj5mYYH6Y** (READY, Git auto-deploy).
- Alias: https://tokendesk.vercel.app
- Skipped: Reddit posting; custom domain; inventing CN USD list prices.
