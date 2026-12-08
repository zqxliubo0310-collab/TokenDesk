import { BRAND, CHECKED, SOURCES, fmt, pctOf } from "./data.mjs";
import { ctaBlock, badges, checkedBanner, channelPctLine } from "./pages.mjs";
import { listOverseasModels } from "./models-catalog.mjs";
import { productLd } from "./schema.mjs";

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
  const title = `${m.id} API Pricing: ${fmt(bestInput)}/1M Input (${bestPct} Official Rate via ${bestShort}) | ${BRAND}`;
  const description = `${m.id} API pricing from ${fmt(bestInput)}/1M input (${bestPct} of official list via ${bestShort}). Official list ${fmt(m.in)} in / ${fmt(m.out)} out per 1M${hasCache ? `; cached input ${fmt(m.cache)}` : ""}. Other ${BRAND} channels: ${channels.map((c) => `${c.label} ${pctOf(c.pct)}`).join(", ")}. Supply labelled. Official list checked ${CHECKED}.`;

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
  <p class="mt-4 text-slate-400 max-w-2xl leading-relaxed">${m.id} API pricing versus the official list (${fmt(m.in)} in / ${fmt(m.out)} out per 1M tokens${hasCache ? `; cached input ${fmt(m.cache)}` : ""}). Best listed channel rate: <strong class="text-emerald-300">${fmt(bestInput)}/1M input</strong> (${bestPct} via ${bestShort}). All ${BRAND} channel rates: ${pctLine} of official list. Supply type is labelled on every channel. ${BRAND} is an independent supplier — not affiliated with the model maker.${sourceUrl ? ` Official list source: <a class="underline text-emerald-300" href="${sourceUrl}" target="_blank" rel="noopener">${v.sourceName}</a>.` : ""}</p>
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
  <p class="mt-6 text-sm text-slate-400">GPT, Claude and Gemini rates exclude tax; 6% is added if you need an invoice. Prepaid by USDT or corporate bank transfer. Peak TPM/RPM are contracted per quote — not published here.</p>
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
${ctaBlock()}`;

  return {
    file: `models/${slug}.html`,
    path,
    title,
    description,
    body,
    jsonld: productLd(entry),
  };
}

export function allModelPageEntries() {
  return listOverseasModels().map(modelPage);
}
