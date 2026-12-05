import {
  BRAND, PRICES_CHECKED, PRICE_SOURCE, DISCOUNT, GPT_MODELS, HOME_MODELS,
  OTHER_MODELS, TIERS, NTC, fmt,
} from "./data.mjs";

const pct = Math.round(DISCOUNT * 100);
const off = 100 - pct;

const priceCell = (list) => `
  <div class="flex flex-col items-end leading-tight">
    <span class="text-white font-medium">${fmt(list * DISCOUNT)}</span>
    <span class="text-xs text-slate-500 line-through">${fmt(list)}</span>
  </div>`;

function gptTable(models, { compact = false } = {}) {
  const rows = models.map((m) => `
    <tr class="border-t border-white/5 hover:bg-white/[0.02]">
      <td class="py-3.5 pl-4 pr-3">
        <div class="font-mono text-sm text-white">${m.id}</div>
        ${m.note ? `<div class="text-xs text-slate-500">${m.note}</div>` : ""}
      </td>
      <td class="px-3 py-3.5 text-right">${priceCell(m.input)}</td>
      ${compact ? "" : `<td class="px-3 py-3.5 text-right">${priceCell(m.cached)}</td>`}
      <td class="px-3 py-3.5 text-right">${priceCell(m.output)}</td>
      <td class="px-3 py-3.5 text-right"><span class="badge-green">−${off}%</span></td>
      ${compact ? "" : `<td class="px-3 py-3.5 pr-4 text-right"><span class="badge-blue">Official direct key</span></td>`}
    </tr>`).join("");
  return `
  <div class="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[640px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400">
        <tr>
          <th class="py-3 pl-4 pr-3 font-medium">Model</th>
          <th class="px-3 py-3 font-medium text-right">Input / 1M</th>
          ${compact ? "" : `<th class="px-3 py-3 font-medium text-right">Cached input / 1M</th>`}
          <th class="px-3 py-3 font-medium text-right">Output / 1M</th>
          <th class="px-3 py-3 font-medium text-right">vs official</th>
          ${compact ? "" : `<th class="px-3 py-3 pr-4 font-medium text-right">Supply type</th>`}
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
  <p class="mt-3 text-xs text-slate-500 leading-relaxed">
    Our price in white; OpenAI's official list price struck through. USD per 1M tokens, OpenAI Standard processing, short-context rates.
    <strong class="text-slate-300">Prices checked on ${PRICES_CHECKED}</strong> against <a class="underline hover:text-slate-300" href="${PRICE_SOURCE}" rel="nofollow noopener" target="_blank">OpenAI's official pricing page</a>.
    Discount = 1 − our price ÷ official list price. If OpenAI changes its list price, our price follows at ${pct}% of the new list price. Notice period: ${NTC("days")}.
  </p>`;
}

function otherTable() {
  const rows = OTHER_MODELS.map((m) => `
    <tr class="border-t border-white/5">
      <td class="py-3.5 pl-4 pr-3 text-white">${m.family}</td>
      <td class="px-3 py-3.5"><span class="badge-amber">${m.supply}</span></td>
      <td class="px-3 py-3.5 text-slate-300">Quote on request ${NTC("Claude/Gemini prices")}</td>
      <td class="px-3 py-3.5 pr-4 text-slate-400">${m.note}</td>
    </tr>`).join("");
  return `
  <div class="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[640px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400">
        <tr><th class="py-3 pl-4 pr-3 font-medium">Model family</th><th class="px-3 py-3 font-medium">Supply type</th><th class="px-3 py-3 font-medium">Price</th><th class="px-3 py-3 pr-4 font-medium">Notes</th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
  <p class="mt-3 text-xs text-slate-500">Claude and Gemini are <strong class="text-slate-300">not</strong> sold as official direct keys. They are supplied through relay or pool capacity, and the supply type is stated on every quote.</p>`;
}

const sectionHead = (eyebrow, title, sub = "") => `
  <div class="max-w-2xl">
    <div class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">${eyebrow}</div>
    <h2 class="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-white">${title}</h2>
    ${sub ? `<p class="mt-4 text-slate-400 leading-relaxed">${sub}</p>` : ""}
  </div>`;

// ---------- HOME ----------
export function home() {
  const homeModels = HOME_MODELS.map((id) => GPT_MODELS.find((m) => m.id === id));
  const supply = [
    {
      title: "Official direct key", badge: "badge-blue", tag: "GPT",
      body: "An OpenAI API key issued directly by OpenAI — not a shared account and not a pooled login. Requests go to OpenAI's API.",
      points: ["How the key is issued and billed: " + NTC("exact wording"), "Contracted TPM/RPM per model", "Same OpenAI endpoints and model IDs"],
      hl: true,
    },
    {
      title: "Relay", badge: "badge-amber", tag: "Claude · Gemini",
      body: "Requests pass through an intermediary gateway that forwards them to the model provider.",
      points: ["Supply type stated on the quote", "Capacity agreed per model", "Pricing per quote"],
    },
    {
      title: "Pool", badge: "badge-slate", tag: "Claude · Gemini",
      body: "Capacity drawn from a pool of accounts behind one gateway. Usually the cheapest option, with the most variability.",
      points: ["Labelled as pool on the quote", "Best for non-critical or batch work", "Pricing per quote"],
    },
  ].map((c) => `
    <div class="rounded-2xl border ${c.hl ? "border-emerald-400/40 bg-emerald-400/[0.04]" : "border-white/10 bg-white/[0.02]"} p-6">
      <div class="flex items-center justify-between gap-3">
        <h3 class="text-lg font-semibold text-white">${c.title}</h3>
        <span class="${c.badge}">${c.tag}</span>
      </div>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">${c.body}</p>
      <ul class="mt-5 space-y-2 text-sm text-slate-300">${c.points.map((p) => `<li class="flex gap-2"><span class="text-emerald-400">✓</span><span>${p}</span></li>`).join("")}</ul>
    </div>`).join("");

  const tiers = TIERS.map((t) => `
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col">
      <div class="flex items-baseline justify-between">
        <div class="text-3xl font-semibold text-white">${t.name}</div>
        <span class="text-xs text-slate-500">account tier</span>
      </div>
      <p class="mt-3 text-sm text-slate-400">${t.blurb}</p>
      <dl class="mt-5 space-y-3 text-sm flex-1">
        <div><dt class="text-slate-500 text-xs uppercase tracking-wider">Maps to</dt><dd class="text-slate-300">${NTC(t.confirm || "OpenAI usage tier mapping")}</dd></div>
        <div><dt class="text-slate-500 text-xs uppercase tracking-wider">Contracted TPM/RPM per model</dt><dd class="text-slate-300">${NTC("figures")}</dd></div>
        <div><dt class="text-slate-500 text-xs uppercase tracking-wider">Price</dt><dd class="text-slate-300">${pct}% of official list ${NTC("same on every tier?")}</dd></div>
        <div><dt class="text-slate-500 text-xs uppercase tracking-wider">Minimum top-up</dt><dd class="text-slate-300">${NTC()}</dd></div>
      </dl>
      <a href="/contact?tier=${t.name}" class="mt-6 btn-ghost text-sm justify-center">Quote ${t.name}</a>
    </div>`).join("");

  const pay = [
    { t: "USDT", d: "Top up your prepaid balance in USDT.", rows: [["Networks", NTC("e.g. TRC20 / ERC20 / BEP20")], ["Minimum top-up", NTC()], ["Credited", "After network confirmations " + NTC("timing")]] },
    { t: "Corporate bank transfer", d: "Company-to-company transfer (对公转账) against our quote.", rows: [["Receiving entity", NTC("company name & bank")], ["Currency", NTC()], ["Invoice", NTC("issued on request?")]] },
    { t: "Prepaid balance", d: "Usage is deducted from your balance per request at your contracted rates.", rows: [["Statements", "Usage statement per key / per model"], ["Low-balance alert", NTC()], ["Unused balance", "See <a class='underline' href='/refund'>Refund &amp; Balance Policy</a>"]] },
  ].map((c) => `
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <h3 class="text-lg font-semibold text-white">${c.t}</h3>
      <p class="mt-2 text-sm text-slate-400">${c.d}</p>
      <dl class="mt-5 divide-y divide-white/5 text-sm">${c.rows.map(([k, v]) => `<div class="flex justify-between gap-4 py-2.5"><dt class="text-slate-500">${k}</dt><dd class="text-right text-slate-300">${v}</dd></div>`).join("")}</dl>
    </div>`).join("");

  const steps = [
    ["Request a quote", "Tell us the models, supply type, monthly volume and peak TPM/RPM you need."],
    ["Agree terms", "We confirm price, tier, contracted TPM/RPM per model and the minimum top-up in writing."],
    ["Prepay", "Top up by USDT or corporate bank transfer. Limited test credit is available for qualified buyers."],
    ["Receive keys", "Keys are delivered with the base URL and model list. Usage is deducted from your balance."],
  ].map(([t, d], i) => `
    <li class="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div class="font-mono text-sm text-emerald-400">0${i + 1}</div>
      <h3 class="mt-2 font-semibold text-white">${t}</h3>
      <p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p>
    </li>`).join("");

  const faqs = [
    ["What does “official direct key” mean?", `It means an OpenAI API key issued by OpenAI itself, rather than access through a shared account or an account pool. How the key is issued and billed is stated in your quote. ${NTC("exact wording")}`],
    ["Why is GPT ${pct}% of the official price?".replace("${pct}", pct), `${NTC("Nik to supply an honest explanation of the sourcing")} We will not publish a reason we cannot stand behind.`],
    ["Are you an OpenAI partner or reseller?", `No. ${BRAND} is independent and is not affiliated with, endorsed by, or authorized by OpenAI, Anthropic, Google or Microsoft.`],
    ["Is there a TPM or RPM limit?", "Every key has limits. We agree a contracted TPM/RPM per model in your quote, based on your tier and needs, and state it in writing. OpenAI's own limits for the key's tier also apply."],
    ["Which regions can you serve?", `${NTC("region availability")} Tell us where your requests originate and we will confirm before you pay.`],
    ["Are Claude and Gemini also official keys?", "No. Claude and Gemini are supplied via relay or pool capacity. Each quote names the supply type for every model."],
    ["How do payment and billing work?", "You prepay by USDT or corporate bank transfer. Usage is deducted from your balance at your contracted per-model rates, and you receive usage statements."],
    ["Can I test before committing?", `Yes — limited test credit is available for qualified business buyers. Amount and conditions: ${NTC()}`],
    ["Do you work with resellers?", `Yes. Resellers can request separate keys per end customer with per-key spend caps. Terms: ${NTC("reseller terms")}`],
    ["Are top-ups refundable?", "See our Refund & Balance Policy. The policy text is still a placeholder and will be confirmed before launch."],
  ].map(([q, a]) => `
    <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
    </details>`).join("");

  return `
<section class="relative overflow-hidden">
  <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.18),transparent_60%)]"></div>
  <div class="relative mx-auto max-w-6xl px-5 pt-20 pb-16 md:pt-28 grid gap-12 lg:grid-cols-[1.15fr_1fr] items-center">
    <div>
      <span class="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
        <span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>Official direct key · not an account pool
      </span>
      <h1 class="mt-6 text-4xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05]">
        GPT official direct keys at <span class="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">${pct}% of list price.</span>
      </h1>
      <p class="mt-6 text-lg text-slate-400 leading-relaxed max-w-xl">
        OpenAI API keys at account tiers T3–T6, with contracted TPM/RPM per model. Prepaid by USDT or corporate bank transfer. Claude and Gemini also available, with supply type labelled per model.
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="/contact" class="btn-primary">Get a quote →</a>
        <a href="/pricing" class="btn-ghost">See pricing &amp; tiers</a>
      </div>
      <p class="mt-5 text-xs text-slate-500">Independent supplier. Not affiliated with or authorized by OpenAI. Limited test credit for qualified business buyers.</p>
    </div>
    <div class="rounded-2xl border border-white/10 bg-[#0b1120] shadow-2xl shadow-emerald-500/5 overflow-hidden">
      <div class="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
        <span class="h-2.5 w-2.5 rounded-full bg-white/15"></span><span class="h-2.5 w-2.5 rounded-full bg-white/15"></span><span class="h-2.5 w-2.5 rounded-full bg-white/15"></span>
        <span class="ml-3 text-xs text-slate-500 font-mono">price check · ${PRICES_CHECKED}</span>
      </div>
      <div class="p-5 font-mono text-sm space-y-3">
        ${homeModels.map((m) => `
        <div class="flex items-center justify-between gap-3 rounded-lg bg-white/[0.03] px-3 py-2.5">
          <span class="text-slate-200">${m.id}</span>
          <span class="flex items-center gap-3"><span class="text-slate-500 line-through text-xs">${fmt(m.input)}</span><span class="text-emerald-300">${fmt(m.input * DISCOUNT)}</span><span class="badge-green">−${off}%</span></span>
        </div>`).join("")}
        <div class="pt-1 text-xs text-slate-500">input · USD per 1M tokens · official list struck through</div>
      </div>
    </div>
  </div>
  <div class="relative mx-auto max-w-6xl px-5 pb-6">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-white/10 bg-white/10 text-center">
      ${[["${pct}% of list", "GPT price"], ["T3 – T6", "Account tiers"], ["USDT · Bank wire", "Prepaid balance"], ["Per model", "Contracted TPM/RPM"]].map(([a, b]) => `<div class="bg-[#0a0f1a] px-4 py-5"><div class="text-white font-semibold">${a.replace("${pct}", pct)}</div><div class="text-xs text-slate-500 mt-1">${b}</div></div>`).join("")}
    </div>
  </div>
</section>

<section id="supply" class="mx-auto max-w-6xl px-5 pt-20">
  ${sectionHead("Supply types", "Know exactly what you are buying", "Three kinds of API supply are sold on the market. We label every model with its supply type so you can match it to your risk and budget.")}
  <div class="mt-10 grid gap-5 md:grid-cols-3">${supply}</div>
</section>

<section id="prices" class="mx-auto max-w-6xl px-5 pt-24">
  <div class="flex flex-wrap items-end justify-between gap-6">
    ${sectionHead("GPT pricing", `${pct}% of OpenAI's official list price`, "Popular models below. The full list, with cached-input rates, is on the pricing page.")}
    <a href="/pricing" class="btn-ghost text-sm">Full price list →</a>
  </div>
  <div class="mt-8">${gptTable(homeModels, { compact: true })}</div>
  <div class="mt-10">
    <h3 class="text-lg font-semibold text-white">Claude &amp; Gemini</h3>
    <div class="mt-4">${otherTable()}</div>
  </div>
</section>

<section id="tiers" class="mx-auto max-w-6xl px-5 pt-24">
  ${sectionHead("Account tiers", "T3 – T6 account tiers", `Choose the tier that matches your throughput. Contracted TPM/RPM per model is confirmed in writing with every quote. ${NTC("T3–T6 definitions and T6 mapping")}`)}
  <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${tiers}</div>
</section>

<section id="payment" class="mx-auto max-w-6xl px-5 pt-24">
  ${sectionHead("Payment", "USDT or corporate bank transfer", "Prepaid only. No cards, no subscriptions. Your balance is deducted by usage.")}
  <div class="mt-10 grid gap-5 md:grid-cols-3">${pay}</div>
</section>

<section id="how" class="mx-auto max-w-6xl px-5 pt-24">
  ${sectionHead("How it works", "From quote to keys in four steps")}
  <ol class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${steps}</ol>
</section>

<section id="resellers" class="mx-auto max-w-6xl px-5 pt-24">
  <div class="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-8 md:p-10 grid gap-8 md:grid-cols-2 items-center">
    <div>
      <div class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">For B2B buyers &amp; resellers</div>
      <h2 class="mt-3 text-2xl md:text-3xl font-semibold text-white">Built for teams that buy API capacity in volume</h2>
      <p class="mt-4 text-slate-400">Separate keys per project or end customer, per-key spend caps, and usage statements by key and model. ${NTC("reseller terms")}</p>
    </div>
    <ul class="space-y-3 text-sm text-slate-300">
      <li class="flex gap-2"><span class="text-emerald-400">✓</span>Written quote with per-model rates and contracted TPM/RPM</li>
      <li class="flex gap-2"><span class="text-emerald-400">✓</span>Prepaid balance — no surprise invoices</li>
      <li class="flex gap-2"><span class="text-emerald-400">✓</span>Supply type stated for every model</li>
      <li class="flex gap-2"><span class="text-emerald-400">✓</span>Limited test credit for qualified buyers</li>
    </ul>
  </div>
</section>

<section id="faq" class="mx-auto max-w-3xl px-5 pt-24">
  ${sectionHead("FAQ", "Questions buyers ask")}
  <div class="mt-8 space-y-3">${faqs}</div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-24">
  <div class="rounded-3xl border border-emerald-400/30 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.2),transparent_60%)] p-10 md:p-14 text-center">
    <h2 class="text-3xl md:text-4xl font-semibold text-white">Get a written quote</h2>
    <p class="mt-4 text-slate-400 max-w-xl mx-auto">Tell us your models, volume and peak TPM/RPM. We reply with rates, tier, contracted capacity and the minimum top-up. ${NTC("reply time")}</p>
    <a href="/contact" class="btn-primary mt-8">Request a quote →</a>
  </div>
</section>`;
}

// ---------- PRICING ----------
export function pricing() {
  return `
<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Pricing", `GPT at ${pct}% of official list price`, "Prepaid, deducted by usage. GPT models are supplied as official direct keys. Claude and Gemini are supplied via relay or pool and quoted on request.")}
  <div class="mt-10">${gptTable(GPT_MODELS)}</div>
  <p class="mt-4 text-sm text-slate-400">Long-context, batch, priority, audio, image and tool pricing: quote on request. Model you need is not listed? <a class="underline" href="/contact">Ask us</a>.</p>
</section>
<section class="mx-auto max-w-6xl px-5 pt-16">
  <h2 class="text-2xl font-semibold text-white">Claude &amp; Gemini</h2>
  <div class="mt-6">${otherTable()}</div>
</section>
<section class="mx-auto max-w-6xl px-5 pt-16 grid gap-5 md:grid-cols-3">
  ${[
    ["Account tiers T3–T6", `Price and contracted TPM/RPM per model depend on tier. ${NTC("tier pricing")}`, "/#tiers", "See tiers"],
    ["Payment", "USDT or corporate bank transfer into a prepaid balance.", "/#payment", "Payment details"],
    ["Test credit", `Limited test credit for qualified business buyers. ${NTC("amount")}`, "/contact", "Ask for test credit"],
  ].map(([t, d, h, c]) => `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">${t}</h3><p class="mt-2 text-sm text-slate-400">${d}</p><a class="mt-4 inline-block text-sm text-emerald-300 hover:text-emerald-200" href="${h}">${c} →</a></div>`).join("")}
</section>`;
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
    ${sectionHead("Get a quote", "Tell us what you need", "We reply with a written quote: per-model rates, supply type, account tier, contracted TPM/RPM per model, and the minimum top-up.")}
    <div class="mt-8 space-y-4 text-sm">
      <div class="rounded-xl border border-white/10 bg-white/[0.02] p-4"><div class="text-slate-500 text-xs uppercase tracking-wider">Email</div><div class="mt-1 text-slate-300">${NTC("sales email")}</div></div>
      <div class="rounded-xl border border-white/10 bg-white/[0.02] p-4"><div class="text-slate-500 text-xs uppercase tracking-wider">Telegram</div><div class="mt-1 text-slate-300">${NTC("Telegram handle")}</div></div>
      <div class="rounded-xl border border-white/10 bg-white/[0.02] p-4"><div class="text-slate-500 text-xs uppercase tracking-wider">WhatsApp</div><div class="mt-1 text-slate-300">${NTC("WhatsApp number")}</div></div>
    </div>
  </div>
  <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
    <div class="mb-6 rounded-lg border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
      <strong>Preview only — this form is not wired up yet.</strong> Nothing you enter is sent or stored. Submitting shows a summary you could copy.
    </div>
    <form id="quote" class="grid gap-5 sm:grid-cols-2" novalidate>
      ${field("Company", "company", "text", "Company name", true)}
      ${field("Work email", "email", "email", "you@company.com", true)}
      ${field("Telegram / WhatsApp", "im", "text", "@handle or +country number")}
      ${select("Region (where requests originate)", "region", ["Asia-Pacific", "Europe", "North America", "Middle East", "Latin America", "Africa", "Other"])}
      <div class="sm:col-span-2">${checks("Models", "models", ["GPT", "Claude", "Gemini", "Other"])}</div>
      <div class="sm:col-span-2">${checks("Supply type", "supply", ["Official direct key (GPT)", "Relay", "Pool", "Not sure"])}</div>
      ${select("Monthly volume (USD at official list price)", "volume", ["< $1,000", "$1,000 – $5,000", "$5,000 – $20,000", "$20,000 – $100,000", "> $100,000"], true)}
      ${select("Account tier", "tier", ["T3", "T4", "T5", "T6", "Not sure"])}
      ${field("Peak TPM", "tpm", "text", "e.g. 2,000,000")}
      ${field("Peak RPM", "rpm", "text", "e.g. 5,000")}
      ${select("Payment method", "payment", ["USDT", "Corporate bank transfer"], true)}
      ${select("Buyer type", "buyer", ["End user (company)", "Reseller / platform"])}
      <label class="block sm:col-span-2"><span class="text-sm text-slate-300">Model IDs and notes</span>
        <textarea name="notes" rows="4" class="input mt-1.5" placeholder="e.g. gpt-6.2-sol 80%, gpt-6-luna 20%; need test credit first"></textarea></label>
      <label class="sm:col-span-2 flex gap-3 text-sm text-slate-400"><input type="checkbox" name="ack" required class="mt-1 accent-emerald-400">
        <span>I understand ${BRAND} is an independent supplier, not affiliated with or authorized by OpenAI, Anthropic, Google or Microsoft.</span></label>
      <div class="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button type="submit" class="btn-primary">Request quote (preview)</button>
        <span class="text-xs text-slate-500">Not sent — form not wired up yet.</span>
      </div>
    </form>
    <div id="quote-out" class="hidden mt-6 rounded-lg border border-white/10 bg-black/30 p-4">
      <div class="text-sm text-amber-200">Preview: nothing was sent. This is the summary the live form would send:</div>
      <pre class="mt-3 whitespace-pre-wrap text-xs text-slate-300 font-mono"></pre>
    </div>
  </div>
</section>
<script>
(() => {
  const f = document.getElementById("quote"), out = document.getElementById("quote-out");
  const p = new URLSearchParams(location.search).get("tier");
  if (p && f.tier) f.tier.value = p;
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const d = new FormData(f), lines = [];
    for (const k of new Set(d.keys())) lines.push(k + ": " + d.getAll(k).join(", "));
    out.querySelector("pre").textContent = lines.join("\\n");
    out.classList.remove("hidden");
    out.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
})();
</script>`;
}

// ---------- LEGAL PLACEHOLDERS ----------
export function legal(kind) {
  const docs = {
    terms: ["Terms of Service", [
      ["Who we are", `${BRAND} (placeholder name) is operated by ${NTC("legal entity, registration number, address")}.`],
      ["Independence", `${BRAND} is an independent supplier. We are not affiliated with, endorsed by, or authorized by OpenAI, Anthropic, Google or Microsoft. Your purchase gives you no rights from those companies.`],
      ["Service", "Prepaid API access. GPT is supplied as official direct keys; Claude and Gemini via relay or pool, as stated per model on your quote."],
      ["Capacity", "Each key has a contracted TPM/RPM per model, stated in your quote. Upstream provider limits also apply."],
      ["Acceptable use & regions", `You must follow the usage policies of the model providers and applicable law. Region availability: ${NTC("supported regions / restricted regions")}`],
      ["Suspension", NTC("what happens if an upstream key is suspended or revoked")],
      ["Liability", NTC("limitation of liability — to be drafted by counsel")],
    ]],
    privacy: ["Privacy Policy", [
      ["What we collect", "Contact and company details you give us, payment references, and per-request usage metadata (model, token counts, timestamps, key ID) needed for billing."],
      ["Prompts and outputs", NTC("state whether prompts/outputs are logged or stored, and for how long")],
      ["Sharing", "Requests are forwarded to the model provider that serves them. We do not sell personal data."],
      ["Retention", NTC("retention periods")],
      ["Contact", NTC("privacy contact email")],
    ]],
    refund: ["Refund & Balance Policy", [
      ["Prepaid balance", "Top-ups by USDT or corporate bank transfer are credited to a prepaid balance. Usage is deducted per request at your contracted rates."],
      ["Minimum top-up", NTC()],
      ["Balance expiry", NTC()],
      ["Refunds of unused balance", NTC("refund rule, fees, and timing")],
      ["Service failure", NTC("credit or refund if contracted capacity is not delivered")],
      ["Test credit", `Limited test credit is non-transferable and has no cash value. ${NTC("amount and conditions")}`],
    ]],
  };
  const [title, items] = docs[kind];
  return `
<section class="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
  <div class="rounded-lg border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
    <strong>Placeholder document.</strong> This page outlines topics only and is not a legal agreement. Final text to be drafted and reviewed by counsel before launch. ${NTC()}
  </div>
  <h1 class="mt-8 text-4xl font-semibold tracking-tight text-white">${title}</h1>
  <p class="mt-2 text-sm text-slate-500">Last updated: ${NTC("date")}</p>
  <div class="mt-10 space-y-8">
    ${items.map(([h, t], i) => `<div><h2 class="text-lg font-semibold text-white">${i + 1}. ${h}</h2><p class="mt-2 text-slate-400 leading-relaxed">${t}</p></div>`).join("")}
  </div>
</section>`;
}

export function notFound() {
  return `<section class="mx-auto max-w-xl px-5 py-32 text-center"><h1 class="text-5xl font-semibold text-white">404</h1><p class="mt-4 text-slate-400">Page not found.</p><a href="/" class="btn-primary mt-8">Back home</a></section>`;
}
