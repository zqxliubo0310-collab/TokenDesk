import { BRAND, CHECKED, SOURCES, VENDORS, pctOf, fmt, channelById } from "./data.mjs";
import { sectionHead, ctaBlock, channelTable, modelTable } from "./pages.mjs";
import { selfServeCheckoutBlock } from "./checkout.mjs";

const vendor = (id) => VENDORS.find((v) => v.id === id);
const ch = (v, id) => channelById(v, id);

const faqBlock = (items) => items.map(([q, a]) => `
  <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
    <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
  </details>`).join("");

const linkCard = (href, eyebrow, title, blurb) =>
  `<a href="${href}" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">${eyebrow}</div><h3 class="mt-2 font-semibold text-white">${title}</h3><p class="mt-2 text-sm text-slate-400">${blurb}</p></a>`;

const clusterNav = (current) => {
  const items = [
    ["/resellers", "Reseller hub"],
    ["/openai-api-reseller", "OpenAI API reseller"],
    ["/openai-api-wholesale", "OpenAI API wholesale"],
    ["/bulk-api-credits", "Bulk API credits"],
    ["/openai-api-proxy", "OpenAI API proxy"],
    ["/pay-with-usdt", "Pay with USDT"],
    ["/gemini-api-reseller", "Gemini API reseller"],
    ["/pricing", "Pricing"],
  ].filter(([href]) => href !== current);
  return `<nav class="mt-8 flex flex-wrap gap-2 text-sm" aria-label="Buying cluster">${items.map(([href, label]) => `<a class="chip" href="${href}">${label}</a>`).join("")}</nav>`;
};

const affiliationNote = (names) =>
  `<p class="mt-5 text-xs text-slate-500">${BRAND} is an independent supplier. We are not affiliated with, endorsed by, sponsored by, or authorized by ${names}. Product names are used only to describe compatibility and supply.</p>`;

const gptRates = () => {
  const v = vendor("gpt");
  return `Azure official relay ${pctOf(ch(v, "az").pct)}, Azure official key ${pctOf(ch(v, "az-key").pct)}, OpenAI official relay ${pctOf(ch(v, "oai").pct)}, OpenAI official key ${pctOf(ch(v, "oai-key").pct)}, OpenAI pool ${pctOf(ch(v, "oai-pool").pct)}`;
};

const geminiRate = () => pctOf(ch(vendor("gemini"), "gcp").pct);

/* ------------------------------------------------------------------ */
/* /openai-api-reseller — GPT channels for platforms that resell       */
/* ------------------------------------------------------------------ */
export const OPENAI_RESELLER_FAQS = [
  ["Who is this OpenAI API reseller page for?", `Platforms, agencies and wrappers that need GPT capacity to serve their own customers. The multi-model reseller program (keys, spend caps, usage statements) is on <a class="underline text-emerald-300" href="/resellers">/resellers</a>.`],
  ["Does TokenDesk offer OpenAI API reseller pricing?", `GPT channels are published as a fixed percentage of OpenAI list: ${gptRates()}. There is no separate unpublished “reseller discount” on this site. Contact us for current volume terms on your quote.`],
  ["Are you an official OpenAI reseller?", `No. ${BRAND} is an independent supplier. Buying from us does not grant OpenAI, Microsoft or Azure partnership, authorization or resale rights.`],
  ["Which GPT supply types can a reseller use?", `Official relay, official key, or pool — labelled on every channel. Compare them on <a class="underline text-emerald-300" href="/compare/supply-types">/compare/supply-types</a>. Match supply type to risk, not only to the lowest percentage.`],
  ["Can I get separate keys for my customers?", `Yes. Request separate keys per end customer or project, with per-key spend caps where needed. Usage statements can be exported by key and model. Details: <a class="underline text-emerald-300" href="/resellers">/resellers</a>.`],
  ["How do I pay and get a key?", `Small test packs check out online. Bulk prepaid balances use USDT or corporate bank transfer. After prepay you receive a key and base URL. Minimum top-up is confirmed on the written quote — contact us for the current amount.`],
];

export function openaiApiReseller() {
  const v = vendor("gpt");
  const faqs = OPENAI_RESELLER_FAQS;
  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("OpenAI API reseller", "GPT channels for platforms that resell API access", `${BRAND} supplies prepaid GPT capacity that agencies and platforms can put behind their own products. You pick a labelled channel (${gptRates()} of OpenAI list), prepay, and receive a key. This page is the GPT-specific reseller offer; the partnership program lives on the <a class="underline text-emerald-300" href="/resellers">reseller hub</a>.`, "h1")}
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Request a reseller quote →</a><a href="/resellers" class="btn-ghost">Reseller hub</a><a href="/openai-api-proxy" class="btn-ghost">OpenAI API proxy</a></div>
  ${affiliationNote("OpenAI, Microsoft or Azure")}
  ${clusterNav("/openai-api-reseller")}
</section>
${selfServeCheckoutBlock()}

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("What you get", "A labelled GPT channel, not an OpenAI partnership")}
  <div class="mt-8 grid gap-5 md:grid-cols-3">
    ${[
      ["Your customers, your contracts", "TokenDesk’s relationship is with you. You remain responsible for your own customer agreements."],
      ["Per-customer keys", "Ask for separate keys and optional per-key spend caps when you request a quote."],
      ["Published GPT rates", `Each channel is a fixed % of <a class="underline text-emerald-300" href="${SOURCES.openai}" target="_blank" rel="nofollow noopener">OpenAI list</a>, checked ${CHECKED}.`],
    ].map(([t, d]) => `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h2 class="font-semibold text-white">${t}</h2><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></div>`).join("")}
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">GPT channels a reseller can quote</h2>
  <p class="mt-3 text-slate-400 max-w-3xl">Percentages of official list, excluding tax (+6% if you need an invoice). GPT-6.3 Astra is currently billed at 100% of list — see <a class="underline text-emerald-300" href="/models/gpt-6-3-astra">the model page</a>.</p>
  <div class="mt-6">${channelTable(v)}</div>
  <h3 class="mt-10 text-lg font-semibold text-white">Sample per-model prices</h3>
  <div class="mt-4">${modelTable(v, 6)}</div>
  <p class="mt-4 text-sm text-slate-500">Full tables: <a class="underline text-emerald-300" href="/pricing#gpt">/pricing#gpt</a> · family hub: <a class="underline text-emerald-300" href="/gpt-api">/gpt-api</a>.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "OpenAI API reseller questions")}
  <div class="mt-8 space-y-3">${faqBlock(faqs)}</div>
</section>
${ctaBlock()}`;
  return { html, faqs };
}

/* ------------------------------------------------------------------ */
/* /openai-api-wholesale — volume GPT purchase for own production use  */
/* ------------------------------------------------------------------ */
export const OPENAI_WHOLESALE_FAQS = [
  ["What does OpenAI API wholesale mean on this site?", `A prepaid GPT quote sized to your monthly token spend and peak TPM/RPM. There is no public tier-1 / tier-2 price ladder. Multi-model volume buying is on <a class="underline text-emerald-300" href="/wholesale">/wholesale</a>.`],
  ["Is wholesale the same as the reseller program?", `No. Wholesale here is volume prepaid capacity for a team’s own production use. If you serve your own customers with separate keys, start at <a class="underline text-emerald-300" href="/resellers">/resellers</a> or <a class="underline text-emerald-300" href="/openai-api-reseller">/openai-api-reseller</a>.`],
  ["What is the minimum wholesale order?", `The site does not publish a fixed minimum order amount. The minimum top-up is confirmed on your written quote. Contact us for the current figure.`],
  ["How are wholesale GPT prices calculated?", `You pay the labelled channel’s published percentage of OpenAI list (${gptRates()}), unless a written quote states otherwise. Contact us for current volume terms — this page does not invent extra discounts.`],
  ["How do I pay for a wholesale GPT balance?", `Bulk prepaid balances support USDT or corporate bank transfer. Small packs can check out online. USDT network and bank details are issued on the quote only.`],
  ["What is delivered after payment?", `A key, base URL and model ids for the contracted channel. Usage deducts from the prepaid balance. Unused balance is refundable per the <a class="underline text-emerald-300" href="/refund">Refund &amp; Balance Policy</a>.`],
];

export function openaiApiWholesale() {
  const v = vendor("gpt");
  const faqs = OPENAI_WHOLESALE_FAQS;
  const sample = v.models.find((m) => m.id === "gpt-6.2-sol") || v.models[0];
  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("OpenAI API wholesale", "Volume prepaid GPT capacity for production teams", `${BRAND} quotes wholesale GPT capacity to a company’s own monthly spend and peak TPM/RPM. Rates stay the labelled channel percentages of OpenAI list (${gptRates()}). This page is for one-off or recurring bulk purchasing — not the reseller key program.`, "h1")}
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Request a wholesale quote →</a><a href="/wholesale" class="btn-ghost">Multi-model wholesale</a><a href="/enterprise" class="btn-ghost">Enterprise</a></div>
  ${affiliationNote("OpenAI, Microsoft or Azure")}
  ${clusterNav("/openai-api-wholesale")}
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("How volume works", "Quoted to spend and capacity, not a public ladder")}
  <div class="prose-td mt-8 max-w-3xl">
    <p>Tell us models, supply type, monthly volume at official list, and peak TPM/RPM. The written quote confirms channel, rate, contracted capacity and minimum top-up. Example list math: <span class="font-mono text-slate-300">${sample.id}</span> lists at ${fmt(sample.in)} in / ${fmt(sample.out)} out per 1M; Azure official relay is ${pctOf(ch(v, "az").pct)} of those figures.</p>
    <p>Need Claude, Gemini or Chinese models on the same prepaid process? Use <a href="/wholesale">/wholesale</a> or <a href="/enterprise">/enterprise</a>. Need an OpenAI-compatible gateway rather than a volume quote? See <a href="/openai-api-proxy">/openai-api-proxy</a>.</p>
  </div>
  <div class="mt-8">${channelTable(v)}</div>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "OpenAI API wholesale questions")}
  <div class="mt-8 space-y-3">${faqBlock(faqs)}</div>
</section>
${ctaBlock()}`;
  return { html, faqs };
}

/* ------------------------------------------------------------------ */
/* /bulk-api-credits — prepaid usage balance, not a reseller program   */
/* ------------------------------------------------------------------ */
export const BULK_CREDITS_FAQS = [
  ["Where can I purchase OpenAI API credits in bulk?", `${BRAND} provides prepaid API purchasing for businesses and resellers. Contact our team for current pricing, supported payment methods, order requirements, and delivery details. GPT, Claude and Gemini channel rates are on <a class="underline text-emerald-300" href="/pricing">/pricing</a>.`],
  ["What are bulk API credits on TokenDesk?", `A prepaid balance. After you top up, usage is deducted per request at the contracted rate. Credits are not a separate SKU with a public pack size beyond the small online checkout packs.`],
  ["What is the minimum top-up for bulk credits?", `Not published as a fixed public number. The written quote states the minimum top-up. Contact us for the current amount. Small $20 test packs and the $20 price sheet check out online without a bulk quote.`],
  ["Does TokenDesk accept USDT for bulk credits?", `Yes. Bulk prepaid balances support USDT or corporate bank transfer. Supported USDT networks and the deposit address are confirmed on the written quote — this site does not publish a fixed chain list. See <a class="underline text-emerald-300" href="/pay-with-usdt">/pay-with-usdt</a>.`],
  ["Are unused credits refundable?", `Yes. Unused prepaid balance is refundable on request. Bank, network or currency-conversion fees may be deducted. See the <a class="underline text-emerald-300" href="/refund">Refund &amp; Balance Policy</a>.`],
  ["How do bulk credits differ from wholesale or reseller pages?", `This page explains the prepaid balance itself. <a class="underline text-emerald-300" href="/openai-api-wholesale">/openai-api-wholesale</a> is volume GPT purchasing. <a class="underline text-emerald-300" href="/resellers">/resellers</a> is the platform / agency program.`],
];

export function bulkApiCredits() {
  const faqs = BULK_CREDITS_FAQS;
  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Bulk API credits", "Prepaid API credits for GPT, Claude, Gemini and Chinese models", `${BRAND} sells prepaid usage credits: you top up a balance, then tokens deduct at the contracted channel rate. Small packs check out online; bulk balances use USDT or corporate bank transfer. Minimum top-up is confirmed on the quote.`, "h1")}
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Ask for a top-up quote →</a><a href="/pricing" class="btn-ghost">See channel rates</a><a href="/pay-with-usdt" class="btn-ghost">Pay with USDT</a></div>
  ${affiliationNote("OpenAI, Anthropic, Google, Microsoft or AWS")}
  ${clusterNav("/bulk-api-credits")}
</section>
${selfServeCheckoutBlock()}

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("How credits work", "Prepay, receive a key, usage deducts")}
  <ol class="mt-10 grid gap-5 md:grid-cols-4">
    ${[
      ["01", "Quote", "Send models, supply type, monthly volume and peak TPM/RPM."],
      ["02", "Agree terms", "We confirm channel, % of list, contracted TPM/RPM and minimum top-up in writing."],
      ["03", "Prepay", "Online checkout for small packs, or USDT / corporate bank transfer for bulk."],
      ["04", "Use credits", "Receive key and base URL. Usage deducts from the balance; unused balance is refundable."],
    ].map(([n, t, d]) => `<li class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><div class="font-mono text-sm text-emerald-400">${n}</div><h2 class="mt-2 font-semibold text-white">${t}</h2><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></li>`).join("")}
  </ol>
  <p class="mt-6 text-sm text-slate-400">GPT, Claude and Gemini rates exclude tax (+6% with invoice). Chinese-model rates include 6% tax. Live percentages: <a class="underline text-emerald-300" href="/pricing">/pricing</a>.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "Bulk API credit questions")}
  <div class="mt-8 space-y-3">${faqBlock(faqs)}</div>
</section>
${ctaBlock()}`;
  return { html, faqs };
}

/* ------------------------------------------------------------------ */
/* /gemini-api-reseller — Gemini is already sold on this site          */
/* ------------------------------------------------------------------ */
export const GEMINI_RESELLER_FAQS = [
  ["Does TokenDesk offer Gemini API capacity for resellers?", `Yes. The site lists a Google Cloud relay at ${geminiRate()} of Google’s published Gemini list, covering the Gemini text family and image models (Nano Banana). Channel catalogue: <a class="underline text-emerald-300" href="/gemini-api">/gemini-api</a>.`],
  ["Are you an official Google or Gemini reseller?", `No. ${BRAND} is an independent supplier. The Gemini channel is labelled Official relay. Buying from us does not grant Google partnership, authorization or resale rights.`],
  ["What Gemini models are listed?", `gemini-4-carbon, gemini-4-neon, gemini-4-hydrogen, gemini-3.8-flash, gemini-3.1-pro-preview, gemini-3-pro-image and gemini-3.1-flash-image. Per-model dollars are on <a class="underline text-emerald-300" href="/pricing#gemini">/pricing#gemini</a>.`],
  ["Can a platform get separate Gemini keys per customer?", `Yes. Ask for separate keys per end customer or project, with per-key spend caps where needed, on the <a class="underline text-emerald-300" href="/resellers">reseller hub</a>.`],
  ["How is Gemini reseller pricing calculated?", `The published channel rate is ${geminiRate()} of Google’s Gemini Developer API paid-tier list, checked ${CHECKED}. Google Cloud (Vertex) bases can differ; the quote states which base is used. Contact us for current volume terms.`],
  ["How do I pay and receive Gemini access?", `Bulk prepaid balances use USDT or corporate bank transfer. After prepay you receive a key and base URL. Minimum top-up and USDT network are confirmed on the quote.`],
];

export function geminiApiReseller() {
  const v = vendor("gemini");
  const faqs = GEMINI_RESELLER_FAQS;
  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Gemini API reseller", "Gemini capacity for platforms and agencies", `${BRAND} already sells prepaid Gemini through a Google Cloud official relay at ${geminiRate()} of Google’s published list. Platforms can request separate customer keys. This page is the Gemini reseller angle; the channel catalogue is <a class="underline text-emerald-300" href="/gemini-api">/gemini-api</a>.`, "h1")}
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Request a Gemini quote →</a><a href="/gemini-api" class="btn-ghost">Gemini channels</a><a href="/resellers" class="btn-ghost">Reseller hub</a></div>
  ${affiliationNote("Google")}
  ${clusterNav("/gemini-api-reseller")}
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">Gemini channel</h2>
  <p class="mt-3 text-slate-400 max-w-3xl">Rates as a percentage of the <a class="underline text-emerald-300" href="${SOURCES.google}" rel="noopener" target="_blank">Gemini Developer API paid-tier list</a>. Checked ${CHECKED}. Prompt caching is supported on Pro models.</p>
  <div class="mt-6">${channelTable(v)}</div>
  <h3 class="mt-10 text-lg font-semibold text-white">Sample per-model prices</h3>
  <div class="mt-4">${modelTable(v, 6)}</div>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "Gemini API reseller questions")}
  <div class="mt-8 space-y-3">${faqBlock(faqs)}</div>
</section>
${ctaBlock()}`;
  return { html, faqs };
}

export function allGeoPages() {
  const reseller = openaiApiReseller();
  const wholesale = openaiApiWholesale();
  const credits = bulkApiCredits();
  const gemini = geminiApiReseller();
  return [
    {
      file: "openai-api-reseller.html",
      path: "/openai-api-reseller",
      title: `OpenAI API Reseller: GPT Channels for Platforms | ${BRAND}`,
      description: `Prepaid GPT channels for agencies and platforms that resell API access. Labelled Azure/OpenAI relay, key or pool rates. Independent supplier — not an OpenAI partner.`,
      keywords: "openai api reseller, gpt api reseller, openai api for platforms",
      html: reseller.html,
      faqs: reseller.faqs,
    },
    {
      file: "openai-api-wholesale.html",
      path: "/openai-api-wholesale",
      title: `OpenAI API Wholesale: Volume Prepaid GPT Capacity | ${BRAND}`,
      description: `Wholesale GPT API capacity quoted to monthly spend and peak TPM/RPM. Published channel percentages of OpenAI list. Prepaid by USDT or bank transfer.`,
      keywords: "openai api wholesale, wholesale gpt api, bulk openai api",
      html: wholesale.html,
      faqs: wholesale.faqs,
    },
    {
      file: "bulk-api-credits.html",
      path: "/bulk-api-credits",
      title: `Bulk API Credits: Prepaid GPT, Claude & Gemini Balance | ${BRAND}`,
      description: `Buy prepaid API credits in bulk. Usage deducts from a refundable balance. Small packs check out online; bulk top-ups use USDT or corporate bank transfer.`,
      keywords: "bulk api credits, prepaid api credits, buy openai api credits",
      html: credits.html,
      faqs: credits.faqs,
    },
    {
      file: "gemini-api-reseller.html",
      path: "/gemini-api-reseller",
      title: `Gemini API Reseller: Google Cloud Relay at ${geminiRate()} of List | ${BRAND}`,
      description: `Prepaid Gemini capacity for platforms and agencies via Google Cloud relay at ${geminiRate()} of list. Independent supplier — not a Google partner.`,
      keywords: "gemini api reseller, google gemini api wholesale, gemini api for platforms",
      html: gemini.html,
      faqs: gemini.faqs,
    },
  ];
}
