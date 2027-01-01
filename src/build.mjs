import { mkdirSync, writeFileSync, rmSync, copyFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { BRAND, SITE_URL, LIST_ONLY_MODELS } from "./data.mjs";
import { page } from "./layout.mjs";
import { buildLlmsTxt, buildLlmsFullTxt, buildRobotsTxt } from "./llms.mjs";
import { allModelPageEntries, allListOnlyModelPages } from "./model-pages.mjs";
import { listOverseasModels } from "./models-catalog.mjs";
import { faqPageLd, pricingOffersLd } from "./schema.mjs";
import * as P from "./pages.mjs";
import * as S from "./seo-pages.mjs";
import * as L from "./landing-pages.mjs";
import { glmPage } from "./glm-page.mjs";
import { playgroundPage } from "./playground-page.mjs";
import { gptAdaPage } from "./gpt-ada-page.mjs";
import { allSeoModelPages } from "./seo-model-pages.mjs";
import { allGeoPages } from "./geo-pages.mjs";
import { allKeywordPages } from "./keyword-pages.mjs";
import { channelsIndex, allChannelPages } from "./channel-pages.mjs";
import { compareHub, allComparePairPages } from "./compare-pages.mjs";
import { appsIndex, appsCursor, appsClaudeCode } from "./apps-pages.mjs";
import { catalogModels } from "./price-catalog.mjs";
import { fmt } from "./data.mjs";
import { CORE_PATHS, LOCALES, PAGE_META, hreflangMap, localizedPath, rewriteLocaleLinks, translateHtml } from "./i18n.mjs";
import p1 from "./posts/p1.mjs"; import p2 from "./posts/p2.mjs"; import p3 from "./posts/p3.mjs";
import p4 from "./posts/p4.mjs"; import p5 from "./posts/p5.mjs"; import p6 from "./posts/p6.mjs";
import p7 from "./posts/p7.mjs"; import p8 from "./posts/p8.mjs"; import p9 from "./posts/p9.mjs";
import p10 from "./posts/p10.mjs";
import p11 from "./posts/p11.mjs"; import p12 from "./posts/p12.mjs"; import p13 from "./posts/p13.mjs";
import p14 from "./posts/p14.mjs"; import p15 from "./posts/p15.mjs";

const OUT = fileURLToPath(new URL("../www/", import.meta.url));
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT + "blog", { recursive: true });
mkdirSync(OUT + "docs", { recursive: true });
mkdirSync(OUT + "compare", { recursive: true });
mkdirSync(OUT + "use-cases", { recursive: true });
mkdirSync(OUT + "models", { recursive: true });
mkdirSync(OUT + "channels", { recursive: true });
mkdirSync(OUT + "apps", { recursive: true });

const words = (h) => h.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
const posts = [p1, p2, p6, p7, p8, p9, p3, p4, p5, p10, p11, p12, p13, p14, p15].map((p) => ({
  ...p, words: words(p.html), minutes: Math.max(4, Math.round(words(p.html) / 220)),
}));

const strip = (s) => s.replace(/<[^>]+>/g, "");
const home = P.home(posts);
const proxyPage = L.openaiApiProxy();
const bedrockPage = L.claudeBedrockRelay();
const deepseekPage = L.deepseekV4Api();
const glm53Page = glmPage();
const gptAda = gptAdaPage();
const out = [
  ["index.html", "/", `${BRAND}: Cheap OpenAI, Claude & Gemini API Relay (30% of List)`, "GPT, Claude, Gemini & DeepSeek APIs from 30% of list. Supply type stated per channel, refundable prepaid balance, USDT or bank wire. No minimum order; B2B only.", home.html,
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: home.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) },
    undefined, "cheap openai api, openai api proxy, claude api relay, gemini api discount, azure openai key, llm api reseller"],
  ["pricing.html", "/pricing", `LLM API Pricing: GPT, Claude & Gemini from 30% of List | ${BRAND}`, "Compare transparent per-channel rates for GPT, Claude and Gemini: official keys, cloud relays or pools, refundable prepaid balance. No minimum order; B2B only.", P.pricing(), [pricingOffersLd(), faqPageLd(P.PRICING_FAQS)],
    undefined, "openai api pricing discount, cheap claude api, azure openai pricing, llm api rate comparison"],
  ["chinese-models.html", "/chinese-models", `Chinese LLM APIs from 35% of List: DeepSeek, Qwen, GLM & Kimi`, "DeepSeek V4, Qwen, GLM & Kimi APIs from 35% of official list, tax included. Zhipu, Volcano Engine and Alibaba Cloud channels; USDT or bank transfer.", P.chinese(),
    undefined, undefined, "deepseek api discount, qwen api proxy, kimi api relay, chinese llm api"],
  ["openai-api-proxy.html", "/openai-api-proxy", `OpenAI API Proxy: Cheap GPT Relay from 40% of List | ${BRAND}`, "Route OpenAI-compatible requests through a labelled Azure or OpenAI official relay from 40% of list. Contracted TPM/RPM, USDT or bank wire, test credit.", proxyPage.html, faqPageLd(proxyPage.faqs),
    undefined, "openai api proxy, cheap openai api, openai api relay, gpt api proxy, openai compatible api"],
  ["claude-bedrock-relay.html", "/claude-bedrock-relay", `Claude Bedrock Relay: 65-70% of Anthropic List | ${BRAND}`, "Call Claude through an AWS Bedrock official relay from 65% of Anthropic list (70% channel B), plus ccmax at 30%. Prompt caching and Claude Code ready.", bedrockPage.html, faqPageLd(bedrockPage.faqs),
    undefined, "claude bedrock relay, aws bedrock claude, cheap claude api, claude api proxy, claude code api"],
  ["deepseek-v4-api.html", "/deepseek-v4-api", `DeepSeek V4 API: Access Outside China from 40% of List | ${BRAND}`, "DeepSeek V4 Pro and Flash API access outside China from 40-55% of list via Volcano Engine and Alibaba Cloud relays. Tax included; USDT or bank transfer.", deepseekPage.html, faqPageLd(deepseekPage.faqs),
    undefined, "deepseek v4 api, deepseek api pricing, deepseek api outside china, chinese llm api, deepseek relay"],
  ["glm-5-3.html", "/glm-5-3", `GLM-5.3 API: The Open-Weight Model Security Teams Are Testing | ${BRAND}`, "GLM-5.3 is the most cyber-capable open-weight model per NIST CAISI and the subject of Anthropic's September 2026 report. GLM-5.3 / 5.4 API from 35% of list, tax included.", glm53Page.html,
    undefined, undefined, "glm-5.3 api, glm 5.3, zhipu glm api, z.ai glm-5.3, open-weight model, abliteration"],
  [gptAda.file, gptAda.path, gptAda.title, gptAda.description, gptAda.html, faqPageLd(gptAda.faqs),
    undefined, gptAda.keywords],
  ...allSeoModelPages().map((p) => [p.file, p.path, p.title, p.description, p.html, faqPageLd(p.faqs),
    undefined, p.keywords]),
  ...allGeoPages().map((p) => [p.file, p.path, p.title, p.description, p.html, faqPageLd(p.faqs),
    undefined, p.keywords]),
  ...allKeywordPages().map((p) => [p.file, p.path, p.title, p.description, p.html, faqPageLd(p.faqs),
    undefined, p.keywords]),
  ["playground.html", "/playground", `GPT-6.3 Astra Live Test Playground & Paid Packs | ${BRAND}`, "Buy a $20 GPT-6.3 Astra live test pack, request the private multi-supplier price sheet after payment, or upgrade to $200 production onboarding. Live playground calls stay locked to gpt-6.3-astra.", playgroundPage(),
    undefined, undefined, "gpt-6.3 astra playground, gpt-6.3 astra api test, llm api test pack"],
  ["contact.html", "/contact", `Get a quote — ${BRAND}`, "Request a written quote for GPT, Claude, Gemini or Chinese-model API capacity. Prepaid by USDT or corporate bank transfer.", P.contact()],
  ["enterprise.html", "/enterprise", `Enterprise LLM API Capacity: High TPM/RPM & Contracts | ${BRAND}`, "Account tiers T3–T6, written quotes, contracts and corporate bank transfer. Built for high-volume production LLM workloads. No minimum order; B2B only.", P.enterprise(),
    undefined, undefined, "enterprise openai api, high tpm azure openai, dedicated llm capacity, bulk api credits"],
  ["resellers.html", "/resellers", `OpenAI API Reseller & Wholesale API Credits | ${BRAND}`, "Prepaid API supplier for businesses and resellers. Separate customer keys, labelled GPT/Claude/Gemini channels, USDT or bank transfer. No minimum order; B2B only.", P.resellers(), faqPageLd(P.RESELLERS_FAQS),
    undefined, "openai api reseller, wholesale api credits, openai api wholesale"],
  ["faq.html", "/faq", `FAQ — ${BRAND}`, "Supply types, rate limits, USDT and bank transfer, refunds, and how TokenDesk works.", P.faqPage(home.faqs), faqPageLd(home.faqs)],
  ["docs.html", "/docs", `Docs: getting started — ${BRAND}`, "From quote to first API call: prepay, receive key and base URL, call the OpenAI-compatible API.", P.docsHome()],
  ["docs/openai-compatible.html", "/docs/openai-compatible", `OpenAI-compatible setup — ${BRAND}`, "Curl and Python examples for TokenDesk's OpenAI-compatible API. Base URL and key are issued after you prepay.", P.docsOpenai()],
  ["docs/verify-model.html", "/docs/verify-model", `Verify the model — ${BRAND}`, "A one-hour checklist to confirm the upstream model matches what you paid for before you scale.", P.docsVerify()],
  ["blog.html", "/blog", `LLM API Guides: Rate Limits, Proxy vs Key & Cost Tips | ${BRAND}`, "Practical guides on comparing API supply types, stopping 429 rate limits and cutting production AI inference costs, with official prices checked on the page.", P.blogIndex(posts),
    undefined, undefined, "openai 429 error fix, api relay vs official key, reduce llm api cost"],
  ["terms.html", "/terms", `Terms of Service — ${BRAND}`, `Terms of Service for ${BRAND}.`, P.legal("terms")],
  ["privacy.html", "/privacy", `Privacy Policy — ${BRAND}`, `Privacy Policy for ${BRAND}.`, P.legal("privacy")],
  ["refund.html", "/refund", `Refund & Balance Policy — ${BRAND}`, `Refund and prepaid balance policy for ${BRAND}.`, P.legal("refund")],
  // SEO first batch (22)
  ["gpt-api.html", "/gpt-api", `GPT API channels for B2B — ${BRAND}`, "Prepaid GPT API: Azure official relay 40%, Azure official key 60%, OpenAI official relay 68%, OpenAI official key 70%, OpenAI pool 10%. Supply type labelled. USDT or corporate bank transfer.", S.gptApi(), faqPageLd(S.GPT_API_FAQS)],
  ["claude-api.html", "/claude-api", `Claude API channels for B2B — ${BRAND}`, "Prepaid Claude API via official relays: AWS Bedrock 65–70%, Anthropic enterprise-subscription 85%, ccmax 30% of list. USDT or bank transfer.", S.claudeApi(), faqPageLd(S.CLAUDE_API_FAQS)],
  ["gemini-api.html", "/gemini-api", `Gemini API channels for B2B — ${BRAND}`, "Prepaid Gemini API via Google Cloud relay at 45% of list, including Nano Banana image models. Official relay.", S.geminiApi(), faqPageLd(S.GEMINI_API_FAQS)],
  ["models.html", "/models", `Models and channels index — ${BRAND}`, "Browse GPT, Claude, Gemini and Chinese-model families TokenDesk sells. Live rates on Pricing.", S.modelsIndex()],
  ["channels.html", "/channels", channelsIndex().title, channelsIndex().description, channelsIndex().html, faqPageLd(channelsIndex().faqs)],
  ...allChannelPages().map((p) => [p.file, p.path, p.title, p.description, p.html, faqPageLd(p.faqs)]),
  ["compare.html", "/compare", compareHub().title, compareHub().description, compareHub().html],
  ...allComparePairPages().map((p) => [p.file, p.path, p.title, p.description, p.html, faqPageLd(p.faqs)]),
  ["apps.html", "/apps", appsIndex().title, appsIndex().description, appsIndex().html],
  ["apps/cursor.html", "/apps/cursor", appsCursor().title, appsCursor().description, appsCursor().html, faqPageLd(appsCursor().faqs)],
  ["apps/claude-code.html", "/apps/claude-code", appsClaudeCode().title, appsClaudeCode().description, appsClaudeCode().html, faqPageLd(appsClaudeCode().faqs)],
  ["compare/supply-types.html", "/compare/supply-types", `Official key vs relay vs pool — ${BRAND}`, "Compare official API key, official relay and pool supply types before you buy GPT, Claude or Gemini capacity.", S.compareSupplyTypes()],
  ["compare/openrouter.html", "/compare/openrouter", `OpenRouter alternative for B2B — ${BRAND}`, "Prepaid OpenRouter alternative with USDT or bank transfer, labelled supply types and written quotes.", S.compareOpenrouter()],
  ["compare/azure-openai.html", "/compare/azure-openai", `Azure OpenAI vs OpenAI API — ${BRAND}`, "Compare Azure OpenAI and OpenAI API paths. Azure official relay 40% and official key 60%; OpenAI official relay 68%, official key 70%, and pool 10%.", S.compareAzureOpenai()],
  ["compare/buyers-checklist.html", "/compare/buyers-checklist", `Cheap API alternative checklist — ${BRAND}`, "Twelve due-diligence checks before moving OpenAI, Claude or Gemini spend to any reseller or relay.", S.compareBuyersChecklist()],
  ["pay-with-usdt.html", "/pay-with-usdt", `Pay for AI API with USDT — ${BRAND}`, "Prepaid USDT for GPT, Claude and Gemini API capacity. Networks and address are confirmed on your written quote. No minimum order.", S.payWithUsdt(), faqPageLd(S.PAY_USDT_FAQS)],
  ["pay-with-bank-transfer.html", "/pay-with-bank-transfer", `Pay by corporate bank transfer — ${BRAND}`, "对公转账 / corporate wire for prepaid AI API capacity. Bank details issued on the quote only.", S.payWithBankTransfer(), faqPageLd(S.PAY_BANK_FAQS)],
  ["wholesale.html", "/wholesale", `Wholesale / volume prepaid API — ${BRAND}`, "Volume prepaid LLM API capacity quoted to your spend and peak TPM/RPM. No invented public tier table.", S.wholesale()],
  ["procurement.html", "/procurement", `LLM API procurement for teams — ${BRAND}`, "How teams procure GPT, Claude and Gemini API capacity: supply-type diligence, payment and documents.", S.procurement()],
  ["verify.html", "/verify", `Verify the model before you scale — ${BRAND}`, "Confirm model id, quality and billing before you put production traffic on any AI API supplier.", S.verifyPage()],
  ["docs/quickstart.html", "/docs/quickstart", `Quickstart: quote → first call — ${BRAND}`, "From written quote and prepay to your first OpenAI-compatible API call with TokenDesk.", S.docsQuickstart()],
  ["docs/claude-code.html", "/docs/claude-code", `Claude Code setup — ${BRAND}`, "Point Claude Code at a prepaid Claude channel using the key and base URL from your quote.", S.docsClaudeCode()],
  ["docs/cursor.html", "/docs/cursor", `Cursor custom API setup — ${BRAND}`, "Configure Cursor with a prepaid OpenAI-compatible base URL and API key from TokenDesk.", S.docsCursor()],
  ["docs/codex.html", "/docs/codex", `Codex CLI setup — ${BRAND}`, "Wire Codex-style CLIs to a prepaid GPT channel with key and base URL placeholders from your quote.", S.docsCodex()],
  ["use-cases/ai-coding-tools.html", "/use-cases/ai-coding-tools", `AI coding tools on prepaid channels — ${BRAND}`, "Run Claude Code, Cursor and Codex on prepaid GPT/Claude channels with labelled supply types.", S.useAiCodingTools()],
  ["use-cases/agent-workloads.html", "/use-cases/agent-workloads", `Agent workloads on prepaid capacity — ${BRAND}`, "Multi-model agents and automation on prepaid GPT, Claude and Gemini capacity.", S.useAgentWorkloads()],
  ["use-cases/overseas-teams.html", "/use-cases/overseas-teams", `Overseas / multi-region teams — ${BRAND}`, "USDT or corporate bank transfer for GPT/Claude API capacity across regions. Honest region note.", S.useOverseasTeams()],
  ["about.html", "/about", `About ${BRAND}`, "Who TokenDesk is: independent prepaid API supplier for GPT, Claude, Gemini and Chinese models.", S.aboutPage()],
];
for (const p of posts) {
  const articleLd = { "@type": "Article", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, author: { "@type": "Organization", name: BRAND }, publisher: { "@type": "Organization", name: BRAND }, mainEntityOfPage: SITE_URL + "/blog/" + p.slug };
  const jsonld = (p.faqs && p.faqs.length)
    ? [articleLd, faqPageLd(p.faqs)]
    : articleLd;
  out.push([`blog/${p.slug}.html`, `/blog/${p.slug}`, `${p.title} — ${BRAND}`, p.description, P.article(p, posts.filter((o) => o !== p).slice(0, 5)),
    jsonld, "article"]);
}
const modelPages = [...allModelPageEntries(), ...allListOnlyModelPages()];
for (const mp of modelPages) {
  out.push([mp.file, mp.path, mp.title, mp.description, mp.body, mp.jsonld]);
}
for (const [file, path, title, description, body, jsonld, type, keywords] of out) {
  const altUrls = CORE_PATHS.includes(path) ? hreflangMap(path) : null;
  writeFileSync(OUT + file, page({
    title, description, keywords, path, body, jsonld, type,
    lang: "en",
    locale: "en",
    altUrls,
  }));
}
for (const locale of LOCALES.filter((l) => l.id !== "en")) {
  mkdirSync(OUT + locale.id, { recursive: true });
  for (const path of CORE_PATHS) {
    const row = out.find((item) => item[1] === path);
    if (!row) continue;
    const [, , title, description, body, jsonld, type, keywords] = row;
    const meta = PAGE_META[path]?.[locale.id];
    const locTitle = meta ? meta[0] : `${title} | ${locale.native}`;
    const locDesc = meta ? meta[1] : `${description} (${locale.native})`;
    let html = page({
      title: locTitle,
      description: locDesc,
      keywords,
      path,
      body,
      jsonld,
      type,
      lang: locale.htmlLang,
      locale: locale.id,
      altUrls: hreflangMap(path),
    });
    html = translateHtml(html, locale.id);
    html = rewriteLocaleLinks(html, locale.id);
    const file = path === "/" ? `${locale.id}/index.html` : `${locale.id}${path}.html`;
    mkdirSync(OUT + file.split("/").slice(0, -1).join("/"), { recursive: true });
    writeFileSync(OUT + file, html);
  }
}
writeFileSync(OUT + "404.html", page({ title: `Not found — ${BRAND}`, description: "Page not found.", path: "/404", body: P.notFound() }).replace('<link rel="canonical"', '<meta name="robots" content="noindex"><link rel="canonical"'));

const today = new Date().toISOString().slice(0, 10);
mkdirSync(OUT + "sitemaps", { recursive: true });
const sitemapIndex = LOCALES.map((l) => `  <sitemap><loc>${SITE_URL}/sitemaps/${l.id}.xml</loc></sitemap>`).join("\n");
writeFileSync(OUT + "sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapIndex}\n</sitemapindex>\n`);
for (const locale of LOCALES) {
  const urls = locale.id === "en"
    ? out.filter(([, path]) => path !== "/zh").map(([, path]) => path)
    : CORE_PATHS;
  const body = urls.map((path) => {
    const loc = localizedPath(path, locale.id);
    const alts = CORE_PATHS.includes(path)
      ? LOCALES.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${SITE_URL}${localizedPath(path, l.id) === "/" ? "/" : localizedPath(path, l.id)}"/>`).join("\n") + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${path === "/" ? "/" : path}"/>`
      : "";
    return `  <url>\n    <loc>${SITE_URL}${loc === "/" ? "/" : loc}</loc>\n    <lastmod>${today}</lastmod>\n${alts}\n  </url>`;
  }).join("\n");
  writeFileSync(OUT + `sitemaps/${locale.id}.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`);
}
writeFileSync(OUT + "robots.txt", buildRobotsTxt());
const searchIndex = [
  ...listOverseasModels().map((e) => ({ title: e.model.id, path: e.path, extra: e.vendor.name })),
  ...LIST_ONLY_MODELS.map((m) => ({ title: m.displayName || m.id, path: `/models/${m.slug}`, extra: m.id })),
  { title: "Docs", path: "/docs", extra: "getting started" },
  { title: "Quickstart", path: "/docs/quickstart", extra: "docs" },
  { title: "OpenAI-compatible setup", path: "/docs/openai-compatible", extra: "docs curl python" },
  { title: "Cursor setup", path: "/docs/cursor", extra: "docs" },
  { title: "Claude Code setup", path: "/docs/claude-code", extra: "docs" },
  { title: "Verify the model", path: "/docs/verify-model", extra: "docs" },
  { title: "Models catalog", path: "/models", extra: "catalog" },
  { title: "Pricing", path: "/pricing", extra: "rates" },
];
writeFileSync(OUT + "search-index.json", JSON.stringify(searchIndex));
writeFileSync(OUT + "llms.txt", buildLlmsTxt());
writeFileSync(OUT + "llms-full.txt", buildLlmsFullTxt());
for (const m of catalogModels()) {
  mkdirSync(OUT + "models/" + m.slug, { recursive: true });
  const lines = [
    `# ${m.displayName}`,
    "",
    `> ${m.kind === "reference" ? "OpenRouter reference price; TokenDesk USD rate on quote." : "TokenDesk prepaid B2B channel prices."}`,
    "",
    `- Page: ${SITE_URL}${m.path}`,
    `- Model id: ${m.model.id}`,
    `- Vendor: ${m.vendorName}`,
    m.kind === "reference"
      ? `- Reference price: ${fmt(m.titleInput)} input / ${fmt(m.titleOutput)} output per 1M tokens (OpenRouter, not a TokenDesk quote)`
      : `- Title price: ${fmt(m.titleInput)} input / ${fmt(m.titleOutput)} output per 1M tokens (${m.titleChannel})`,
    "",
    "## Channels",
    "",
  ];
  if (m.kind === "tokendesk") {
    for (const c of m.channels) {
      lines.push(`- ${c.label}: ${fmt(c.price.input)} / ${fmt(c.price.output)}${c.price.cacheRead != null ? ` / cache ${fmt(c.price.cacheRead)}` : ""}`);
    }
  } else {
    lines.push("- No published TokenDesk USD channel price yet.");
  }
  lines.push("", "## Call example", "", "Use BASE_URL and REPLACE_WITH_YOUR_KEY from the quote. Do not invent a hostname.", "", "```", `curl https://BASE_URL/v1/chat/completions -H "Authorization: Bearer REPLACE_WITH_YOUR_KEY" -d '{"model":"${m.model.id}"}'`, "```", "");
  writeFileSync(OUT + `models/${m.slug}/llms.txt`, lines.join("\n"));
}
copyFileSync(new URL("./favicon.svg", import.meta.url), OUT + "favicon.svg");
if (existsSync(new URL("./og.png", import.meta.url))) copyFileSync(new URL("./og.png", import.meta.url), OUT + "og.png");
copyFileSync(new URL("./googlea050d084b5f189f3.html", import.meta.url), OUT + "googlea050d084b5f189f3.html");
copyFileSync(new URL("./BingSiteAuth.xml", import.meta.url), OUT + "BingSiteAuth.xml");
copyFileSync(new URL("./f6ebfa09c7ddab39ce6953389293659e.txt", import.meta.url), OUT + "f6ebfa09c7ddab39ce6953389293659e.txt");
console.log(`built ${out.length + 1} pages -> ${OUT} (${modelPages.length} model pages)`);
for (const p of posts) console.log(`  ${p.slug}: ${p.words} words`);

function vercelConfig() {
  // Keep the earlier gpt-6.3 URL working after the model was renamed to GPT-6.3 Astra.
  const redirects = [
    { source: "/models/gpt-6-3", destination: "/models/gpt-6-3-astra", statusCode: 308 },
    { source: "/gpt-6-3-api-pricing", destination: "/models/gpt-6-3-astra", statusCode: 308 },
    { source: "/models/gpt-ada", destination: "/gpt-ada", statusCode: 308 },
    { source: "/gpt-ada-api-pricing", destination: "/gpt-ada", statusCode: 308 },
    { source: "/api-pricing", destination: "/pricing", statusCode: 308 },
    { source: "/cursor-openai-compatible-api", destination: "/apps/cursor", statusCode: 301 },
    { source: "/zh", destination: "/zh-CN", statusCode: 301 },
    ...listOverseasModels().map(({ slug, path }) => ({
      source: `/${slug}-api-pricing`,
      destination: path,
      statusCode: 308,
    })),
  ];
  // Scanner clients (secret-scanning dorks, Nikto/Nuclei/SQLmap-style probes) are rejected by
  // proxy.ts before the CDN cache. Normal browsers, Googlebot and AI crawlers are untouched.
  const proxy = {
    entrypoint: "proxy.ts",
    matcher: ["/((?!styles\\.css|favicon\\.svg|og\\.png|api/).*)"],
  };
  const securityHeaders = [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ];
  return {
    cleanUrls: true,
    trailingSlash: false,
    headers: [
      { source: "/llms.txt", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] },
      { source: "/llms-full.txt", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] },
      { source: "/(.*)", headers: securityHeaders },
    ],
    proxy,
    redirects,
    buildCommand: "npm run build",
    outputDirectory: "www",
  };
}

const vercelJson = `${JSON.stringify(vercelConfig(), null, 2)}\n`;
writeFileSync(OUT + "vercel.json", vercelJson);
writeFileSync(fileURLToPath(new URL("../vercel.json", import.meta.url)), vercelJson);
console.log(`  aliases: ${listOverseasModels().length} /[slug]-api-pricing → /models/[slug] (308)`);
