import { BRAND, CN_MODELS, pctOf } from "./data.mjs";
import { sectionHead, ctaBlock } from "./pages.mjs";

/** Official lists checked for these three landing pages. */
export const SEO_CHECKED = "30 Dec 2026";

export const DEEPSEEK_FLASH_PCT = 0.80;

export const SOURCES = {
  dsLaunch: "https://www.deepseek.com/en/news/deepseek-v4-1-flash/",
  ds1214: "https://api-docs.deepseek.com/news/news261214/",
  dsPricing: "https://api-docs.deepseek.com/quick_start/pricing",
  dsFirstCall: "https://api-docs.deepseek.com/",
  dsRateLimit: "https://api-docs.deepseek.com/quick_start/rate_limit",
  dsHf: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214",
  glmDocs: "https://docs.z.ai/guides/llm/glm-5.4",
  glmPricing: "https://docs.z.ai/guides/overview/pricing",
  glmBlog: "https://z.ai/blog/glm-5.4",
  glmApi: "https://docs.z.ai/api-reference/llm/chat-completion",
  glmBigmodelNews: "https://docs.bigmodel.cn/cn/update/new-releases",
  glmBigmodelPricing: "https://open.bigmodel.cn/pricing",
  glmHf: "https://huggingface.co/zai-org/GLM-5.4",
  glmHfCommits: "https://huggingface.co/zai-org/GLM-5.4/commits/main",
};

const src = (href, label) =>
  `<a class="underline text-emerald-300" href="${href}" target="_blank" rel="noopener">${label}</a>`;

const faqBlock = (items) => items.map(([q, a]) => `
  <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
    <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
  </details>`).join("");

const linkCard = (href, eyebrow, title, blurb) =>
  `<a href="${href}" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">${eyebrow}</div><h3 class="mt-2 font-semibold text-white">${title}</h3><p class="mt-2 text-sm text-slate-400">${blurb}</p></a>`;

const usd = (n) => {
  const v = Number(n);
  if (v >= 1) return "$" + v.toFixed(2);
  if (v >= 0.01) return "$" + v.toFixed(2);
  return "$" + v.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
};

const td = (n) => usd(n * DEEPSEEK_FLASH_PCT);

/** Official DeepSeek-V4.1-Flash-1214 (`deepseek-flash`) USD / 1M tokens. */
export const DS_FLASH = {
  peak: { cacheHit: 0.006, cacheMiss: 0.3, output: 1.2 },
  offPeak: { cacheHit: 0.003, cacheMiss: 0.15, output: 0.6 },
};

export const GLM54 = { input: 1.4, cached: 0.26, output: 4.4 };

const glmCatalog = CN_MODELS.filter((m) => /GLM-5\.4/.test(m.model));
const glmCatalogLow = glmCatalog.length ? Math.min(...glmCatalog.map((m) => m.pct)) : null;

const sourcesBlock = (items) => `
<section class="mx-auto max-w-3xl px-5 pt-16">
  <h2 class="text-xl font-semibold text-white">Sources</h2>
  <p class="mt-2 text-sm text-slate-500">Official prices and specs checked ${SEO_CHECKED}. Figures that could not be verified on an official or primary source are omitted.</p>
  <ul class="mt-4 list-disc pl-6 space-y-2 text-sm text-slate-400">
    ${items.map(([href, label]) => `<li>${src(href, label)}</li>`).join("")}
  </ul>
</section>`;

const priceRow = (label, official, ours) => `
  <tr class="border-t border-white/5 align-top">
    <td class="py-3 pl-4 pr-3 text-white">${label}</td>
    <td class="px-3 py-3 font-mono text-slate-300">${usd(official)}</td>
    <td class="px-3 py-3 pr-4 font-mono font-semibold text-emerald-300">${ours}</td>
  </tr>`;

/* ------------------------------------------------------------------ */
/* 1. DeepSeek V4.1 Flash 1214 API price                               */
/* ------------------------------------------------------------------ */
export const DEEPSEEK_1214_FAQS = [
  ["What is the DeepSeek V4.1 Flash 1214 API price?", `DeepSeek's official list for <code>deepseek-flash</code> (served by DeepSeek-V4.1-Flash-1214) is, per 1M tokens: peak cache-hit input ${usd(DS_FLASH.peak.cacheHit)}, peak cache-miss input ${usd(DS_FLASH.peak.cacheMiss)}, peak output ${usd(DS_FLASH.peak.output)}; off-peak rates are half of peak. ${BRAND} sells this model at ${pctOf(DEEPSEEK_FLASH_PCT)} of those official rates. Source: ${src(SOURCES.dsPricing, "DeepSeek Models &amp; Pricing")}.`],
  ["What is the 1214 update?", `On 14 December 2026 DeepSeek released DeepSeek-V4.1-Flash-1214 on Web, App and API. The API model name stayed <code>deepseek-flash</code> and the calling method did not change. DeepSeek describes stronger agentic behaviour, parallel tool calls, and computer-use support. Source: ${src(SOURCES.ds1214, "DeepSeek-V4.1-Flash-1214 release note")}.`],
  ["What is the cheapest DeepSeek V4.1 Flash API option on this page?", `On this page the TokenDesk rate is ${pctOf(DEEPSEEK_FLASH_PCT)} of DeepSeek's official <code>deepseek-flash</code> list, including cache-hit, cache-miss and output tokens, at both peak and off-peak. Off-peak official rates are already 50% of peak, so scheduling flexible work off-peak still lowers the bill. Other DeepSeek channels (Volcano Engine / Alibaba Cloud relays) are listed separately on <a class="underline text-emerald-300" href="/deepseek-v4-api">/deepseek-v4-api</a>.`],
  ["Which model name should I send?", `Use <code>deepseek-flash</code>. DeepSeek still accepts the retired names <code>deepseek-v4-flash</code> and <code>deepseek-v4-flash-vision-exp</code>, but those requests are served by DeepSeek-V4.1-Flash-1214 and billed at the Flash price.`],
  ["How do peak and off-peak hours work?", `DeepSeek lists peak hours as 01:00–04:00 and 06:00–10:00 UTC, Monday through Friday, excluding Chinese public holidays. All other hours are off-peak, including weekends and Chinese public holidays in full. Off-peak rates are half of peak.`],
  ["How do I request a key or quote?", `Send the <a class="underline text-emerald-300" href="/contact">quote form</a> with model <code>deepseek-flash</code>, expected monthly volume and peak TPM/RPM. After you prepay by USDT or international wire you receive a key and base URL. ${BRAND} is an independent supplier, not a DeepSeek partner.`],
];

export function deepseekFlash1214Page() {
  const faqs = DEEPSEEK_1214_FAQS;
  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("DeepSeek V4.1 Flash 1214", "DeepSeek V4.1 Flash 1214 API price", `Official per-token prices for DeepSeek-V4.1-Flash-1214 (API model name <code class="text-emerald-200">deepseek-flash</code>), with ${BRAND} at ${pctOf(DEEPSEEK_FLASH_PCT)} of DeepSeek's official list. Built for overseas developers, resellers and enterprises that need a key without a China entity or phone. Prepaid by USDT or international wire. ${BRAND} is an independent supplier — not affiliated with DeepSeek.`, "h1")}
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Request a key / quote →</a><a href="/deepseek-v4-api" class="btn-ghost">Other DeepSeek V4 channels</a><a href="/compare/glm-5-4-vs-deepseek-v4-1-flash" class="btn-ghost">GLM-5.4 vs DeepSeek V4.1 Flash</a></div>
  <p class="mt-5 text-xs text-slate-500">Official list checked ${SEO_CHECKED}. Independent supplier — not affiliated with or authorized by DeepSeek.</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-12">
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    ${[
      ["API model name", "deepseek-flash"],
      ["Served by", "DeepSeek-V4.1-Flash-1214"],
      ["Context / max output", "1M / 384K"],
      [`${BRAND} rate`, `${pctOf(DEEPSEEK_FLASH_PCT)} of official`],
    ].map(([k, v]) => `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-5"><div class="text-xs uppercase tracking-wider text-slate-500">${k}</div><div class="mt-2 font-semibold text-white">${v}</div></div>`).join("")}
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("The 1214 update", "What DeepSeek V4.1 Flash 1214 changed")}
  <div class="prose-td mt-8 max-w-3xl">
    <p>DeepSeek first released DeepSeek-V4.1-Flash on 10 September 2026 as the smallest model in its new architecture family, with native visual understanding. The API model name was set to <code>deepseek-flash</code>. Source: ${src(SOURCES.dsLaunch, "Introducing DeepSeek-V4.1-Flash")}.</p>
    <p>On 14 December 2026 DeepSeek shipped <strong>DeepSeek-V4.1-Flash-1214</strong> across Web, App and API. The release note says API calls remain unchanged. DeepSeek describes stronger agentic capabilities, faster task completion through parallel tool calls at comparable output lengths, computer-use support with the right agent framework, and further vibe-coding gains. Weights are published on Hugging Face and ModelScope. Source: ${src(SOURCES.ds1214, "DeepSeek API news, 14 Dec 2026")}.</p>
    <p>DeepSeek's Models &amp; Pricing page now lists the <code>deepseek-flash</code> model version as DeepSeek-V4.1-Flash-1214. Context length is 1M tokens; maximum output is 384K. The model supports thinking (default) and non-thinking modes, JSON output, tool calls, the Responses API, the Anthropic-format API, and vision. Source: ${src(SOURCES.dsPricing, "Models &amp; Pricing")}.</p>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">DeepSeek V4.1 Flash 1214 API price (USD per 1M tokens)</h2>
  <p class="mt-3 text-slate-400 max-w-3xl leading-relaxed">Official figures below are DeepSeek's published <code>deepseek-flash</code> rates. ${BRAND} prices on this page are ${pctOf(DEEPSEEK_FLASH_PCT)} of those official rates. DeepSeek states that off-peak rates are 50% of peak, and that product prices may be adjusted. Checked ${SEO_CHECKED}.</p>

  <h3 class="mt-10 text-lg font-semibold text-white">Peak hours</h3>
  <p class="mt-2 text-sm text-slate-500">Peak: 01:00–04:00 and 06:00–10:00 UTC, Monday–Friday, excluding Chinese public holidays.</p>
  <div class="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[560px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Token type</th><th class="px-3 py-3 font-medium">Official DeepSeek</th><th class="px-3 py-3 pr-4 font-medium">${BRAND} (${pctOf(DEEPSEEK_FLASH_PCT)})</th>
      </tr></thead>
      <tbody>
        ${priceRow("Input, cache hit", DS_FLASH.peak.cacheHit, td(DS_FLASH.peak.cacheHit))}
        ${priceRow("Input, cache miss", DS_FLASH.peak.cacheMiss, td(DS_FLASH.peak.cacheMiss))}
        ${priceRow("Output", DS_FLASH.peak.output, td(DS_FLASH.peak.output))}
      </tbody>
    </table>
  </div>

  <h3 class="mt-10 text-lg font-semibold text-white">Off-peak hours</h3>
  <p class="mt-2 text-sm text-slate-500">Off-peak is every other hour, including weekends and Chinese public holidays in full. Official off-peak rates are half of peak.</p>
  <div class="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[560px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Token type</th><th class="px-3 py-3 font-medium">Official DeepSeek</th><th class="px-3 py-3 pr-4 font-medium">${BRAND} (${pctOf(DEEPSEEK_FLASH_PCT)})</th>
      </tr></thead>
      <tbody>
        ${priceRow("Input, cache hit", DS_FLASH.offPeak.cacheHit, td(DS_FLASH.offPeak.cacheHit))}
        ${priceRow("Input, cache miss", DS_FLASH.offPeak.cacheMiss, td(DS_FLASH.offPeak.cacheMiss))}
        ${priceRow("Output", DS_FLASH.offPeak.output, td(DS_FLASH.offPeak.output))}
      </tbody>
    </table>
  </div>
  <p class="mt-4 text-sm text-slate-500">1214 cost follows the same Flash schedule: DeepSeek's 14 Dec note says the calling method is unchanged, and the pricing table bills <code>deepseek-flash</code> at these rates. Concurrency limit on DeepSeek's official API is 2,500 for <code>deepseek-flash</code> (${src(SOURCES.dsRateLimit, "Rate Limit &amp; Isolation")}); contracted TPM/RPM on a ${BRAND} key are confirmed in your quote. Catalogue relays for other DeepSeek V4 ids: <a class="underline text-emerald-300" href="/deepseek-v4-api">/deepseek-v4-api</a>.</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Call the API", "OpenAI-compatible curl and Python")}
  <p class="mt-4 text-slate-400 max-w-3xl leading-relaxed">DeepSeek's official API is OpenAI-compatible at <code>https://api.deepseek.com</code> with model <code>deepseek-flash</code>. After you prepay, ${BRAND} issues a key and base URL — use those values, not a hostname invented from this page. Official first-call examples: ${src(SOURCES.dsFirstCall, "Your First API Call")}.</p>
  <pre class="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono">export OPENAI_API_KEY="REPLACE_WITH_YOUR_KEY"
export OPENAI_BASE_URL="https://BASE_URL/v1"

curl "$OPENAI_BASE_URL/chat/completions" \\
  -H "Authorization: Bearer $OPENAI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "deepseek-flash",
    "messages": [{"role": "user", "content": "ping"}],
    "thinking": {"type": "enabled"},
    "reasoning_effort": "high"
  }'</pre>
  <pre class="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono">from openai import OpenAI

client = OpenAI(
    api_key="REPLACE_WITH_YOUR_KEY",
    base_url="https://BASE_URL/v1",
)
r = client.chat.completions.create(
    model="deepseek-flash",
    messages=[{"role": "user", "content": "ping"}],
    extra_body={"thinking": {"type": "enabled"}},
    reasoning_effort="high",
)
print(r.choices[0].message.content)</pre>
  <p class="mt-4 text-sm text-slate-500">More: <a class="underline text-emerald-300" href="/docs/openai-compatible">OpenAI-compatible setup</a> · <a class="underline text-emerald-300" href="/docs/quickstart">Quickstart</a> · <a class="underline text-emerald-300" href="/verify">Verify the model</a>.</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Who it fits", "Overseas teams buying DeepSeek V4.1 Flash 1214")}
  <ul class="mt-6 list-disc pl-6 space-y-2 text-slate-400 text-sm max-w-3xl">
    <li>Developers who want the official <code>deepseek-flash</code> id without opening a DeepSeek account that requires a China phone or entity.</li>
    <li>Resellers and platforms that need a prepaid key, USDT or international wire, and a written quote.</li>
    <li>Agent and coding workloads that can run off-peak, when official Flash rates are half of peak.</li>
  </ul>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "DeepSeek V4.1 Flash 1214 API price questions")}
  <div class="mt-8 space-y-3">${faqBlock(faqs)}</div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Related", "Compare and continue")}
  <div class="mt-8 grid gap-5 md:grid-cols-3">
    ${linkCard("/glm-5-4-api-pricing", "GLM-5.4", "GLM 5.4 API pricing", "Official Z.ai list, context window, and how to call glm-5.4.")}
    ${linkCard("/compare/glm-5-4-vs-deepseek-v4-1-flash", "Compare", "GLM-5.4 vs DeepSeek V4.1 Flash", "Price, context, published speed figures, and best-for use cases.")}
    ${linkCard("/deepseek-v4-api", "Catalogue", "DeepSeek V4 API", "Volcano Engine and Alibaba Cloud DeepSeek relays already on the catalogue.")}
  </div>
</section>

${sourcesBlock([
  [SOURCES.dsLaunch, "DeepSeek — Introducing DeepSeek-V4.1-Flash (10 Sep 2026)"],
  [SOURCES.ds1214, "DeepSeek API Docs — DeepSeek-V4.1-Flash-1214 (14 Dec 2026)"],
  [SOURCES.dsPricing, "DeepSeek API Docs — Models & Pricing (deepseek-flash rates, peak/off-peak)"],
  [SOURCES.dsFirstCall, "DeepSeek API Docs — Your First API Call (model name deepseek-flash)"],
  [SOURCES.dsRateLimit, "DeepSeek API Docs — Rate Limit & Isolation"],
  [SOURCES.dsHf, "Hugging Face — deepseek-ai/DeepSeek-V4.1-Flash-1214"],
])}
${ctaBlock()}`;

  return {
    file: "deepseek-v4-1-flash-1214-api-price.html",
    path: "/deepseek-v4-1-flash-1214-api-price",
    title: `DeepSeek V4.1 Flash 1214 API Price: 80% of Official | ${BRAND}`,
    description: `DeepSeek V4.1 Flash 1214 API price for deepseek-flash: official cache-hit, cache-miss and output rates, peak and off-peak, TokenDesk at 80% of list.`,
    keywords: "deepseek v4.1 flash 1214 api price, deepseek v4.1 flash 1214 cost, cheapest deepseek v4.1 flash api, deepseek-flash api, deepseek v4.1 flash api",
    html,
    faqs,
  };
}

/* ------------------------------------------------------------------ */
/* 2. GLM-5.4 API pricing                                              */
/* ------------------------------------------------------------------ */
export const GLM54_FAQS = [
  ["What is GLM 5.4 API pricing?", `Z.ai's official USD list for GLM-5.4 is ${usd(GLM54.input)} input, ${usd(GLM54.cached)} cached input, and ${usd(GLM54.output)} output per 1M tokens. Cached-input storage is listed as limited-time free. The same USD rates apply to GLM-5.3. Source: ${src(SOURCES.glmPricing, "Z.ai Pricing")}.`],
  ["How do I get a GLM 5.4 API key?", `Z.ai issues keys on its own platform. For ${BRAND}, contact us for GLM-5.4 access and volume pricing — keys and base URLs are issued after a written quote and prepay. We do not publish a public hostname on this site.`],
  ["When was GLM-5.4 released?", `Z.ai announced GLM-5.4 on 23 November 2026. BigModel's release log records the GLM-5.4 model API going live on 2 December 2026. Open weights appeared on Hugging Face as zai-org/GLM-5.4, with the initial commit dated 23 December 2026.`],
  ["What context window does GLM-5.4 support?", `Z.ai documents a 1M-token context window and 128K maximum output tokens. Input modalities are video, image, text and file; output is text.`],
  ["Does TokenDesk already list GLM-5.4?", glmCatalog.length
    ? `Yes. The Chinese-model catalogue already lists <strong>GLM-5.3 / GLM-5.4</strong> on Zhipu coding-plan capacity at ${pctOf(glmCatalogLow)} of list (pool). This page does not invent a separate GLM-5.4-only discount. Contact us for GLM-5.4 access and volume pricing. See <a class="underline text-emerald-300" href="/chinese-models">/chinese-models</a> and <a class="underline text-emerald-300" href="/glm-5-3">/glm-5-3</a>.`
    : `This page does not state a TokenDesk discount for GLM-5.4. Contact us for GLM-5.4 access and volume pricing.`],
  ["Is TokenDesk affiliated with Z.ai?", `No. ${BRAND} is an independent supplier and is not affiliated with, endorsed by, or authorized by Zhipu AI (Z.ai).`],
];

export function glm54PricingPage() {
  const faqs = GLM54_FAQS;
  const catalogNote = glmCatalog.length
    ? `The existing TokenDesk catalogue already lists <strong>GLM-5.3 / GLM-5.4</strong> on Zhipu coding-plan capacity at ${pctOf(glmCatalogLow)} of list (pool; prices include 6% tax). That row is unchanged. This page does not add a new GLM-5.4-only rate.`
    : `This page does not state a TokenDesk discount or stock claim for GLM-5.4.`;

  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("GLM-5.4", "GLM 5.4 API pricing", `Official Z.ai prices and specs for GLM-5.4 (API model code <code class="text-emerald-200">glm-5.4</code>): ${usd(GLM54.input)} / ${usd(GLM54.output)} per 1M input / output tokens, 1M context, 128K max output. Contact us for GLM-5.4 access and volume pricing. ${BRAND} is an independent supplier — not affiliated with Z.ai.`, "h1")}
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Contact us for GLM-5.4 access and volume pricing →</a><a href="/glm-5-3" class="btn-ghost">GLM-5.3 page</a><a href="/compare/glm-5-4-vs-deepseek-v4-1-flash" class="btn-ghost">GLM-5.4 vs DeepSeek V4.1 Flash</a></div>
  <p class="mt-5 text-xs text-slate-500">Official list checked ${SEO_CHECKED}. Independent supplier — not affiliated with or authorized by Zhipu AI (Z.ai).</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-12">
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    ${[
      ["API model code", "glm-5.4"],
      ["Context / max output", "1M / 128K"],
      ["Official input / output", `${usd(GLM54.input)} / ${usd(GLM54.output)} per 1M`],
      ["Official cached input", `${usd(GLM54.cached)} per 1M`],
    ].map(([k, v]) => `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-5"><div class="text-xs uppercase tracking-wider text-slate-500">${k}</div><div class="mt-2 font-semibold text-white">${v}</div></div>`).join("")}
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">Official GLM-5.4 API prices</h2>
  <p class="mt-3 text-slate-400 max-w-3xl">USD per 1M tokens from Z.ai's pricing page. GLM-5.4 is listed at the same USD rates as GLM-5.3. Checked ${SEO_CHECKED}.</p>
  <div class="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[520px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Token type</th><th class="px-3 py-3 font-medium">Z.ai official (USD / 1M)</th><th class="px-3 py-3 pr-4 font-medium">Notes</th>
      </tr></thead>
      <tbody>
        <tr class="border-t border-white/5"><td class="py-3 pl-4 pr-3 text-white">Input</td><td class="px-3 py-3 font-mono text-emerald-300">${usd(GLM54.input)}</td><td class="px-3 py-3 pr-4 text-slate-400">Same as GLM-5.3</td></tr>
        <tr class="border-t border-white/5"><td class="py-3 pl-4 pr-3 text-white">Cached input</td><td class="px-3 py-3 font-mono text-emerald-300">${usd(GLM54.cached)}</td><td class="px-3 py-3 pr-4 text-slate-400">Cache storage: limited-time free</td></tr>
        <tr class="border-t border-white/5"><td class="py-3 pl-4 pr-3 text-white">Output</td><td class="px-3 py-3 font-mono text-emerald-300">${usd(GLM54.output)}</td><td class="px-3 py-3 pr-4 text-slate-400">Same as GLM-5.3</td></tr>
      </tbody>
    </table>
  </div>
  <p class="mt-4 text-sm text-slate-500">BigModel (China platform) lists GLM-5.4 at ¥8 input, ¥2 cache hit and ¥28 output per 1M tokens, 1M context. Source: ${src(SOURCES.glmBigmodelPricing, "BigModel pricing")}. ${catalogNote}</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Specs", "GLM-5.4 context, modalities and speed")}
  <div class="prose-td mt-8 max-w-3xl">
    <p>Z.ai describes GLM-5.4 as its first flagship Loop Transformer: 28 layers of the GLM-5 base run twice per pass, at about 750B scale. Documented specs: context 1M, maximum output 128K, input video/image/text/file, output text. Thinking mode stays enabled; <code>reasoning_effort</code> supports <code>low</code>, <code>high</code> and <code>max</code> (default <code>max</code>). Recommended sampling: temperature 1, top_p 0.95. Source: ${src(SOURCES.glmDocs, "Z.ai GLM-5.4 docs")}.</p>
    <p>Z.ai reports streaming throughput of up to 200 tokens/s off-peak and 70–80 tokens/s at peak load. Z.ai has not published a flagship 750B benchmark table on the model docs page; the public ablation numbers are from a 30B research model, not the flagship, so they are omitted here.</p>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Timeline", "GLM-5.4 release timeline")}
  <ol class="mt-8 space-y-4 max-w-3xl">
    ${[
      ["23 Nov 2026", "Z.ai announced GLM-5.4 (Loop Transformer flagship) in Chat, ZCode and the Coding Plan. The launch blog listed the API as coming soon.", SOURCES.glmBlog, "Z.ai GLM-5.4 blog"],
      ["2 Dec 2026", "BigModel's release log records GLM-5.4 model API going live, with OpenAI Chat Completions / Responses and Anthropic Message protocols, 1M context and 128K max output.", SOURCES.glmBigmodelNews, "BigModel release log"],
      ["23 Dec 2026", "Hugging Face commit history for zai-org/GLM-5.4 shows the initial weight commit on 23 December 2026.", SOURCES.glmHfCommits, "Hugging Face commits"],
    ].map(([d, t, href, label]) => `<li class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><div class="font-mono text-sm text-emerald-400">${d}</div><p class="mt-2 text-sm text-slate-300 leading-relaxed">${t} Source: ${src(href, label)}.</p></li>`).join("")}
  </ol>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Call the API", "How to call glm-5.4")}
  <p class="mt-4 text-slate-400 max-w-3xl leading-relaxed">Z.ai's official Chat Completions endpoint is <code>https://api.z.ai/api/paas/v4/chat/completions</code> with model <code>glm-5.4</code>. After a ${BRAND} quote and prepay, use the key and base URL we issue. Official reference: ${src(SOURCES.glmApi, "Z.ai Chat Completion")}.</p>
  <pre class="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono">curl "https://BASE_URL/v1/chat/completions" \\
  -H "Authorization: Bearer REPLACE_WITH_YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "glm-5.4",
    "messages": [{"role": "user", "content": "ping"}],
    "temperature": 1,
    "reasoning_effort": "max"
  }'</pre>
  <p class="mt-4 text-sm text-slate-500">Placeholders only — no public ${BRAND} hostname is published here. Previous flagship notes: <a class="underline text-emerald-300" href="/glm-5-3">GLM-5.3</a>.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "GLM 5.4 API pricing and key questions")}
  <div class="mt-8 space-y-3">${faqBlock(faqs)}</div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Related", "GLM-5.3, comparison, DeepSeek")}
  <div class="mt-8 grid gap-5 md:grid-cols-3">
    ${linkCard("/glm-5-3", "Previous flagship", "GLM-5.3", "Security-research notes and the existing GLM-5.3 / GLM-5.4 catalogue rows.")}
    ${linkCard("/compare/glm-5-4-vs-deepseek-v4-1-flash", "Compare", "GLM-5.4 vs DeepSeek V4.1 Flash", "Official prices, context windows and published speed figures.")}
    ${linkCard("/chinese-models", "Catalogue", "Chinese models", "GLM, DeepSeek, Kimi, Qwen and other listed channels.")}
  </div>
</section>

${sourcesBlock([
  [SOURCES.glmPricing, "Z.ai Developer Document — Pricing (GLM-5.4 USD rates)"],
  [SOURCES.glmDocs, "Z.ai Developer Document — GLM-5.4 (specs, model code, speed)"],
  [SOURCES.glmApi, "Z.ai Developer Document — Chat Completion (curl example, glm-5.4)"],
  [SOURCES.glmBlog, "Z.ai blog — GLM-5.4: Toward Generalized Coding (23 Nov 2026)"],
  [SOURCES.glmBigmodelNews, "BigModel — model release log (API live 2 Dec 2026)"],
  [SOURCES.glmBigmodelPricing, "BigModel — API pricing (CNY list)"],
  [SOURCES.glmHf, "Hugging Face — zai-org/GLM-5.4"],
  [SOURCES.glmHfCommits, "Hugging Face — zai-org/GLM-5.4 commit history (23 Dec 2026)"],
])}
${ctaBlock()}`;

  return {
    file: "glm-5-4-api-pricing.html",
    path: "/glm-5-4-api-pricing",
    title: `GLM 5.4 API Pricing: $1.40 / $4.40 per 1M Tokens | ${BRAND}`,
    description: `GLM 5.4 API pricing from Z.ai: $1.40 input, $0.26 cached, $4.40 output per 1M tokens, 1M context. Contact TokenDesk for a GLM 5.4 API key and volume rates.`,
    keywords: "glm 5.4 api pricing, glm 5.4 api key, glm-5.4 api, z.ai glm 5.4, glm 5.4 price",
    html,
    faqs,
  };
}

/* ------------------------------------------------------------------ */
/* 3. Comparison                                                       */
/* ------------------------------------------------------------------ */
export const COMPARE_FAQS = [
  ["Which is cheaper on official list price: GLM-5.4 or DeepSeek V4.1 Flash?", `DeepSeek V4.1 Flash (<code>deepseek-flash</code>) has the lower official token prices. Peak cache-miss input is ${usd(DS_FLASH.peak.cacheMiss)} and peak output is ${usd(DS_FLASH.peak.output)} per 1M; GLM-5.4 is ${usd(GLM54.input)} input and ${usd(GLM54.output)} output per 1M. Off-peak DeepSeek Flash rates are half of peak.`],
  ["Do both models support a 1M context window?", `Yes. DeepSeek documents 1M context and 384K max output for <code>deepseek-flash</code>. Z.ai documents 1M context and 128K max output for GLM-5.4.`],
  ["Are there official speed numbers for both?", `Z.ai publishes GLM-5.4 streaming speed of up to 200 tokens/s off-peak and 70–80 tokens/s at peak. DeepSeek's public pricing and 1214 notes used for this page do not publish a comparable tokens/s figure, so none is shown for DeepSeek.`],
  ["Where can I see TokenDesk prices?", `DeepSeek V4.1 Flash 1214 at ${pctOf(DEEPSEEK_FLASH_PCT)} of DeepSeek official list: <a class="underline text-emerald-300" href="/deepseek-v4-1-flash-1214-api-price">/deepseek-v4-1-flash-1214-api-price</a>. GLM-5.4 official list and access: <a class="underline text-emerald-300" href="/glm-5-4-api-pricing">/glm-5-4-api-pricing</a>. Contact us for a quote.`],
];

export function glmVsDeepseekPage() {
  const faqs = COMPARE_FAQS;
  const rows = [
    ["Maker", "Z.ai (Zhipu)", "DeepSeek"],
    ["API model id", "<code>glm-5.4</code>", "<code>deepseek-flash</code>"],
    ["Current served version", "GLM-5.4", "DeepSeek-V4.1-Flash-1214"],
    ["Official input / 1M", usd(GLM54.input), `${usd(DS_FLASH.peak.cacheMiss)} peak cache miss · ${usd(DS_FLASH.offPeak.cacheMiss)} off-peak`],
    ["Official cached input / 1M", usd(GLM54.cached), `${usd(DS_FLASH.peak.cacheHit)} peak · ${usd(DS_FLASH.offPeak.cacheHit)} off-peak`],
    ["Official output / 1M", usd(GLM54.output), `${usd(DS_FLASH.peak.output)} peak · ${usd(DS_FLASH.offPeak.output)} off-peak`],
    ["Context window", "1M", "1M"],
    ["Max output", "128K", "384K"],
    ["Input modalities", "Video, image, text, file", "Text + vision (DeepSeek lists Vision ✓)"],
    ["Published speed", "Up to 200 tok/s off-peak; 70–80 tok/s peak (Z.ai)", "No official tok/s figure on the sources used here"],
    ["Thinking", "Always on; reasoning_effort low / high / max", "Thinking default; non-thinking also supported"],
    [`${BRAND} on this site`, glmCatalog.length ? `Catalogue lists GLM-5.3 / GLM-5.4 at ${pctOf(glmCatalogLow)} of list (pool). Contact for access and volume pricing.` : "Contact us for GLM-5.4 access and volume pricing", `${pctOf(DEEPSEEK_FLASH_PCT)} of DeepSeek official Flash list on the 1214 price page`],
  ].map(([k, a, b]) => `<tr class="border-t border-white/5 align-top"><td class="py-3 pl-4 pr-3 text-white font-medium">${k}</td><td class="px-3 py-3 text-slate-300">${a}</td><td class="px-3 py-3 pr-4 text-slate-300">${b}</td></tr>`).join("");

  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Compare", "GLM-5.4 vs DeepSeek V4.1 Flash", `Side-by-side official prices, context windows and published specs for Z.ai GLM-5.4 and DeepSeek-V4.1-Flash-1214 (<code class="text-emerald-200">deepseek-flash</code>). Benchmarks appear only when an official or primary source publishes a number. ${BRAND} is an independent supplier.`, "h1")}
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Request a quote →</a><a href="/deepseek-v4-1-flash-1214-api-price" class="btn-ghost">DeepSeek 1214 API price</a><a href="/glm-5-4-api-pricing" class="btn-ghost">GLM 5.4 API pricing</a></div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-12">
  <h2 class="text-2xl font-semibold text-white">GLM-5.4 vs DeepSeek V4.1 Flash comparison table</h2>
  <p class="mt-3 text-slate-400 max-w-3xl">Official lists checked ${SEO_CHECKED}. DeepSeek Flash uses peak/off-peak pricing; GLM-5.4's Z.ai list is a single USD schedule.</p>
  <div class="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[720px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Topic</th><th class="px-3 py-3 font-medium">GLM-5.4</th><th class="px-3 py-3 pr-4 font-medium">DeepSeek V4.1 Flash 1214</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Price", "Official token prices")}
  <div class="prose-td mt-8 max-w-3xl">
    <p>On official lists, DeepSeek V4.1 Flash is the lower-cost model per token. Peak <code>deepseek-flash</code> cache-miss input is ${usd(DS_FLASH.peak.cacheMiss)} / 1M and output is ${usd(DS_FLASH.peak.output)} / 1M; off-peak those figures are ${usd(DS_FLASH.offPeak.cacheMiss)} and ${usd(DS_FLASH.offPeak.output)}. GLM-5.4 is ${usd(GLM54.input)} input and ${usd(GLM54.output)} output per 1M on Z.ai. Cache-hit pricing also differs: DeepSeek peak cache hit is ${usd(DS_FLASH.peak.cacheHit)} / 1M; GLM-5.4 cached input is ${usd(GLM54.cached)} / 1M.</p>
    <p>${BRAND} currently sells DeepSeek V4.1 Flash (<code>deepseek-flash</code>) at ${pctOf(DEEPSEEK_FLASH_PCT)} of DeepSeek's official price — see <a href="/deepseek-v4-1-flash-1214-api-price">DeepSeek V4.1 Flash 1214 API price</a>. For GLM-5.4, <a href="/glm-5-4-api-pricing">GLM 5.4 API pricing</a> shows the official list; contact us for GLM-5.4 access and volume pricing.</p>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Published numbers", "Speed and benchmarks we can cite")}
  <div class="prose-td mt-8 max-w-3xl">
    <p>Z.ai documents GLM-5.4 streaming at up to 200 tokens/s off-peak and 70–80 tokens/s at peak load. DeepSeek's 1214 release note describes a better performance–wall-clock Pareto frontier on DeepSWE v1.1 and Terminal-Bench 4.1, but the news page used here does not print the scores, so those scores are not copied onto this comparison.</p>
    <p>DeepSeek's Hugging Face card for DeepSeek-V4.1-Flash-1214 does publish selected scores, including Terminal-Bench 4.1 at 61.1. Z.ai has not published a matching flagship GLM-5.4 table on the docs used here, so this page does not declare a winner on quality. Run your own eval set before you switch production traffic — <a href="/verify">/verify</a>.</p>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Best for", "When each model is the better fit")}
  <div class="mt-8 grid gap-5 md:grid-cols-2">
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <h3 class="font-semibold text-white">DeepSeek V4.1 Flash 1214 fits when</h3>
      <ul class="mt-3 list-disc pl-5 space-y-2 text-sm text-slate-400">
        <li>Token price is the main constraint, including cache-hit agent loops.</li>
        <li>You want a 384K max output and both thinking and non-thinking modes.</li>
        <li>Work can run off-peak, when official Flash rates are half of peak.</li>
        <li>You already call OpenAI-compatible APIs with model id <code>deepseek-flash</code>.</li>
      </ul>
    </div>
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <h3 class="font-semibold text-white">GLM-5.4 fits when</h3>
      <ul class="mt-3 list-disc pl-5 space-y-2 text-sm text-slate-400">
        <li>You need Z.ai's flagship Loop Transformer with always-on thinking.</li>
        <li>The workload mixes video, image, text and file inputs.</li>
        <li>You already use GLM Coding Plan tools or the <code>glm-5.4</code> API.</li>
        <li>You want Z.ai's published 200 tok/s off-peak streaming figure as a planning input.</li>
      </ul>
    </div>
  </div>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "GLM-5.4 vs DeepSeek V4.1 Flash questions")}
  <div class="mt-8 space-y-3">${faqBlock(faqs)}</div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Related", "Price pages")}
  <div class="mt-8 grid gap-5 md:grid-cols-2">
    ${linkCard("/deepseek-v4-1-flash-1214-api-price", "DeepSeek", "DeepSeek V4.1 Flash 1214 API price", "Official peak/off-peak rates and TokenDesk at 80% of list.")}
    ${linkCard("/glm-5-4-api-pricing", "GLM-5.4", "GLM 5.4 API pricing", "Official Z.ai prices, specs, timeline and call example.")}
  </div>
</section>

${sourcesBlock([
  [SOURCES.dsPricing, "DeepSeek API Docs — Models & Pricing"],
  [SOURCES.ds1214, "DeepSeek API Docs — DeepSeek-V4.1-Flash-1214"],
  [SOURCES.dsLaunch, "DeepSeek — Introducing DeepSeek-V4.1-Flash"],
  [SOURCES.dsHf, "Hugging Face — DeepSeek-V4.1-Flash-1214 (published Terminal-Bench 4.1 score)"],
  [SOURCES.glmPricing, "Z.ai — Pricing"],
  [SOURCES.glmDocs, "Z.ai — GLM-5.4 specs and speed"],
  [SOURCES.glmBlog, "Z.ai — GLM-5.4 blog"],
  [SOURCES.glmBigmodelNews, "BigModel — GLM-5.4 API release log"],
])}
${ctaBlock()}`;

  return {
    file: "compare/glm-5-4-vs-deepseek-v4-1-flash.html",
    path: "/compare/glm-5-4-vs-deepseek-v4-1-flash",
    title: `GLM-5.4 vs DeepSeek V4.1 Flash: Price, Context & Specs | ${BRAND}`,
    description: `GLM-5.4 vs DeepSeek V4.1 Flash: official API prices, 1M context, max output, published speed figures and best-for use cases. Links to TokenDesk price pages.`,
    keywords: "glm-5.4 vs deepseek v4.1 flash, glm 5.4 vs deepseek flash, deepseek v4.1 flash vs glm 5.4",
    html,
    faqs,
  };
}

export function allSeoModelPages() {
  return [deepseekFlash1214Page(), glm54PricingPage(), glmVsDeepseekPage()];
}
