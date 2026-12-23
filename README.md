# TokenDesk (placeholder name) — preview site

This is the static B2B site that sells API access. The brand name "TokenDesk" is a placeholder.

- Source files are in `src/`:
  - `data.mjs` holds prices, models, tiers and the brand name.
  - `layout.mjs` holds the header, footer and disclaimer.
  - `pages.mjs` holds the page bodies.
  - `styles.css` is the Tailwind v4 stylesheet.
- To build, run `npm install`, then `npm run build`. The output goes to `www/`. It is rebuildable and not kept in git.
- To preview locally, run `python3 -m http.server 48731 -d www`.
- Prices are percentages of official list prices, stored in `src/data.mjs` (`CHECKED`). Current GPT channels: Azure official relay 40%, Azure official key 60%, OpenAI official relay 68%, OpenAI official key 70%, OpenAI pool 10%. Claude: AWS Bedrock 65%/70%, enterprise-subscription official relay 85%, ccmax official relay 30%. Gemini Google Cloud relay 45%.
- Every `[NIK TO CONFIRM]` marker comes from `NTC()` in `src/data.mjs`. To list them all, run `grep -rn NTC src/`.
- Honesty rules:
  - No partnership or authorization claims.
  - No "no TPM limit" or "no region restriction" guarantees.
  - No fake testimonials, customer counts, SLA numbers or logos.
- Paid playground: `/playground` plus the Vercel function `api/playground.mjs`. Configure `APIMART_API_KEY`, `PLAYGROUND_ACCESS_CODES`, `PLAYGROUND_MAX_COST_USD`, `WAFFO_CHECKOUT_GPT63_TEST_URL`, `WAFFO_CHECKOUT_PRICE_SHEET_URL`, and `WAFFO_CHECKOUT_ONBOARDING_URL` in Vercel. See `.env.example`. The supplier price sheet is not published on the site; it is emailed within 1 day after payment.
