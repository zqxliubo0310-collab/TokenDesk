import { BRAND, CHECKED, VENDORS, SOURCES, fmt, pctOf } from "./data.mjs";
import { ctaBlock, badges, checkedBanner, channelPctLine } from "./pages.mjs";
import { listOverseasModels, listOnlyModels } from "./models-catalog.mjs";
import { productLd, faqPageLd } from "./schema.mjs";

export { listOverseasModels, modelSlug } from "./models-catalog.mjs";

/** Short SERP channel name: "Azure official relay" → "Azure". */
function shortChannelLabel(label) {
  return String(label)
    .replace(/\s+official relay$/i, "")
    .replace(/\s+official key$/i, " key")
    .replace(/\s+relay$/i, "")
    .trim();
}

/** Best titled rate: lowest % among non-pool channels (pool is a different product). */
function bestTitleChannel(channels) {
  const preferred = channels.filter((c) => !(c.supply || []).includes("pool"));
  const pool = preferred.length ? preferred : channels;
  return pool.slice().sort((a, b) => a.pct - b.pct || String(a.label).localeCompare(b.label))[0];
}

export function modelPage(entry) {
  const { vendor: v, model: m, channels, path, slug } = entry;
  const sourceUrl = SOURCES[v.source];
  const hasCache = m.cache != null;
  const pctLine = channelPctLine(channels);
  const best = bestTitleChannel(channels);
  const bestInput = m.in * best.pct;
  const bestPct = pctOf(best.pct);
  const bestShort = shortChannelLabel(best.label);
  const sol = m.id === "gpt-5.6-sol";
  const title = sol
    ? `GPT-5.6 Sol API Pricing and Docs | ${BRAND}`
    : `${m.id} API Pricing: ${fmt(bestInput)}/1M Input (${bestPct} Official Rate via ${bestShort}) | ${BRAND}`;
  const description = sol
    ? "GPT-5.6 Sol API pricing and docs: official list $5 input / $30 output per 1M tokens. Contact TokenDesk for a B2B quote. Model id gpt-5.6-sol."
    : `${m.id} API pricing from ${fmt(bestInput)}/1M input (${bestPct} of official list via ${bestShort}). Official list ${fmt(m.in)} in / ${fmt(m.out)} out per 1M${hasCache ? `; cached input ${fmt(m.cache)}` : ""}. Other ${BRAND} channels: ${channels.map((c) => `${c.label} ${pctOf(c.pct)}`).join(", ")}. Supply labelled. Official list checked ${CHECKED}.`;
  const solFaqs = sol ? [
    ["What is the official GPT-5.6 Sol API price?", "OpenAI’s model page lists GPT-5.6 Sol standard short-context pricing at $5.00 per 1M input tokens, $0.50 cached input, and $30.00 output. Prompts over 272K input tokens use higher long-context rates. Confirm the live figures on OpenAI’s pricing and model docs."],
    ["What is the GPT-5.6 Sol model id?", "The API model id is gpt-5.6-sol. OpenAI documents that the gpt-5.6 alias routes to GPT-5.6 Sol."],
    ["Where are the GPT-5.6 Sol API docs?", "OpenAI publishes the model card at developers.openai.com/api/docs/models/gpt-5.6-sol and the family guide for using GPT-5.6. Context window, max output, and supported endpoints are on the model card."],
    ["How do I get a TokenDesk quote for GPT-5.6 Sol?", `Contact TokenDesk. Pricing is quoted per model and supply type. See <a class="underline text-emerald-300" href="/pricing">/pricing</a> and <a class="underline text-emerald-300" href="/contact">/contact</a>.`],
    ["Who can buy?", "B2B customers only. No minimum order. USDT or corporate bank transfer. The key is delivered immediately after payment. Unused prepaid balance is refundable."],
  ] : null;
  const solFaqHtml = solFaqs ? solFaqs.map(([q, a]) => `
    <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
    </details>`).join("") : "";
  const solExtra = sol ? `
<section class="mx-auto max-w-3xl px-5 pt-14">
  <h2 class="text-2xl font-semibold text-white">GPT-5.6 Sol API docs and official pricing</h2>
  <div class="prose-td mt-5">
    <p>GPT-5.6 Sol is the flagship model in OpenAI’s GPT-5.6 family. The official model id is <code>gpt-5.6-sol</code>. OpenAI documents that the <code>gpt-5.6</code> alias routes requests to GPT-5.6 Sol. The model card lists text and image input, text output, a 1,050,000 token context window, 128,000 max output tokens, and a February 16, 2026 knowledge cutoff. Reasoning effort supports none, low, medium (default), high, xhigh, and max. Confirm those fields on the live model card before you hard-code them: <a href="https://developers.openai.com/api/docs/models/gpt-5.6-sol" target="_blank" rel="nofollow noopener">GPT-5.6 Sol model docs</a>.</p>
    <p>Official standard short-context pricing on that model card and on OpenAI’s <a href="https://developers.openai.com/api/docs/pricing" target="_blank" rel="nofollow noopener">pricing page</a> is $5.00 per 1M input tokens, $0.50 cached input, $6.25 for a 30-minute cache write, and $30.00 per 1M output tokens. OpenAI states that prompts with more than 272K input tokens are priced at 2× input and 1.5× output for the full request. Batch and Flex rates, Fast mode rates, and long-context rates are listed separately on the pricing page. A 2026 promotional price ended; use the current official page, not an old announcement.</p>
    <p>The family guide <a href="https://developers.openai.com/api/docs/guides/latest-model/gpt-5.6" target="_blank" rel="nofollow noopener">Using GPT-5.6</a> says to use <code>gpt-5.6-sol</code> for flagship capability, <code>gpt-5.6-terra</code> for a lower price, and <code>gpt-5.6-luna</code> for high-volume work. Rate limits for this model depend on the OpenAI usage tier. The model card lists tier RPM and TPM; your organization’s Limits page is the authority for the account you call. See <a href="/openai-api-usage-tiers">OpenAI API usage tiers</a> and <a href="/openai-api-rate-limits">OpenAI API rate limits</a>.</p>
    <p>${BRAND} does not replace those official docs. ${BRAND} sells prepaid GPT-5.6 Sol access to B2B customers only, with no minimum order. Pricing is quoted per model and supply type — contact TokenDesk for a quote rather than treating a catalog row as a custom offer. Payment is USDT or corporate bank transfer. The API key is delivered immediately after payment. Billing is prepaid and unused balance is refundable. Official-relay keys can receive about $10 of test credit; official keys have no trial. On ${BRAND}'s side there is no TPM limit and no region limit. Account tiers are T3–T6. Contracts and bill reconciliation are available.</p>
    <p>After you receive a key, call the model id from the quote, then verify the returned model. Related guides: <a href="/cheap-openai-api">cheap OpenAI API</a>, <a href="/buy-ai-api-tokens">buy AI API tokens</a>, and <a href="/cursor-openai-compatible-api">Cursor OpenAI-compatible API</a>. Channel tables: <a href="/pricing">/pricing</a>. Reseller program: <a href="/resellers">/resellers</a>.</p>
  </div>
</section>
<section class="mx-auto max-w-3xl px-5 pt-14">
  <h2 class="text-2xl font-semibold text-white">GPT-5.6 Sol FAQ</h2>
  <div class="mt-6 space-y-3">${solFaqHtml}</div>
</section>` : "";

  const priceCards = channels.map((c) => `
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div class="flex flex-wrap items-center gap-2">${badges(c.supply)}</div>
      <h2 class="mt-3 text-lg font-semibold text-white">${c.label}</h2>
      <p class="mt-1 text-sm text-emerald-300 font-semibold">${pctOf(c.pct)} of official list</p>
      <dl class="mt-4 space-y-2 text-sm">
        <div class="flex justify-between gap-4"><dt class="text-slate-500">Input / 1M</dt><dd class="text-white font-mono">${fmt(m.in * c.pct)}</dd></div>
        <div class="flex justify-between gap-4"><dt class="text-slate-500">Output / 1M</dt><dd class="text-white font-mono">${fmt(m.out * c.pct)}</dd></div>
        ${hasCache ? `<div class="flex justify-between gap-4"><dt class="text-slate-500">Cached input / 1M</dt><dd class="text-white font-mono">${fmt(m.cache * c.pct)}</dd></div>` : ""}
      </dl>
      <p class="mt-3 text-xs text-slate-500">${c.note || c.covers}</p>
    </div>`).join("");

  const body = `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  <a href="/models" class="text-sm text-emerald-300 hover:text-emerald-200">← Models</a>
  <div class="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">${v.name}</div>
  <h1 class="mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-white leading-tight"><span class="font-mono">${m.id}</span> API pricing</h1>
  <p class="mt-4 text-slate-400 max-w-2xl leading-relaxed">${m.id} API pricing versus the official list (${fmt(m.in)} in / ${fmt(m.out)} out per 1M tokens${hasCache ? `; cached input ${fmt(m.cache)}` : ""}). Best listed channel rate: <strong class="text-emerald-300">${fmt(bestInput)}/1M input</strong> (${bestPct} via ${bestShort}). All ${BRAND} channel rates: ${pctLine} of official list. Supply type is labelled on every channel. ${sol ? "" : `${BRAND} is an independent supplier — not affiliated with the model maker.`}${sourceUrl ? ` Official list source: <a class="underline text-emerald-300" href="${sourceUrl}" target="_blank" rel="noopener">${v.sourceName}</a>.` : ""}</p>
  ${checkedBanner(channels)}
  ${m.note ? `<p class="mt-3 text-sm text-amber-200/90">Note: ${m.note}</p>` : ""}
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Get a quote →</a><a href="/pricing#${v.id}" class="btn-ghost">Family pricing</a></div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-14">
  <h2 class="text-xl font-semibold text-white">Official list (USD per 1M tokens)</h2>
  <div class="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[480px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Input</th><th class="px-3 py-3 font-medium">Output</th>${hasCache ? `<th class="px-3 py-3 pr-4 font-medium">Cached input</th>` : `<th class="px-3 py-3 pr-4"></th>`}
      </tr></thead>
      <tbody><tr class="border-t border-white/5">
        <td class="py-3 pl-4 pr-3 font-mono text-slate-300 line-through">${fmt(m.in)}</td>
        <td class="px-3 py-3 font-mono text-slate-300 line-through">${fmt(m.out)}</td>
        <td class="px-3 py-3 pr-4 font-mono text-slate-300">${hasCache ? `<span class="line-through">${fmt(m.cache)}</span>` : "—"}</td>
      </tr></tbody>
    </table>
  </div>
  <p class="mt-3 text-sm text-slate-500">${v.footnote}</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-14">
  <h2 class="text-xl font-semibold text-white">${BRAND} channels</h2>
  <div class="mt-6 grid gap-5 md:grid-cols-2">${priceCards}</div>
  <p class="mt-6 text-sm text-slate-400">${sol ? "Pricing is quoted per model and supply type. Contact TokenDesk for a quote. Prepaid by USDT or corporate bank transfer." : "GPT, Claude and Gemini rates exclude tax; 6% is added if you need an invoice. Prepaid by USDT or corporate bank transfer. Peak TPM/RPM are contracted per quote — not published here."}</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-14">
  <h2 class="text-xl font-semibold text-white">Prompt caching</h2>
  <p class="mt-3 text-sm text-slate-400 leading-relaxed">${hasCache
    ? "This model lists a cached-input rate on the official schedule. Channel prices apply the same percentage of list to cache hits as to standard tokens (see family footnote)."
    : "No separate cached-input list price is published for this model id in our catalog. If upstream supports caching on your quote, it will be stated in writing."}</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-14">
  <h2 class="text-xl font-semibold text-white">Client setup (placeholders)</h2>
  <p class="mt-3 text-sm text-slate-400 leading-relaxed">There is no public API hostname on this site. After you prepay you receive a base URL, API key and the model id for your channel. Replace the placeholders — do not invent a host.</p>
  <pre class="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono">from openai import OpenAI

client = OpenAI(
    api_key="REPLACE_WITH_YOUR_KEY",          # issued after prepay
    base_url="https://BASE_URL/v1",  # issued after prepay
)

r = client.chat.completions.create(
    model="${m.id}",
    messages=[{"role": "user", "content": "ping"}],
)
print(r.choices[0].message.content)</pre>
  <p class="mt-4 text-sm text-slate-500">More: <a class="underline text-emerald-300" href="/docs/openai-compatible">OpenAI-compatible setup</a> · <a class="underline text-emerald-300" href="/docs/quickstart">Quickstart</a> · <a class="underline text-emerald-300" href="/verify">Verify the model</a>.</p>
</section>
${solExtra}
${ctaBlock()}`;

  return {
    file: `models/${slug}.html`,
    path,
    title,
    description,
    body,
    jsonld: solFaqs ? [productLd(entry), faqPageLd(solFaqs)] : productLd(entry),
    faqs: solFaqs,
  };
}

export function allModelPageEntries() {
  return listOverseasModels().map(modelPage);
}

/** Model sold at official list price only: no channel %, no published USD rate yet. */
export function listOnlyModelPage(entry) {
  const { id, path, vendorName, pct, note, anchor } = entry;
  const name = entry.displayName || id;
  const pctLabel = pctOf(pct);
  const gptChannels = VENDORS.find((v) => v.id === "gpt").channels;
  const channelPct = (cid) => pctOf(gptChannels.find((c) => c.id === cid).pct);
  const title = `${name} API Access at Official List Price | ${BRAND}`;
  const description = `${name} is available at ${pctLabel} of the official list price — no channel discount yet. Prepaid USDT or corporate bank transfer; USD rate confirmed in your quote.`;
  const faqs = [
    [`Is there a channel discount on ${name} yet?`, `No. ${name} is currently listed at ${pctLabel} of the official list price. Discounted official-relay, official-key and pool channels are not available for this model yet, so it is priced at list.`],
    ["Why is there no USD amount on this page?", "The official per-1M list price is still being confirmed. Rather than publish a number that can change, we state the exact USD amount at 100% of list in your written quote."],
    ["How do I verify the model and the bill?", `Replay 50–200 of your real requests, compare the returned model id and token counts with an official baseline, then reconcile the bill at the rate in your quote. The checklist is on <a class="underline text-emerald-300" href="/verify">/verify</a>.`],
  ];
  const faqHtml = faqs.map(([q, a]) => `
    <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
    </details>`).join("");

  const body = `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  <a href="/models" class="text-sm text-emerald-300 hover:text-emerald-200">← Models</a>
  <div class="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">${vendorName}</div>
  <h1 class="mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-white leading-tight">${name} API access at <span class="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">official list price</span></h1>
  <p class="mt-4 text-slate-400 max-w-2xl leading-relaxed">${name} is listed at <strong class="text-emerald-300">${pctLabel} of the official list price</strong> for now. No channel discount is applied yet, so this page does not publish a USD per-1M figure — the exact amount at 100% of list is stated in your written quote. API model id: <span class="font-mono text-slate-300">${id}</span>. ${BRAND} is an independent supplier and is not affiliated with or authorized by OpenAI or Microsoft.</p>
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Get a quote →</a><a href="/pricing#${anchor}" class="btn-ghost">See it on Pricing</a><a href="/contact#test-credit" class="btn-ghost">Get free test credit</a></div>
  <aside class="mt-8 rounded-2xl border border-amber-400/30 bg-amber-400/[0.06] px-5 py-4">
    <p class="text-sm font-semibold text-white">Pricing status: official list price only</p>
    <p class="mt-2 text-sm text-slate-300 leading-relaxed">No discounted channel is available for ${name} yet. The rate is ${pctLabel} of list; the USD amount follows the official list price and is confirmed in writing. This is a temporary listing and will move to discounted channels when they are available.</p>
  </aside>
</section>

<section class="mx-auto max-w-6xl px-5 pt-14">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">What "official list price" means here</h2>
  <div class="prose-td mt-6 max-w-3xl">
    <p>Every other GPT model on this site is sold at a fixed percentage of OpenAI's published list — Azure official relay ${channelPct("az")}, Azure official key ${channelPct("az-key")}, OpenAI official relay ${channelPct("oai")}, OpenAI official key ${channelPct("oai-key")}, and OpenAI pool ${channelPct("oai-pool")}. ${name} is the exception: it is billed at <strong>${pctLabel} of list</strong>.</p>
    <p>That means the price tracks OpenAI's official schedule exactly, with no channel discount and no hidden markup. When discounted capacity for ${name} is available, this page and the <a href="/pricing">pricing tables</a> will show the new percentage and the USD rate.</p>
  </div>
  <div class="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[680px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Model</th><th class="px-3 py-3 font-medium">Family</th>
        <th class="px-3 py-3 font-medium">You pay</th><th class="px-3 py-3 font-medium">USD per 1M tokens</th><th class="px-3 py-3 pr-4 font-medium">Status</th></tr></thead>
      <tbody><tr class="border-t border-white/5 align-top">
        <td class="py-3.5 pl-4 pr-3 font-mono text-white">${id}</td>
        <td class="px-3 py-3.5 text-slate-300">${vendorName}</td>
        <td class="px-3 py-3.5 text-emerald-300 font-semibold">${pctLabel} of official list <span class="text-slate-500 font-normal">(原价)</span></td>
        <td class="px-3 py-3.5 text-slate-400">Confirmed in your quote</td>
        <td class="px-3 py-3.5 pr-4 text-amber-200/90">List price only — no channel discount yet</td>
      </tr></tbody>
    </table>
  </div>
  <p class="mt-3 text-sm text-slate-500">${note} Official list prices checked ${CHECKED}. GPT prices exclude tax; 6% is added if you need an invoice.</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-14">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">How to buy ${name} at list price</h2>
  <ol class="mt-8 grid gap-5 md:grid-cols-3">
    ${[
      ["Request a quote", `Tell us the model (${name}, API id <span class="font-mono">${id}</span>), expected monthly volume and peak TPM/RPM, plus region and payment method.`],
      ["Agree terms", "We confirm the channel, the 100%-of-list rate, the contracted TPM/RPM and the minimum top-up in writing."],
      ["Prepay and call", `Top up by USDT or corporate bank transfer, then point an OpenAI-compatible client at the base URL and model id <span class="font-mono">${id}</span>. See <a class="underline text-emerald-300" href="/docs/openai-compatible">OpenAI-compatible setup</a>.`],
    ].map(([t, d], i) => `<li class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><div class="font-mono text-sm text-emerald-400">0${i + 1}</div><h3 class="mt-2 font-semibold text-white">${t}</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></li>`).join("")}
  </ol>
  <p class="mt-6 text-sm text-slate-400">Related: <a class="underline text-emerald-300" href="/gpt-api">GPT API channels</a> · <a class="underline text-emerald-300" href="/pricing#${anchor}">Pricing</a> · <a class="underline text-emerald-300" href="/openai-api-proxy">OpenAI API proxy guide</a> · <a class="underline text-emerald-300" href="/models">All models</a>.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-14">
  <h2 class="text-xl font-semibold text-white">FAQ</h2>
  <div class="mt-8 space-y-3">${faqHtml}</div>
</section>
${ctaBlock()}`;

  return {
    file: `models/${entry.slug}.html`,
    path,
    title,
    description,
    body,
    jsonld: faqPageLd(faqs),
  };
}

export function allListOnlyModelPages() {
  return listOnlyModels().map(listOnlyModelPage);
}
