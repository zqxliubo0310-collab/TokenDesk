# Filtering scanner / dork traffic from Search Console and Vercel (2026-12-12)

## What the Search Console numbers actually mean

The Performance screenshot shows **0 clicks / 192 impressions / 0% CTR / average position 23.8**
over three months. The top queries are not buyer keywords:

- `"anthropic_base_url" "anthropic_api_key" site:vercel.app` (12 impressions)
- `sk-ant-oat01 claude_code_oauth_token site:vercel.app` (6)
- `sk-ant-oat01 "claude_code_oauth_token" site:vercel.app` (5)
- `"anthropic_base_url" "anthropic_api_key" site:kaggle.com` (1)

These are Google dorks: automated security scanners searching Google for leaked API keys across
hosting subdomains (`site:vercel.app`) and notebook sites. They do not click through, so they are
**impressions in Search Console, not visits**. They also do not damage rankings; they pollute the
CTR/average-position view.

Why our site is returned: `docs/claude-code` and `blog/claude-code-api-cost-coding-agent` contain
placeholder lines such as `export ANTHROPIC_BASE_URL="https://BASE_URL"` and
`export ANTHROPIC_API_KEY="REPLACE_WITH_YOUR_KEY"`. **No real credential is published.** A scan of
`www/` for `sk-ant-…`, `sk-proj-…` and `sk-…` key patterns returns only the
`REPLACE_WITH_YOUR_KEY` placeholder.

## 1. Clean the Search Console view (the only thing that removes them from reports)

Search Console has no "delete impressions" action. Use a query filter instead:

1. Performance → **+ Add filter** → **Query**.
2. Choose **Custom (regex)** and **Does not match regex**.
3. Enter:

   ```
   (?i)(site:|sk-ant|claude_code_oauth_token|anthropic_base_url|anthropic_api_key)
   ```

   `(?i)` makes it case-insensitive (RE2 syntax).
4. Apply. The filtered report now shows real search demand (e.g. `azure openai limits`,
   `cheap openai api`).

Caveats and follow-ups:

- GSC does not save Performance filters. For a persistent clean dashboard, connect the Search
  Console API to Looker Studio and apply the same regex there, or export monthly and filter in a
  sheet.
- The filter only changes reporting; it does not stop the searches themselves.
- Check the **Pages** tab with the same filter off: the dork impressions concentrate on
  `/docs/claude-code` and `/blog/claude-code-api-cost-coding-agent`, which confirms the source.

## 2. Reduce real bot requests at the edge (Vercel Firewall)

`robots.txt` is **not** a bot blocker: vulnerability scanners ignore it, and the current AI/search
crawler allowlist (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended) is intentional
for AI-search visibility. Do not remove those to chase scanners.

In the Vercel dashboard → project → **Firewall**:

1. **Custom rule — block secret-probing paths** (these are the paths scanners hit first):
   match path regex `/(\.env|\.git|wp-admin|wp-login|phpmyadmin|config\.json|credentials|backup)`
   → action **Block**. The static site already returns 404, but the rule rejects the request
   before it is served.
2. **Custom rule — challenge scripted clients**:
   user-agent regex
   `(?i)(python-requests|scrapy|nikto|nmap|sqlmap|zgrab|masscan|nuclei|ffuf|gobuster|dirbuster|wpscan)`
   → action **Challenge** (prefer challenge over block so uptime checks are not hard-blocked).
3. **Rate limit** (plan-dependent): e.g. 60 requests/minute per IP to `/` and catch-all routes.
4. Enable **Bot Management / bot protection** if the plan includes it.

Alternative if the noise is still high: put a custom domain behind Cloudflare (free plan) and use
Bot Fight Mode plus WAF rules. This requires adding a custom domain; the current
`tokendesk.vercel.app` subdomain cannot be proxied by Cloudflare.

## 3. Keep the reporting honest elsewhere

- **Vercel Web Analytics** excludes known bots by default; if GA4 is used, enable "exclude known
  bots and spiders" and filter internal/QA traffic.
- Keep the existing `robots.txt` AI-crawler allowlist; those bots generate real AI-search
  referrals, unlike scanners.
- The contact form posts to FormSubmit with a hidden `_honey` honeypot. If form spam appears,
  set `_captcha` to `true` and re-test the form flow.

## 4. What not to do

- Do **not** `noindex` `/docs/claude-code` or `/blog/claude-code-api-cost-coding-agent`; they are
  legitimate setup guides and may convert real buyers.
- Do **not** remove the `ANTHROPIC_BASE_URL` / `ANTHROPIC_API_KEY` names from the guides. They are
  what makes the pages useful, and the dork impressions are a reporting artifact, not a ranking
  penalty.
- Do **not** disallow Googlebot/Bingbot or the AI search crawlers to "clean up" traffic; that
  removes real acquisition channels.

## 5. Optional repo-level hardening (not traffic filtering)

If wanted, the generated `vercel.json` can also emit security headers (`X-Content-Type-Options:
nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`). These do not block
bots, but they remove easy scanner fingerprints. Ask before adding; each change triggers a
production redeploy.
