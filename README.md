# TokenDesk (placeholder name) — preview site

This is the static B2B site that sells API access. The brand name "TokenDesk" is a placeholder.

- Source files are in `src/`:
  - `data.mjs` holds prices, models, tiers and the brand name.
  - `layout.mjs` holds the header, footer and disclaimer.
  - `pages.mjs` holds the page bodies.
  - `styles.css` is the Tailwind v4 stylesheet.
- To build, run `npm install`, then `npm run build`. The output goes to `www/`. It is rebuildable and not kept in git.
- To preview locally, run `python3 -m http.server 48731 -d www`.
- Prices are OpenAI official list prices (Standard tier, short context) taken from
  https://developers.openai.com/api/docs/pricing on 5 Dec 2026. The site shows 60% of each one.
  Update `GPT_MODELS` and `PRICES_CHECKED` in `src/data.mjs` whenever you re-check.
- Every `[NIK TO CONFIRM]` marker comes from `NTC()` in `src/data.mjs`. To list them all, run `grep -rn NTC src/`.
- Honesty rules:
  - No partnership or authorization claims.
  - No "no TPM limit" or "no region restriction" guarantees.
  - No fake testimonials, customer counts, SLA numbers or logos.
