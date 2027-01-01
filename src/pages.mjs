import { glmFeature } from "./glm-page.mjs";
import { BRAND, CHECKED, SITE_URL, SOURCES, SUPPLY, VENDORS, CN_MODELS, LIST_ONLY_MODELS, CONTACT, fmt, pctOf } from "./data.mjs";
import { CHECKOUT_PAGE, quickCheckoutBanner, selfServeCheckoutBlock } from "./checkout.mjs";
import { BUYER_FAQS, faqDetailsHtml, keyFactsBlock } from "./buyer-facts.mjs";
import { modelSlug } from "./models-catalog.mjs";
import { pricingRelatedGuides, resellersRelatedGuides } from "./ia.mjs";

export const badge = (k) => `<span class="${SUPPLY[k].cls}">${SUPPLY[k].label}</span>`;
export const badges = (arr) => arr.map(badge).join(" ");

/** Visible official-list check date plus the real per-channel percentages that apply (never a single sitewide rate). */
export function channelPctLine(channels) {
  return channels.map((c) => `${c.label} ${pctOf(c.pct)}`).join(" · ");
}

export function allOverseasChannels() {
  return VENDORS.flatMap((v) => v.channels);
}

export function checkedBanner(channels, { grouped = false } = {}) {
  let rates;
  if (grouped) {
    rates = VENDORS.map((v) => {
      const bits = v.channels.map((c) => `${c.label} ${pctOf(c.pct)}`).join(", ");
      return `<span class="text-slate-200 font-medium">${v.name}:</span> ${bits}`;
    }).join("<br>");
  } else {
    rates = channelPctLine(channels);
  }
  return `
  <aside class="mt-8 rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.08] px-5 py-4">
    <p class="text-sm font-semibold text-white">Official list prices checked ${CHECKED}</p>
    <p class="mt-2 text-sm text-slate-300 leading-relaxed">${rates} of official list. Each channel is its own fixed percentage — not a single sitewide discount.</p>
  </aside>`;
}

export const sectionHead = (eyebrow, title, sub = "", h = "h2") => `
  <div class="max-w-2xl">
    <div class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">${eyebrow}</div>
    <${h} class="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-white">${title}</${h}>
    ${sub ? `<p class="mt-4 text-slate-400 leading-relaxed">${sub}</p>` : ""}
  </div>`;

const card = (inner, extra = "") => `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 ${extra}">${inner}</div>`;

// ---- vendor blocks ----
export function channelTable(v) {
  return `
  <div class="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[680px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Channel</th><th class="px-3 py-3 font-medium">Supply type</th>
        <th class="px-3 py-3 font-medium text-right">You pay</th><th class="px-3 py-3 pr-4 font-medium">Models &amp; notes</th></tr></thead>
      <tbody>${v.channels.map((c) => `
        <tr class="border-t border-white/5 align-top">
          <td class="py-3.5 pl-4 pr-3 text-white font-medium">${c.label}</td>
          <td class="px-3 py-3.5 whitespace-nowrap">${badges(c.supply)}</td>
          <td class="px-3 py-3.5 text-right"><div class="text-lg font-semibold text-emerald-300">${pctOf(c.pct)}</div><div class="text-xs text-slate-500">of official list</div></td>
          <td class="px-3 py-3.5 pr-4 text-slate-400"><div class="text-slate-300">${c.covers}</div><div class="mt-1 text-xs">${c.note}</div></td>
        </tr>`).join("")}
      </tbody>
    </table>
  </div>`;
}

export function modelTable(v, limit) {
  const models = limit ? v.models.slice(0, limit) : v.models;
  const head = v.channels.map((c) => `<th class="px-3 py-3 font-medium text-right whitespace-nowrap">${c.label.replace(/ — /, "<br>")}<div class="normal-case tracking-normal text-emerald-300/80">${pctOf(c.pct)}</div></th>`).join("");
  const rows = models.map((m) => {
    const cells = v.channels.map((c) => {
      if (m.only && !m.only.includes(c.id)) return `<td class="px-3 py-3 text-right text-slate-600">—</td>`;
      return `<td class="px-3 py-3 text-right whitespace-nowrap"><span class="text-white">${fmt(m.in * c.pct)}</span><span class="text-slate-500"> / </span><span class="text-white">${fmt(m.out * c.pct)}</span></td>`;
    }).join("");
    return `<tr class="border-t border-white/5 hover:bg-white/[0.02]">
      <td class="py-3 pl-4 pr-3"><div class="font-mono text-[13px]"><a class="text-emerald-300 hover:text-emerald-200" href="/models/${modelSlug(m.id)}">${m.id}</a></div>${m.note ? `<div class="text-xs text-slate-500">${m.note}</div>` : ""}</td>
      <td class="px-3 py-3 text-right whitespace-nowrap text-slate-500"><span class="line-through">${fmt(m.in)} / ${fmt(m.out)}</span></td>${cells}</tr>`;
  }).join("");
  return `
  <div class="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[720px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400 align-bottom"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Model</th><th class="px-3 py-3 font-medium text-right">Official list<div class="normal-case tracking-normal text-slate-500">in / out</div></th>${head}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
  <p class="mt-3 text-xs text-slate-500 leading-relaxed">USD per 1M tokens, input / output, rounded. Official list struck through. ${v.footnote}
  <strong class="text-slate-300">Official prices checked on ${CHECKED}</strong> on <a class="underline hover:text-slate-300" href="${SOURCES[v.source]}" target="_blank" rel="nofollow noopener">${v.sourceName}</a>. Our rate is a fixed percentage of the official list price, so it follows official price changes.</p>`;
}

/** Models sold at official list price, for one vendor. */
export function listOnlyForVendor(vendorId) {
  return LIST_ONLY_MODELS.filter((m) => m.vendorId === vendorId);
}

/** Table of models billed at 100% of official list (no channel % yet). */
export function listOnlyTable() {
  const rows = LIST_ONLY_MODELS.map((m) => `
    <tr class="border-t border-white/5 align-top">
      <td class="py-3.5 pl-4 pr-3"><a href="/models/${m.slug}" class="font-mono text-emerald-300 hover:text-emerald-200">${m.id}</a></td>
      <td class="px-3 py-3.5 text-slate-300">${m.vendorName}</td>
      <td class="px-3 py-3.5 whitespace-nowrap text-emerald-300 font-semibold">${pctOf(m.pct)} of official list <span class="text-slate-500 font-normal">(原价)</span></td>
      <td class="px-3 py-3.5 text-slate-400">Confirmed in your quote</td>
      <td class="px-3 py-3.5 pr-4 text-xs text-amber-200/90">No channel discount yet</td>
    </tr>`).join("");
  return `<div class="overflow-x-auto rounded-2xl border border-amber-400/25 bg-amber-400/[0.04]">
    <table class="w-full min-w-[680px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Model</th><th class="px-3 py-3 font-medium">Family</th>
        <th class="px-3 py-3 font-medium">You pay</th><th class="px-3 py-3 font-medium">USD per 1M tokens</th><th class="px-3 py-3 pr-4 font-medium">Status</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>`;
}

/** Prominent feature card for list-price-only models (used on Home and Pricing). */
export function listOnlyFeature() {
  const m = LIST_ONLY_MODELS[0];
  if (!m) return "";
  return `<section class="mx-auto max-w-6xl px-5 pt-8">
  <a href="/models/${m.slug}" class="group block rounded-3xl border-2 border-amber-400/50 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.18),transparent_65%)] p-6 md:p-8 hover:border-amber-300 transition">
    <div class="flex flex-wrap items-center gap-2">
      <span class="rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[#1a1205]">New</span>
      <span class="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Latest OpenAI model</span>
    </div>
    <div class="mt-4 flex flex-wrap items-end justify-between gap-5">
      <div class="max-w-3xl">
        <div class="text-2xl md:text-3xl font-semibold text-white">${m.displayName} is live at official list price</div>
        <p class="mt-2 text-sm text-slate-300 leading-relaxed">The newest GPT generation, listed at <strong class="text-amber-200">100% of OpenAI's official list</strong> while discounted channel capacity is being arranged. No USD figure is published yet — your written quote confirms the amount. API id: <span class="font-mono text-slate-200">${m.id}</span>.</p>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <span class="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-[#1a1205]">View ${m.displayName} →</span>
        <span class="rounded-xl border border-white/15 px-4 py-2.5 text-xs text-slate-300">100% of list · no channel discount yet</span>
      </div>
    </div>
  </a>
</section>`;
}

const taxNote = `<div class="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 text-sm text-slate-400">
  <strong class="text-slate-200">Billing notes.</strong> Prices for GPT, Claude and Gemini exclude tax. Chinese-model prices include 6% tax. Billing: prepaid; unused balance is refundable. Payment: USDT or corporate bank transfer. Small test packs, the price sheet, and onboarding support immediate online checkout.</div>`;

// ---------- HOME ----------
export function home(posts) {
  const board = [
    ["GPT", "Azure official relay", ["relay"], 0.40],
    ["GPT", "Azure official key", ["key"], 0.60],
    ["GPT", "OpenAI official relay", ["relay"], 0.68],
    ["GPT", "OpenAI official key", ["key"], 0.70],
    ["GPT", "OpenAI pool", ["pool"], 0.10],
    ["Claude", "AWS Bedrock relay", ["relay"], 0.65],
    ["Claude", "Anthropic ccmax official relay", ["relay"], 0.30],
    ["Gemini", "Google Cloud relay", ["relay"], 0.45],
  ];
  const supplyCards = ["key", "relay", "pool"].map((k) => card(`
      <div class="flex items-center justify-between gap-3"><h3 class="text-lg font-semibold text-white">${SUPPLY[k].label}</h3>${badge(k)}</div>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">${SUPPLY[k].desc}</p>
      <ul class="mt-5 space-y-2 text-sm text-slate-300">${({
        key: ["Azure official key, OpenAI official key, plus selected Chinese-model channels", "Typically for larger volumes", "Usage billed from your prepaid balance"],
        relay: ["GPT Azure and OpenAI official relays; Claude (AWS Bedrock, Anthropic enterprise-subscription and ccmax); Gemini (Google Cloud)", "OpenAI-compatible and native endpoints", "About $10 test credit for official-relay keys"],
        pool: ["OpenAI pool, plus some Chinese-model channels", "Best for cost-sensitive or batch workloads", "More variability than official-key or official-relay channels"],
      })[k].map((p) => `<li class="flex gap-2"><span class="text-emerald-400">✓</span><span>${p}</span></li>`).join("")}</ul>`, k === "key" ? "!border-emerald-400/40 !bg-emerald-400/[0.04]" : "")).join("");

  const vendorsOverview = VENDORS.map((v) => {
    const listOnly = listOnlyForVendor(v.id);
    return `
    <div class="mt-12">
      <div class="flex flex-wrap items-baseline justify-between gap-3"><h3 class="text-xl font-semibold text-white">${v.name}</h3>
      <a href="/pricing#${v.id}" class="text-sm text-emerald-300 hover:text-emerald-200">All ${v.name.split(" ").pop()} model prices →</a></div>
      ${listOnly.length ? `<a href="/models/${listOnly[0].slug}" class="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/40 bg-amber-400/[0.08] px-4 py-3 text-sm hover:border-amber-300/60 transition"><span class="text-amber-100"><span class="mr-2 rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#1a1205]">New</span><strong>${listOnly[0].displayName}</strong> — official list price (100% of list, no channel discount yet)</span><span class="text-amber-300">View model →</span></a>` : ""}
      <div class="mt-4">${channelTable(v)}</div>
    </div>`;
  }).join("");

  const tiers = [["T3", "4,000,000", "4,000"], ["T4", "7,000,000", "7,000"], ["T5", "10,000,000", "10,000"], ["T6", "15,000,000", "15,000"]].map(([t, tpm, rpm]) => card(`
      <div class="text-3xl font-semibold text-white">${t}</div>
      <div class="mt-1 text-xs text-slate-500">Azure quota tier ${t.slice(1)}</div>
      <dl class="mt-5 space-y-2 text-sm"><div class="flex justify-between"><dt class="text-slate-500">Default TPM*</dt><dd class="text-slate-200">${tpm}</dd></div>
      <div class="flex justify-between"><dt class="text-slate-500">Default RPM*</dt><dd class="text-slate-200">${rpm}</dd></div></dl>`)).join("");

  const steps = [
    ["Request a quote", "Tell us the models, supply type and monthly volume you need. Prices are quoted per model and supply type."],
    ["Agree terms", "We confirm channel, supply type and rate in writing. Contracts and bill reconciliation are available. Account tiers T3–T6."],
    ["Prepay", "Payment: USDT or corporate bank transfer. Testing: about $10 test credit available for official-relay keys only; no trial for official keys."],
    ["Go live", "Delivery: API key delivered immediately after payment. Billing: prepaid; unused balance is refundable."],
  ].map(([t, d], i) => `<li class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><div class="font-mono text-sm text-emerald-400">0${i + 1}</div><h3 class="mt-2 font-semibold text-white">${t}</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></li>`).join("");

  const faqs = [
    ["What is the difference between an official key, an official relay and a pool?", `An <strong>official key</strong> is issued on the official platform (for example an Azure OpenAI resource key) and handed to you. An <strong>official relay</strong> forwards your requests to the official API or cloud endpoint through our gateway. A <strong>pool</strong> spreads your traffic over shared accounts or subscription-plan capacity. Every channel on our price list states which one it is. <a class="underline" href="/blog/official-api-key-vs-relay-vs-pool">Read the full guide</a>.`],
    ["Why are your prices below the official list price?", "Our rates reflect the channel: cloud-platform capacity (Azure, AWS Bedrock, Google Cloud) and volume purchasing. We label the supply type of every channel instead of hiding it."],
    ["Is there a minimum order?", "No minimum order; TokenDesk serves business (B2B) customers only."],
    ["Is there a TPM or region limit?", "No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available."],
    ["Which regions can you serve?", "No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available."],
    ["How does billing work?", `Billing: prepaid; unused balance is refundable. Payment: USDT or corporate bank transfer. GPT, Claude and Gemini prices exclude tax; Chinese-model prices include 6% tax. Small test packs also support immediate <a class="underline" href="${CHECKOUT_PAGE}">online checkout</a>.`],
    ["Can I test before committing?", `Testing: about $10 test credit available for official-relay keys only; no trial for official keys. Ask on the <a class="underline" href="/contact#test-credit">quote form</a>.`],
    ["Do you work with resellers and platforms?", "Yes. Many buyers are platforms that serve their own customers. Ask for separate keys per project or customer when you request a quote."],
    ["Is unused balance refundable?", `Yes, unused prepaid balance is refundable on request. See the <a class="underline" href="/refund">Refund &amp; Balance Policy</a>.`],
  ];
  const faqHtml = faqs.map(([q, a]) => `
    <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
    </details>`).join("");

  const postCards = posts.slice(0, 3).map((p) => `<a href="/blog/${p.slug}" class="block rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-slate-500">${p.date}</div><h3 class="mt-2 font-semibold text-white leading-snug">${p.title}</h3><p class="mt-2 text-sm text-slate-400 line-clamp-3">${p.description}</p></a>`).join("");

  return { faqs, html: `
<section class="relative overflow-hidden">
  <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.18),transparent_60%)]"></div>
  <div class="relative mx-auto max-w-6xl px-5 pt-20 pb-14 md:pt-28 grid gap-12 lg:grid-cols-[1.15fr_1fr] items-center">
    <div>
      <a href="/models/${LIST_ONLY_MODELS[0].slug}" class="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-400/50 bg-amber-400/15 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-400/25 transition"><span class="rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1a1205]">New</span>${LIST_ONLY_MODELS[0].displayName} now available at official list price →</a>
      <span class="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300"><span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>Supply type stated for every channel</span>
      <h1 class="mt-6 text-4xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05]">Cheap OpenAI, Claude &amp; Gemini API access from <span class="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">30% of list price.</span></h1>
      <p class="mt-6 text-lg text-slate-400 leading-relaxed max-w-xl">Azure official relay 40%, Azure official key 60%, OpenAI official relay 68%, OpenAI official key 70%, OpenAI pool 10%. Claude official relays from 30% (ccmax) and AWS Bedrock from 65%. Gemini via Google Cloud relay at 45%. Small test packs, the price sheet, and onboarding support immediate online checkout. Bulk prepaid balances support USDT or corporate bank transfer.</p>
      <div class="mt-8 flex flex-wrap gap-3"><a href="${CHECKOUT_PAGE}" class="btn-primary">Buy Test Pack ($20) →</a><a href="/contact" class="btn-ghost">Get a quote</a><a href="/playground" class="btn-ghost !border-emerald-400/40 !bg-emerald-400/10">GPT-6.3 Astra playground</a><a href="/contact#test-credit" class="btn-ghost">Get free test credit</a><a href="/pricing" class="btn-ghost">See all prices</a></div>
      ${checkedBanner(allOverseasChannels(), { grouped: true })}
      <p class="mt-5 text-xs text-slate-500">No minimum order; TokenDesk serves business (B2B) customers only. Testing: about $10 test credit available for official-relay keys only; no trial for official keys.</p>
    </div>
    <div class="rounded-2xl border border-white/10 bg-[#0b1120] shadow-2xl shadow-emerald-500/5 overflow-hidden">
      <div class="flex items-center gap-1.5 border-b border-white/5 px-4 py-3"><span class="h-2.5 w-2.5 rounded-full bg-white/15"></span><span class="h-2.5 w-2.5 rounded-full bg-white/15"></span><span class="h-2.5 w-2.5 rounded-full bg-white/15"></span><span class="ml-3 text-xs text-slate-500 font-mono">live pricing · you pay % of official list</span></div>
      <div class="p-4 space-y-2">
        <a href="/models/${LIST_ONLY_MODELS[0].slug}" class="flex items-center justify-between gap-3 rounded-lg border border-amber-400/50 bg-amber-400/[0.12] px-3 py-2.5 hover:bg-amber-400/[0.18] transition">
          <div class="min-w-0"><div class="flex flex-wrap items-center gap-2 text-sm text-white font-medium"><span class="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#1a1205]">New</span>${LIST_ONLY_MODELS[0].displayName}</div><div class="mt-1 text-xs text-amber-200/90">Official list · no channel discount yet</div></div>
          <div class="text-xl font-semibold text-amber-200 tabular-nums">${pctOf(LIST_ONLY_MODELS[0].pct)}</div>
        </a>
        ${board.map(([fam, ch, sup, p]) => `
        <div class="flex items-center justify-between gap-3 rounded-lg bg-white/[0.03] px-3 py-2.5">
          <div class="min-w-0"><div class="text-sm text-slate-200 truncate"><span class="text-slate-500 font-mono text-xs mr-2">${fam}</span>${ch}</div><div class="mt-1 flex gap-1">${badges(sup)}</div></div>
          <div class="text-xl font-semibold text-emerald-300 tabular-nums">${pctOf(p)}</div></div>`).join("")}
      </div>
    </div>
  </div>
  <div class="relative mx-auto max-w-6xl px-5 pb-4">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-white/10 bg-white/10 text-center">
      ${[["From 40%", "GPT official relay"], ["3 supply types", "labelled per channel"], ["No minimum order", "B2B customers only"], ["Prepaid", "unused balance refundable"]].map(([a, b]) => `<div class="bg-[#0a0f1a] px-4 py-5"><div class="text-white font-semibold">${a}</div><div class="text-xs text-slate-500 mt-1">${b}</div></div>`).join("")}
    </div>
  </div>
</section>

${listOnlyFeature()}
${glmFeature()}

<section id="supply" class="mx-auto max-w-6xl px-5 pt-20">
  ${sectionHead("Supply types", "Know exactly what you are buying", "API capacity is sold in three very different ways. We name the supply type of every channel so you can match it to your risk, compliance needs and budget.")}
  <div class="mt-10 grid gap-5 md:grid-cols-3">${supplyCards}</div>
</section>

<section id="prices" class="mx-auto max-w-6xl px-5 pt-24">
  <div class="flex flex-wrap items-end justify-between gap-6">${sectionHead("Pricing", "Channels and rates", "You pay a fixed percentage of the official list price. Per-model prices are on the pricing page.")}<a href="/pricing" class="btn-ghost text-sm">Per-model prices →</a></div>
  ${vendorsOverview}
  <div class="mt-8">${taxNote}</div>
  <div class="mt-8 grid gap-4 md:grid-cols-3">
    ${[["/openai-api-proxy", "OpenAI API proxy", "How a GPT relay works, which channels exist and what to verify."], ["/claude-bedrock-relay", "Claude Bedrock relay", "Claude on AWS Bedrock: 65–70% of list, caching and Claude Code."], ["/deepseek-v4-api", "DeepSeek V4 API", "V4 Pro and Flash access outside China from 40–55% of list."]].map(([href, t, d]) => `<a href="${href}" class="rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-emerald-400/40 transition"><div class="text-xs uppercase tracking-wider text-emerald-400">Deep dive</div><div class="mt-1.5 font-semibold text-white">${t}</div><p class="mt-1 text-sm text-slate-400">${d}</p></a>`).join("")}
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-24">
  <div class="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-8 md:p-10 grid gap-8 md:grid-cols-[1.2fr_1fr] items-center">
    <div><div class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">Chinese models</div>
      <h2 class="mt-3 text-2xl md:text-3xl font-semibold text-white">GLM, DeepSeek, Kimi, Qwen, Seedance and Wan</h2>
      <p class="mt-4 text-slate-400">Through Zhipu, Volcano Engine, Alibaba Cloud and Moonshot channels, from 35% of list. Prices include 6% tax.</p>
      <a href="/chinese-models" class="btn-ghost text-sm mt-6">See Chinese models →</a></div>
    <ul class="grid grid-cols-2 gap-3 text-sm">${[["DeepSeek V4", "from 40%"], ["Kimi K3 / K3.1", "from 40%"], ["GLM-5.3 / 5.4", "from 35%"], ["Qwen MAX", "40%"], ["Seedance 2.x", "from 75%"], ["Wan3", "from 50%"]].map(([m, p]) => `<li class="rounded-lg border border-white/10 bg-black/20 px-3 py-2.5"><div class="text-slate-200">${m}</div><div class="text-emerald-300 text-xs mt-0.5">${p} of list</div></li>`).join("")}</ul>
  </div>
</section>

<section id="tiers" class="mx-auto max-w-6xl px-5 pt-24">
  ${sectionHead("Account tiers", "Account tiers T3 – T6", "No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available.")}
  <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${tiers}</div>
  <p class="mt-4 text-xs text-slate-500">*Microsoft's published default Global Standard quota for <span class="font-mono">gpt-5.5</span> at each tier, per <a class="underline" target="_blank" rel="nofollow noopener" href="https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits">Azure OpenAI quotas and limits</a> (checked ${CHECKED}). Other models have different defaults. Shown for reference; not a guarantee of capacity.</p>
</section>

<section id="payment" class="mx-auto max-w-6xl px-5 pt-24">
  ${sectionHead("Payment", "USDT or corporate bank transfer", "Payment: USDT or corporate bank transfer. Small test packs, the price sheet, and onboarding also support immediate online checkout.")}
  <div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
    ${card(`<h3 class="text-lg font-semibold text-white">Online checkout</h3><p class="mt-2 text-sm text-slate-400">Pay immediately for the $20 GPT-6.3 Astra test pack, the $20 supplier price sheet, or $200 production onboarding. <a class="underline text-emerald-300" href="${CHECKOUT_PAGE}">Open checkout packs</a>.</p>`)}
    ${card(`<h3 class="text-lg font-semibold text-white">USDT</h3><p class="mt-2 text-sm text-slate-400">Payment: USDT or corporate bank transfer. Supported USDT networks are confirmed in your quote. No minimum order.</p>`)}
    ${card(`<h3 class="text-lg font-semibold text-white">Corporate bank transfer</h3><p class="mt-2 text-sm text-slate-400">Company-to-company transfer against a written quote and contract. Contracts and bill reconciliation are available.</p>`)}
    ${card(`<h3 class="text-lg font-semibold text-white">Prepaid balance</h3><p class="mt-2 text-sm text-slate-400">Billing: prepaid; unused balance is refundable. Delivery: API key delivered immediately after payment.</p>`)}
  </div>
</section>

<section id="how" class="mx-auto max-w-6xl px-5 pt-24">
  ${sectionHead("How it works", "From quote to live traffic in four steps")}
  <ol class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${steps}</ol>
</section>

<section class="mx-auto max-w-6xl px-5 pt-24">
  <div class="grid gap-5 md:grid-cols-3">
    <a href="/docs" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">Docs</div><h3 class="mt-2 font-semibold text-white">Getting started</h3><p class="mt-2 text-sm text-slate-400">Quote → prepay → key → first call.</p></a>
    <a href="/enterprise" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">Enterprise</div><h3 class="mt-2 font-semibold text-white">Volume buyers</h3><p class="mt-2 text-sm text-slate-400">Contracts, bill reconciliation, account tiers T3–T6.</p></a>
    <a href="/resellers" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">Resellers</div><h3 class="mt-2 font-semibold text-white">Platforms &amp; agencies</h3><p class="mt-2 text-sm text-slate-400">Per-customer keys and spend caps.</p></a>
  </div>
</section>

<section id="faq" class="mx-auto max-w-3xl px-5 pt-24">
  ${sectionHead("FAQ", "Questions buyers ask")}
  <div class="mt-8 space-y-3">${faqHtml}</div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-24">
  <div class="flex flex-wrap items-end justify-between gap-6">${sectionHead("Guides", "From the blog")}<a href="/blog" class="btn-ghost text-sm">All articles →</a></div>
  <div class="mt-8 grid gap-5 md:grid-cols-3">${postCards}</div>
</section>

${ctaBlock()}` };
}

export function ctaBlock() {
  return `<section class="mx-auto max-w-6xl px-5 pt-24">
  <div class="rounded-3xl border border-emerald-400/30 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.2),transparent_60%)] p-10 md:p-14 text-center">
    <h2 class="text-3xl md:text-4xl font-semibold text-white">Get a written quote</h2>
    <p class="mt-4 text-slate-400 max-w-xl mx-auto">Tell us your models, supply type and monthly volume. Prices are quoted per model and supply type. No minimum order; TokenDesk serves business (B2B) customers only.</p>
    <div class="mt-8 flex flex-wrap justify-center gap-3"><a href="/contact" class="btn-primary">Request a quote →</a><a href="${CONTACT.xUrl}" target="_blank" rel="noopener" class="btn-ghost">Message @${CONTACT.xHandle} on X</a></div>
  </div>
</section>`;
}

// ---------- PRICING ----------
export const PRICING_FAQS = BUYER_FAQS;

export function pricing() {
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Pricing", "LLM API pricing by channel", "Each channel is a fixed percentage of the model maker's official list price. Pick the supply type that fits your workload; the per-model tables show what that means in dollars. Prices are quoted per model and supply type.", "h1")}
  ${quickCheckoutBanner()}
  ${checkedBanner(allOverseasChannels(), { grouped: true })}
  <div class="mt-8 flex flex-wrap gap-3"><a href="${CHECKOUT_PAGE}" class="btn-primary">Buy Test Pack ($20) →</a><a href="/contact" class="btn-ghost">Get a quote</a><a href="/contact#test-credit" class="btn-ghost">Ask about $10 relay test credit</a></div>
  <nav class="mt-8 flex flex-wrap gap-2 text-sm">${VENDORS.map((v) => `<a class="chip" href="#${v.id}">${v.name}</a>`).join("")}${LIST_ONLY_MODELS.map((m) => `<a class="chip" href="#${m.anchor}">${m.id} (原价)</a>`).join("")}<a class="chip" href="/chinese-models">Chinese models</a><a class="chip" href="/openai-api-proxy">OpenAI API proxy</a><a class="chip" href="/claude-bedrock-relay">Claude Bedrock relay</a><a class="chip" href="/deepseek-v4-api">DeepSeek V4 API</a><a class="chip" href="/deepseek-v4-1-flash-1214-api-price">DeepSeek V4.1 Flash 1214 price</a><a class="chip" href="/glm-5-4-api-pricing">GLM 5.4 API pricing</a><a class="chip" href="/compare/glm-5-4-vs-deepseek-v4-1-flash">GLM-5.4 vs DeepSeek Flash</a><a class="chip" href="/resellers">Resellers</a><a class="chip" href="/bulk-api-credits">Bulk API credits</a></nav>
  <div class="mt-8">${taxNote}</div>
</section>
${keyFactsBlock()}
${listOnlyFeature()}
${VENDORS.map((v) => {
  const listOnly = listOnlyForVendor(v.id);
  return `
<section id="${v.id}" class="mx-auto max-w-6xl px-5 pt-16 scroll-mt-24">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">${v.name}</h2>
  ${listOnly.length ? `
  <div id="${listOnly[0].anchor}" class="mt-6 scroll-mt-24">
    <h3 class="text-lg font-semibold text-white">${listOnly.map((m) => m.displayName).join(", ")} — temporarily at official list price</h3>
    <p class="mt-2 text-sm text-slate-400 max-w-3xl">No channel discount is applied to ${listOnly.length > 1 ? "these models" : "this model"} yet. You pay ${pctOf(listOnly[0].pct)} of the official list price; the USD amount is confirmed in your written quote instead of being published on this page.</p>
    <div class="mt-4">${listOnlyTable()}</div>
    <p class="mt-3 text-xs text-slate-500">Model page: ${listOnly.map((m) => `<a class="underline text-emerald-300" href="/models/${m.slug}">${m.displayName}</a>`).join(" · ")} · Tax: GPT prices exclude tax. Prices are quoted per model and supply type.</p>
  </div>` : ""}
  <h3 class="mt-10 text-lg font-semibold text-white">Channel rates</h3>
  <div class="mt-4">${channelTable(v)}</div>
  <h3 class="mt-10 text-lg font-semibold text-white">Per-model prices</h3>
  <div class="mt-4">${modelTable(v)}</div>
</section>`;
}).join("")}
<section class="mx-auto max-w-6xl px-5 pt-12"><p class="text-sm text-slate-400">Need long-context, batch, audio or a model not listed? <a class="underline" href="/contact">Ask for a quote</a>. Testing: about $10 test credit available for official-relay keys only; no trial for official keys.</p></section>
<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "Pricing and buyer questions")}
  <div class="mt-8 space-y-3">${faqDetailsHtml(PRICING_FAQS)}</div>
</section>
${pricingRelatedGuides()}
${ctaBlock()}`;
}

// ---------- CHINESE MODELS ----------
export function chinese() {
  const rows = CN_MODELS.map((m) => `
    <tr class="border-t border-white/5 align-top hover:bg-white/[0.02]">
      <td class="py-3 pl-4 pr-3 text-slate-400 whitespace-nowrap">${m.vendor}</td>
      <td class="px-3 py-3 text-white">${m.model}</td>
      <td class="px-3 py-3 text-slate-300">${m.channel}</td>
      <td class="px-3 py-3 whitespace-nowrap">${badge(m.supply)}</td>
      <td class="px-3 py-3 text-right font-semibold text-emerald-300">${pctOf(m.pct)}</td>
      <td class="px-3 py-3 pr-4 text-xs text-slate-400">${m.note || "—"}</td>
    </tr>`).join("");
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Chinese models", "GLM, DeepSeek, Kimi, Qwen, Seedance and Wan", "Leading Chinese models through TokenDesk channels (Zhipu, Volcano Engine, Alibaba Cloud, China Mobile Cloud, Moonshot), plan capacity and self-hosted deployments. You pay the percentage shown of the model's official list price. Prices include 6% tax.", "h1")}
  <div class="mt-8 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 px-5 py-4 text-sm text-slate-300 leading-relaxed">
    <strong class="text-white">For overseas teams.</strong> Buy prepaid access to the Chinese models we list without opening each Chinese cloud console yourself — request a written quote and settle by <a class="underline text-emerald-300" href="/pay-with-usdt">USDT</a> or <a class="underline text-emerald-300" href="/pay-with-bank-transfer">corporate / international bank transfer</a>. We are an independent supplier; we do not claim to bypass any provider's account rules or Terms of Service. See also <a class="underline text-emerald-300" href="/use-cases/overseas-teams">overseas teams</a>, the dedicated <a class="underline text-emerald-300" href="/deepseek-v4-api">DeepSeek V4 API page</a>, <a class="underline text-emerald-300" href="/deepseek-v4-1-flash-1214-api-price">DeepSeek V4.1 Flash 1214 API price</a>, <a class="underline text-emerald-300" href="/glm-5-3">why security teams are testing GLM-5.3</a>, <a class="underline text-emerald-300" href="/glm-5-4-api-pricing">GLM 5.4 API pricing</a> and <a class="underline text-emerald-300" href="/compare/glm-5-4-vs-deepseek-v4-1-flash">GLM-5.4 vs DeepSeek V4.1 Flash</a>. Related guides: <a class="underline text-emerald-300" href="/buy-ai-api-tokens">buy AI API tokens</a>, <a class="underline text-emerald-300" href="/tpm-rate-limit">TPM rate limits</a> and <a class="underline text-emerald-300" href="/ai-api-budget-limits">budget limits</a>.
  </div>
  <div class="mt-10 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[820px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Maker</th><th class="px-3 py-3 font-medium">Model</th><th class="px-3 py-3 font-medium">Channel</th><th class="px-3 py-3 font-medium">Supply type</th><th class="px-3 py-3 font-medium text-right">You pay</th><th class="px-3 py-3 pr-4 font-medium">Notes</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
  <div class="mt-6 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 text-sm text-slate-400">
    <strong class="text-slate-200">Notes.</strong> Percentages are of each model's official list price on its maker's platform. Chinese-model prices <strong class="text-slate-200">include 6% tax</strong>. Prepaid only. "Plan capacity" means pooled capacity from the maker's coding or agent plans; "Self-hosted" means the open-weight model served on dedicated or third-party infrastructure. Indicative capacity figures are confirmed per quote.
  </div>
</section>
${ctaBlock()}`;
}

// ---------- CONTACT ----------
export function contact() {
  const field = (label, name, type = "text", ph = "", req = false) => `
    <label class="block"><span class="text-sm text-slate-300">${label}${req ? ' <span class="text-emerald-400">*</span>' : ""}</span>
    <input ${req ? "required" : ""} type="${type}" name="${name}" placeholder="${ph}" class="input mt-1.5"></label>`;
  const select = (label, name, opts, req = false) => `
    <label class="block"><span class="text-sm text-slate-300">${label}${req ? ' <span class="text-emerald-400">*</span>' : ""}</span>
    <select ${req ? "required" : ""} name="${name}" class="input mt-1.5"><option value="">Select…</option>${opts.map((o) => `<option>${o}</option>`).join("")}</select></label>`;
  const checks = (label, name, opts) => `
    <fieldset><legend class="text-sm text-slate-300">${label}</legend>
    <div class="mt-2 flex flex-wrap gap-2">${opts.map((o) => `<label class="chip"><input type="checkbox" name="${name}" value="${o}" class="accent-emerald-400"> ${o}</label>`).join("")}</div></fieldset>`;
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
  <div>
    ${sectionHead("Get a quote", "Tell us what you need", "We reply with a written quote: channel and supply type per model, rate, and payment details. Prices are quoted per model and supply type. No minimum order.", "h1")}
    <div class="mt-8 space-y-4 text-sm">
      ${card(`<div class="text-slate-500 text-xs uppercase tracking-wider">Submit the form</div><p class="mt-1 text-slate-400">Your request is emailed to us. We reply with a written quote: channel, rate and payment details. Prices are quoted per model and supply type.</p>`, "!p-4")}
      ${card(`<div class="text-slate-500 text-xs uppercase tracking-wider">Or write directly</div><div class="mt-1 text-slate-200"><a class="underline text-emerald-300" href="mailto:${CONTACT.email}">${CONTACT.email}</a></div><div class="mt-1 text-slate-200">Message <a class="underline text-emerald-300" href="${CONTACT.xUrl}" target="_blank" rel="noopener">@${CONTACT.xHandle}</a> on X</div>`, "!p-4")}
    </div>
    <div id="test-credit" class="mt-8 scroll-mt-24 rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.06] p-5 md:p-6">
      <div class="text-xs font-semibold uppercase tracking-wider text-emerald-300">Test before you prepay</div>
      <h2 class="mt-2 text-lg font-semibold text-white">About $10 test credit for official-relay keys</h2>
      <p class="mt-2 text-sm text-slate-400 leading-relaxed">Testing: about $10 test credit available for official-relay keys only; no trial for official keys. Test credit is not convertible to cash.</p>
      <ul class="mt-3 space-y-1.5 text-sm text-slate-300">
        <li class="flex gap-2"><span class="text-emerald-400">✓</span>Run your real requests on an official-relay key</li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span>Check the returned model id, token counts and error rate</li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span>Tick the test-credit box in the quote form below to ask for it</li>
      </ul>
      <p class="mt-3 text-xs text-slate-500">No minimum order; TokenDesk serves business (B2B) customers only. Official keys have no trial.</p>
    </div>
  </div>
  <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
    <form id="quote" class="grid gap-5 sm:grid-cols-2" action="https://formsubmit.co/${CONTACT.email}" method="POST">
      <input type="hidden" name="_subject" value="${BRAND} quote request">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_captcha" value="false">
      <input type="hidden" name="_next" value="${SITE_URL}/contact?sent=1">
      <input type="text" name="_honey" class="hidden" style="position:absolute;left:-9999px" tabindex="-1" autocomplete="off">
      ${field("Company", "Company", "text", "Company name", true)}
      ${field("Work email", "Email", "email", "you@company.com", true)}
      ${field("Telegram / WhatsApp", "Telegram/WhatsApp", "text", "@handle or +country number")}
      ${select("Region (where requests originate)", "Region", ["Asia-Pacific", "Europe", "North America", "Middle East", "Latin America", "Africa", "Other"])}
      <div class="sm:col-span-2">${checks("Models", "Models", ["GPT", "Claude", "Gemini", "DeepSeek", "Kimi", "GLM", "Qwen", "Seedance / Wan", "Other"])}</div>
      <div class="sm:col-span-2">${checks("Supply type", "Supply type", ["Official key", "Official relay", "Pool", "Not sure"])}</div>
      ${select("Monthly volume (USD at official list price)", "Monthly volume", ["< $1,000", "$1,000 – $5,000", "$5,000 – $20,000", "$20,000 – $100,000", "> $100,000"], true)}
      ${select("Payment method", "Payment", ["USDT", "Corporate bank transfer"], true)}
      ${field("Peak TPM", "Peak TPM", "text", "e.g. 2,000,000")}
      ${field("Peak RPM", "Peak RPM", "text", "e.g. 5,000")}
      ${select("Buyer type", "Buyer type", ["End user (company)", "Reseller / platform"])}
      ${select("How did you hear about us?", "How heard", ["ChatGPT", "Perplexity", "Google", "Bing", "X", "Other"])}
      <label class="block sm:col-span-2"><span class="text-sm text-slate-300">Model IDs and notes</span>
        <textarea name="Notes" rows="4" class="input mt-1.5" placeholder="e.g. gpt-6.2-sol 80%, claude sonnet 5 20%; want test credit first"></textarea></label>
      <label class="sm:col-span-2 flex gap-3 text-sm text-slate-400"><input type="checkbox" name="Test credit" value="Yes — limited test credit before first top-up" class="mt-1 accent-emerald-400">
        <span>I would like about $10 test credit for an official-relay key. Official keys have no trial.</span></label>
      <label class="sm:col-span-2 flex gap-3 text-sm text-slate-400"><input type="checkbox" name="ack" required class="mt-1 accent-emerald-400">
        <span>I am requesting API capacity for a business (B2B) customer. No minimum order.</span></label>
      <div class="sm:col-span-2"><button type="submit" id="quote-submit" class="btn-primary">Send request</button></div>
    </form>
    <div id="quote-out" class="hidden mt-6 rounded-lg border border-emerald-400/30 bg-black/30 p-4">
      <div class="text-sm text-emerald-200" id="quote-status"></div>
    </div>
  </div>
</section>
<script>
(() => {
  const f = document.getElementById("quote");
  const out = document.getElementById("quote-out");
  const status = document.getElementById("quote-status");
  const btn = document.getElementById("quote-submit");
  const show = (msg, ok) => {
    status.textContent = msg;
    out.className = "mt-6 rounded-lg border p-4 " + (ok ? "border-emerald-400/30 bg-black/30" : "border-amber-400/30 bg-black/30");
    status.className = "text-sm " + (ok ? "text-emerald-200" : "text-amber-200");
    out.classList.remove("hidden");
    out.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  if (new URLSearchParams(location.search).get("sent") === "1") {
    f.classList.add("hidden");
    show("Thanks. Your request has been sent. We will reply by email.", true);
  }
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const d = new FormData(f);
    if (d.get("_honey")) return;
    const payload = { _subject: "${BRAND} quote request", _template: "table", _captcha: "false" };
    for (const k of new Set(d.keys())) {
      if (k === "ack" || k.startsWith("_")) continue;
      const v = d.getAll(k).filter(Boolean).join(", ");
      if (v) payload[k] = v;
    }
    if (payload.Email) { payload.email = payload.Email; payload._replyto = payload.Email; }
    btn.disabled = true;
    btn.textContent = "Sending…";
    try {
      const res = await fetch("https://formsubmit.co/ajax/${CONTACT.email}", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === "true" || data.success === true)) {
        f.reset();
        show("Thanks. Your request has been sent to us by email. We will reply to the address you entered.", true);
      } else {
        show("The form could not be sent automatically. The page will now try the backup method.", false);
        setTimeout(() => f.submit(), 600);
      }
    } catch (err) {
      show("The form could not be sent automatically. The page will now try the backup method.", false);
      setTimeout(() => f.submit(), 600);
    } finally {
      btn.disabled = false;
      btn.textContent = "Send request";
    }
  });
})();
</script>`;
}

// ---------- LEGAL ----------
export function legal(kind) {
  const docs = {
    terms: ["Terms of Service", [
      ["Who we are", `${BRAND} supplies prepaid API capacity to businesses. No minimum order; TokenDesk serves business (B2B) customers only. Contracts are available.`],
      ["Service and supply type", "We supply API access through the channel and supply type named in your quote (official key, official relay, pool or self-hosted). Different supply types carry different levels of stability; choose the one that fits your workload."],
      ["Capacity", "No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available. Upstream provider outages and policy changes are outside our control."],
      ["Acceptable use", "You must comply with applicable law and with the usage policies of the model providers. We may suspend keys used for abuse, illegal content or activity that puts the upstream channel at risk."],
      ["Prices and billing", "Prices are a percentage of the model maker's official list price and follow official price changes. Prices are quoted per model and supply type. Billing: prepaid; unused balance is refundable. Payment: USDT or corporate bank transfer. GPT, Claude and Gemini prices exclude tax; Chinese-model prices include 6% tax."],
      ["Upstream changes", "If an upstream channel becomes unavailable, we will offer an alternative channel where possible or refund unused balance under our Refund & Balance Policy."],
      ["Liability", "The service is provided as available. To the extent permitted by law, our liability is limited to the unused prepaid balance on your account. Your contract may contain additional terms, which take precedence."],
    ]],
    privacy: ["Privacy Policy", [
      ["What we collect", "Contact and company details you give us through the quote form or by email, payment references, and per-request usage metadata (model, token counts, timestamps, key ID) needed for billing and abuse prevention. Quote form submissions are emailed to us so we can reply."],
      ["Prompts and outputs", "We do not sell your prompts or outputs. Requests are forwarded to the upstream provider that serves them and are subject to that provider's data handling."],
      ["Sharing", "We share data only with the upstream providers and payment partners needed to deliver the service, or where required by law."],
      ["Retention", "Billing and usage records are kept as long as needed for accounting and legal obligations."],
      ["Your choices", `To ask about, correct or delete your data, email <a class="underline" href="mailto:${CONTACT.email}">${CONTACT.email}</a> or message @${CONTACT.xHandle} on X.`],
    ]],
    refund: ["Refund & Balance Policy", [
      ["Prepaid balance", "Payment: USDT or corporate bank transfer. Top-ups are credited to your prepaid balance. Usage is deducted per request."],
      ["Refunds of unused balance", "Unused prepaid balance is refundable on request. Bank, network or currency-conversion fees incurred on the refund may be deducted. Refunds are paid back by the original payment method where possible."],
      ["Used balance", "Balance consumed by API usage is not refundable."],
      ["Service problems", "If contracted capacity is not delivered or a channel becomes unavailable and no acceptable alternative is offered, the unused balance for that channel is refundable."],
      ["Test credit", "Testing: about $10 test credit available for official-relay keys only; no trial for official keys. Test credit has no cash value and cannot be refunded or transferred."],
      ["How to request", `Email <a class="underline" href="mailto:${CONTACT.email}">${CONTACT.email}</a> or message @${CONTACT.xHandle} on X, with your company name and account details.`],
    ]],
  };
  const [title, items] = docs[kind];
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  <h1 class="text-4xl font-semibold tracking-tight text-white">${title}</h1>
  <p class="mt-2 text-sm text-slate-500">Last updated: ${CHECKED}. Your signed contract, if any, takes precedence over this page.</p>
  <div class="mt-10 space-y-8">
    ${items.map(([h, t], i) => `<div><h2 class="text-lg font-semibold text-white">${i + 1}. ${h}</h2><p class="mt-2 text-slate-400 leading-relaxed">${t}</p></div>`).join("")}
  </div>
</section>`;
}

export function notFound() {
  return `<section class="mx-auto max-w-xl px-5 py-32 text-center"><h1 class="text-5xl font-semibold text-white">404</h1><p class="mt-4 text-slate-400">Page not found.</p><a href="/" class="btn-primary mt-8">Back home</a></section>`;
}

// ---------- BLOG ----------
export function blogIndex(posts) {
  return `
<section class="mx-auto max-w-4xl px-5 pt-16 md:pt-24">
  ${sectionHead("Blog", "Guides for API buyers", "Practical, sourced guides on API pricing, rate limits and supply types.", "h1")}
  <div class="mt-6 flex flex-wrap gap-3"><a href="/pricing" class="btn-primary text-sm">See live pricing →</a><a href="/contact" class="btn-ghost text-sm">Get a quote</a></div>
  <div class="mt-12">
    <h2 id="guides" class="text-xl font-semibold text-white">Guides</h2>
    <p class="mt-2 text-sm text-slate-400">Keyword guides on relays, buying, rate limits, Azure quotas, and editor setup.</p>
    <ul class="mt-4 grid gap-2 sm:grid-cols-2 text-sm">${[
      ["/openai-compatible-api-relay", "OpenAI-compatible API relay"],
      ["/openai-compatible-api-wholesale-supplier", "OpenAI-compatible wholesale supplier"],
      ["/cheap-openai-api", "Cheap OpenAI API"],
      ["/buy-ai-api-tokens", "Buy AI API tokens"],
      ["/resell-ai-api", "Resell AI API access"],
      ["/openai-api-alternative-pricing", "OpenAI API alternative pricing"],
      ["/azure-openai-quota", "Azure OpenAI quota"],
      ["/azure-openai-rate-limits", "Azure OpenAI rate limits"],
      ["/azure-openai-s0-pricing-tier", "Azure OpenAI S0 pricing tier"],
      ["/openai-api-rate-limits", "OpenAI API rate limits"],
      ["/openai-api-usage-tiers", "OpenAI API usage tiers"],
      ["/openai-scale-tier-priority", "OpenAI Scale Tier and priority"],
      ["/tpm-rate-limit", "TPM rate limit"],
      ["/ai-api-budget-limits", "AI API budget limits"],
      ["/openai-api-usage-tracking", "OpenAI API usage tracking"],
      ["/cursor-openai-compatible-api", "Cursor OpenAI-compatible API"],
      ["/models/gpt-5-6-sol", "GPT-5.6 Sol API pricing"],
    ].map(([href, label]) => `<li><a class="text-emerald-300 hover:text-emerald-200" href="${href}">${label}</a></li>`).join("")}</ul>
  </div>
  <div class="mt-10 space-y-5">${posts.map((p) => `
    <a href="/blog/${p.slug}" class="block rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition">
      <div class="text-xs text-slate-500">${p.date} · ${p.minutes} min read</div>
      <h2 class="mt-2 text-xl font-semibold text-white">${p.title}</h2>
      <p class="mt-2 text-sm text-slate-400">${p.description}</p>
    </a>`).join("")}</div>
</section>`;
}

export function article(p, others) {
  const faqBlock = (p.faqs && p.faqs.length)
    ? `<div class="mt-14">
  <h2 class="text-xl font-semibold text-white">FAQ</h2>
  <div class="mt-4 space-y-3">${p.faqs.map(([q, a]) => `
    <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
    </details>`).join("")}
  </div>
</div>`
    : "";
  return `
<article class="mx-auto max-w-3xl px-5 pt-16 md:pt-20">
  <a href="/blog" class="text-sm text-emerald-300 hover:text-emerald-200">← All articles</a>
  <h1 class="mt-6 text-3xl md:text-5xl font-semibold tracking-tight text-white leading-tight">${p.title}</h1>
  <div class="mt-4 text-sm text-slate-500">${p.date} · ${p.minutes} min read · Official prices checked ${CHECKED}</div>
  <div class="mt-6 flex flex-wrap items-center gap-3">
    <a href="/pricing" class="btn-primary text-sm">See live per-channel pricing →</a>
    <a href="/contact" class="btn-ghost text-sm">Get a quote</a>
    <a href="/contact#test-credit" class="text-sm text-slate-400 underline underline-offset-2 hover:text-white">Ask for free test credit</a>
  </div>
  <div class="prose-td mt-10">${p.html}</div>
  ${faqBlock}
  <div class="mt-12 rounded-xl border border-white/10 bg-white/[0.02] p-5 text-sm text-slate-400">Prices and limits on official provider pages change; always confirm on the official pages linked above. ${BRAND} prices are quoted per model and supply type.</div>
  <div class="mt-12 rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.06] p-6 md:p-8">
    <h2 class="text-xl font-semibold text-white">Compare rates before you top up</h2>
    <p class="mt-2 text-sm text-slate-400 leading-relaxed">Every channel on the pricing page states its supply type and exact percentage of the official list. Prices are quoted per model and supply type. Testing: about $10 test credit available for official-relay keys only; no trial for official keys.</p>
    <div class="mt-5 flex flex-wrap items-center gap-3"><a href="/pricing" class="btn-primary">See per-channel pricing →</a><a href="/contact" class="btn-ghost">Get a quote</a><a href="/contact#test-credit" class="text-sm text-emerald-300 underline underline-offset-2">or ask for free test credit</a></div>
  </div>
  <div class="mt-12"><h2 class="text-lg font-semibold text-white">More guides</h2><ul class="mt-4 space-y-2">${others.map((o) => `<li><a class="text-emerald-300 hover:text-emerald-200" href="/blog/${o.slug}">${o.title}</a></li>`).join("")}</ul></div>
</article>`;
}

// ---------- DOCS ----------
export function docsHome() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("Docs", "Getting started", "How TokenDesk works from quote to first API call. The exact base URL and key are issued after you prepay.", "h1")}
  <ol class="mt-10 space-y-6">
    ${[
      ["Request a quote", "Use the <a class='underline text-emerald-300' href='/contact'>quote form</a> or email. Include models, supply type, monthly volume and payment method. Payment: USDT or corporate bank transfer. No minimum order; TokenDesk serves business (B2B) customers only."],
      ["Agree the channel in writing", "We confirm channel, supply type and % of list. Prices are quoted per model and supply type. Contracts and bill reconciliation are available. Testing: about $10 test credit available for official-relay keys only; no trial for official keys."],
      ["Prepay", "Payment: USDT or corporate bank transfer. Billing: prepaid; unused balance is refundable per the <a class='underline text-emerald-300' href='/refund'>Refund &amp; Balance Policy</a>."],
      ["Receive key + base URL", "Delivery: API key delivered immediately after payment. You also get a base URL and the model ids for your channel. Keep them like passwords."],
      ["Call the API", "Point your OpenAI-compatible client at the base URL. See <a class='underline text-emerald-300' href='/docs/openai-compatible'>OpenAI-compatible setup</a>."],
      ["Monitor usage", "Usage is deducted from your prepaid balance. Ask for a usage statement by key and model anytime. See <a class='underline text-emerald-300' href='/openai-api-usage-tracking'>usage tracking</a> and <a class='underline text-emerald-300' href='/ai-api-budget-limits'>budget limits</a>."],
    ].map(([t,d],i)=>`<li class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><div class="font-mono text-sm text-emerald-400">0${i+1}</div><h2 class="mt-2 text-lg font-semibold text-white">${t}</h2><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></li>`).join("")}
  </ol>
  <div class="mt-12 grid gap-4 sm:grid-cols-2">
    <a href="/docs/quickstart" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">Guide</div><div class="mt-2 font-semibold text-white">Quickstart</div><p class="mt-2 text-sm text-slate-400">Quote → prepay → first successful call.</p></a>
    <a href="/docs/openai-compatible" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">Guide</div><div class="mt-2 font-semibold text-white">OpenAI-compatible setup</div><p class="mt-2 text-sm text-slate-400">Base URL, key, model ids, curl and Python examples.</p></a>
    <a href="/docs/claude-code" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">Guide</div><div class="mt-2 font-semibold text-white">Claude Code</div><p class="mt-2 text-sm text-slate-400">Point Claude Code at a prepaid Claude channel.</p></a>
    <a href="/docs/cursor" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">Guide</div><div class="mt-2 font-semibold text-white">Cursor</div><p class="mt-2 text-sm text-slate-400">Custom OpenAI-compatible base URL in Cursor.</p></a>
    <a href="/docs/codex" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">Guide</div><div class="mt-2 font-semibold text-white">Codex CLI</div><p class="mt-2 text-sm text-slate-400">Wire Codex to a prepaid GPT channel.</p></a>
    <a href="/docs/verify-model" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">Guide</div><div class="mt-2 font-semibold text-white">Verify the model</div><p class="mt-2 text-sm text-slate-400">How to check the upstream is what you paid for.</p></a>
    <a href="/pricing" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">Reference</div><div class="mt-2 font-semibold text-white">Pricing by channel</div><p class="mt-2 text-sm text-slate-400">% of list and per-model prices.</p></a>
    <a href="/faq" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">Reference</div><div class="mt-2 font-semibold text-white">FAQ</div><p class="mt-2 text-sm text-slate-400">Supply types, limits, payment, refunds.</p></a>
  </div>
</section>
${ctaBlock()}`;
}

export function docsOpenai() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  <a href="/docs" class="text-sm text-emerald-300 hover:text-emerald-200">← Docs</a>
  <h1 class="mt-6 text-3xl md:text-5xl font-semibold tracking-tight text-white">OpenAI-compatible setup</h1>
  <p class="mt-4 text-slate-400 leading-relaxed">TokenDesk channels speak the OpenAI Chat Completions shape (and, where quoted, Anthropic Messages). After you prepay you receive a <strong class="text-slate-200">base URL</strong>, an <strong class="text-slate-200">API key</strong> and the <strong class="text-slate-200">model ids</strong> for your channel. Replace the placeholders below with those values.</p>

  <h2 class="mt-12 text-xl font-semibold text-white">1. Curl</h2>
  <pre class="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono">curl https://BASE_URL/v1/chat/completions \\
  -H "Authorization: Bearer REPLACE_WITH_YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-6.2-sol",
    "messages": [{"role":"user","content":"Say hello in one sentence."}]
  }'</pre>

  <h2 class="mt-12 text-xl font-semibold text-white">2. Python (official OpenAI SDK)</h2>
  <pre class="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono">from openai import OpenAI

client = OpenAI(
    api_key="REPLACE_WITH_YOUR_KEY",
    base_url="https://BASE_URL/v1",
)

r = client.chat.completions.create(
    model="gpt-6.2-sol",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(r.choices[0].message.content)
print("model returned:", r.model)</pre>

  <h2 class="mt-12 text-xl font-semibold text-white">3. Environment variables for agents</h2>
  <p class="mt-3 text-slate-400 text-sm leading-relaxed">Coding agents (Claude Code, Codex CLIs, Cursor) usually read a base URL and key from the environment. Exact variable names differ by tool — set whatever your agent documents to the values from your quote. See <a class="underline text-emerald-300" href="/blog/claude-code-api-setup-cheaper">Using Claude Code with a cheaper Claude channel</a>.</p>

  <h2 class="mt-12 text-xl font-semibold text-white">4. What to check on the first response</h2>
  <ul class="mt-3 list-disc pl-6 space-y-2 text-slate-400 text-sm">
    <li>HTTP 200 and a normal completion.</li>
    <li>The returned <code class="text-emerald-200">model</code> field matches what you requested (no silent swap).</li>
    <li>Token usage in the response looks plausible for your prompt.</li>
    <li>Streaming works if you need it (<code class="text-emerald-200">stream: true</code>).</li>
  </ul>
  <p class="mt-6 text-sm text-slate-500">Base URLs are issued per account and can change if we migrate infrastructure. Always use the value in your latest quote or welcome message — do not hard-code a hostname from this page.</p>
  <p class="mt-4 text-sm text-slate-400">What the compatible relay is: <a class="underline text-emerald-300" href="/openai-compatible-api-relay">OpenAI-compatible API relay</a>. Cursor setup: <a class="underline text-emerald-300" href="/cursor-openai-compatible-api">Cursor OpenAI-compatible API</a> and <a class="underline text-emerald-300" href="/docs/cursor">/docs/cursor</a>.</p>
</section>
${ctaBlock()}`;
}

export function docsVerify() {
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  <a href="/docs" class="text-sm text-emerald-300 hover:text-emerald-200">← Docs</a>
  <h1 class="mt-6 text-3xl md:text-5xl font-semibold tracking-tight text-white">Verify the model</h1>
  <p class="mt-4 text-slate-400 leading-relaxed">Before you put production traffic on any supplier — including us — spend an hour proving the upstream is what you paid for. This is the same checklist we recommend in <a class="underline text-emerald-300" href="/blog/official-api-key-vs-relay-vs-pool">official key vs relay vs pool</a>.</p>
  <ol class="mt-10 list-decimal pl-6 space-y-4 text-slate-300">
    <li><strong class="text-white">Freeze a prompt set</strong> of 50–200 real requests from your logs, including long context, tools and JSON mode.</li>
    <li><strong class="text-white">Get a baseline</strong> from a small official account (OpenAI, Anthropic, Azure, Bedrock or Google) on the same model id.</li>
    <li><strong class="text-white">Replay through TokenDesk</strong> with the same parameters. Compare the returned <code class="text-emerald-200">model</code> field and token counts.</li>
    <li><strong class="text-white">Spot-check quality</strong> on tasks where a weaker model would fail (hard reasoning, exact formatting).</li>
    <li><strong class="text-white">Ramp to your real peak TPM/RPM</strong> for 30–60 minutes. Record error rates and latency.</li>
    <li><strong class="text-white">Reconcile the bill</strong> against tokens reported at your contracted rate.</li>
  </ol>
  <p class="mt-8 text-sm text-slate-400">Testing: about $10 test credit available for official-relay keys only; no trial for official keys. Ask for it on the <a class="underline text-emerald-300" href="/contact">quote form</a>.</p>
</section>
${ctaBlock()}`;
}

export function enterprise() {
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Enterprise", "API capacity for teams that buy in volume", "Written quotes, prepaid USDT or corporate bank transfer, account tiers T3–T6, and every channel labelled by supply type. No minimum order; TokenDesk serves business (B2B) customers only.", "h1")}
  <div class="mt-12 grid gap-5 md:grid-cols-3">
    ${[
      ["Named channels", "Azure and OpenAI official relay, official key and (for OpenAI) pool; Claude AWS Bedrock, enterprise-subscription and ccmax official relays; Gemini Google Cloud relay — each with a published % of official list price. Prices are quoted per model and supply type."],
      ["Limits and tiers", "No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available. Upstream limits are explained on <a class=\"underline text-emerald-300\" href=\"/openai-api-rate-limits\">OpenAI API rate limits</a> and <a class=\"underline text-emerald-300\" href=\"/azure-openai-quota\">Azure OpenAI quota</a>."],
      ["Finance-friendly payment", "Payment: USDT or corporate bank transfer. Billing: prepaid; unused balance is refundable."],
      ["Reseller-ready", "Separate keys per project or end customer, with per-key spend caps on request."],
      ["Test before you scale", `Testing: about $10 test credit available for official-relay keys only; no trial for official keys. <a class="underline text-emerald-300" href="/contact#test-credit">Request it with your quote</a>.`],
      ["B2B only", "No minimum order; TokenDesk serves business (B2B) customers only."],
    ].map(([t,d])=>`<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h2 class="font-semibold text-white">${t}</h2><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></div>`).join("")}
  </div>
  <div class="mt-14 grid gap-8 lg:grid-cols-2 items-start">
    <div>
      <h2 class="text-2xl font-semibold text-white">What you get in a quote</h2>
      <ul class="mt-4 space-y-2 text-sm text-slate-400">
        <li class="flex gap-2"><span class="text-emerald-400">✓</span>Channel and supply type per model family</li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span>Rate as % of official list (and worked $ / 1M where we have verified list prices)</li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span>Account tiers T3–T6; contracts and bill reconciliation available</li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span>USDT network or bank details</li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span>Refund rule for unused balance</li>
      </ul>
    </div>
    <div class="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.05] p-8">
      <h2 class="text-xl font-semibold text-white">Typical buyers</h2>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">Product teams shipping LLM features, agencies running client workloads, and platforms that resell capacity to their own users. Monthly volume usually starts in the low thousands of USD at list price and scales from there.</p>
      <a href="/contact" class="btn-primary mt-6">Request an enterprise quote →</a>
    </div>
  </div>
</section>
${ctaBlock()}`;
}

export const RESELLERS_FAQS = [
  ["Who is TokenDesk?", `${BRAND} is a prepaid API supplier for businesses and resellers. We sell labelled GPT, Claude, Gemini and Chinese-model channels. No minimum order; TokenDesk serves business (B2B) customers only.`],
  ["Does TokenDesk offer wholesale API credits?", `Yes. Volume is quoted per model and supply type. Prepaid balances are the product; see <a class="underline text-emerald-300" href="/bulk-api-credits">bulk API credits</a> and <a class="underline text-emerald-300" href="/wholesale">wholesale</a>. No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available.`],
  ["How does the reseller program work?", `Request a quote as a reseller or platform. You can ask for separate keys per end customer or project, with per-key spend caps where needed, and usage statements by key and model. TokenDesk’s relationship is with you; you remain responsible for your own customer agreements.`],
  ["What is the minimum order amount?", `No minimum order; TokenDesk serves business (B2B) customers only.`],
  ["What payment methods are supported?", `Payment: USDT or corporate bank transfer. Small test packs, the price sheet, and onboarding also support immediate online checkout.`],
  ["How are prices calculated?", `Prices are quoted per model and supply type. Each labelled channel is a fixed percentage of the model maker’s official list price and follows official price changes. GPT examples: Azure official relay 40%, Azure official key 60%, OpenAI official relay 68%, OpenAI official key 70%, OpenAI pool 10%. Full tables: <a class="underline text-emerald-300" href="/pricing">/pricing</a>.`],
  ["How can businesses contact TokenDesk?", `Use the <a class="underline text-emerald-300" href="/contact">quote form</a>, email <a class="underline text-emerald-300" href="mailto:${CONTACT.email}">${CONTACT.email}</a>, or message <a class="underline text-emerald-300" href="${CONTACT.xUrl}" target="_blank" rel="noopener">@${CONTACT.xHandle}</a> on X.`],
  ["What is the delivery process?", `Delivery: API key delivered immediately after payment. Billing: prepaid; unused balance is refundable.`],
  ...BUYER_FAQS.filter(([q]) => ![
    "What payment methods are supported?",
    "How does billing work?",
  ].includes(q)),
];

export function resellers() {
  const faqHtml = faqDetailsHtml(RESELLERS_FAQS);
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("Resellers", "OpenAI API Reseller and Wholesale Solutions", `${BRAND} is a prepaid API supplier for businesses, platforms and resellers. No minimum order; TokenDesk serves business (B2B) customers only. Payment: USDT or corporate bank transfer. Delivery: API key delivered immediately after payment.`, "h1")}
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Request a reseller quote →</a><a href="/pricing" class="btn-ghost">Channel rates</a></div>
  <p class="mt-5 text-xs text-slate-500">Prices are quoted per model and supply type. Testing: about $10 test credit available for official-relay keys only; no trial for official keys.</p>
  <nav class="mt-8 flex flex-wrap gap-2 text-sm" aria-label="Buying cluster">
    <a class="chip" href="/openai-api-reseller">OpenAI API reseller</a>
    <a class="chip" href="/openai-api-wholesale">OpenAI API wholesale</a>
    <a class="chip" href="/bulk-api-credits">Bulk API credits</a>
    <a class="chip" href="/openai-api-proxy">OpenAI API proxy</a>
    <a class="chip" href="/pay-with-usdt">Pay with USDT</a>
    <a class="chip" href="/gemini-api-reseller">Gemini API reseller</a>
    <a class="chip" href="/wholesale">Multi-model wholesale</a>
  </nav>
</section>
${selfServeCheckoutBlock()}
${keyFactsBlock({ compact: true })}
<section class="mx-auto max-w-3xl px-5 pt-10">
  <div class="space-y-6 text-slate-400 leading-relaxed">
    <p>You can request <strong class="text-slate-200">separate keys per end customer or project</strong>, with per-key spend caps where needed. Usage statements can be exported by key and model so you can bill your own customers. Contracts and bill reconciliation are available.</p>
    <p>Supply type stays labelled: Gemini is <strong class="text-slate-200">official relay</strong>; GPT includes Azure and OpenAI official relay, official key, and an OpenAI <strong class="text-slate-200">pool</strong>; Claude includes AWS Bedrock, Anthropic enterprise-subscription and ccmax official relays. Chinese-model channels are listed on <a class="underline text-emerald-300" href="/chinese-models">/chinese-models</a> with their own supply types.</p>
    <p>Payment: USDT or corporate bank transfer. Billing: prepaid; unused balance is refundable. You are responsible for your own customer agreements; TokenDesk's relationship is with you. See <a class="underline text-emerald-300" href="/terms">Terms</a>.</p>
    <h2 class="text-xl font-semibold text-white pt-4">What to include in a reseller quote</h2>
    <ul class="list-disc pl-6 space-y-2 text-sm">
      <li>Expected number of end-customer keys</li>
      <li>Model mix and supply type across all keys</li>
      <li>Whether you need per-key hard caps</li>
      <li>Payment method: USDT or corporate bank transfer</li>
    </ul>
    <h2 class="text-xl font-semibold text-white pt-4">Related buying pages</h2>
    <ul class="list-disc pl-6 space-y-2 text-sm">
      <li><a class="underline text-emerald-300" href="/openai-api-reseller">OpenAI API reseller</a> — GPT channels for platforms that resell</li>
      <li><a class="underline text-emerald-300" href="/openai-api-wholesale">OpenAI API wholesale</a> — volume GPT purchasing for your own production use</li>
      <li><a class="underline text-emerald-300" href="/bulk-api-credits">Bulk API credits</a> — how the prepaid balance works</li>
      <li><a class="underline text-emerald-300" href="/gemini-api-reseller">Gemini API reseller</a> — Gemini capacity for platforms</li>
    </ul>
  </div>
</section>
<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "Reseller and wholesale questions")}
  <div class="mt-8 space-y-3">${faqHtml}</div>
</section>
${resellersRelatedGuides()}
${ctaBlock()}`;
}

export function faqPage(faqs) {
  const items = faqs.map(([q,a]) => `
    <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
    </details>`).join("");
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  ${sectionHead("FAQ", "Questions buyers ask", "Short answers. For setup steps see <a class='underline text-emerald-300' href='/docs'>Docs</a>; for rates see <a class='underline text-emerald-300' href='/pricing'>Pricing</a>.", "h1")}
  <div class="mt-10 space-y-3">${items}</div>
</section>
${ctaBlock()}`;
}
