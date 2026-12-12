# SEO change log — core TDK, model landing pages, internal links (2026-12-11)

Scope: title/description/keyword metadata for the six core pages, three new model-specific
landing pages, an internal-link pass from blog posts to conversion pages, and a free-test-credit
CTA in the hero and quote flow.

All prices and percentages are derived from `src/data.mjs` at build time — nothing in this change
hardcodes a rate that is not already in the catalogue.

## 1. Core page TDK

| Page | Title (length) | Meta description (length) |
| --- | --- | --- |
| `/` | `TokenDesk: Cheap OpenAI, Claude & Gemini API Relay (30% of List)` (64) | `GPT, Claude, Gemini & DeepSeek APIs from 30% of list. Supply type stated per channel, contracted TPM/RPM, refundable balance, USDT or bank wire, test credit.` (157) |
| `/pricing` | `LLM API Pricing: GPT, Claude & Gemini from 30% of List \| TokenDesk` (66) | `Compare transparent per-channel rates for GPT, Claude and Gemini: official keys, cloud relays or pools, refundable prepaid balance, contracted TPM/RPM.` (151) |
| `/chinese-models` | `Chinese LLM APIs from 35% of List: DeepSeek, Qwen, GLM & Kimi` (61) | `DeepSeek V4, Qwen, GLM & Kimi APIs from 35% of official list, tax included. Zhipu, Volcano Engine and Alibaba Cloud channels; USDT or bank transfer.` (148) |
| `/enterprise` | `Enterprise LLM API Capacity: High TPM/RPM & Contracts \| TokenDesk` (65) | `High-tier Azure and Bedrock quota channels with contracted TPM/RPM, written quotes and corporate bank transfer. Built for high-volume production LLM workloads.` (159) |
| `/resellers` | `LLM API for Resellers & Platforms: Sub-Keys & Spend Caps \| TokenDesk` (68) | `Power your AI wrapper or agency with isolated customer API keys, per-key spend caps and wholesale relay rates. Labelled supply types; prepaid USDT or bank transfer.` (164) |
| `/blog` | `LLM API Guides: Rate Limits, Proxy vs Key & Cost Tips \| TokenDesk` (65) | `Practical guides on comparing API supply types, stopping 429 rate limits and cutting production AI inference costs, with official prices checked on the page.` (157) |

Each page also emits `<meta name="keywords">` with the keyword set agreed for that page.
Meta keywords are a legacy signal (Google ignores them; Bing treats them as weak), so they are
supporting metadata only — titles, descriptions and on-page copy do the ranking work.

Two wording corrections were applied to the proposed copy for accuracy:

- The home title says **"30% of List"**, not "30% off". Paying 30% of list is a ~70% discount;
  "30% off" would mean paying 70% of list and understate the offer.
- "Guaranteed TPM/RPM" was changed to **contracted TPM/RPM**. Capacity is agreed per model in
  writing; the site's honesty rules forbid guaranteed-capacity or SLA claims.

## 2. New model-specific landing pages

| URL | Target intent | Title (length) |
| --- | --- | --- |
| `/openai-api-proxy` | openai api proxy, cheap openai api | `OpenAI API Proxy: Cheap GPT Relay from 40% of List \| TokenDesk` (62) |
| `/claude-bedrock-relay` | claude bedrock relay, aws bedrock claude | `Claude Bedrock Relay: 65-70% of Anthropic List \| TokenDesk` (58) |
| `/deepseek-v4-api` | deepseek v4 api, deepseek api outside china | `DeepSeek V4 API: Access Outside China from 40% of List \| TokenDesk` (66) |

Each page: one H1, 970–1,100 words of unique copy, live channel and per-model tables from
`src/data.mjs`, a visible FAQ block plus matching `FAQPage` JSON-LD, and a written-quote CTA.
They are included automatically in `sitemap.xml` and `llms.txt`, linked from the footer
("Popular"), the home page ("Deep dive" cards), `/pricing` chips, `/models`, `/gpt-api` and
`/claude-api`, and cross-linked to each other.

## 3. Internal links from blog to conversion pages

- Article template now renders a top CTA row (Pricing + Get a quote + test credit) after the
  date on every post, and a "Compare rates before you top up" block before "More guides" at the
  end, replacing the generic end CTA on articles.
- Inline contextual links were added to the GSC-visible posts:
  - `official-api-key-vs-relay-vs-pool` → `/verify`, `/compare/supply-types`, `/pricing`, `/contact`
  - `cheap-openai-api-alternative-checklist` → `/pricing`, `/openai-api-proxy`, `/compare/supply-types`
  - `claude-code-api-setup-cheaper` → `/docs/claude-code`, `/claude-bedrock-relay`, `/pricing`
  - `gpt-api-pricing-by-channel-2026` → `/openai-api-proxy`
  - `deepseek-v4-kimi-k3-api-outside-china` → `/deepseek-v4-api`
- Blog index now has Pricing + quote buttons; `/chinese-models` links to `/deepseek-v4-api`;
  the `/pricing` chip row links to the three landing pages.

## 4. Conversion funnel — free test credit

- Home hero: `Get free test credit` button directly beside `Get a quote`, linking to
  `/contact#test-credit`, plus a note that test credit is limited and for qualified business buyers.
- `/contact` has a dedicated `#test-credit` section (what it is, who qualifies, what it is not)
  and a checkbox in the quote form so test-credit requests arrive with the lead.
- `/pricing` hero and the pricing footnote, the enterprise page, home step 3, the home FAQ and
  `/verify` all deep-link to the same anchor.

## 5. GPT-6.3 Astra — official list price only, front-and-centre (2026-12-12)

`gpt-6.3-astra` (display name **GPT-6.3 Astra**) is added as a **list-price-only model**
(`LIST_ONLY_MODELS` in `src/data.mjs`): it is billed at **100% of OpenAI's official list price**
because no discounted channel is available yet. No USD per-1M figure is published; the exact
amount is stated in the written quote until the official price is confirmed. When a channel
becomes available, move the entry into `VENDORS` (`gpt.models`) and delete the
`LIST_ONLY_MODELS` entry — every table updates from data.

Most prominent placements:

- Home hero: an amber `NEW · GPT-6.3 Astra now available at official list price` pill immediately
  above the H1, the first row of the hero pricing board (100%, amber), and a full-width feature
  card directly under the hero.
- Home GPT block: amber alert linking the model page, placed **above** the GPT channel table.
- `/pricing` — feature card directly under the pricing hero, and the list-price table is the first
  block inside `#gpt` (before channel rates) at `#gpt63astra`.
- `/gpt-api` — feature card directly under the family hero; `/models` lists it first in the GPT card.
- `/models/gpt-6-3-astra` — dedicated page: H1, pricing-status box, comparison with the discounted
  GPT channels, 3-step buying guide, FAQ (with `FAQPage` JSON-LD), quote/test-credit CTAs.
- `llms.txt` / `sitemap.xml` — included. `vercel.json` keeps `/models/gpt-6-3` and
  `/gpt-6-3-api-pricing` working as 308 redirects to the Astra page.

No dollar amount appears anywhere for GPT-6.3 Astra (verified by text extraction over the built pages).

## 6. Validation performed

- `node src/build.mjs` → 84 pages built, 29 model pages, 28 `/[slug]-api-pricing` aliases.
- `node node_modules/@tailwindcss/cli/dist/index.mjs -i src/styles.css -o www/styles.css --minify` → 43.7 KB CSS.
- SEO audit across all 84 HTML files: 0 broken internal links, 0 duplicate titles/descriptions,
  0 missing title/description/canonical, exactly one H1 per page, valid JSON-LD, new pages in
  sitemap and llms.txt, FAQ schema on the three landing pages and the GPT-6.3 Astra model page.
- HTML structure check across 84 files: 0 nesting errors, 0 duplicate ids.
- Placement checks (`verify-td.mjs`): hero pill/board row/feature card, pricing anchor + ordering,
  gpt-api feature, models ordering, legacy redirect, llms/sitemap — all pass.

## 7. Deploy

1. `npm install && npm run build` (writes `www/`).
2. Commit/PR this change set and deploy via the usual Vercel flow (`upload_file` or Git
   auto-deploy on `main`), then verify the new URLs return 200.
3. In Search Console, request indexing for `/openai-api-proxy`, `/claude-bedrock-relay`,
   `/deepseek-v4-api`, `/models/gpt-6-3-astra` and the six re-titled core pages; watch CTR rather
   than position for the first two weeks.
