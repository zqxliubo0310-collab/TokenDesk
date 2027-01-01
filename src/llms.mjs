import { BRAND, SITE_URL, CHECKED, CONTACT, SOURCES, SUPPLY, VENDORS, CN_MODELS, LIST_ONLY_MODELS, fmt, pctOf } from "./data.mjs";
import { listOverseasModels, modelSlug } from "./models-catalog.mjs";

/** Concise directory for AI crawlers. Real data only. */
export function buildLlmsTxt() {
  const lines = [];
  const p = (...xs) => lines.push(...xs);

  p(`# ${BRAND}`);
  p("");
  p(`> B2B prepaid API capacity supplier for GPT, Claude, Gemini, and leading Chinese AI models. Every channel states its supply type (Official key, Official relay, Pool, or Self-hosted). No minimum order; TokenDesk serves business (B2B) customers only.`);
  p("");
  p(`- Website: ${SITE_URL}/`);
  p(`- Official list prices checked: ${CHECKED}`);
  p(`- No minimum order; TokenDesk serves business (B2B) customers only.`);
  p(`- Payment: USDT or corporate bank transfer.`);
  p(`- Delivery: API key delivered immediately after payment.`);
  p(`- Billing: prepaid; unused balance is refundable.`);
  p(`- Testing: about $10 test credit available for official-relay keys only; no trial for official keys.`);
  p(`- No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available.`);
  p(`- Prices are quoted per model and supply type.`);
  p(`- Tax: GPT, Claude, and Gemini rates exclude tax; Chinese-model rates include 6% tax.`);
  p(`- Contact: ${CONTACT.email}${CONTACT.xUrl ? ` | X: ${CONTACT.xUrl}` : ""}`);
  p(`- Full per-model rates: ${SITE_URL}/llms-full.txt`);
  p("");

  p(`## Core pages`);
  p("");
  for (const [label, path] of [
    ["Pricing", "/pricing"],
    ["Models catalog", "/models"],
    ["Chinese models", "/chinese-models"],
    ["GPT / Claude / Gemini hubs", "/gpt-api"],
    ["GPT-6.3 Astra (official list price)", "/models/gpt-6-3-astra"],
    ["GPT-Ada model overview (inquiry only)", "/gpt-ada"],
    ["GPT-6.3 Astra paid playground and test packs", "/playground"],
    ["OpenAI API proxy", "/openai-api-proxy"],
    ["OpenAI API reseller (GPT channels for platforms)", "/openai-api-reseller"],
    ["OpenAI API wholesale (volume GPT purchasing)", "/openai-api-wholesale"],
    ["Bulk API credits (prepaid usage balance)", "/bulk-api-credits"],
    ["Gemini API reseller", "/gemini-api-reseller"],
    ["Claude Bedrock relay", "/claude-bedrock-relay"],
    ["DeepSeek V4 API", "/deepseek-v4-api"],
    ["DeepSeek V4.1 Flash 1214 API price", "/deepseek-v4-1-flash-1214-api-price"],
    ["GLM 5.4 API pricing", "/glm-5-4-api-pricing"],
    ["GLM-5.4 vs DeepSeek V4.1 Flash", "/compare/glm-5-4-vs-deepseek-v4-1-flash"],
    ["Get a quote", "/contact"],
    ["Enterprise", "/enterprise"],
    ["Resellers (hub: OpenAI API reseller and wholesale solutions)", "/resellers"],
    ["Docs", "/docs"],
    ["Pay with USDT", "/pay-with-usdt"],
    ["Pay by bank transfer", "/pay-with-bank-transfer"],
    ["Supply types", "/compare/supply-types"],
    ["Chinese landing", "/zh-CN"],
    ["About", "/about"],
    ["FAQ", "/faq"],
  ]) p(`- [${label}](${SITE_URL}${path})`);
  p("");

  p(`## Model llms.txt`);
  p("");
  for (const e of listOverseasModels()) p(`- [${e.model.id}](${SITE_URL}${e.path}/llms.txt)`);
  for (const m of LIST_ONLY_MODELS) p(`- [${m.displayName || m.id}](${SITE_URL}/models/${m.slug}/llms.txt)`);
  p("");

  p(`## Guides`);
  p("");
  for (const [label, path] of [
    ["OpenAI-compatible API relay", "/openai-compatible-api-relay"],
    ["OpenAI-compatible API wholesale supplier", "/openai-compatible-api-wholesale-supplier"],
    ["Cheap OpenAI API", "/cheap-openai-api"],
    ["Buy AI API tokens", "/buy-ai-api-tokens"],
    ["Resell AI API access", "/resell-ai-api"],
    ["OpenAI API alternative pricing", "/openai-api-alternative-pricing"],
    ["Azure OpenAI quota", "/azure-openai-quota"],
    ["Azure OpenAI rate limits", "/azure-openai-rate-limits"],
    ["Azure OpenAI S0 pricing tier", "/azure-openai-s0-pricing-tier"],
    ["OpenAI API rate limits", "/openai-api-rate-limits"],
    ["OpenAI API usage tiers", "/openai-api-usage-tiers"],
    ["OpenAI Scale Tier and priority", "/openai-scale-tier-priority"],
    ["TPM rate limit", "/tpm-rate-limit"],
    ["AI API budget limits", "/ai-api-budget-limits"],
    ["OpenAI API usage tracking", "/openai-api-usage-tracking"],
    ["Cursor integration", "/apps/cursor"],
    ["Claude Code integration", "/apps/claude-code"],
    ["Compare models", "/compare"],
    ["Channels", "/channels"],
    ["GPT-5.6 Sol API pricing", "/models/gpt-5-6-sol"],
  ]) p(`- [${label}](${SITE_URL}${path})`);
  p("");

  p(`## Overseas channel rates (% of official list; excl. tax)`);
  p("");
  for (const v of VENDORS) {
    for (const c of v.channels) {
      p(`- **${v.name} — ${c.label}** (${c.supply.map((s) => SUPPLY[s].label).join(", ")}): **${pctOf(c.pct)}** — ${c.covers}`);
    }
  }
  p("");

  p(`## Chinese-model channels (prices include 6% tax)`);
  p("");
  p(`Prepaid access to the Chinese models we list (DeepSeek, Kimi, GLM, Qwen, Seedance, Wan) via TokenDesk channels. Pay with USDT or corporate/international bank transfer. Teams that prefer not to open each Chinese cloud account themselves can request a quote — we do not claim to bypass any provider's own Terms of Service.`);
  p("");
  const seen = new Set();
  for (const m of CN_MODELS) {
    const key = `${m.vendor}|${m.model}|${m.channel}|${m.pct}`;
    if (seen.has(key)) continue;
    seen.add(key);
    p(`- **${m.vendor} ${m.model}** via ${m.channel} (${SUPPLY[m.supply].label}): **${pctOf(m.pct)}**${m.note ? ` — ${m.note}` : ""}`);
  }
  p("");

  p(`## Supply types`);
  p("");
  for (const k of Object.keys(SUPPLY)) p(`- ${SUPPLY[k].label}: ${SUPPLY[k].desc}`);
  p("");

  p(`## Notes`);
  p("");
  p(`- Testing: about $10 test credit available for official-relay keys only; no trial for official keys. Ask on the quote form (${SITE_URL}/contact#test-credit).`);
  p(`- Paid GPT-6.3 Astra browser testing is on ${SITE_URL}/playground. The $20 live test pack issues an access code after payment. The $20 full supplier price sheet is sent privately by email within 1 day (T+1) after payment confirmation; supplier prices are not published on that page.`);
  for (const m of LIST_ONLY_MODELS) {
    p(`- ${m.id}: sold at ${pctOf(m.pct)} of official list price — no channel discount is applied yet. No USD per-1M figure is published; it is confirmed in the written quote (${SITE_URL}/models/${m.slug}).`);
  }
  p(`- GPT-Ada: public overview only (${SITE_URL}/gpt-ada). Invitation-only OpenAI Voyager model and Microsoft Foundry private preview as of 21 Dec 2026. Inquire via ${SITE_URL}/contact. Not a supply guarantee.`);
  p(`- Do not invent official partnerships, SLA, uptime, SOC2, reviews, Azure tier quotas, or a public API hostname.`);
  p(`- Delivery: API key delivered immediately after payment. Base URL is issued with the key.`);
  p(`- /api-pricing redirects to ${SITE_URL}/pricing (the live channel tables).`);
  p(`- Sitemap: ${SITE_URL}/sitemap.xml`);
  p("");

  return lines.join("\n");
}

/** Full per-model official vs channel USD rates (overseas catalog). */
export function buildLlmsFullTxt() {
  const lines = [];
  const p = (...xs) => lines.push(...xs);

  p(buildLlmsTxt().trimEnd());
  p("");
  p("---");
  p("");
  p(`## Per-model token pricing (USD per 1M tokens)`);
  p("");
  p(`Overseas catalog below excludes tax. Official lists checked ${CHECKED}.`);
  p("");

  for (const v of VENDORS) {
    p(`### ${v.name}`);
    p(`Source: ${SOURCES[v.source] || v.sourceName}`);
    p(`Channels: ${v.channels.map((c) => `${c.label} ${pctOf(c.pct)} (${c.supply.map((s) => SUPPLY[s].label).join(", ")})`).join(" · ")}`);
    p(v.footnote);
    p("");
    p(`| Model | Official In/Out` + (v.models.some((m) => m.cache != null) ? "/Cache" : "") + ` | ${BRAND} channels | Page |`);
    p(`| --- | --- | --- | --- |`);
    for (const m of v.models) {
      const channels = v.channels.filter((c) => !m.only || m.only.includes(c.id));
      const official = m.cache != null
        ? `${fmt(m.in)} / ${fmt(m.out)} / ${fmt(m.cache)}`
        : `${fmt(m.in)} / ${fmt(m.out)}`;
      const rates = channels.map((c) => {
        let s = `${c.label}: ${fmt(m.in * c.pct)}/${fmt(m.out * c.pct)}`;
        if (m.cache != null) s += `/${fmt(m.cache * c.pct)}`;
        return s;
      }).join("; ");
      const slug = modelSlug(m.id);
      p(`| \`${m.id}\` | ${official} | ${rates} | ${SITE_URL}/models/${slug} |`);
    }
    p("");
  }

  p(`## Chinese models`);
  p("");
  p(`Chinese-model rows publish % of list (tax included), not a separate USD official in/out table in this catalog. See ${SITE_URL}/chinese-models.`);
  p("");

  return lines.join("\n");
}

export function buildRobotsTxt() {
  return `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}
