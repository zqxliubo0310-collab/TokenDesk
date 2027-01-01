import { BRAND, CHECKED, SOURCES, SUPPLY, fmt } from "./data.mjs";
import { ctaBlock, badges } from "./pages.mjs";
import { listOverseasModels, listOnlyModels } from "./models-catalog.mjs";
import { productLd, faqPageLd } from "./schema.mjs";
import {
  OPENROUTER_ASTRA,
  catalogBySlug,
  catalogModels,
  modelDescription,
  modelTitle,
  modelsForVendor,
} from "./price-catalog.mjs";

export { listOverseasModels, modelSlug } from "./models-catalog.mjs";

const SOL_SPECS = {
  context: "1,050,000 tokens",
  maxOutput: "128,000 tokens",
  inputModality: "Text and image",
  outputModality: "Text",
  docs: "https://developers.openai.com/api/docs/models/gpt-5.6-sol",
};

function specsFor(entry) {
  if (entry.model.id === "gpt-5.6-sol") return SOL_SPECS;
  const specs = {};
  if (entry.modality === "image") {
    specs.inputModality = "Text and image";
    specs.outputModality = "Image tokens";
  } else {
    specs.inputModality = "Text";
    specs.outputModality = "Text";
  }
  return specs;
}

function quoteHref(entry, channel) {
  const q = new URLSearchParams({ model: entry.slug });
  if (channel) q.set("channel", channel);
  return `/contact?${q.toString()}`;
}

function faqHtml(faqs) {
  return faqs.map(([q, a]) => `
    <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
    </details>`).join("");
}

function channelRows(entry) {
  if (entry.kind === "reference") {
    return `<tr class="border-t border-white/5">
      <td class="py-3 pl-4 pr-3 text-white">OpenRouter reference</td>
      <td class="px-3 py-3 text-slate-400">Competitor reference</td>
      <td class="px-3 py-3 text-right font-mono">${fmt(OPENROUTER_ASTRA.in)}</td>
      <td class="px-3 py-3 text-right font-mono">${fmt(OPENROUTER_ASTRA.out)}</td>
      <td class="px-3 py-3 text-slate-500">—</td>
      <td class="px-3 py-3 text-slate-500">—</td>
      <td class="px-3 py-3 text-xs text-slate-400">Reference only. TokenDesk price on quote.</td>
      <td class="px-3 py-3 text-xs text-slate-500">—</td>
      <td class="px-3 py-3 pr-4"><a class="text-emerald-300 underline" href="${quoteHref(entry)}">Quote</a></td>
    </tr>`;
  }
  return entry.channels.map((c) => {
    const relay = (c.supply || []).includes("relay");
    const key = (c.supply || []).includes("key");
    const test = relay ? "About $10 test credit" : key ? "No trial" : "—";
    return `<tr class="border-t border-white/5" data-supply="${(c.supply || []).join(" ")}">
      <td class="py-3 pl-4 pr-3 text-white">${c.label}</td>
      <td class="px-3 py-3">${badges(c.supply)}</td>
      <td class="px-3 py-3 text-right font-mono">${fmt(c.price.input)}</td>
      <td class="px-3 py-3 text-right font-mono">${fmt(c.price.output)}</td>
      <td class="px-3 py-3 text-right font-mono">${c.price.cacheRead != null ? fmt(c.price.cacheRead) : "—"}</td>
      <td class="px-3 py-3 text-slate-500">—</td>
      <td class="px-3 py-3 text-xs text-slate-400">${c.note || c.covers || ""}</td>
      <td class="px-3 py-3 text-xs text-slate-400">${test}</td>
      <td class="px-3 py-3 pr-4"><a class="text-emerald-300 underline" href="${quoteHref(entry, (c.supply || [])[0] === "key" ? "official-key" : (c.supply || [])[0] === "pool" ? "pool" : "official-relay")}">Quote</a></td>
    </tr>`;
  }).join("");
}

function relatedGuides(entry) {
  if (entry.vendorId === "gpt") {
    return [
      ["/openai-api-rate-limits", "OpenAI API rate limits"],
      ["/azure-openai-quota", "Azure OpenAI quota"],
      ["/cheap-openai-api", "Cheap OpenAI API"],
      ["/blog/gpt-api-pricing-by-channel-2026", "GPT API pricing by channel"],
    ];
  }
  if (entry.vendorId === "claude") {
    return [
      ["/tpm-rate-limit", "TPM rate limit"],
      ["/claude-bedrock-relay", "Claude Bedrock relay"],
      ["/blog/claude-api-pricing-2026", "Claude API pricing"],
    ];
  }
  return [
    ["/tpm-rate-limit", "TPM rate limit"],
    ["/blog/gemini-nano-banana-api-pricing", "Gemini API pricing"],
    ["/buy-ai-api-tokens", "Buy AI API tokens"],
  ];
}

export function modelPage(entryOrCatalog) {
  const entry = entryOrCatalog.kind ? entryOrCatalog : catalogBySlug(entryOrCatalog.slug);
  const specs = specsFor(entry);
  const title = modelTitle(entry);
  const description = modelDescription(entry);
  const sourceUrl = entry.kind === "reference" ? OPENROUTER_ASTRA.sourceUrl : SOURCES[entry.vendor?.source];
  const faqs = [
    [`What does ${entry.displayName} cost on TokenDesk?`, entry.kind === "reference"
      ? `This page shows an OpenRouter reference of ${fmt(OPENROUTER_ASTRA.in)} input and ${fmt(OPENROUTER_ASTRA.out)} output per 1M tokens. That figure is not a TokenDesk quote. Ask for a written TokenDesk rate.`
      : `The title rate is ${fmt(entry.titleInput)} input and ${fmt(entry.titleOutput)} output per 1M tokens on ${entry.best.label}. Other labelled channels are listed in the table. Prices are quoted per model and supply type.`],
    ["How do official key, official relay and pool differ?", `Official key is issued on the official platform. Official relay forwards traffic through the TokenDesk gateway to the named upstream. Pool shares capacity across accounts. Compare them on <a class="underline text-emerald-300" href="/compare/supply-types">/compare/supply-types</a>.`],
    ["How do I call this model?", `After payment you receive a base URL, API key and the model id from the quote. Use the placeholders on this page. There is no public API hostname on this site.`],
    ["Who can buy?", "B2B customers only. No minimum order. USDT or corporate bank transfer. The key is delivered immediately after payment. Unused prepaid balance is refundable."],
  ];
  const siblings = modelsForVendor(entry.vendorId).filter((m) => m.path !== entry.path);
  const supplies = [...new Set((entry.channels || []).flatMap((c) => c.supply || []))];

  const priceLead = entry.kind === "reference"
    ? `OpenRouter reference ${fmt(OPENROUTER_ASTRA.in)} in / ${fmt(OPENROUTER_ASTRA.out)} out per 1M tokens, checked ${OPENROUTER_ASTRA.checked}. <a class="underline text-emerald-300" href="${OPENROUTER_ASTRA.sourceUrl}" target="_blank" rel="nofollow noopener">OpenRouter source</a>. Reference only — TokenDesk price on quote.`
    : `TokenDesk ${fmt(entry.titleInput)} in / ${fmt(entry.titleOutput)} out per 1M tokens on ${entry.best.label}. Official list ${fmt(entry.model.in)} / ${fmt(entry.model.out)}. Source: TokenDesk channel rates and ${entry.vendor.sourceName}, checked ${CHECKED}.`;

  const body = `
<section class="mx-auto max-w-6xl px-5 pt-10 md:pt-14">
  <div class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">${entry.vendorName}</div>
  <h1 class="mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-white leading-tight">${entry.displayName} API</h1>
  <p class="mt-3 font-mono text-sm text-slate-400">Model id: <span class="text-slate-200">${entry.model.id}</span> <button type="button" class="ml-2 text-emerald-300 underline" data-copy="${entry.model.id}">Copy</button></p>
  <p class="mt-4 max-w-3xl text-slate-400 leading-relaxed">${entry.displayName} is sold as prepaid B2B capacity. ${priceLead}</p>
  <div class="mt-6 flex flex-wrap gap-3">
    <a href="${quoteHref(entry)}" class="btn-primary">Get a quote →</a>
    <a href="/models" class="btn-ghost">Compare</a>
    <a href="#api" class="btn-ghost">API</a>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-8">
  <dl class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-4"><dt class="text-xs uppercase tracking-wider text-slate-500">Modalities</dt><dd class="mt-2 text-sm text-white">${specs.inputModality} in · ${specs.outputModality} out</dd></div>
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-4"><dt class="text-xs uppercase tracking-wider text-slate-500">Price</dt><dd class="mt-2 text-sm text-white font-mono">${entry.kind === "reference" ? `Ref. ${fmt(entry.titleInput)} / ${fmt(entry.titleOutput)}` : `${fmt(entry.titleInput)} / ${fmt(entry.titleOutput)}`}</dd><dd class="mt-1 text-xs text-slate-500">${entry.kind === "reference" ? "OpenRouter reference" : `TokenDesk · ${entry.titleChannel} · ${CHECKED}`}</dd></div>
    ${specs.context ? `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-4"><dt class="text-xs uppercase tracking-wider text-slate-500">Context</dt><dd class="mt-2 text-sm text-white">${specs.context}</dd></div>` : ""}
    ${specs.maxOutput ? `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-4"><dt class="text-xs uppercase tracking-wider text-slate-500">Max output</dt><dd class="mt-2 text-sm text-white">${specs.maxOutput}</dd></div>` : ""}
  </dl>
</section>

<nav class="sticky top-16 z-30 mt-8 border-y border-white/5 bg-[#070a12]/90 backdrop-blur" aria-label="On this page">
  <div class="mx-auto flex max-w-6xl gap-4 overflow-x-auto px-5 py-3 text-sm">
    ${[["channels", "Channels"], ["pricing", "Pricing"], ["specs", "Specs"], ["api", "API"], ["guides", "Guides"], ["faq", "FAQ"], ["related", "Related"]].map(([id, label]) => `<a class="whitespace-nowrap text-slate-400 hover:text-white" href="#${id}">${label}</a>`).join("")}
  </div>
</nav>

<section id="channels" class="mx-auto max-w-6xl px-5 pt-14 scroll-mt-32">
  <h2 class="text-2xl font-semibold text-white">Supply channels</h2>
  ${supplies.length ? `<div class="mt-4 flex flex-wrap gap-2 text-sm">${["all", ...supplies].map((s) => `<button type="button" class="chip" data-channel-filter="${s}">${s === "all" ? "All" : SUPPLY[s].label}</button>`).join("")}</div>` : ""}
  <div class="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[880px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Channel</th><th class="px-3 py-3 font-medium">Supply type</th>
        <th class="px-3 py-3 font-medium text-right">Input /1M</th><th class="px-3 py-3 font-medium text-right">Output /1M</th>
        <th class="px-3 py-3 font-medium text-right">Cache read /1M</th><th class="px-3 py-3 font-medium">Cache write</th>
        <th class="px-3 py-3 font-medium">Notes</th><th class="px-3 py-3 font-medium">Test credit</th><th class="px-3 py-3 pr-4 font-medium">Quote</th>
      </tr></thead>
      <tbody>${channelRows(entry)}</tbody>
    </table>
  </div>
</section>

<section id="pricing" class="mx-auto max-w-6xl px-5 pt-14 scroll-mt-32">
  <h2 class="text-2xl font-semibold text-white">Pricing by tier</h2>
  <p class="mt-3 text-sm text-slate-400">${entry.kind === "reference" ? "No TokenDesk USD channel price is published for this model yet. The OpenRouter figure is a competitor reference only and is not a TokenDesk offer." : `Official list and TokenDesk channel rates, USD per 1M tokens. GPT, Claude and Gemini prices exclude tax. Checked ${CHECKED}.`}</p>
  ${entry.kind === "tokendesk" ? `<div class="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]"><table class="w-full min-w-[640px] text-sm"><thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr><th class="py-3 pl-4 pr-3">Source</th><th class="px-3 py-3 text-right">Input</th><th class="px-3 py-3 text-right">Output</th><th class="px-3 py-3 pr-4 text-right">Cache read</th></tr></thead><tbody>
    <tr class="border-t border-white/5"><td class="py-3 pl-4 pr-3">Official list · ${entry.vendor.sourceName} · ${CHECKED}</td><td class="px-3 py-3 text-right font-mono">${fmt(entry.model.in)}</td><td class="px-3 py-3 text-right font-mono">${fmt(entry.model.out)}</td><td class="px-3 py-3 pr-4 text-right font-mono">${entry.model.cache != null ? fmt(entry.model.cache) : "—"}</td></tr>
    ${entry.channels.map((c) => `<tr class="border-t border-white/5"><td class="py-3 pl-4 pr-3">${c.label} · TokenDesk · ${CHECKED}</td><td class="px-3 py-3 text-right font-mono">${fmt(c.price.input)}</td><td class="px-3 py-3 text-right font-mono">${fmt(c.price.output)}</td><td class="px-3 py-3 pr-4 text-right font-mono">${c.price.cacheRead != null ? fmt(c.price.cacheRead) : "—"}</td></tr>`).join("")}
  </tbody></table></div>` : `<p class="mt-4 text-sm text-slate-400">USD per 1M tokens from <a class="underline text-emerald-300" href="${OPENROUTER_ASTRA.sourceUrl}" target="_blank" rel="nofollow noopener">OpenRouter</a>, checked ${OPENROUTER_ASTRA.checked}. TokenDesk selling price is confirmed in the written quote. This model is currently listed at official list on TokenDesk until a channel rate is published.</p>`}
  ${sourceUrl && entry.kind === "tokendesk" ? `<p class="mt-3 text-xs text-slate-500">Official list source: <a class="underline" href="${sourceUrl}" target="_blank" rel="noopener">${entry.vendor.sourceName}</a>.</p>` : ""}
</section>

<section id="specs" class="mx-auto max-w-6xl px-5 pt-14 scroll-mt-32">
  <h2 class="text-2xl font-semibold text-white">Specifications</h2>
  <dl class="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
    <div><dt class="text-slate-500">Input modality</dt><dd class="text-white">${specs.inputModality}</dd></div>
    <div><dt class="text-slate-500">Output modality</dt><dd class="text-white">${specs.outputModality}</dd></div>
    ${specs.context ? `<div><dt class="text-slate-500">Context</dt><dd class="text-white">${specs.context}</dd></div>` : ""}
    ${specs.maxOutput ? `<div><dt class="text-slate-500">Max output</dt><dd class="text-white">${specs.maxOutput}</dd></div>` : ""}
    <div><dt class="text-slate-500">Protocol</dt><dd class="text-white">OpenAI-compatible Chat Completions where the quote says so</dd></div>
    ${specs.docs ? `<div><dt class="text-slate-500">Official docs</dt><dd><a class="text-emerald-300 underline" href="${specs.docs}" target="_blank" rel="nofollow noopener">Model card</a></dd></div>` : ""}
  </dl>
  ${entry.model.note ? `<p class="mt-3 text-sm text-amber-200/90">${entry.model.note}</p>` : ""}
</section>

<section id="api" class="mx-auto max-w-6xl px-5 pt-14 scroll-mt-32">
  <h2 class="text-2xl font-semibold text-white">API</h2>
  <p class="mt-3 text-sm text-slate-400">Placeholders only. After payment you receive the base URL, API key and model id. Do not invent a hostname from this site.</p>
  <div class="mt-4 flex flex-wrap gap-2">
    <button type="button" class="chip" data-api-tab="curl">cURL</button>
    <button type="button" class="chip" data-api-tab="python">Python</button>
    <button type="button" class="chip" data-api-tab="ts">TypeScript</button>
  </div>
  <pre class="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono" data-api-panel="curl">curl https://BASE_URL/v1/chat/completions \\
  -H "Authorization: Bearer REPLACE_WITH_YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"${entry.model.id}","messages":[{"role":"user","content":"ping"}]}'</pre>
  <pre class="mt-4 hidden overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono" data-api-panel="python">from openai import OpenAI
client = OpenAI(api_key="REPLACE_WITH_YOUR_KEY", base_url="https://BASE_URL/v1")
r = client.chat.completions.create(model="${entry.model.id}", messages=[{"role":"user","content":"ping"}])
print(r.choices[0].message.content)</pre>
  <pre class="mt-4 hidden overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono" data-api-panel="ts">const r = await fetch("https://BASE_URL/v1/chat/completions", {
  method: "POST",
  headers: { Authorization: "Bearer REPLACE_WITH_YOUR_KEY", "Content-Type": "application/json" },
  body: JSON.stringify({ model: "${entry.model.id}", messages: [{ role: "user", content: "ping" }] }),
});</pre>
  <p class="mt-4 text-sm text-slate-400">Tools: <a class="underline text-emerald-300" href="/docs/cursor">Cursor docs</a> · <a class="underline text-emerald-300" href="/docs/claude-code">Claude Code docs</a> · <a class="underline text-emerald-300" href="/cursor-openai-compatible-api">Cursor guide</a>.</p>
</section>

<section id="guides" class="mx-auto max-w-6xl px-5 pt-14 scroll-mt-32">
  <h2 class="text-2xl font-semibold text-white">Related guides</h2>
  <ul class="mt-4 grid gap-2 sm:grid-cols-2 text-sm">${relatedGuides(entry).map(([href, label]) => `<li><a class="text-emerald-300 hover:text-emerald-200" href="${href}">${label}</a></li>`).join("")}</ul>
</section>

<section id="faq" class="mx-auto max-w-3xl px-5 pt-14 scroll-mt-32">
  <h2 class="text-2xl font-semibold text-white">FAQ</h2>
  <div class="mt-6 space-y-3">${faqHtml(faqs)}</div>
</section>

<section id="related" class="mx-auto max-w-6xl px-5 pt-14 scroll-mt-32">
  <h2 class="text-2xl font-semibold text-white">More models from ${entry.vendorName}</h2>
  <ul class="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-sm">${siblings.map((m) => `<li><a class="text-emerald-300 hover:text-emerald-200 font-mono" href="${m.path}">${m.displayName}</a></li>`).join("")}</ul>
</section>
${ctaBlock()}
<script>
(() => {
  document.querySelectorAll("[data-copy]").forEach((btn) => btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(btn.getAttribute("data-copy")); btn.textContent = "Copied"; } catch (e) {}
  }));
  document.querySelectorAll("[data-channel-filter]").forEach((btn) => btn.addEventListener("click", () => {
    const want = btn.getAttribute("data-channel-filter");
    document.querySelectorAll("#channels tbody tr").forEach((row) => {
      row.hidden = want !== "all" && !(row.getAttribute("data-supply") || "").split(" ").includes(want);
    });
  }));
  document.querySelectorAll("[data-api-tab]").forEach((btn) => btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-api-tab");
    document.querySelectorAll("[data-api-panel]").forEach((panel) => panel.classList.toggle("hidden", panel.getAttribute("data-api-panel") !== id));
  }));
})();
</script>`;

  const jsonld = entry.kind === "tokendesk"
    ? [productLd({ vendor: entry.vendor, model: entry.model, channels: entry.channels, path: entry.path }), faqPageLd(faqs)]
    : faqPageLd(faqs);

  return {
    file: `models/${entry.slug}.html`,
    path: entry.path,
    title,
    description,
    body,
    jsonld,
    faqs,
  };
}

export function allModelPageEntries() {
  return catalogModels().filter((m) => m.kind === "tokendesk").map(modelPage);
}

export function listOnlyModelPage(entry) {
  return modelPage(catalogBySlug(entry.slug));
}

export function allListOnlyModelPages() {
  return listOnlyModels().map(listOnlyModelPage);
}
