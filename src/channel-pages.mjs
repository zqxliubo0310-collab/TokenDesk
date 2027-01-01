import { BRAND } from "./data.mjs";
import { sectionHead, ctaBlock, badges } from "./pages.mjs";
import { faqPageLd } from "./schema.mjs";
import { catalogModels, modelsForSupply } from "./price-catalog.mjs";
import { fmt } from "./data.mjs";

const TYPES = [
  {
    slug: "official-key",
    supply: "key",
    title: "Official key channels",
    h1: "Official key API channels",
    lead: "An official key is issued on the official platform and handed to you. You call that platform directly. Official keys have no trial.",
  },
  {
    slug: "official-relay",
    supply: "relay",
    title: "Official relay channels",
    h1: "Official relay API channels",
    lead: "An official relay forwards your requests to a named official upstream. You call the TokenDesk gateway with the key issued after prepay. Official-relay keys can receive about $10 of test credit.",
  },
  {
    slug: "pool",
    supply: "pool",
    title: "Pool channels",
    h1: "Pool API channels",
    lead: "Pool capacity is shared across accounts or plan capacity behind one gateway. It is usually the most variable supply type.",
  },
  {
    slug: "self-hosted",
    supply: "hosted",
    title: "Self-hosted channels",
    h1: "Self-hosted model channels",
    lead: "Self-hosted means an open-weight model served on dedicated or third-party infrastructure. Current self-hosted rows are listed on the Chinese models page.",
  },
];

function modelTable(models) {
  if (!models.length) {
    return `<p class="mt-4 text-sm text-slate-400">No overseas <code>/models</code> pages currently use this supply type. See <a class="underline text-emerald-300" href="/chinese-models">Chinese models</a> for self-hosted rows.</p>`;
  }
  return `<div class="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]"><table class="w-full min-w-[640px] text-sm"><thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr><th class="py-3 pl-4 pr-3">Model</th><th class="px-3 py-3">Channel</th><th class="px-3 py-3 text-right">Input /1M</th><th class="px-3 py-3 pr-4 text-right">Output /1M</th></tr></thead><tbody>
    ${models.flatMap((m) => m.channels.filter((c) => (c.supply || []).includes(TYPES.find((t) => t.supply)?.supply)).map((c) => c)).length ? "" : ""}
    ${models.map((m) => {
      const ch = (m.channels || []).find((c) => (c.supply || []).length);
      return "";
    }).join("")}
  </tbody></table></div>`;
}

function rowsFor(type) {
  const models = type.supply === "hosted" ? [] : modelsForSupply(type.supply);
  const rows = [];
  for (const m of models) {
    for (const c of m.channels || []) {
      if ((c.supply || []).includes(type.supply)) {
        rows.push({ model: m, channel: c });
      }
    }
  }
  return rows;
}

export function channelsIndex() {
  const faqs = [
    ["What supply types does TokenDesk sell?", "Official key, official relay, pool, and self-hosted. Every channel is labelled."],
    ["Where do I compare them?", `See <a class="underline text-emerald-300" href="/compare/supply-types">/compare/supply-types</a> and <a class="underline text-emerald-300" href="/verify">/verify</a>.`],
  ];
  const html = `
<section class="mx-auto max-w-6xl px-5 pt-10 md:pt-14">
  ${sectionHead("Channels", "Supply channels", "TokenDesk sells labelled official-key, official-relay, pool and self-hosted capacity. Pick a supply type, then open a model page for the channel rates.", "h1")}
</section>
<section class="mx-auto max-w-6xl px-5 pt-10 overflow-x-auto">
  <table class="w-full min-w-[720px] text-sm rounded-2xl border border-white/10">
    <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr><th class="py-3 pl-4">Supply type</th><th class="px-3 py-3">Delivery</th><th class="px-3 py-3">Test credit</th><th class="px-3 py-3 pr-4">Details</th></tr></thead>
    <tbody>
      <tr class="border-t border-white/5"><td class="py-3 pl-4">${badges(["key"])}</td><td class="px-3 py-3 text-slate-300">Key issued on the official platform</td><td class="px-3 py-3">No trial</td><td class="px-3 py-3 pr-4"><a class="text-emerald-300 underline" href="/channels/official-key">Official key</a></td></tr>
      <tr class="border-t border-white/5"><td class="py-3 pl-4">${badges(["relay"])}</td><td class="px-3 py-3 text-slate-300">Gateway forwards to a named official upstream</td><td class="px-3 py-3">About $10</td><td class="px-3 py-3 pr-4"><a class="text-emerald-300 underline" href="/channels/official-relay">Official relay</a></td></tr>
      <tr class="border-t border-white/5"><td class="py-3 pl-4">${badges(["pool"])}</td><td class="px-3 py-3 text-slate-300">Shared account or plan capacity</td><td class="px-3 py-3">—</td><td class="px-3 py-3 pr-4"><a class="text-emerald-300 underline" href="/channels/pool">Pool</a></td></tr>
      <tr class="border-t border-white/5"><td class="py-3 pl-4">${badges(["hosted"])}</td><td class="px-3 py-3 text-slate-300">Open-weight model on dedicated or third-party infrastructure</td><td class="px-3 py-3">—</td><td class="px-3 py-3 pr-4"><a class="text-emerald-300 underline" href="/channels/self-hosted">Self-hosted</a></td></tr>
    </tbody>
  </table>
  <p class="mt-6 text-sm text-slate-400">Compare labels on <a class="underline text-emerald-300" href="/compare/supply-types">supply types</a>. Verify a model on <a class="underline text-emerald-300" href="/verify">/verify</a>.</p>
</section>
<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "Channel questions")}
  <div class="mt-8 space-y-3">${faqs.map(([q, a]) => `<details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4"><summary class="cursor-pointer font-medium text-white">${q}</summary><p class="mt-3 text-sm text-slate-400">${a}</p></details>`).join("")}</div>
</section>
${ctaBlock()}`;
  return { html, faqs, title: `Supply channels | ${BRAND}`, description: "Official key, official relay, pool and self-hosted TokenDesk channels, with delivery, test credit and links to model pages." };
}

export function channelPage(type) {
  const rows = rowsFor(type);
  const faqs = [
    [`What is a ${type.title.toLowerCase()}?`, type.lead],
    ["How do I buy?", "B2B customers request a quote, prepay by USDT or corporate bank transfer, and receive the key immediately after payment."],
    ["Are unused balances refundable?", "Yes. Billing is prepaid and unused balance is refundable."],
  ];
  const html = `
<section class="mx-auto max-w-6xl px-5 pt-10 md:pt-14">
  ${sectionHead("Channels", type.h1, type.lead, "h1")}
  <div class="mt-6"><a class="btn-primary" href="/contact?channel=${type.slug}">Get a quote →</a></div>
</section>
<section class="mx-auto max-w-6xl px-5 pt-12">
  <h2 class="text-2xl font-semibold text-white">Models on this channel</h2>
  ${rows.length ? `<div class="mt-6 overflow-x-auto rounded-2xl border border-white/10"><table class="w-full min-w-[640px] text-sm"><thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr><th class="py-3 pl-4">Model</th><th class="px-3 py-3">Channel</th><th class="px-3 py-3 text-right">Input /1M</th><th class="px-3 py-3 pr-4 text-right">Output /1M</th></tr></thead><tbody>
    ${rows.map(({ model, channel }) => `<tr class="border-t border-white/5"><td class="py-3 pl-4"><a class="font-mono text-emerald-300" href="${model.path}">${model.displayName}</a></td><td class="px-3 py-3">${channel.label}</td><td class="px-3 py-3 text-right font-mono">${fmt(channel.price.input)}</td><td class="px-3 py-3 pr-4 text-right font-mono">${fmt(channel.price.output)}</td></tr>`).join("")}
  </tbody></table></div>` : `<p class="mt-4 text-sm text-slate-400">Self-hosted capacity is listed on <a class="underline text-emerald-300" href="/chinese-models">/chinese-models</a>.</p>`}
</section>
<section class="mx-auto max-w-3xl px-5 pt-12">
  <h2 class="text-2xl font-semibold text-white">Related guides</h2>
  <ul class="mt-4 space-y-2 text-sm">
    <li><a class="text-emerald-300" href="/compare/supply-types">Official key vs relay vs pool</a></li>
    <li><a class="text-emerald-300" href="/openai-compatible-api-relay">OpenAI-compatible API relay</a></li>
    <li><a class="text-emerald-300" href="/azure-openai-quota">Azure OpenAI quota</a></li>
    <li><a class="text-emerald-300" href="/claude-bedrock-relay">Claude Bedrock relay</a></li>
  </ul>
</section>
<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "Questions about this channel")}
  <div class="mt-8 space-y-3">${faqs.map(([q, a]) => `<details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4"><summary class="cursor-pointer font-medium text-white">${q}</summary><p class="mt-3 text-sm text-slate-400">${a}</p></details>`).join("")}</div>
</section>
${ctaBlock()}`;
  return {
    html,
    faqs,
    path: `/channels/${type.slug}`,
    file: `channels/${type.slug}.html`,
    title: `${type.title} | ${BRAND}`,
    description: type.lead,
  };
}

export function allChannelPages() {
  return TYPES.map(channelPage);
}

export { TYPES as CHANNEL_TYPES, faqPageLd, catalogModels };
