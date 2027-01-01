import { BRAND, CHECKED, SOURCES, SUPPLY, VENDORS, LIST_ONLY_MODELS, CONTACT, pctOf, fmt, channelById } from "./data.mjs";
import { listOverseasModels } from "./models-catalog.mjs";
import { sectionHead, ctaBlock, channelTable, modelTable, badge, badges, listOnlyTable, listOnlyForVendor, listOnlyFeature } from "./pages.mjs";
import { keyFactsBlock } from "./buyer-facts.mjs";
import { relatedGuidesBlock, vendorGuideLinks } from "./ia.mjs";
import { catalogModels, modelsForVendor } from "./price-catalog.mjs";
import { fmt as fmtPrice } from "./data.mjs";

const vendor = (id) => VENDORS.find((v) => v.id === id);
const ch = (vendorOrId, id) => channelById(vendorOrId, id);

const faqBlock = (items) => items.map(([q, a]) => `
  <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
    <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
  </details>`).join("");

export const GPT_API_FAQS = [
  ["Is there a minimum order?", `No minimum order; ${BRAND} serves business (B2B) customers only. Channels are labelled Official key or Official relay.`],
  ["What does Official relay mean here?", "We forward your requests to Azure OpenAI or OpenAI's API. You call our gateway with the key we issue after prepay. Testing: about $10 test credit available for official-relay keys only; no trial for official keys."],
  ["Do you publish TPM/RPM on this page?", "No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available."],
  ["Can I verify the model before scaling?", `Yes — run the checklist on <a class="underline text-emerald-300" href="/verify">/verify</a> and <a class="underline text-emerald-300" href="/docs/verify-model">/docs/verify-model</a>.`],
];

export const CLAUDE_API_FAQS = [
  ["Is this an Anthropic partnership?", `Channels are Official relay to AWS Bedrock. Prices are quoted per model and supply type.`],
  ["Why Bedrock relay?", "Two listed channels forward to AWS Bedrock (channel A and B differ in coverage and % of list). We also offer Anthropic enterprise-subscription and ccmax official relays — see the table above."],
  ["Does prompt caching apply?", "Where the upstream supports it, cache hits and writes are billed at the same percentage of their official rate. Confirm on your quote."],
];

export const GEMINI_API_FAQS = [
  ["Is there a minimum order for Gemini?", `No minimum order; ${BRAND} serves business (B2B) customers only. This is an Official relay channel.`],
  ["Do image models use the same %?", "Yes — the channel % applies to listed text and image models. Output image tokens are priced from Google's list at that percentage."],
];

export const PAY_BANK_FAQS = [
  ["Can I get banking details from this page?", "No. Account details are only on your written quote to reduce fraud."],
  ["Is USDT still available?", `Yes — see <a class="underline text-emerald-300" href="/pay-with-usdt">Pay with USDT</a>.`],
  ["Refunds?", `Unused prepaid balance follows the <a class="underline text-emerald-300" href="/refund">Refund &amp; Balance Policy</a>.`],
];


const secondaryCta = (href, label) =>
  `<div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Get a quote →</a><a href="${href}" class="btn-ghost">${label}</a></div>`;

const linkCard = (href, eyebrow, title, blurb) =>
  `<a href="${href}" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">${eyebrow}</div><h3 class="mt-2 font-semibold text-white">${title}</h3><p class="mt-2 text-sm text-slate-400">${blurb}</p></a>`;

const proseWrap = (inner) => `<div class="prose-td mt-8">${inner}</div>`;

// ---------- 1. GPT API ----------
export function gptApi() {
  const v = vendor("gpt");
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("GPT API", "GPT API channels for B2B teams", `Prepaid GPT capacity through labelled channels. Azure official relay ${pctOf(ch(v, "az").pct)} of list; Azure official key ${pctOf(ch(v, "az-key").pct)}; OpenAI official relay ${pctOf(ch(v, "oai").pct)}; OpenAI official key ${pctOf(ch(v, "oai-key").pct)}; OpenAI pool ${pctOf(ch(v, "oai-pool").pct)}. Supply type is stated on every row. Prices are quoted per model and supply type.`, "h1")}
  ${secondaryCta("/pricing", "Full pricing tables")}
</section>

${listOnlyFeature()}

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("What you get", "Prepaid GPT capacity, not a self-serve marketplace")}
  <div class="mt-8 grid gap-5 md:grid-cols-3">
    ${[
      ["Written quote", "Channel, % of list and supply type are confirmed before you pay. Prices are quoted per model and supply type. No minimum order."],
      ["Key + base URL", "Delivery: API key delivered immediately after payment. Payment: USDT or corporate bank transfer. Point OpenAI-compatible clients at the base URL."],
      ["Supply labelled", "Every channel shows Official key, Official relay or Pool — no vague “official partnership” claims."],
    ].map(([t,d]) => `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">${t}</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></div>`).join("")}
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">GPT channels</h2>
  <p class="mt-3 text-slate-400 max-w-2xl">Rates are a fixed percentage of <a class="underline text-emerald-300" href="${SOURCES.openai}" rel="noopener" target="_blank">OpenAI's published list</a>. Checked ${CHECKED}. Tax notes are on <a class="underline text-emerald-300" href="/pricing">Pricing</a>.</p>
  <div class="mt-6">${channelTable(v)}</div>
  <h3 class="mt-10 text-lg font-semibold text-white">All GPT models</h3>
  <div class="mt-4">${catalogTable(modelsForVendor("gpt"))}</div>
  <p class="mt-4 text-sm text-slate-500">Full model list and footnotes: <a class="underline text-emerald-300" href="/pricing#gpt">/pricing#gpt</a>. Deeper channel write-up: <a class="underline text-emerald-300" href="/blog/gpt-api-pricing-by-channel-2026">GPT API pricing by channel</a>.</p>
</section>
${relatedGuidesBlock({ heading: "GPT limits, quota and pricing guides", items: vendorGuideLinks("gpt") })}

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Billing", "Prepaid USDT or corporate bank transfer")}
  <div class="mt-8 grid gap-5 md:grid-cols-2">
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">How billing works</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">You prepay a balance. Usage deducts at the contracted rate. Unused balance follows the <a class="underline text-emerald-300" href="/refund">Refund &amp; Balance Policy</a>. Details: <a class="underline text-emerald-300" href="/pay-with-usdt">Pay with USDT</a> · <a class="underline text-emerald-300" href="/pay-with-bank-transfer">Bank transfer</a>.</p></div>
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">Setup</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">Channels speak OpenAI Chat Completions. After prepay you receive a base URL, key and model ids. See <a class="underline text-emerald-300" href="/docs/openai-compatible">OpenAI-compatible setup</a> and <a class="underline text-emerald-300" href="/docs/quickstart">Quickstart</a>.</p></div>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Who it fits", "Teams that already know their model mix")}
  <ul class="mt-6 list-disc pl-6 space-y-2 text-slate-400 text-sm max-w-3xl">
    <li>Product and agent teams that want GPT at a contracted % of list without card billing.</li>
    <li>Buyers comparing Azure OpenAI vs OpenAI API paths — see <a class="underline text-emerald-300" href="/compare/azure-openai">Azure OpenAI comparison</a>.</li>
    <li>Coding tools that take a custom base URL (Cursor, Codex) — <a class="underline text-emerald-300" href="/use-cases/ai-coding-tools">AI coding tools use case</a> and <a class="underline text-emerald-300" href="/cursor-openai-compatible-api">Cursor OpenAI-compatible API</a>.</li>
    <li>Buying prepaid GPT tokens — <a class="underline text-emerald-300" href="/buy-ai-api-tokens">buy AI API tokens</a>. Wholesale GPT supply — <a class="underline text-emerald-300" href="/openai-compatible-api-wholesale-supplier">OpenAI-compatible wholesale supplier</a>.</li>
    <li>Teams searching for an OpenAI API proxy — the dedicated <a class="underline text-emerald-300" href="/openai-api-proxy">OpenAI API proxy guide</a> explains the relay model, channels and verification.</li>
    <li>Platforms that resell GPT — <a class="underline text-emerald-300" href="/openai-api-reseller">OpenAI API reseller</a>. Volume GPT purchasing — <a class="underline text-emerald-300" href="/openai-api-wholesale">OpenAI API wholesale</a>.</li>
  </ul>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "GPT channel questions")}
  <div class="mt-8 space-y-3">${faqBlock(GPT_API_FAQS)}</div>
</section>
${ctaBlock()}`;
}

// ---------- 2. Claude API ----------
export function claudeApi() {
  const v = vendor("claude");
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Claude API", "Claude API channels for B2B", `Prepaid Claude capacity via official relays: AWS Bedrock at ${pctOf(ch(v, "bra").pct)}–${pctOf(ch(v, "brb").pct)} of Anthropic list, Anthropic enterprise-subscription official relay at ${pctOf(ch(v, "an-ent").pct)}, and Anthropic ccmax official relay at ${pctOf(ch(v, "an-ccmax").pct)}. Prices are quoted per model and supply type.`, "h1")}
  ${secondaryCta("/pricing", "Full Claude pricing")}
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">Claude channels</h2>
  <p class="mt-3 text-slate-400 max-w-2xl">Percentages of <a class="underline text-emerald-300" href="${SOURCES.anthropic}" rel="noopener" target="_blank">Anthropic's published Claude API rates</a>. Checked ${CHECKED}.</p>
  <div class="mt-6">${channelTable(v)}</div>
  <h3 class="mt-10 text-lg font-semibold text-white">All Claude models</h3>
  <div class="mt-4">${catalogTable(modelsForVendor("claude"))}</div>
  <p class="mt-4 text-sm text-slate-500">Full tables: <a class="underline text-emerald-300" href="/pricing#claude">/pricing#claude</a> · Guide: <a class="underline text-emerald-300" href="/blog/claude-api-pricing-2026">Claude API pricing 2026</a>.</p>
</section>
${relatedGuidesBlock({ heading: "Claude buying and limits guides", items: vendorGuideLinks("claude") })}

<section class="mx-auto max-w-6xl px-5 pt-16">
  <div class="grid gap-5 md:grid-cols-3">
    ${linkCard("/claude-bedrock-relay", "Channel guide", "Claude on AWS Bedrock", "Bedrock relay channel A vs B, coverage, caching and Claude Code setup.")}
    ${linkCard("/docs/claude-code", "Docs", "Claude Code setup", "Point Claude Code at a prepaid Bedrock-relay channel after you receive key and base URL.")}
    ${linkCard("/verify", "Trust", "Verify before you scale", "Confirm model id and quality against an official baseline before large top-ups.")}
  </div>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "Claude channel questions")}
  <div class="mt-8 space-y-3">${faqBlock(CLAUDE_API_FAQS)}</div>
</section>
${ctaBlock()}`;
}

// ---------- 3. Gemini API ----------
export function geminiApi() {
  const v = vendor("gemini");
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Gemini API", "Gemini API channels for B2B", `Prepaid Gemini capacity via Google Cloud relay at ${pctOf(ch(v, "gcp").pct)} of Google's published list. Supply type: Official relay. Prices are quoted per model and supply type.`, "h1")}
  ${secondaryCta("/pricing", "Full Gemini pricing")}
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">Gemini channel</h2>
  <p class="mt-3 text-slate-400 max-w-2xl">Rates as a percentage of the <a class="underline text-emerald-300" href="${SOURCES.google}" rel="noopener" target="_blank">Gemini Developer API paid-tier list</a>. Google Cloud (Vertex) bases can differ; your quote states which base is used. Checked ${CHECKED}.</p>
  <div class="mt-6">${channelTable(v)}</div>
  <h3 class="mt-10 text-lg font-semibold text-white">All Gemini models</h3>
  <div class="mt-4">${catalogTable(modelsForVendor("gemini"))}</div>
  <p class="mt-4 text-sm text-slate-500">Image models (Nano Banana) are included in the channel coverage — see <a class="underline text-emerald-300" href="/blog/gemini-nano-banana-api-pricing">Gemini Nano Banana API pricing</a> and <a class="underline text-emerald-300" href="/pricing#gemini">/pricing#gemini</a>. Platforms that resell Gemini: <a class="underline text-emerald-300" href="/gemini-api-reseller">/gemini-api-reseller</a>.</p>
</section>
${relatedGuidesBlock({ heading: "Gemini buying and limits guides", items: vendorGuideLinks("gemini") })}

<section class="mx-auto max-w-6xl px-5 pt-16">
  <div class="grid gap-5 md:grid-cols-2">
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">Billing</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">Prepaid by USDT or corporate bank transfer. Usage deducts from balance. No self-serve card checkout on this site.</p></div>
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">Setup</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">After prepay you receive a base URL, key and model ids. Use OpenAI-compatible clients where your quote says they are supported, or the shape documented in your welcome note. <a class="underline text-emerald-300" href="/docs/quickstart">Quickstart</a>.</p></div>
  </div>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "Gemini channel questions")}
  <div class="mt-8 space-y-3">${faqBlock(GEMINI_API_FAQS)}</div>
</section>
${ctaBlock()}`;
}

function catalogRows(models) {
  return models.map((m) => {
    const supplies = [...new Set((m.channels || []).flatMap((c) => c.supply || []))].join(" ");
    const input = m.kind === "reference" ? "" : String(m.titleInput);
    const output = m.kind === "reference" ? "" : String(m.titleOutput);
    const priceLabel = m.kind === "reference"
      ? `OpenRouter ref. ${fmtPrice(m.titleInput)} / ${fmtPrice(m.titleOutput)}`
      : `${fmtPrice(m.titleInput)} / ${fmtPrice(m.titleOutput)}`;
    const source = m.kind === "reference" ? "OpenRouter reference" : `TokenDesk · ${m.titleChannel}`;
    return `<article class="model-row rounded-2xl border border-white/10 bg-white/[0.02] p-5" data-name="${m.displayName} ${m.model.id}" data-vendor="${m.vendorId}" data-supply="${supplies}" data-modality="${m.modality}" data-input="${input}" data-output="${output}" data-ref="${m.kind === "reference" ? "1" : "0"}">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <a class="font-mono text-emerald-300 hover:text-emerald-200" href="${m.path}">${m.displayName}</a>
          <div class="mt-1 text-xs text-slate-500">${m.vendorName} · ${m.model.id}</div>
        </div>
        <div class="text-right">
          <div class="font-mono text-sm text-white">${priceLabel}</div>
          <div class="text-xs text-slate-500">${source}</div>
        </div>
      </div>
      <p class="mt-3 text-sm text-slate-400">${m.modality === "image" ? "Image model. Prices use image-token units where noted on the model page." : "Text model on labelled TokenDesk channels."}</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <a class="btn-ghost text-sm py-2" href="${m.path}">Details</a>
        <a class="btn-primary text-sm py-2" href="/contact?model=${m.slug}">Quote</a>
      </div>
    </article>`;
  }).join("");
}

function catalogTable(models) {
  return `<div class="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[860px] text-sm" id="models-table">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3">Model</th><th class="px-3 py-3">Vendor</th><th class="px-3 py-3">Supply</th>
        <th class="px-3 py-3 text-right">Input /1M</th><th class="px-3 py-3 text-right">Output /1M</th>
        <th class="px-3 py-3 text-right">Cache read</th><th class="px-3 py-3">Context</th><th class="px-3 py-3 pr-4">Quote</th>
      </tr></thead>
      <tbody>${models.map((m) => `<tr class="model-row border-t border-white/5" data-name="${m.displayName} ${m.model.id}" data-vendor="${m.vendorId}" data-supply="${[...new Set((m.channels || []).flatMap((c) => c.supply || []))].join(" ")}" data-modality="${m.modality}" data-input="${m.kind === "reference" ? "" : m.titleInput}" data-output="${m.kind === "reference" ? "" : m.titleOutput}" data-ref="${m.kind === "reference" ? "1" : "0"}">
        <td class="py-3 pl-4 pr-3"><a class="font-mono text-emerald-300" href="${m.path}">${m.displayName}</a></td>
        <td class="px-3 py-3 text-slate-300">${m.vendorName}</td>
        <td class="px-3 py-3 text-slate-400">${m.kind === "reference" ? "Quote" : [...new Set(m.channels.flatMap((c) => c.supply))].join(", ")}</td>
        <td class="px-3 py-3 text-right font-mono">${m.kind === "reference" ? "Ref. " + fmtPrice(m.titleInput) : fmtPrice(m.titleInput)}</td>
        <td class="px-3 py-3 text-right font-mono">${m.kind === "reference" ? "Ref. " + fmtPrice(m.titleOutput) : fmtPrice(m.titleOutput)}</td>
        <td class="px-3 py-3 text-right font-mono">${m.model.cache != null && m.best ? fmtPrice(m.model.cache * m.best.pct) : "—"}</td>
        <td class="px-3 py-3 text-slate-500">${m.model.id === "gpt-5.6-sol" ? "1,050,000" : "—"}</td>
        <td class="px-3 py-3 pr-4"><a class="text-emerald-300 underline" href="/contact?model=${m.slug}">Quote</a></td>
      </tr>`).join("")}</tbody>
    </table>
  </div>`;
}

// ---------- 4. Models index ----------
export function modelsIndex() {
  const models = catalogModels();
  const textCount = models.filter((m) => m.modality === "text").length;
  const imageCount = models.filter((m) => m.modality === "image").length;
  return `
<section class="mx-auto max-w-6xl px-5 pt-10 md:pt-14">
  <div class="flex flex-wrap items-end justify-between gap-4">
    ${sectionHead("Models", "Models", "Browse TokenDesk GPT, Claude and Gemini model pages. Filter by vendor, supply type and modality. Prices use TokenDesk channel rates except GPT-6.3 Astra, which shows an OpenRouter reference.", "h1")}
    <a href="/compare/supply-types" class="btn-ghost text-sm">Compare supply types</a>
  </div>
  <div class="mt-6 flex flex-wrap gap-3">
    <input id="model-search" class="input max-w-sm" type="search" placeholder="Search model name or ID">
    <button type="button" class="chip" data-view="list">List</button>
    <button type="button" class="chip" data-view="table">Table</button>
    <select id="model-sort" class="input max-w-[14rem]">
      <option value="default">Default order</option>
      <option value="name">Name</option>
      <option value="input">Input price</option>
      <option value="output">Output price</option>
    </select>
  </div>
  <div class="mt-4 flex flex-wrap gap-2 text-sm">
    <button type="button" class="chip" data-modality-tab="all">All (${models.length})</button>
    <button type="button" class="chip" data-modality-tab="text">Text (${textCount})</button>
    ${imageCount ? `<button type="button" class="chip" data-modality-tab="image">Image (${imageCount})</button>` : ""}
  </div>
</section>
<section class="mx-auto max-w-6xl px-5 pt-8 grid gap-8 lg:grid-cols-[16rem_1fr]">
  <aside class="space-y-5 text-sm">
    <div>
      <div class="text-xs uppercase tracking-wider text-slate-500">Vendor</div>
      <label class="mt-2 flex gap-2"><input type="checkbox" data-filter-vendor="gpt" checked> OpenAI</label>
      <label class="mt-2 flex gap-2"><input type="checkbox" data-filter-vendor="claude" checked> Anthropic</label>
      <label class="mt-2 flex gap-2"><input type="checkbox" data-filter-vendor="gemini" checked> Google</label>
    </div>
    <div>
      <div class="text-xs uppercase tracking-wider text-slate-500">Supply type</div>
      <label class="mt-2 flex gap-2"><input type="checkbox" data-filter-supply="key"> Official key</label>
      <label class="mt-2 flex gap-2"><input type="checkbox" data-filter-supply="relay"> Official relay</label>
      <label class="mt-2 flex gap-2"><input type="checkbox" data-filter-supply="pool"> Pool</label>
    </div>
    <button type="button" id="clear-filters" class="text-emerald-300 underline">Clear filters</button>
  </aside>
  <div class="min-w-0">
    <div id="models-list" class="grid gap-4">${catalogRows(models)}</div>
    <div id="models-table-wrap" class="hidden max-w-full overflow-x-auto">${catalogTable(models)}</div>
    <p id="models-empty" class="hidden mt-6 text-sm text-slate-400">No models match. <button type="button" class="text-emerald-300 underline" id="clear-filters-empty">Clear filters</button> or <a class="text-emerald-300 underline" href="/contact">request a quote</a>.</p>
  </div>
</section>
<section class="mx-auto max-w-6xl px-5 pt-16">
  <div class="grid gap-5 md:grid-cols-2">
    ${linkCard("/gpt-api", "Family", "OpenAI GPT", "All GPT model pages and labelled channels.")}
    ${linkCard("/claude-api", "Family", "Anthropic Claude", "All Claude model pages and labelled channels.")}
    ${linkCard("/gemini-api", "Family", "Google Gemini", "All Gemini model pages, including image models.")}
    ${linkCard("/chinese-models", "Family", "Chinese models", "DeepSeek, Kimi, GLM, Qwen, Seedance and Wan. Models without a /models page stay on this family page.")}
  </div>
  <p class="mt-6 text-sm text-slate-400">Guides: <a class="underline text-emerald-300" href="/cheap-openai-api">cheap OpenAI API</a> · <a class="underline text-emerald-300" href="/tpm-rate-limit">TPM rate limit</a> · <a class="underline text-emerald-300" href="/pricing">pricing</a> · <a class="underline text-emerald-300" href="/channels">channels</a>.</p>
</section>
<script>
(() => {
  const rows = () => [...document.querySelectorAll(".model-row")];
  const apply = () => {
    const q = (document.getElementById("model-search").value || "").toLowerCase();
    const vendors = [...document.querySelectorAll("[data-filter-vendor]:checked")].map((el) => el.getAttribute("data-filter-vendor"));
    const supplies = [...document.querySelectorAll("[data-filter-supply]:checked")].map((el) => el.getAttribute("data-filter-supply"));
    const modality = document.querySelector("[data-modality-tab].ring-1")?.getAttribute("data-modality-tab") || "all";
    let visible = 0;
    rows().forEach((row) => {
      const name = (row.getAttribute("data-name") || "").toLowerCase();
      const vendorOk = vendors.includes(row.getAttribute("data-vendor"));
      const supply = row.getAttribute("data-supply") || "";
      const supplyOk = !supplies.length || supplies.some((s) => supply.split(" ").includes(s)) || row.getAttribute("data-ref") === "1";
      const modalityOk = modality === "all" || row.getAttribute("data-modality") === modality;
      const show = name.includes(q) && vendorOk && supplyOk && modalityOk;
      row.hidden = !show;
      if (show && row.tagName === "ARTICLE") visible += 1;
    });
    document.getElementById("models-empty").classList.toggle("hidden", visible > 0 || document.getElementById("models-table-wrap").classList.contains("hidden") === false && [...document.querySelectorAll("#models-table .model-row")].some((r) => !r.hidden));
  };
  const sortRows = () => {
    const mode = document.getElementById("model-sort").value;
    const sort = (parent) => {
      const items = [...parent.querySelectorAll(":scope > .model-row, tbody > .model-row")];
      const list = parent.tagName === "TABLE" ? [...parent.querySelectorAll("tbody .model-row")] : items;
      list.sort((a, b) => {
        if (mode === "name") return a.getAttribute("data-name").localeCompare(b.getAttribute("data-name"));
        if (mode === "input" || mode === "output") {
          const ar = a.getAttribute("data-ref") === "1" ? 1 : 0;
          const br = b.getAttribute("data-ref") === "1" ? 1 : 0;
          if (ar !== br) return ar - br;
          return Number(a.getAttribute(mode === "input" ? "data-input" : "data-output") || 0) - Number(b.getAttribute(mode === "input" ? "data-input" : "data-output") || 0);
        }
        return 0;
      });
      const host = parent.tagName === "TABLE" ? parent.querySelector("tbody") : parent;
      list.forEach((el) => host.appendChild(el));
    };
    sort(document.getElementById("models-list"));
    sort(document.getElementById("models-table"));
  };
  document.getElementById("model-search").addEventListener("input", apply);
  document.querySelectorAll("[data-filter-vendor], [data-filter-supply]").forEach((el) => el.addEventListener("change", apply));
  document.querySelectorAll("[data-modality-tab]").forEach((btn) => btn.addEventListener("click", () => {
    document.querySelectorAll("[data-modality-tab]").forEach((b) => b.classList.remove("ring-1", "ring-emerald-400"));
    btn.classList.add("ring-1", "ring-emerald-400");
    apply();
  }));
  document.querySelectorAll("[data-view]").forEach((btn) => btn.addEventListener("click", () => {
    const table = btn.getAttribute("data-view") === "table";
    document.getElementById("models-list").classList.toggle("hidden", table);
    document.getElementById("models-table-wrap").classList.toggle("hidden", !table);
  }));
  document.getElementById("model-sort").addEventListener("change", () => { sortRows(); apply(); });
  const clear = () => {
    document.getElementById("model-search").value = "";
    document.querySelectorAll("[data-filter-vendor]").forEach((el) => { el.checked = true; });
    document.querySelectorAll("[data-filter-supply]").forEach((el) => { el.checked = false; });
    document.querySelectorAll("[data-modality-tab]").forEach((b) => b.classList.remove("ring-1", "ring-emerald-400"));
    apply();
  };
  document.getElementById("clear-filters").addEventListener("click", clear);
  document.getElementById("clear-filters-empty").addEventListener("click", clear);
})();
</script>
${ctaBlock()}`;
}

// ---------- 5. Supply types ----------
export function compareSupplyTypes() {
  const cols = [
    ["Official key", "key", "A key issued on the official platform (for example an Azure OpenAI resource key) and handed to you. No trial for official keys.", "When you need the key itself and accept platform account rules."],
    ["Official relay", "relay", "We forward your requests to the official API or cloud endpoint. You call our gateway. About $10 test credit is available for official-relay keys only.", "When you want a quoted % of list with a single prepaid balance."],
    ["Pool", "pool", "Shared capacity across many accounts or subscription plans behind one gateway.", "Cost-sensitive or bursty workloads that tolerate more variability."],
  ];
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Compare", "Official key vs relay vs pool", "Three supply types buyers meet when shopping for GPT, Claude or Gemini API access. Pick the type that matches your risk and ops model — none is “zero risk”. Prices are quoted per model and supply type.", "h1")}
</section>
${keyFactsBlock()}

<section class="mx-auto max-w-6xl px-5 pt-12">
  <div class="grid gap-5 lg:grid-cols-3">
    ${cols.map(([title, k, desc, fits]) => `
      <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <div>${badge(k)}</div>
        <h2 class="mt-4 text-xl font-semibold text-white">${title}</h2>
        <p class="mt-3 text-sm text-slate-400 leading-relaxed">${desc}</p>
        <p class="mt-4 text-sm text-slate-300"><span class="text-slate-500">Fits:</span> ${fits}</p>
      </div>`).join("")}
  </div>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("What TokenDesk sells", "Honest labelling")}
  ${proseWrap(`<p>Overseas Gemini channels on this site are <strong>Official relay</strong> unless a quote says otherwise. GPT includes Azure and OpenAI official relay, official key, and an OpenAI <strong>pool</strong>. Claude includes AWS Bedrock, Anthropic enterprise-subscription and ccmax official relays. Some Chinese-model rows are Official key, Pool or Self-hosted — see <a href="/chinese-models">Chinese models</a>.</p>
  <p>No minimum order; TokenDesk serves business (B2B) customers only. Payment: USDT or corporate bank transfer. Delivery: API key delivered immediately after payment. Billing: prepaid; unused balance is refundable.</p>
  <p>Testing: about $10 test credit available for official-relay keys only; no trial for official keys. No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available.</p>
  <p>Full narrative guide: <a href="/blog/official-api-key-vs-relay-vs-pool">Official API key vs relay vs pool</a>. Next step: <a href="/verify">verify the model</a> before you scale. Rates: <a href="/pricing">/pricing</a>.</p>
  <p>If you are comparing a multi-model gateway with labelled B2B channels, read <a href="/compare/openrouter">OpenRouter alternative for B2B</a>.</p>`)}
</section>
${ctaBlock()}`;
}

// ---------- 6. OpenRouter compare ----------
export function compareOpenrouter() {
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Compare", "OpenRouter alternative for B2B", `${BRAND} is a prepaid B2B supplier with a different catalog from OpenRouter. Use this page when you need USDT or corporate bank transfer, written quotes and labelled supply types.`, "h1")}
  ${secondaryCta("/pricing", "Our channel rates")}
</section>

<section class="mx-auto max-w-6xl px-5 pt-12">
  <h2 class="text-2xl font-semibold text-white">When an alternative is justified</h2>
  <ul class="mt-6 list-disc pl-6 space-y-2 text-slate-400 text-sm max-w-3xl">
    <li>Finance requires prepaid USDT or corporate wire instead of card/credits alone.</li>
    <li>You want a written quote with a named supply type. Prices are quoted per model and supply type.</li>
    <li>Procurement needs contracts, bill reconciliation and a single B2B contact path.</li>
  </ul>
</section>

<section class="mx-auto max-w-6xl px-5 pt-12">
  <h2 class="text-2xl font-semibold text-white">Criteria to compare</h2>
  <div class="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[640px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Criterion</th>
        <th class="px-3 py-3 font-medium">What to ask any supplier</th>
        <th class="px-3 py-3 pr-4 font-medium">${BRAND}</th>
      </tr></thead>
      <tbody>
        ${[
          ["Billing", "Pay-as-you-go, credits, or prepaid balance?", "Prepaid balance only (USDT or bank transfer)."],
          ["Supply type", "Official key, relay, or pool — labelled?", "Labelled per channel; overseas hubs are Official relay."],
          ["Payment", "Card, crypto, wire, or other rails?", "USDT and corporate bank transfer; quote first."],
          ["Support", "Ticket only or named B2B contact?", "Quote form + email + X; written channel terms."],
          ["Migration", "Can clients keep OpenAI SDK shape?", "OpenAI-compatible base URL after prepay."],
        ].map(([a,b,c]) => `<tr class="border-t border-white/5 align-top"><td class="py-3 pl-4 pr-3 text-white font-medium">${a}</td><td class="px-3 py-3 text-slate-400">${b}</td><td class="px-3 py-3 pr-4 text-slate-300">${c}</td></tr>`).join("")}
      </tbody>
    </table>
  </div>
  <p class="mt-4 text-sm text-slate-500">We do not invent OpenRouter fee schedules here. Check OpenRouter's own pricing page for current numbers before you decide.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("Migration", "Change base URL after quote")}
  ${proseWrap(`<p>After you prepay, point your OpenAI-compatible client at the base URL and key we issue. Steps: <a href="/docs/quickstart">Quickstart</a> · <a href="/docs/openai-compatible">OpenAI-compatible setup</a>.</p>
  <p><strong>When to stay on OpenRouter:</strong> if pay-as-you-go credits, multi-provider routing UI, or their feature set already fits — switching is optional.</p>
  <p>Longer write-up: <a href="/blog/openrouter-alternative-for-b2b">OpenRouter alternative for B2B</a>.</p>`)}
</section>
${ctaBlock()}`;
}

// ---------- 7. Azure OpenAI compare ----------
export function compareAzureOpenai() {
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Compare", "Azure OpenAI vs OpenAI API", `Buyers often choose between Azure OpenAI resources and OpenAI platform keys. ${BRAND} offers Azure official relay and official key, plus OpenAI official relay, official key and pool — we are not a Microsoft partner.`, "h1")}
  ${secondaryCta("/gpt-api", "GPT channel hub")}
</section>

<section class="mx-auto max-w-6xl px-5 pt-12">
  <div class="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[640px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Topic</th>
        <th class="px-3 py-3 font-medium">Azure OpenAI path</th>
        <th class="px-3 py-3 pr-4 font-medium">OpenAI API path</th>
      </tr></thead>
      <tbody>
        ${[
          ["Billing surface", "Azure subscription / resource metering", "OpenAI platform prepaid or pay-as-you-go"],
          ["Regions & compliance", "Azure region and enterprise controls", "OpenAI platform policies and regions"],
          ["Keys", "Azure resource keys / Entra setups", "OpenAI API keys"],
          [`${BRAND} Azure official relay`, `${badge("relay")} · ${pctOf(ch("gpt", "az").pct)} of list`, "—"],
          [`${BRAND} Azure official key`, `${badge("key")} · ${pctOf(ch("gpt", "az-key").pct)} of list`, "—"],
          [`${BRAND} OpenAI official relay`, "—", `${badge("relay")} · ${pctOf(ch("gpt", "oai").pct)} of list`],
          [`${BRAND} OpenAI official key`, "—", `${badge("key")} · ${pctOf(ch("gpt", "oai-key").pct)} of list`],
          [`${BRAND} OpenAI pool`, "—", `${badge("pool")} · ${pctOf(ch("gpt", "oai-pool").pct)} of list`],
        ].map(([a,b,c]) => `<tr class="border-t border-white/5 align-top"><td class="py-3 pl-4 pr-3 text-white font-medium">${a}</td><td class="px-3 py-3 text-slate-400">${b}</td><td class="px-3 py-3 pr-4 text-slate-400">${c}</td></tr>`).join("")}
      </tbody>
    </table>
  </div>
  <p class="mt-6 text-sm text-slate-400 max-w-3xl">Neither path is “official partnership with ${BRAND}”. Pick based on your finance, region and model needs. Deeper article: <a class="underline text-emerald-300" href="/blog/azure-openai-vs-openai-api">Azure OpenAI vs OpenAI API</a>.</p>
</section>
${ctaBlock()}`;
}

// ---------- 8. Buyers checklist ----------
export function compareBuyersChecklist() {
  const points = [
    ["Supply type labelled", "Official key, Official relay, or Pool — written on the quote.", "Every channel on Pricing and family hubs shows a supply badge."],
    ["Independence disclaimer", "No fake “official partner” claims.", "Footer disclaimer on every page; same wording in Terms."],
    ["% of list transparent", "Know the base list and the percentage.", "Tables cite official list sources; % shown per channel."],
    ["TPM/RPM contracted", "Do not assume public unlimited capacity.", "We only state contracted or quoted figures — ask on the form."],
    ["Payment fit", "USDT / wire vs card-only.", "Prepaid USDT or corporate bank transfer."],
    ["Verify before scale", "Side-by-side against an official baseline.", "See /verify and /docs/verify-model; test credit for qualified buyers."],
    ["Refund / unused balance", "Written policy before large top-ups.", "Refund & Balance Policy is public."],
    ["Key hygiene", "Per-customer keys and spend caps if you resell.", "Reseller page covers per-key caps."],
    ["Model id stability", "No silent swaps on the wire.", "Checklist asks you to assert the returned model field."],
    ["Tax notes", "Know whether tax is included.", "Overseas catalog excludes tax; CN includes 6% where noted."],
    ["Support path", "Named contact for outages and top-ups.", "Email, X, and the quote form."],
    ["Red flags", "Guaranteed SLA with no contract; “zero compliance risk”; fake reviews.", "We publish no fake testimonials or SLA on marketing pages."],
  ];
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Checklist", "Cheap API alternative — buyer due diligence", "Twelve checks before you move GPT/Claude/Gemini spend to any reseller or relay — including us. Buyer-first, not a brochure.", "h1")}
  ${secondaryCta("/pricing", "Compare our rates")}
</section>

<section class="mx-auto max-w-4xl px-5 pt-12">
  <ol class="space-y-4">
    ${points.map(([t, ask, us], i) => `
      <li class="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <div class="font-mono text-sm text-emerald-400">${String(i + 1).padStart(2, "0")}</div>
        <h2 class="mt-2 text-lg font-semibold text-white">${t}</h2>
        <p class="mt-2 text-sm text-slate-400"><span class="text-slate-500">Ask:</span> ${ask}</p>
        <p class="mt-1 text-sm text-slate-300"><span class="text-slate-500">${BRAND}:</span> ${us}</p>
      </li>`).join("")}
  </ol>
  <p class="mt-8 text-sm text-slate-500">Expanded narrative: <a class="underline text-emerald-300" href="/blog/cheap-openai-api-alternative-checklist">Cheap OpenAI API alternative checklist</a>. Gateway comparison: <a class="underline text-emerald-300" href="/compare/openrouter">OpenRouter alternative for B2B</a>.</p>
</section>
${ctaBlock()}`;
}

// ---------- 9. Pay USDT ----------
export const PAY_USDT_FAQS = [
  ["Does TokenDesk accept USDT?", `Yes. Bulk prepaid balances for GPT, Claude, Gemini and Chinese-model channels support USDT or corporate bank transfer. Small test packs, the price sheet, and onboarding also support immediate online checkout.`],
  ["Which USDT networks does TokenDesk support?", `Supported networks and the deposit address are confirmed on your written quote. This page does not publish a fixed chain list. Do not send USDT to addresses from third-party pages. Contact us for the current network and minimum.`],
  ["What is the minimum USDT top-up?", `No minimum order; ${BRAND} serves business (B2B) customers only.`],
  ["How does paying with USDT work?", `Submit the quote form, receive written payment instructions, transfer USDT as instructed, then receive a key and base URL. Usage deducts from the prepaid balance.`],
  ["Can I buy OpenAI API credits with USDT?", `Yes. After a quote you can top up a prepaid GPT (or multi-model) balance in USDT. Channel rates are on <a class="underline text-emerald-300" href="/pricing">/pricing</a>. Reseller buying: <a class="underline text-emerald-300" href="/resellers">/resellers</a>.`],
  ["Are unused USDT balances refundable?", `Unused prepaid balance is refundable on request. Network or currency-conversion fees may be deducted. See the <a class="underline text-emerald-300" href="/refund">Refund &amp; Balance Policy</a>.`],
];

export function payWithUsdt() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("Payment", "Pay for AI API capacity with USDT", `${BRAND} is a prepaid API supplier for businesses and resellers. Payment: USDT or corporate bank transfer. Chain and address are confirmed on your written quote — we do not publish a fixed chain list here. No minimum order.`, "h1")}
  ${secondaryCta("/contact", "Request a USDT quote")}
  <p class="mt-5 text-xs text-slate-500">No minimum order; TokenDesk serves business (B2B) customers only. Delivery: API key delivered immediately after payment.</p>
  <nav class="mt-6 flex flex-wrap gap-2 text-sm" aria-label="Buying cluster"><a class="chip" href="/resellers">Reseller hub</a><a class="chip" href="/bulk-api-credits">Bulk API credits</a><a class="chip" href="/openai-api-proxy">OpenAI API proxy</a><a class="chip" href="/pay-with-bank-transfer">Bank transfer</a></nav>
</section>

<section class="mx-auto max-w-3xl px-5 pt-12">
  ${proseWrap(`
    <h2>Who this is for</h2>
    <p>Teams that settle API spend in USDT instead of cards — common for overseas ops, agencies and prepaid wholesale.</p>
    <h2>Prepaid flow</h2>
    <ol>
      <li>Submit the <a href="/contact">quote form</a> with models, supply type, volume and peak TPM/RPM.</li>
      <li>Receive a written quote: channel, % of list, and USDT payment instructions. Prices are quoted per model and supply type.</li>
      <li>Transfer USDT as instructed. Do not send to addresses from third-party pages.</li>
      <li>Receive API key, base URL and model ids. Start with the <a href="/docs/quickstart">quickstart</a>.</li>
    </ol>
    <h2>What you receive</h2>
    <p>A prepaid balance on the agreed channel(s). Usage deducts at the contracted rate. Unused balance follows the <a href="/refund">Refund &amp; Balance Policy</a>.</p>
    <p>Longer guide: <a href="/blog/pay-for-openai-api-with-usdt">Pay for OpenAI API with USDT</a>. Corporate wire option: <a href="/pay-with-bank-transfer">Pay by bank transfer</a>.</p>
    <h2>FAQ</h2>
  `)}
  <div class="mt-6 space-y-3">${faqBlock(PAY_USDT_FAQS)}</div>
</section>
${ctaBlock()}`;
}

// ---------- 10. Bank transfer ----------
export function payWithBankTransfer() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("Payment", "Pay by corporate bank transfer", "对公转账 / corporate wire for prepaid API capacity. Bank details are issued on the quote — this page never lists account numbers.", "h1")}
  ${secondaryCta("/contact", "Request a bank-transfer quote")}
</section>

<section class="mx-auto max-w-3xl px-5 pt-12">
  ${proseWrap(`
    <h2>Prepaid corporate flow</h2>
    <ol>
      <li>Send models, monthly volume and tax needs via <a href="/contact">contact</a>.</li>
      <li>We reply with channel, % of list and wire instructions. Prices are quoted per model and supply type. No minimum order.</li>
      <li>Delivery: API key delivered immediately after payment. We also issue the base URL and activate the balance.</li>
    </ol>
    <h2>Tax</h2>
    <p>Overseas catalog prices exclude tax; Chinese-model pages note where 6% tax is included. See <a href="/pricing">Pricing</a> notes. Billing: prepaid; unused balance is refundable.</p>
    <h2>FAQ</h2>
  `)}
  <div class="mt-6 space-y-3">${faqBlock(PAY_BANK_FAQS)}</div>
</section>
${ctaBlock()}`;
}

// ---------- 11. Wholesale ----------
export function wholesale() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("Wholesale", "Wholesale / volume prepaid API", "Volume is quoted per model and supply type, not sold from a public tier table. No minimum order; TokenDesk serves business (B2B) customers only.", "h1")}
  ${secondaryCta("/enterprise", "Enterprise offer page")}
</section>
${keyFactsBlock({ compact: true })}

<section class="mx-auto max-w-3xl px-5 pt-12">
  ${proseWrap(`
    <h2>How volume works</h2>
    <p>There is no self-serve “tier 1 / tier 2” price ladder on this site. Wholesale means a prepaid quote sized to your monthly token spend across GPT, Claude, Gemini and/or Chinese models. Prices are quoted per model and supply type. No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available.</p>
    <h2>Spend structure</h2>
    <ul>
      <li>One or more channels with labelled supply types.</li>
      <li>Payment: USDT or corporate bank transfer. Billing: prepaid; unused balance is refundable.</li>
      <li>Delivery: API key delivered immediately after payment.</li>
      <li>Optional per-key caps if you are a platform — see <a href="/resellers">Resellers</a>.</li>
    </ul>
    <h2>Related</h2>
    <p><a href="/procurement">Procurement process</a> · <a href="/enterprise">Enterprise</a> · <a href="/pricing">Pricing</a> · <a href="/openai-api-wholesale">OpenAI API wholesale</a> · <a href="/resellers">Resellers</a> · <a href="/bulk-api-credits">Bulk API credits</a></p>
  `)}
</section>
${ctaBlock()}`;
}

// ---------- 12. Procurement ----------
export function procurement() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("Procurement", "LLM API procurement for teams", "A buyer-side process page: how teams evaluate supply type, payment and documents before moving production traffic. Pair with the <a class='underline text-emerald-300' href='/enterprise'>Enterprise</a> offer page.", "h1")}
  ${secondaryCta("/contact", "Start a quote")}
</section>

<section class="mx-auto max-w-3xl px-5 pt-12">
  ${proseWrap(`
    <h2>Buyer steps</h2>
    <ol>
      <li>Lock model mix and peak TPM/RPM from real traffic, not guesses.</li>
      <li>Decide supply type: <a href="/compare/supply-types">official key vs relay vs pool</a>.</li>
      <li>Run a verification window: <a href="/verify">/verify</a>.</li>
      <li>Choose payment: <a href="/pay-with-usdt">USDT</a> or <a href="/pay-with-bank-transfer">bank transfer</a>.</li>
      <li>Request a written quote via <a href="/contact">/contact</a>.</li>
    </ol>
    <h2>Documents you get</h2>
    <p>Written channel terms, % of list, payment instructions, contracts and bill reconciliation. We do not publish fake SOC2 or uptime certificates on marketing pages.</p>
    <h2>Supply-type diligence</h2>
    <p>Use the <a href="/compare/buyers-checklist">buyers checklist</a>. Reject any seller who cannot label Official key / Official relay / Pool.</p>
  `)}
</section>
${ctaBlock()}`;
}

// ---------- 13. Verify ----------
export function verifyPage() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("Trust", "Verify the model before you scale", `Prove the upstream matches what you paid for — on any supplier, including ${BRAND}. We encourage third-party baselines. No fake uptime or SLA claims on this page.`, "h1")}
  ${secondaryCta("/docs/verify-model", "One-hour checklist")}
</section>

<section class="mx-auto max-w-3xl px-5 pt-12">
  ${proseWrap(`
    <h2>Why verify</h2>
    <p>Relay and pool channels can look identical in a SDK until quality or the returned <code>model</code> field drifts. An hour of checks beats a month of silent downgrades.</p>
    <h2>What to check</h2>
    <ul>
      <li><strong>Model id</strong> — request and response agree; no silent swap.</li>
      <li><strong>Side-by-side</strong> — same prompts vs a small official account baseline.</li>
      <li><strong>Fingerprints</strong> — tasks where a weaker model fails (hard reasoning, strict JSON).</li>
      <li><strong>Load</strong> — ramp toward your real peak TPM/RPM; record errors and latency.</li>
      <li><strong>Bill</strong> — reconcile token counts to the contracted rate.</li>
    </ul>
    <p>Step-by-step: <a href="/docs/verify-model">/docs/verify-model</a>. Supply-type context: <a href="/compare/supply-types">/compare/supply-types</a>. Ask for limited test credit on the <a href="/contact">quote form</a> if you are a qualified business buyer.</p>
  `)}
</section>
${ctaBlock()}`;
}

// ---------- 14. Quickstart ----------
export function docsQuickstart() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  <a href="/docs" class="text-sm text-emerald-300 hover:text-emerald-200">← Docs</a>
  <h1 class="mt-6 text-3xl md:text-5xl font-semibold tracking-tight text-white">Quickstart: quote → first call</h1>
  <p class="mt-4 text-slate-400 leading-relaxed">Prerequisites: a prepaid ${BRAND} key and base URL issued after your quote. Placeholders below are not a public hostname — use the values in your welcome message.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-10">
  <ol class="space-y-6">
    ${[
      ["Get a quote", `Submit <a class="underline text-emerald-300" href="/contact">/contact</a> with models, supply type, volume, peak TPM/RPM and payment method.`],
      ["Prepay", "USDT or corporate bank transfer per the written instructions."],
      ["Save credentials", "Store <code class=\"text-emerald-200\">REPLACE_WITH_YOUR_KEY</code> and <code class=\"text-emerald-200\">https://BASE_URL/v1</code> like passwords."],
      ["First call", `Use curl or the OpenAI SDK — copy from <a class="underline text-emerald-300" href="/docs/openai-compatible">OpenAI-compatible setup</a>.`],
      ["Verify", `Confirm the returned model field: <a class="underline text-emerald-300" href="/docs/verify-model">verify checklist</a>.`],
    ].map(([t,d],i)=>`<li class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><div class="font-mono text-sm text-emerald-400">0${i+1}</div><h2 class="mt-2 text-lg font-semibold text-white">${t}</h2><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></li>`).join("")}
  </ol>
  <pre class="mt-10 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono">export OPENAI_API_KEY="REPLACE_WITH_YOUR_KEY"
export OPENAI_BASE_URL="https://BASE_URL/v1"

curl "$OPENAI_BASE_URL/chat/completions" \\
  -H "Authorization: Bearer $OPENAI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"MODEL_ID_FROM_QUOTE","messages":[{"role":"user","content":"ping"}]}'</pre>
  <p class="mt-6 text-sm text-slate-500">Tool-specific: <a class="underline text-emerald-300" href="/docs/claude-code">Claude Code</a> · <a class="underline text-emerald-300" href="/docs/cursor">Cursor</a> · <a class="underline text-emerald-300" href="/docs/codex">Codex</a>.</p>
</section>
${ctaBlock()}`;
}

// ---------- 15. Claude Code ----------
export function docsClaudeCode() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  <a href="/docs" class="text-sm text-emerald-300 hover:text-emerald-200">← Docs</a>
  <h1 class="mt-6 text-3xl md:text-5xl font-semibold tracking-tight text-white">Claude Code setup</h1>
  <p class="mt-4 text-slate-400 leading-relaxed">Point Claude Code at a prepaid Claude channel after you receive a key and base URL. Variable names can change with Claude Code releases — prefer the tool's current docs and the values on your quote.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-10">
  ${proseWrap(`
    <h2>Prerequisites</h2>
    <ul>
      <li>Prepaid Claude channel (Bedrock, enterprise-subscription or ccmax official relay) agreed on your quote.</li>
      <li><code>REPLACE_WITH_YOUR_KEY</code> and <code>https://BASE_URL</code> from the welcome message.</li>
      <li>Claude Code installed per Anthropic's instructions.</li>
    </ul>
    <h2>Configure</h2>
    <p>Set the environment variables your Claude Code build expects for a custom API endpoint and key to the placeholders above. Example shape (adjust names to match your installed version):</p>
  `)}
  <pre class="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono"># Example — confirm exact names in Claude Code docs for your version
export ANTHROPIC_API_KEY="REPLACE_WITH_YOUR_KEY"
export ANTHROPIC_BASE_URL="https://BASE_URL"</pre>
  ${proseWrap(`
    <h2>Verify</h2>
    <p>Run a short coding task, confirm the model id on the wire, then follow <a href="/docs/verify-model">verify-model</a>. Channel rates: <a href="/claude-api">/claude-api</a>. Narrative guide: <a href="/blog/claude-code-api-setup-cheaper">Claude Code with a cheaper Claude channel</a>.</p>
  `)}
</section>
${ctaBlock()}`;
}

// ---------- 16. Cursor ----------
export function docsCursor() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  <a href="/docs" class="text-sm text-emerald-300 hover:text-emerald-200">← Docs</a>
  <h1 class="mt-6 text-3xl md:text-5xl font-semibold tracking-tight text-white">Cursor custom API setup</h1>
  <p class="mt-4 text-slate-400 leading-relaxed">Use Cursor's OpenAI-compatible / custom base URL settings with a prepaid ${BRAND} key. UI labels change between Cursor versions — match the fields you see to the placeholders below.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-10">
  ${proseWrap(`
    <h2>Prerequisites</h2>
    <ul>
      <li>Prepaid channel and <code>REPLACE_WITH_YOUR_KEY</code> + <code>https://BASE_URL/v1</code> from your quote.</li>
      <li>Cursor build that allows a custom OpenAI-compatible endpoint.</li>
    </ul>
    <h2>Configure</h2>
    <ol>
      <li>Open Cursor settings for Models / OpenAI / custom API.</li>
      <li>Paste the base URL and API key from your welcome message (not from this page).</li>
      <li>Select or type the <code>MODEL_ID_FROM_QUOTE</code> your channel exposes.</li>
    </ol>
    <h2>Minimal check</h2>
    <p>Send a one-line chat. Confirm HTTP success and that the returned model matches. Then run <a href="/docs/verify-model">verification</a> before production. Also see <a href="/docs/openai-compatible">OpenAI-compatible setup</a> and <a href="/use-cases/ai-coding-tools">AI coding tools</a>.</p>
  `)}
</section>
${ctaBlock()}`;
}

// ---------- 17. Codex ----------
export function docsCodex() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  <a href="/docs" class="text-sm text-emerald-300 hover:text-emerald-200">← Docs</a>
  <h1 class="mt-6 text-3xl md:text-5xl font-semibold tracking-tight text-white">Codex CLI setup</h1>
  <p class="mt-4 text-slate-400 leading-relaxed">Wire Codex-style CLIs to a prepaid GPT channel using the key and base URL from your quote. Exact flags and env names vary by CLI fork — follow your binary's help text.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-10">
  ${proseWrap(`
    <h2>Prerequisites</h2>
    <ul>
      <li>Prepaid GPT channel (Azure or OpenAI official relay, official key, or OpenAI pool) on your quote.</li>
      <li><code>REPLACE_WITH_YOUR_KEY</code> and <code>https://BASE_URL/v1</code>.</li>
    </ul>
    <h2>Configure</h2>
    <p>Typical pattern for OpenAI-compatible CLIs:</p>
  `)}
  <pre class="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono">export OPENAI_API_KEY="REPLACE_WITH_YOUR_KEY"
export OPENAI_BASE_URL="https://BASE_URL/v1"
# Then run your Codex CLI pointing at MODEL_ID_FROM_QUOTE</pre>
  ${proseWrap(`
    <h2>Verify</h2>
    <p>Run a trivial prompt, assert the model id, then use <a href="/docs/verify-model">/docs/verify-model</a>. Family hub: <a href="/gpt-api">/gpt-api</a>.</p>
  `)}
</section>
${ctaBlock()}`;
}

// ---------- 18. Use case: coding tools ----------
export function useAiCodingTools() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("Use case", "AI coding tools on prepaid channels", "Claude Code, Cursor and Codex-style CLIs can call prepaid GPT/Claude channels when they accept a custom base URL. Supply type stays labelled — usually Official relay.", "h1")}
  ${secondaryCta("/docs/quickstart", "Quickstart")}
</section>

<section class="mx-auto max-w-3xl px-5 pt-12">
  ${proseWrap(`
    <p>Coding agents burn tokens in bursts. Prepaid capacity with a written % of list helps finance teams avoid surprise card bills. This is not a partnership with Anthropic, OpenAI or the IDE vendors.</p>
    <h2>Setup guides</h2>
  `)}
  <div class="mt-6 grid gap-4 sm:grid-cols-3">
    ${linkCard("/docs/claude-code", "Docs", "Claude Code", "Bedrock-relay Claude channel.")}
    ${linkCard("/docs/cursor", "Docs", "Cursor", "Custom OpenAI-compatible endpoint.")}
    ${linkCard("/docs/codex", "Docs", "Codex CLI", "GPT channel via base URL.")}
  </div>
  ${proseWrap(`
    <h2>Honesty notes</h2>
    <ul>
      <li>Verify model quality before you rely on agents for merges — <a href="/verify">/verify</a>.</li>
      <li>Pool channels (some Chinese coding-plan rows) can vary more than Official relay.</li>
      <li>No fake case studies on this page.</li>
    </ul>
  `)}
</section>
${ctaBlock()}`;
}

// ---------- 19. Use case: agents ----------
export function useAgentWorkloads() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("Use case", "Agent workloads on prepaid capacity", "Multi-model agents and automation jobs that need GPT, Claude and Gemini under one prepaid finance process.", "h1")}
  ${secondaryCta("/pricing", "Channel rates")}
</section>

<section class="mx-auto max-w-3xl px-5 pt-12">
  ${proseWrap(`
    <h2>Why prepaid helps agents</h2>
    <p>Agents fan out calls across models. A contracted % of list plus a shared balance makes cost forecasting easier than juggling many consumer accounts. Peak TPM/RPM still need to be quoted — we do not invent them here.</p>
    <h2>How teams structure it</h2>
    <ul>
      <li>Pick families on <a href="/models">/models</a> and rates on <a href="/pricing">/pricing</a>.</li>
      <li>Keep supply types consistent per workload (prefer Official relay for production agents).</li>
      <li>Separate keys per agent or customer when you resell — <a href="/resellers">/resellers</a>.</li>
    </ul>
    <p>No testimonials or fabricated savings calculators on this page. Ask for a quote with your real traffic shape.</p>
  `)}
</section>
${ctaBlock()}`;
}

// ---------- 20. Use case: overseas teams ----------
export function useOverseasTeams() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("Use case", "Overseas and multi-region teams", "Teams that settle AI API spend with USDT or corporate bank transfer across regions. Honest region note only — not a guide to evade provider Terms of Service.", "h1")}
  ${secondaryCta("/pay-with-usdt", "USDT payment")}
</section>

<section class="mx-auto max-w-3xl px-5 pt-12">
  ${proseWrap(`
    <h2>What we mean</h2>
    <p>Finance and ops teams often need GPT/Claude/Gemini capacity prepaid in ways that match their entity — USDT or 对公/wire — while developers keep OpenAI-compatible SDKs.</p>
    <h2>Region note</h2>
    <p>No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available. Model providers set their own account, export and acceptable-use rules. Confirm your own compliance obligations before buying.</p>
    <h2>Next steps</h2>
    <ul>
      <li><a href="/pay-with-bank-transfer">Corporate bank transfer</a></li>
      <li><a href="/pay-with-usdt">USDT</a></li>
      <li><a href="/procurement">Procurement checklist</a></li>
      <li><a href="/zh">中文落地页</a> for Chinese-speaking buyers</li>
    </ul>
  `)}
</section>
${ctaBlock()}`;
}

// ---------- 21. Chinese landing ----------
export function zhLanding() {
  const gpt = vendor("gpt");
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  <div class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">TokenDesk 中文</div>
  <h1 class="mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-white leading-tight">面向企业的预付费 GPT / Claude / Gemini API 渠道</h1>
  <p class="mt-4 text-slate-400 leading-relaxed">按官方定价的固定折扣供货，并标明供应类型（官 key / 官转 / 池子）。支持 USDT 与对公转账。无最低起订量，仅服务企业（B2B）客户。</p>
  <div class="mt-8 flex flex-wrap gap-3">
    <a href="/contact" class="btn-primary">获取报价 →</a>
    <a href="/pricing" class="btn-ghost">英文定价表</a>
  </div>
</section>

<section class="mx-auto max-w-3xl px-5 pt-14">
  <h2 class="text-2xl font-semibold text-white">供应类型说明</h2>
  <ul class="mt-4 space-y-3 text-sm text-slate-400">
    <li><span class="text-slate-200">官 key（Official key）</span>：官方平台签发的密钥交给你使用。</li>
    <li><span class="text-slate-200">官转（Official relay）</span>：请求转发至官方 API / 云端点，你调用我们的网关。海外 Gemini、GPT 的 Azure / OpenAI 官转，以及 Claude 的 AWS Bedrock、Anthropic 企业订与 ccmax 官转属于此类。</li>
    <li><span class="text-slate-200">池子（Pool）</span>：共享容量，波动通常更大，适合成本敏感场景。</li>
  </ul>
  <p class="mt-4 text-sm text-slate-500">GPT 示例：Azure 官转 ${pctOf(ch(gpt, "az").pct)} · Azure 官 key ${pctOf(ch(gpt, "az-key").pct)} · OpenAI 官转 ${pctOf(ch(gpt, "oai").pct)} · OpenAI 官 key ${pctOf(ch(gpt, "oai-key").pct)} · OpenAI 资源池 ${pctOf(ch(gpt, "oai-pool").pct)}。Claude 另有企业订官转 ${pctOf(ch("claude", "an-ent").pct)} 与 ccmax 官转 ${pctOf(ch("claude", "an-ccmax").pct)}。详见 <a class="underline text-emerald-300" href="/gpt-api">/gpt-api</a>、<a class="underline text-emerald-300" href="/claude-api">/claude-api</a> 与 <a class="underline text-emerald-300" href="/pricing">/pricing</a>。</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-14">
  <h2 class="text-2xl font-semibold text-white">支付与流程</h2>
  <ol class="mt-4 list-decimal pl-6 space-y-2 text-sm text-slate-400">
    <li>通过 <a class="underline text-emerald-300" href="/contact">报价表单</a> 提交模型、用量、峰值 TPM/RPM 与支付方式。</li>
    <li>书面确认渠道、折扣与供应类型。价格按模型与供应类型报价。</li>
    <li>USDT 或对公转账预付（账户信息仅出现在报价中）。</li>
    <li>付款后立即交付 API key 与 base URL，按 <a class="underline text-emerald-300" href="/docs/quickstart">Quickstart</a> 发起首呼。</li>
  </ol>
  <p class="mt-4 text-sm text-slate-400">支付说明：<a class="underline text-emerald-300" href="/pay-with-usdt">USDT</a> · <a class="underline text-emerald-300" href="/pay-with-bank-transfer">对公转账</a>。中文模型：<a class="underline text-emerald-300" href="/chinese-models">/chinese-models</a>。</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-14">
  <h2 class="text-2xl font-semibold text-white">合规与声明</h2>
  <p class="mt-3 text-sm text-slate-400 leading-relaxed">本站不宣称“零合规风险”，不提供虚假评价、SLA 或伪造的官方授权。采购前请阅读供应类型对比 <a class="underline text-emerald-300" href="/compare/supply-types">/compare/supply-types</a>，并按 <a class="underline text-emerald-300" href="/verify">/verify</a> 自行验证模型。法律条款见 <a class="underline text-emerald-300" href="/terms">Terms</a> / <a class="underline text-emerald-300" href="/privacy">Privacy</a> / <a class="underline text-emerald-300" href="/refund">Refund</a>。</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-14">
  <div class="rounded-3xl border border-emerald-400/30 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.2),transparent_60%)] p-10 text-center">
    <h2 class="text-2xl md:text-3xl font-semibold text-white">获取书面报价</h2>
    <p class="mt-3 text-slate-400 text-sm">说明模型、供应类型、月用量与支付方式。我们回复渠道、价格与合约容量。</p>
    <div class="mt-6 flex flex-wrap justify-center gap-3">
      <a href="/contact" class="btn-primary">填写报价表单 →</a>
      <a href="/docs" class="btn-ghost">英文文档</a>
    </div>
  </div>
</section>`;
}

// ---------- 22. About ----------
export function aboutPage() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("About", `About ${BRAND}`, `${BRAND} supplies prepaid API capacity for businesses and resellers: GPT, Claude, Gemini and leading Chinese models, with the supply type stated on every channel.`, "h1")}
</section>

<section class="mx-auto max-w-3xl px-5 pt-10">
  ${proseWrap(`
    <h2>What we sell</h2>
    <p>Written quotes for labelled channels (Official key, Official relay, Pool or Self-hosted). Payment by USDT or corporate bank transfer. Keys and base URLs are issued after prepay.</p>
    <h2>Independence</h2>
    <p>No minimum order; ${BRAND} serves business (B2B) customers only. Payment: USDT or corporate bank transfer. Billing: prepaid; unused balance is refundable.</p>
    <h2>How to buy</h2>
    <ol>
      <li>Review <a href="/pricing">Pricing</a> and <a href="/models">Models</a>.</li>
      <li>Read <a href="/compare/supply-types">supply types</a> and <a href="/compare/buyers-checklist">the buyers checklist</a>.</li>
      <li>Request a quote at <a href="/contact">/contact</a>.</li>
    </ol>
    <h2>Contact</h2>
    <p>Email <a href="mailto:${CONTACT.email}">${CONTACT.email}</a> · <a href="${CONTACT.xUrl}" rel="noopener" target="_blank">@${CONTACT.xHandle} on X</a> · <a href="/contact">quote form</a>.</p>
    <h2>Legal</h2>
    <p><a href="/terms">Terms of Service</a> · <a href="/privacy">Privacy Policy</a> · <a href="/refund">Refund &amp; Balance Policy</a>.</p>
    <p>We do not publish fake headcount, SOC2 badges, uptime percentages or testimonials on this page.</p>
  `)}
</section>
${ctaBlock()}`;
}
