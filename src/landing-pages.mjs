import { BRAND, CHECKED, SOURCES, VENDORS, CN_MODELS, pctOf, fmt, channelById } from "./data.mjs";
import { sectionHead, ctaBlock, channelTable, modelTable, badge } from "./pages.mjs";
import { selfServeCheckoutBlock } from "./checkout.mjs";

const vendor = (id) => VENDORS.find((v) => v.id === id);
const ch = (v, id) => channelById(v, id);

const faqBlock = (items) => items.map(([q, a]) => `
  <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
    <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
  </details>`).join("");

const secondaryCta = (href, label) =>
  `<div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Get a quote →</a><a href="${href}" class="btn-ghost">${label}</a></div>`;

const linkCard = (href, eyebrow, title, blurb) =>
  `<a href="${href}" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">${eyebrow}</div><h3 class="mt-2 font-semibold text-white">${title}</h3><p class="mt-2 text-sm text-slate-400">${blurb}</p></a>`;

const relatedSection = (cards) => `
<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Related", "Other channel pages")}
  <div class="mt-8 grid gap-5 md:grid-cols-3">${cards.join("")}</div>
</section>`;

/* ------------------------------------------------------------------ */
/* 1. /openai-api-proxy                                                */
/* ------------------------------------------------------------------ */
export function openaiApiProxy() {
  const v = vendor("gpt");
  const relayLow = pctOf(ch(v, "az").pct);
  const relayHigh = pctOf(ch(v, "oai").pct);
  const sampleGpt = v.models.find((m) => m.id === "gpt-6.2-sol") || v.models[0];
  const cheapestCn = pctOf(Math.min(...CN_MODELS.filter((m) => m.vendor === "DeepSeek").map((m) => m.pct)));

  const faqs = [
    ["What is TokenDesk’s OpenAI API proxy?", `${BRAND} is an independent prepaid API supplier. The OpenAI API proxy is a labelled relay or pool: you call our gateway with an OpenAI-shaped request, and we forward official-relay traffic to Azure OpenAI or OpenAI. We are not affiliated with OpenAI or Microsoft.`],
    ["Is an OpenAI API proxy the same as an OpenAI API key?", `No. An <strong>official key</strong> is issued on the platform; a <strong>relay</strong> forwards through our gateway; a <strong>pool</strong> shares capacity. Every GPT row is labelled.`],
    ["Are you affiliated with OpenAI or Microsoft?", `No. We are independent, not affiliated with or authorized by OpenAI or Microsoft; buying grants no resale rights.`],
    ["Which GPT channel is cheapest?", `The pool is lowest at ${pctOf(ch(v, "oai-pool").pct)} but the most variable supply type. Relays run ${relayLow}–${relayHigh}, keys ${pctOf(ch(v, "az-key").pct)}–${pctOf(ch(v, "oai-key").pct)}; match channel to risk, not price.`],
    ["Do I have to change my code?", `Usually only the base URL and key; channels speak OpenAI Chat Completions. Examples: <a class="underline text-emerald-300" href="/docs/openai-compatible">OpenAI-compatible setup</a>.`],
    ["What TPM and RPM will I get?", `Contracted per model in your quote. No unlimited-capacity claims; upstream limits and throttling still apply. See the <a class="underline text-emerald-300" href="/blog/openai-api-rate-limits-usage-tiers">rate-limit guide</a>.`],
    ["Does TokenDesk accept USDT for proxy access?", `Yes. Bulk prepaid balances support USDT or corporate bank transfer. Supported USDT networks are confirmed on the written quote — this site does not publish a fixed chain list. See <a class="underline text-emerald-300" href="/pay-with-usdt">/pay-with-usdt</a>.`],
    ["Can I test the proxy before committing?", `Yes — limited test credit for qualified business buyers. Ask on the <a class="underline text-emerald-300" href="/contact#test-credit">quote form</a>, then run <a class="underline text-emerald-300" href="/verify">verification</a>. Small $20 packs also check out online.`],
    ["Where can I buy GPT capacity to resell or in bulk?", `Reseller keys: <a class="underline text-emerald-300" href="/resellers">/resellers</a> and <a class="underline text-emerald-300" href="/openai-api-reseller">/openai-api-reseller</a>. Volume GPT purchasing: <a class="underline text-emerald-300" href="/openai-api-wholesale">/openai-api-wholesale</a>. Prepaid credits: <a class="underline text-emerald-300" href="/bulk-api-credits">/bulk-api-credits</a>.`],
  ];

  const comparisonRows = [
    ["Key you hold", "Our gateway key", "Platform-issued key", "Our gateway key"],
    ["GPT rate", `${relayLow} – ${relayHigh} of list`, `${pctOf(ch(v, "az-key").pct)} Azure · ${pctOf(ch(v, "oai-key").pct)} OpenAI`, `${pctOf(ch(v, "oai-pool").pct)} of list`],
    ["Variance", "Low to moderate; upstream limits apply", "Closest to the platform itself", "Higher; lowest headline price"],
    ["Best for", "Production on one prepaid invoice", "Teams that want the platform key", "Cost-sensitive or batch traffic"],
  ].map(([a, b, c, d]) => `<tr class="border-t border-white/5 align-top"><td class="py-3 pl-4 pr-3 text-white font-medium">${a}</td><td class="px-3 py-3 text-slate-400">${b}</td><td class="px-3 py-3 text-slate-400">${c}</td><td class="px-3 py-3 pr-4 text-slate-400">${d}</td></tr>`).join("");

  const steps = [
    ["01", "Send", "Call the base URL from your welcome message with our key."],
    ["02", "Route", "We forward each request to the endpoint named in your quote."],
    ["03", "Bill", "Tokens deduct from your balance at the contracted rate."],
  ].map(([n, t, d]) => `<li class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><div class="font-mono text-sm text-emerald-400">${n}</div><h3 class="mt-2 font-semibold text-white">${t}</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></li>`).join("");

  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("OpenAI API proxy", "An OpenAI API proxy for B2B teams", `${BRAND} is an independent prepaid API supplier for businesses and resellers that need GPT access through a labelled gateway. A relay accepts OpenAI-shaped requests at our base URL and forwards them to Azure OpenAI or OpenAI. You pay a fixed percentage of OpenAI's official list: Azure relay ${relayLow}, Azure key ${pctOf(ch(v, "az-key").pct)}, OpenAI relay ${pctOf(ch(v, "oai").pct)}, OpenAI key ${pctOf(ch(v, "oai-key").pct)}, pool ${pctOf(ch(v, "oai-pool").pct)}. Small packs check out online; bulk balances use USDT or corporate bank transfer.`, "h1")}
  ${secondaryCta("/pricing#gpt", "GPT rates and model prices")}
  <p class="mt-5 text-xs text-slate-500">Independent supplier — not affiliated with OpenAI or Microsoft.</p>
  <nav class="mt-6 flex flex-wrap gap-2 text-sm" aria-label="Buying cluster"><a class="chip" href="/resellers">Reseller hub</a><a class="chip" href="/openai-api-reseller">OpenAI API reseller</a><a class="chip" href="/openai-api-wholesale">OpenAI API wholesale</a><a class="chip" href="/bulk-api-credits">Bulk API credits</a><a class="chip" href="/pay-with-usdt">Pay with USDT</a></nav>
</section>
${selfServeCheckoutBlock()}

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Definition", "What an OpenAI API proxy is — and what it is not", "A proxy changes where requests go, not what they look like.")}
  <div class="mt-10 grid gap-5 md:grid-cols-3">
    ${[
      ["Gateway", "Swap the base URL and key; keep the request shape."],
      ["Prepaid billing", "Usage meters from your balance at a contracted % of list."],
      ["Labelled supply", "Relay, key or pool — never a vague partnership claim."],
    ].map(([t, d]) => `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">${t}</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></div>`).join("")}
  </div>
  <div class="prose-td mt-8 max-w-3xl">
    <p>The official OpenAI SDKs work with a custom <code>base_url</code>, so a proxy is usually a config change — useful for consolidated billing, USDT or bank-transfer settlement, and per-key usage tracking.</p>
    <p>A proxy is not a workaround for OpenAI policy or regional rules, and is not a pool: a relay forwards each request to the official endpoint, while a pool shares capacity. Compare <a href="/compare/supply-types">official key vs relay vs pool</a> and read <a href="/blog/official-api-key-vs-relay-vs-pool">the supply-type guide</a>.</p>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">GPT channels and sample prices</h2>
  <p class="mt-3 text-slate-400 max-w-2xl leading-relaxed">Percentages of <a class="underline text-emerald-300" href="${SOURCES.openai}" target="_blank" rel="nofollow noopener">OpenAI's published list</a>, checked ${CHECKED}. If you are looking for a cheap OpenAI API route, start with the relay rows; each percentage is a separate upstream product, not a sitewide discount. Example: <span class="font-mono text-slate-300">${sampleGpt.id}</span> lists at ${fmt(sampleGpt.in)} in / ${fmt(sampleGpt.out)} out per 1M and is ${fmt(sampleGpt.in * ch(v, "az").pct)} / ${fmt(sampleGpt.out * ch(v, "az").pct)} on the Azure relay.</p>
  <div class="mt-6">${channelTable(v)}</div>
  <h3 class="mt-10 text-lg font-semibold text-white">Sample per-model prices</h3>
  <div class="mt-4">${modelTable(v, 6)}</div>
  <p class="mt-4 text-sm text-slate-500">Six samples; full GPT list: <a class="underline text-emerald-300" href="/pricing#gpt">/pricing#gpt</a> · <a class="underline text-emerald-300" href="/gpt-api">/gpt-api</a>.</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("How it works", "Three steps from key to first response")}
  <ol class="mt-10 grid gap-5 md:grid-cols-3">${steps}</ol>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Comparison", "Proxy vs official key vs pool")}
  <div class="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[720px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Question</th><th class="px-3 py-3 font-medium">Official relay (proxy)</th><th class="px-3 py-3 font-medium">Official key</th><th class="px-3 py-3 pr-4 font-medium">Pool</th>
      </tr></thead>
      <tbody>${comparisonRows}</tbody>
    </table>
  </div>
  <p class="mt-4 text-sm text-slate-500">No supply type grants resale rights from OpenAI or Microsoft.</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Limits", "Honest limits of a GPT proxy", "A relay is infrastructure, not magic.")}
  <ul class="mt-6 list-disc pl-6 space-y-3 text-slate-400 text-sm max-w-3xl leading-relaxed">
    <li><strong class="text-slate-200">Contracted TPM/RPM.</strong> Per model, in writing — no unlimited-capacity claims, and upstream limits still apply.</li>
    <li><strong class="text-slate-200">Upstream outages.</strong> OpenAI and Azure control availability and model versions. If a channel degrades we offer an alternative where one exists, otherwise unused balance is refundable.</li>
    <li><strong class="text-slate-200">Data handling.</strong> Prompts are forwarded upstream under its data policies; we meter usage for billing.</li>
  </ul>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Verification", "Prove the proxy before you scale")}
  <p class="mt-6 text-slate-400 max-w-3xl leading-relaxed">Replay 50–200 real requests, compare returned model and token counts with an official baseline, then ramp to peak TPM/RPM. Checklist: <a class="underline text-emerald-300" href="/verify">/verify</a> · setup: <a class="underline text-emerald-300" href="/docs/openai-compatible">/docs/openai-compatible</a> · test credit: <a class="underline text-emerald-300" href="/contact#test-credit">/contact#test-credit</a>.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "OpenAI proxy questions")}
  <div class="mt-8 space-y-3">${faqBlock(faqs)}</div>
</section>

${relatedSection([
    linkCard("/claude-bedrock-relay", "Claude", "Claude Bedrock relay", `Bedrock Claude relays from ${pctOf(ch(vendor("claude"), "bra").pct)} of list.`),
    linkCard("/deepseek-v4-api", "Chinese models", "DeepSeek V4 API", `DeepSeek V4 Pro, Flash and V4.1 Flash from ${cheapestCn} of list.`),
    linkCard("/gpt-api", "Family", "GPT API channels", "All GPT channels and sample model prices."),
  ])}

${ctaBlock()}`;

  return { html, faqs };
}

/* ------------------------------------------------------------------ */
/* 2. /claude-bedrock-relay                                            */
/* ------------------------------------------------------------------ */
export function claudeBedrockRelay() {
  const v = vendor("claude");
  const a = pctOf(ch(v, "bra").pct);
  const b = pctOf(ch(v, "brb").pct);
  const ent = pctOf(ch(v, "an-ent").pct);
  const ccmax = pctOf(ch(v, "an-ccmax").pct);
  const sampleClaude = v.models.find((m) => m.id === "Claude Opus 5") || v.models[0];

  const faqs = [
    ["Is an AWS Bedrock relay the same as my own AWS Bedrock account?", `No. We operate the relay; you do not get AWS-native controls such as your own IAM roles, VPC endpoints or Bedrock metrics.`],
    ["What is the difference between Bedrock channel A and channel B?", `A is ${a} and excludes Fable 5 and 5.1; B is ${b} and covers the full line-up. If you do not need Fable, A is cheaper.`],
    ["Does prompt caching work through the relay?", `Where supported upstream: cache writes cost 1.25×–2× input and hits a lower rate; our percentage applies to whichever rate incurs.`],
    ["Which AWS region will my traffic use?", `Confirmed in your written quote; availability, latency and residency depend on it. State any requirement before you pay.`],
    ["Can I use Claude Code or Cursor with a Bedrock relay?", `Yes, when the tool accepts a custom endpoint. Set the base URL and key from your welcome message; see the Claude Code and Cursor guides.`],
    ["Are you an Anthropic or AWS partner?", `No. We are independent, not affiliated with or authorized by Anthropic or AWS; buying grants no resale rights.`],
  ];

  const rows = [
    ["Coverage", "Except Fable 5 / 5.1", "All Claude models", "Enterprise subscription; coding", "Coding; distillation discounts by quote"],
    ["You pay", `${a} of list`, `${b} of list`, `${ent} of list`, `${ccmax} of list`],
    ["Fable 5 / 5.1", "Not available", "Available; limited", "Not listed", "Not listed"],
    ["Choose when", "Cheapest listed Bedrock relay", "Need Fable or widest coverage", "Enterprise-subscription path", "Lowest listed Claude rate"],
  ].map(([topic, ca, cb, ce, cc]) => `<tr class="border-t border-white/5 align-top"><td class="py-3 pl-4 pr-3 text-white font-medium">${topic}</td><td class="px-3 py-3 text-slate-400">${ca}</td><td class="px-3 py-3 text-slate-400">${cb}</td><td class="px-3 py-3 text-slate-400">${ce}</td><td class="px-3 py-3 pr-4 text-slate-400">${cc}</td></tr>`).join("");

  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("Claude on AWS Bedrock", "Claude Bedrock relay for B2B teams", `An AWS Bedrock Claude relay is an Official relay: we forward your requests to Claude models served on AWS Bedrock. Rates are a fixed percentage of Anthropic's published list — Bedrock channel A ${a}, channel B ${b}, enterprise-subscription relay ${ent}, ccmax relay ${ccmax}. ${BRAND} is independent of Anthropic and AWS.`, "h1")}
  ${secondaryCta("/pricing#claude", "Full Claude pricing")}
  <p class="mt-5 text-xs text-slate-500">Independent supplier — not affiliated with or authorized by Anthropic or AWS.</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Definition", "What an AWS Bedrock Claude relay is", "Bedrock is AWS's managed model service; a relay is the endpoint we operate in front of it.")}
  <div class="mt-10 grid gap-5 md:grid-cols-3">
    ${[
      ["One endpoint", "Your client calls our base URL; we forward each request."],
      ["Official relay", "Labelled as a relay, never as an Anthropic partnership."],
      ["Percentage billing", "Prepay by USDT or bank transfer; usage deducts at the contracted percentage."],
    ].map(([t, d]) => `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">${t}</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></div>`).join("")}
  </div>
  <div class="prose-td mt-8 max-w-3xl">
    <p>You do not need your own AWS account, IAM permissions or model-access approval. The trade-off is visibility: no AWS-native controls such as your own VPC endpoints or CloudWatch telemetry.</p>
    <p>A relay is not a pool — every request goes to Claude on Bedrock, not shared subscription capacity. Taxonomy: <a href="/compare/supply-types">official key vs relay vs pool</a> and <a href="/blog/official-api-key-vs-relay-vs-pool">the supply-type guide</a>.</p>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">Claude channels</h2>
  <p class="mt-3 text-slate-400 max-w-2xl leading-relaxed">Percentages of <a class="underline text-emerald-300" href="${SOURCES.anthropic}" target="_blank" rel="nofollow noopener">Anthropic's published rates</a>, checked ${CHECKED}. The two Bedrock channels differ in coverage, hence different percentages.</p>
  <div class="mt-6">${channelTable(v)}</div>
  <h3 class="mt-10 text-lg font-semibold text-white">Sample per-model prices</h3>
  <div class="mt-4">${modelTable(v, 6)}</div>
  <p class="mt-4 text-sm text-slate-500">Claude Opus 5 lists at ${fmt(sampleClaude.in)} in / ${fmt(sampleClaude.out)} out per 1M — ${fmt(sampleClaude.in * ch(v, "bra").pct)} / ${fmt(sampleClaude.out * ch(v, "bra").pct)} on channel A. Full tables: <a class="underline text-emerald-300" href="/pricing#claude">/pricing#claude</a> · <a class="underline text-emerald-300" href="/claude-api">/claude-api</a>.</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Channels compared", "Bedrock A vs Bedrock B vs the Anthropic relays")}
  <div class="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[900px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Topic</th><th class="px-3 py-3 font-medium">Bedrock A</th><th class="px-3 py-3 font-medium">Bedrock B</th><th class="px-3 py-3 font-medium">Enterprise-subscription relay</th><th class="px-3 py-3 pr-4 font-medium">ccmax relay</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Caching and regions", "Prompt caching and regional bases")}
  <div class="mt-8 grid gap-5 md:grid-cols-2">
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">Prompt caching</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">Cache writes cost 1.25×–2× the input rate depending on duration; hits cost a lower official rate. Our percentage applies to whichever rate a request incurs. Caching must be enabled and supported upstream — confirm for your model.</p></div>
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">Regional base</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">Availability, latency and data residency depend on the AWS region behind the channel. We confirm it in writing; do not assume one from this page. Model ids can differ from Anthropic's direct ids — use the ids in your welcome message.</p></div>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Coding agents", "Claude Code, Cursor and coding workloads")}
  <p class="mt-6 text-slate-400 max-w-3xl leading-relaxed">Coding agents send long, bursty prompts; a prepaid relay with a written percentage of list keeps that predictable. After prepay, set the base URL and key from your quote in the tool's endpoint settings. Guides: <a class="underline text-emerald-300" href="/docs/claude-code">Claude Code</a> · <a class="underline text-emerald-300" href="/docs/cursor">Cursor</a> · <a class="underline text-emerald-300" href="/docs/openai-compatible">OpenAI-compatible setup</a> where the tool expects that shape.</p>
  <ul class="mt-6 list-disc pl-6 space-y-2 text-slate-400 text-sm max-w-3xl">
    <li>Contracted TPM/RPM in writing; upstream throttling applies.</li>
    <li>Fable 5 and 5.1 are limited and only listed on channel B.</li>
    <li>If a channel is unavailable we offer an alternative where one exists, or refund unused balance.</li>
    <li>Limited test credit for qualified business buyers — ask at <a class="underline text-emerald-300" href="/contact#test-credit">/contact#test-credit</a>, then run <a class="underline text-emerald-300" href="/verify">/verify</a> before scaling.</li>
  </ul>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "Claude Bedrock questions")}
  <div class="mt-8 space-y-3">${faqBlock(faqs)}</div>
</section>

${relatedSection([
    linkCard("/openai-api-proxy", "GPT", "OpenAI API proxy", `GPT channels from ${pctOf(ch(vendor("gpt"), "az").pct)} of OpenAI's list.`),
    linkCard("/deepseek-v4-api", "Chinese models", "DeepSeek V4 API", "DeepSeek V4 Pro, Flash and V4.1 Flash relays."),
    linkCard("/claude-api", "Family", "Claude API channels", "All Claude channels and sample prices."),
  ])}

${ctaBlock()}`;

  return { html, faqs };
}

/* ------------------------------------------------------------------ */
/* 3. /deepseek-v4-api                                                 */
/* ------------------------------------------------------------------ */
export function deepseekV4Api() {
  const wanted = ["DeepSeek V4 Pro (0813)", "DeepSeek V4 Flash (0731)", "DeepSeek V4.1 Flash"];
  const rows = CN_MODELS.filter((m) => m.vendor === "DeepSeek" && wanted.includes(m.model));
  const rate = (model, channel) => {
    const r = rows.find((m) => m.model === model && m.channel === channel);
    return r ? pctOf(r.pct) : "—";
  };

  const rowHtml = rows.map((m) => `
    <tr class="border-t border-white/5 align-top hover:bg-white/[0.02]">
      <td class="py-3 pl-4 pr-3 text-white">${m.model}</td>
      <td class="px-3 py-3 text-slate-300">${m.channel}</td>
      <td class="px-3 py-3 whitespace-nowrap">${badge(m.supply)}</td>
      <td class="px-3 py-3 text-right font-semibold text-emerald-300">${pctOf(m.pct)}</td>
      <td class="px-3 py-3 pr-4 text-xs text-slate-400">${m.note || "—"}</td>
    </tr>`).join("");

  const faqs = [
    ["Can I use the DeepSeek V4 API from outside China?", `Yes. We sell prepaid relay access to DeepSeek V4 models served by Volcano Engine and Alibaba Cloud. No Chinese cloud account or CNY card is needed — we onboard you once and issue a key after prepay.`],
    ["Which DeepSeek models can I buy?", `DeepSeek V4 Pro (0813) and V4 Flash (0731) at ${rate("DeepSeek V4 Pro (0813)", "Volcano Engine")} via Volcano Engine and ${rate("DeepSeek V4 Pro (0813)", "Alibaba Cloud")} via Alibaba Cloud, plus DeepSeek V4.1 Flash at ${rate("DeepSeek V4.1 Flash", "Volcano Engine")} via Volcano Engine.`],
    ["Do you publish DeepSeek's official prices in USD?", `We do not invent USD official-list prices for Chinese models. The percentage is the contract; the USD value in your quote derives from the platform's own list at quote time. Official list checked ${CHECKED}.`],
    ["How does peak and off-peak billing work?", `Our percentage applies to the official rate in effect for each request. V4 Pro and V4 Flash rows are billed at peak-hour rates; V4.1 Flash has peak and off-peak rates. The exact window and time zone are confirmed in your quote.`],
    ["Is tax included in DeepSeek prices?", `Yes — Chinese-model catalogue prices include 6% tax. The overseas GPT, Claude and Gemini tables exclude tax and add 6% if you need an invoice.`],
    ["Can I test DeepSeek V4 before committing?", `Yes — limited test credit for qualified business buyers. Ask on the <a class="underline text-emerald-300" href="/contact#test-credit">quote form</a>, confirm the model id on the wire, then run <a class="underline text-emerald-300" href="/verify">verification</a>.`],
  ];

  const whyCards = [
    ["Account setup", "Chinese cloud platforms usually ask for a Chinese entity and KYB paperwork for enterprise access. We hold the upstream accounts and issue you one prepaid key."],
    ["One currency, one invoice", "Pay by USDT or corporate bank transfer in USD terms; CNY metering stays on the platform side and you reconcile one prepaid balance."],
    ["One endpoint", "Volcano Engine and Alibaba Cloud channels sit behind the same OpenAI-compatible base URL — you switch model ids, not integrations."],
  ].map(([t, d]) => `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">${t}</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">${d}</p></div>`).join("");

  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("DeepSeek V4", "DeepSeek V4 API for teams outside China", `Prepaid access to DeepSeek V4 Pro (0813), V4 Flash (0731) and V4.1 Flash through Volcano Engine and Alibaba Cloud relays. Rates are a percentage of each platform's official list — Volcano Engine ${rate("DeepSeek V4 Pro (0813)", "Volcano Engine")}, Alibaba Cloud ${rate("DeepSeek V4 Pro (0813)", "Alibaba Cloud")}, and DeepSeek V4.1 Flash ${rate("DeepSeek V4.1 Flash", "Volcano Engine")}. Chinese-model prices include 6% tax. ${BRAND} is an independent supplier — not affiliated with DeepSeek, ByteDance or Alibaba Cloud.`, "h1")}
  ${secondaryCta("/chinese-models", "All Chinese-model channels")}
  <p class="mt-5 text-xs text-slate-500">Independent supplier — not affiliated with or authorized by DeepSeek, Volcano Engine (ByteDance) or Alibaba Cloud.</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">DeepSeek V4 models and channel rates</h2>
  <p class="mt-3 text-slate-400 max-w-2xl leading-relaxed">Built from our live Chinese-model catalogue: model, cloud platform, supply type and the percentage of the platform's official list you pay. Percentages include 6% tax. Checked ${CHECKED}.</p>
  <div class="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[760px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Model</th><th class="px-3 py-3 font-medium">Cloud platform</th><th class="px-3 py-3 font-medium">Supply type</th><th class="px-3 py-3 text-right font-medium">You pay</th><th class="px-3 py-3 pr-4 font-medium">Notes</th>
      </tr></thead>
      <tbody>${rowHtml}</tbody>
    </table>
  </div>
  <div class="mt-6 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 text-sm text-slate-400 leading-relaxed">
    <strong class="text-slate-200">How to read this.</strong> The percentage is the contract; the dollar amount depends on the platform's official list at billing time. We deliberately do not print invented USD figures for DeepSeek models. Full catalogue: <a class="underline text-emerald-300" href="/chinese-models">/chinese-models</a> · <a class="underline text-emerald-300" href="/pricing">/pricing</a>.
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("For overseas teams", "Why buy DeepSeek through a prepaid relay")}
  <div class="mt-10 grid gap-5 md:grid-cols-3">${whyCards}</div>
  <div class="prose-td mt-8 max-w-3xl">
    <p>The practical blocker for most non-Chinese teams is the account. Onboarding to a Chinese cloud platform usually means a local entity, a KYB review and CNY settlement. A prepaid relay replaces that with one agreement, one balance and one key.</p>
    <p>What it does <strong>not</strong> do is bypass any provider's terms. Requests are served by the named Chinese cloud platform, so prompts and outputs are processed on that platform's infrastructure. Teams with data-residency or sector obligations must decide whether that is acceptable before sending production data. We do not market “zero compliance risk” and do not claim to route around regional rules.</p>
    <p>Comparing Chinese families: <a href="/blog/deepseek-v4-kimi-k3-api-outside-china">DeepSeek V4 and Kimi K3 outside China</a> · <a href="/use-cases/overseas-teams">overseas teams</a>. The supply-type question is covered in <a href="/blog/official-api-key-vs-relay-vs-pool">official key vs relay vs pool</a>.</p>
  </div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Setup", "OpenAI-compatible setup with placeholders")}
  <p class="mt-4 text-slate-400 max-w-3xl leading-relaxed">After prepay you receive a base URL, an API key and the model id for your channel. Do not hard-code a hostname from this page. Full examples: <a class="underline text-emerald-300" href="/docs/openai-compatible">OpenAI-compatible setup</a>.</p>
  <pre class="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono">export OPENAI_API_KEY="REPLACE_WITH_YOUR_KEY"
export OPENAI_BASE_URL="https://BASE_URL/v1"

curl "$OPENAI_BASE_URL/chat/completions" \\
  -H "Authorization: Bearer $OPENAI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"MODEL_ID_FROM_QUOTE","messages":[{"role":"user","content":"ping"}]}'</pre>
  <p class="mt-4 text-sm text-slate-500">Confirm the returned <code class="text-emerald-200">model</code> field matches the id you requested; the <a class="underline text-emerald-300" href="/verify">verification checklist</a> covers load and billing too.</p>
</section>

<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Billing", "Peak, off-peak and tax")}
  <div class="mt-8 grid gap-5 md:grid-cols-2">
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">Peak and off-peak</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">The platform prices peak and off-peak windows differently; our percentage applies to the official rate in effect for each request. V4 Pro and V4 Flash rows note peak-hour billing, V4.1 Flash both peak and off-peak. The exact window is confirmed in your quote — we do not publish a made-up off-peak discount.</p></div>
    <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><h3 class="font-semibold text-white">Tax and invoices</h3><p class="mt-2 text-sm text-slate-400 leading-relaxed">Chinese-model prices include 6% tax; the overseas GPT, Claude and Gemini tables exclude tax and add 6% only when an invoice is issued. Prepaid only: USDT or corporate bank transfer, unused balance refundable on request under the <a class="underline text-emerald-300" href="/refund">Refund &amp; Balance Policy</a>.</p></div>
  </div>
  <p class="mt-6 text-sm text-slate-400 max-w-3xl">TPM/RPM are contracted per model in writing, and the upstream platform's own limits and throttling sit behind them. See <a class="underline text-emerald-300" href="/compare/supply-types">supply types</a> for relay versus pool.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "DeepSeek V4 API questions")}
  <div class="mt-8 space-y-3">${faqBlock(faqs)}</div>
</section>

${relatedSection([
    linkCard("/openai-api-proxy", "GPT", "OpenAI API proxy", `GPT channels from ${pctOf(ch(vendor("gpt"), "az").pct)} of OpenAI's list.`),
    linkCard("/claude-bedrock-relay", "Claude", "Claude Bedrock relay", `AWS Bedrock Claude relays from ${pctOf(ch(vendor("claude"), "bra").pct)} of list.`),
    linkCard("/deepseek-v4-1-flash-1214-api-price", "Price", "DeepSeek V4.1 Flash 1214 API price", "Official deepseek-flash rates and TokenDesk at 80% of list."),
    linkCard("/chinese-models", "Family", "Chinese models", "GLM, DeepSeek, Kimi, Qwen, Seedance and Wan channels."),
  ])}

${ctaBlock()}`;

  return { html, faqs };
}
