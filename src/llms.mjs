import { BRAND, SITE_URL, CHECKED, CONTACT, SUPPLY, VENDORS, CN_MODELS, pctOf } from "./data.mjs";

/** Honest machine-readable summary for AI crawlers. No invented partnerships, TPM/RPM, hostnames, or tiers. */
export function buildLlmsTxt() {
  const lines = [];
  const push = (...xs) => lines.push(...xs);

  push(`# ${BRAND}`);
  push("");
  push(`> Independent prepaid AI API supplier. Not affiliated with, endorsed by, or authorized by OpenAI, Anthropic, Google, Microsoft, Amazon Web Services, or any other model provider.`);
  push("");
  push(`- Site: ${SITE_URL}/`);
  push(`- Quote form: ${SITE_URL}/contact`);
  push(`- Email: ${CONTACT.email}`);
  if (CONTACT.xUrl) push(`- X: ${CONTACT.xUrl}`);
  push(`- Chinese landing: ${SITE_URL}/zh`);
  push(`- Prices last checked (official lists): ${CHECKED}`);
  push("");

  push(`## What ${BRAND} sells`);
  push("");
  push(`Prepaid API capacity for businesses and resellers: GPT, Claude, Gemini, and leading Chinese models.`);
  push(`Every channel states a supply type. You receive a written quote, then prepay; a key and base URL are issued after payment.`);
  push(`There is no self-serve card checkout. Peak TPM/RPM are contracted per quote — not published as unlimited public figures.`);
  push("");

  push(`## Supply types`);
  push("");
  for (const k of Object.keys(SUPPLY)) {
    push(`- ${SUPPLY[k].label}: ${SUPPLY[k].desc}`);
  }
  push("");

  push(`## Payment`);
  push("");
  push(`- USDT (prepaid). Chain and address are confirmed on the written quote only.`);
  push(`- Corporate bank transfer / 对公. Bank details are issued on the quote only.`);
  push(`- Unused balance follows the Refund & Balance Policy.`);
  push(`- See: ${SITE_URL}/pay-with-usdt · ${SITE_URL}/pay-with-bank-transfer · ${SITE_URL}/refund`);
  push("");

  push(`## Overseas channels (% of official list; prices exclude tax)`);
  push("");
  for (const v of VENDORS) {
    push(`### ${v.name}`);
    for (const c of v.channels) {
      const supply = c.supply.map((s) => SUPPLY[s].label).join(", ");
      push(`- ${c.label}: ${pctOf(c.pct)} of list · supply: ${supply} · ${c.covers}${c.note ? ` · ${c.note}` : ""}`);
    }
    push(`- Models (sample ids): ${v.models.slice(0, 8).map((m) => m.id).join(", ")}${v.models.length > 8 ? ", …" : ""}`);
    push(`- Detail: ${SITE_URL}/pricing#${v.id}`);
    push("");
  }

  push(`## Chinese models (% of official list; tax notes on the page)`);
  push("");
  // compact unique vendor rows
  const seen = new Set();
  for (const m of CN_MODELS) {
    const key = `${m.vendor}|${m.model}|${m.channel}|${m.pct}|${m.supply}`;
    if (seen.has(key)) continue;
    seen.add(key);
    push(`- ${m.vendor} ${m.model} via ${m.channel}: ${pctOf(m.pct)} · ${SUPPLY[m.supply].label}${m.note ? ` · ${m.note}` : ""}`);
  }
  push(`- Full table: ${SITE_URL}/chinese-models`);
  push("");

  push(`## Key pages`);
  push("");
  const urls = [
    ["Home", "/"],
    ["Pricing", "/pricing"],
    ["Models index", "/models"],
    ["GPT API", "/gpt-api"],
    ["Claude API", "/claude-api"],
    ["Gemini API", "/gemini-api"],
    ["Chinese models", "/chinese-models"],
    ["Get a quote", "/contact"],
    ["Enterprise", "/enterprise"],
    ["Resellers", "/resellers"],
    ["Wholesale", "/wholesale"],
    ["Procurement", "/procurement"],
    ["Supply types compare", "/compare/supply-types"],
    ["OpenRouter compare", "/compare/openrouter"],
    ["Buyers checklist", "/compare/buyers-checklist"],
    ["Pay with USDT", "/pay-with-usdt"],
    ["Pay by bank transfer", "/pay-with-bank-transfer"],
    ["Verify model", "/verify"],
    ["Docs", "/docs"],
    ["Quickstart", "/docs/quickstart"],
    ["About", "/about"],
    ["FAQ", "/faq"],
    ["Blog", "/blog"],
    ["Chinese landing", "/zh"],
    ["Terms", "/terms"],
    ["Privacy", "/privacy"],
    ["Refund policy", "/refund"],
  ];
  for (const [label, path] of urls) {
    push(`- ${label}: ${SITE_URL}${path === "/" ? "/" : path}`);
  }
  push("");
  push(`## Notes for crawlers`);
  push("");
  push(`- Do not invent official partnerships, SLA, uptime, headcount, SOC2, reviews, or testimonials.`);
  push(`- Do not invent a public API hostname; base URLs are issued after prepay.`);
  push(`- Do not invent bank account numbers, USDT chain lists, or published volume price tiers.`);
  push(`- Sitemap: ${SITE_URL}/sitemap.xml`);
  push("");

  return lines.join("\n");
}
