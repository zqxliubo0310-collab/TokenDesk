import { BRAND } from "./data.mjs";
import { sectionHead } from "./pages.mjs";
import { keywordNextSteps } from "./ia.mjs";

const faqBlock = (items) => items.map(([q, a]) => `
  <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
    <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
  </details>`).join("");

const linkCard = (href, eyebrow, title, blurb) =>
  `<a href="${href}" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40 transition"><div class="text-xs text-emerald-400 uppercase tracking-wider">${eyebrow}</div><h3 class="mt-2 font-semibold text-white">${title}</h3><p class="mt-2 text-sm text-slate-400">${blurb}</p></a>`;

const ext = (href, label) =>
  `<a class="underline text-emerald-300" href="${href}" target="_blank" rel="nofollow noopener">${label}</a>`;

const facts = () => `
  <div class="prose-td mt-6 max-w-3xl">
    <p>${BRAND} sells prepaid API access to <strong>B2B customers only</strong>, with <strong>no minimum order</strong>. Pricing is quoted per model and supply type — compare channels on <a href="/pricing">/pricing</a>. Payment is by USDT or corporate bank transfer. The API key is delivered immediately after payment. Billing is prepaid, and unused balance is refundable. Official-relay keys can receive about $10 of test credit; official keys have no trial. On ${BRAND}'s side there is no TPM limit and no region limit. Account tiers are T3–T6. Contracts and bill reconciliation are available.</p>
  </div>`;

const ctaRow = () => `
  <div class="mt-8 flex flex-wrap gap-3">
    <a href="/pricing" class="btn-primary">See pricing →</a>
    <a href="/resellers" class="btn-ghost">Resellers</a>
    <a href="/contact" class="btn-ghost">Contact / quote</a>
  </div>`;

function render({ path, eyebrow, h1, lead, sections, faqs, related }) {
  const body = sections.map((s) => `
<section class="mx-auto max-w-3xl px-5 pt-14">
  <h2 class="text-2xl md:text-3xl font-semibold text-white">${s.h}</h2>
  <div class="prose-td mt-5">${s.html}</div>
</section>`).join("");
  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead(eyebrow, h1, lead, "h1")}
  ${ctaRow()}
</section>
${body}
<section class="mx-auto max-w-3xl px-5 pt-14">
  ${sectionHead("How TokenDesk helps", "Prepaid access for business buyers")}
  ${facts()}
  <div class="prose-td mt-5">${keywordNextSteps(path)}</div>
  ${ctaRow()}
</section>
<section class="mx-auto max-w-3xl px-5 pt-16">
  ${sectionHead("FAQ", "Questions buyers ask")}
  <div class="mt-8 space-y-3">${faqBlock(faqs)}</div>
</section>
<section class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Related", "Guides and buying pages")}
  <div class="mt-8 grid gap-5 md:grid-cols-3">${related.map(([href, eye, title, blurb]) => linkCard(href, eye, title, blurb)).join("")}</div>
</section>`;
  return { html, faqs };
}

const pages = [];

function add(meta, spec) {
  const built = render({ ...spec, path: meta.path });
  pages.push({ ...meta, html: built.html, faqs: built.faqs, file: meta.path.slice(1) + ".html" });
}

add({
  path: "/openai-compatible-api-relay",
  title: "OpenAI-Compatible API Relay for GPT & Claude",
  description: "What an OpenAI-compatible API relay is, how a cheap Claude and GPT relay differs from an official key, and how B2B teams buy prepaid relay access.",
  keywords: "openai compatible api relay, cheap claude gpt relay, openai compatible relay",
}, {
  eyebrow: "OpenAI-compatible relay",
  h1: "OpenAI-compatible API relay for cheap Claude and GPT access",
  lead: "An OpenAI-compatible API relay accepts the same request shape as the OpenAI API — chat completions, a model id, a bearer key — and forwards the call to an upstream that actually serves the model. Teams search for a cheap Claude and GPT relay when they want one client, one prepaid balance, and a lower quoted rate than opening every vendor account themselves.",
  sections: [
    { h: "What “OpenAI-compatible” means in practice", html: `
      <p>OpenAI published a request format that many gateways now speak: <code>POST /v1/chat/completions</code> (and, on some channels, the Responses API), JSON bodies with <code>model</code> and <code>messages</code>, and an <code>Authorization: Bearer</code> header. An OpenAI-compatible API relay keeps that shape. Your application usually changes only the base URL and the key. The official OpenAI SDKs already accept a custom <code>base_url</code>, which is why a relay is often a configuration change rather than a rewrite.</p>
      <p>Compatibility is about the wire format. It does not mean the upstream is OpenAI, and it does not mean every OpenAI feature is forwarded. Tool calling, image input, streaming, and prompt caching depend on the channel named in the quote. Before production traffic, send one trivial request and check the returned <code>model</code> field. The checklist is on <a href="/verify">/verify</a> and <a href="/docs/verify-model">/docs/verify-model</a>. Setup examples live at <a href="/docs/openai-compatible">/docs/openai-compatible</a>.</p>` },
    { h: "Relay, official key, and pool are different products", html: `
      <p>A relay is a gateway. You call the supplier’s base URL; the supplier forwards official-relay traffic to a named upstream such as Azure OpenAI, the OpenAI API, AWS Bedrock, or Google Cloud. An <strong>official key</strong> is different: the credential is issued on the official platform and you call that platform directly. A <strong>pool</strong> spreads traffic across shared accounts or plan capacity and is usually the most variable supply type.</p>
      <p>Those three labels matter more than the word “cheap.” A Claude relay and a GPT relay can sit behind the same OpenAI-compatible client, but the upstream, the model ids, and the failure modes differ. Read <a href="/blog/official-api-key-vs-relay-vs-pool">official key vs relay vs pool</a> and the gateway overview at <a href="/openai-api-proxy">/openai-api-proxy</a>. Claude on Bedrock is covered on <a href="/claude-bedrock-relay">/claude-bedrock-relay</a>.</p>` },
    { h: "Why buyers look for a cheap Claude and GPT relay", html: `
      <p>The search is usually commercial, not architectural. A team already has prompts written against the OpenAI SDK. They want GPT and Claude without maintaining a separate billing relationship for every model family, and they want a quote they can prepay. A relay can fit that pattern when the supplier states the upstream and the supply type in writing.</p>
      <p>Price is quoted per model and supply type. This page does not publish a single sitewide discount. Open <a href="/pricing">/pricing</a> for the live channel tables, then ask for a written quote that names the model ids you will call. “Cheap” is only useful if the model that answers is the model you requested, and if usage can be reconciled against the prepaid balance.</p>` },
    { h: "What to verify before you move traffic", html: `
      <p>Ask which upstream serves each model family. Ask whether the gateway passes the model id through unchanged. Ask how usage is metered — input, output, and cached tokens — and how you export a statement by key. Ask what happens to unused prepaid balance. Official platforms still have their own limits; a relay does not repeal OpenAI or Azure quotas. See <a href="/tpm-rate-limit">TPM rate limits</a> and <a href="/openai-api-rate-limits">OpenAI API rate limits</a> for the upstream side.</p>
      <p>If you will resell access to your own customers, start from the business guide at <a href="/resell-ai-api">/resell-ai-api</a> and the program page at <a href="/resellers">/resellers</a>. If you need volume purchasing rather than a gateway explanation, see <a href="/openai-compatible-api-wholesale-supplier">OpenAI-compatible wholesale supply</a>.</p>` },
    { h: "How a first call usually looks", html: `
      <p>After payment you receive a key and a base URL. Point the client at that base URL, set the model id from the quote, and send a short prompt. Log the response model, token usage, and any error body. Only then raise concurrency. Cursor users who need the same base URL and key inside the editor should read <a href="/cursor-openai-compatible-api">Cursor OpenAI-compatible API</a> and the shorter setup notes at <a href="/docs/cursor">/docs/cursor</a>.</p>
      <p>${BRAND} issues the key immediately after payment. There is no public hostname on this site — the base URL comes with the key. Keep both like passwords, and use separate keys if different products should not share one balance.</p>` },
  ],
  faqs: [
    ["What is an OpenAI-compatible API relay?", "A gateway that accepts OpenAI-shaped requests and forwards them to a named upstream. You typically change the base URL and API key. Compatibility describes the request format, not the identity of the model provider."],
    ["Can one relay serve both Claude and GPT?", `Yes, when the quote lists both families and the model ids each channel exposes. ${BRAND} quotes pricing per model and supply type. See <a class="underline text-emerald-300" href="/pricing">/pricing</a>.`],
    ["Is a relay the same as an official API key?", "No. An official key is issued on the official platform and you call that platform. A relay means you call the supplier gateway, which forwards official-relay traffic upstream."],
    ["How do I buy relay access?", `B2B customers prepay by USDT or corporate bank transfer. The key is delivered immediately after payment. Request a quote on <a class="underline text-emerald-300" href="/contact">/contact</a> or review <a class="underline text-emerald-300" href="/pricing">/pricing</a>.`],
    ["Is there a minimum order?", "No. There is no minimum order. Official-relay keys can receive about $10 of test credit. Official keys have no trial."],
  ],
  related: [
    ["/openai-api-proxy", "Existing", "OpenAI API proxy", "Gateway overview for GPT channels."],
    ["/cheap-openai-api", "Guide", "Cheap OpenAI API", "Cost questions behind a cheaper GPT API."],
    ["/openai-compatible-api-wholesale-supplier", "Guide", "Wholesale upstream supply", "B2B relay supply priced per million tokens."],
    ["/claude-bedrock-relay", "Existing", "Claude Bedrock relay", "Claude access through an AWS Bedrock relay."],
  ],
});

add({
  path: "/openai-compatible-api-wholesale-supplier",
  title: "OpenAI-Compatible API Wholesale Supplier",
  description: "How a B2B OpenAI-compatible API wholesale upstream supplier works: relay access, prepaid balances, and quotes per million tokens.",
  keywords: "openai-compatible api wholesale, upstream supplier, b2b relay, per million tokens",
}, {
  eyebrow: "Wholesale supply",
  h1: "OpenAI-compatible API wholesale upstream supplier for B2B relay buyers",
  lead: "Wholesale buyers are not shopping for a consumer chat plan. They need an upstream supplier that can quote OpenAI-compatible relay access per million tokens, state the supply type, and settle a prepaid balance for a business. This page explains that buying motion and how it differs from a single-team retail key.",
  sections: [
    { h: "What wholesale means for an API, not a boxed product", html: `
      <p>In API buying, wholesale usually means volume prepaid capacity sold to a business that will either run its own production traffic or place that capacity behind its own product. The unit of account is tokens, almost always discussed per million tokens, split into input and output. A wholesale conversation names models, supply type, expected monthly volume, and how usage will be reconciled.</p>
      <p>An OpenAI-compatible wholesale supplier exposes a base URL and key that existing SDKs can call. That compatibility is what lets a buyer keep one client while the commercial relationship sits with the supplier. It is not a claim that the supplier is the model maker. GPT volume purchasing for a company’s own use is also described on <a href="/openai-api-wholesale">/openai-api-wholesale</a>; multi-model volume buying is on <a href="/wholesale">/wholesale</a>.</p>` },
    { h: "Upstream supplier versus a reseller storefront", html: `
      <p>An upstream supplier sells capacity to the business. A reseller may buy that capacity and sell access onward to its own customers. Those are different contracts. If you are the upstream buyer, you care about supply type, model authenticity, metering, and refund of unused balance. If you will resell, you also care about separate keys and your own customer terms. The how-to is <a href="/resell-ai-api">/resell-ai-api</a>; the program page is <a href="/resellers">/resellers</a>.</p>
      <p>${BRAND} serves B2B customers only. There is no minimum order, so a wholesale conversation can start with a small prepaid balance and grow. Pricing is quoted per model and supply type rather than as one public “wholesale tier” that applies to every model.</p>` },
    { h: "How per-million-token quotes should be read", html: `
      <p>Official list prices are published by the model maker, usually as USD per 1 million input tokens and per 1 million output tokens, sometimes with a separate cached-input rate. A supplier quote should say which list it follows and how the buyer’s rate is derived. Do not compare an input-only headline with a blended production bill. Output tokens, long context, and cache writes change the total.</p>
      <p>Ask for the model ids covered, whether image or audio models are in scope, and whether prompt-cache tokens are billed. Then reconcile a sample of real traffic. Bill reconciliation is available for ${BRAND} business customers. Live channel tables are on <a href="/pricing">/pricing</a>.</p>` },
    { h: "Relay supply in a wholesale purchase", html: `
      <p>Many wholesale buyers specifically want a B2B relay: they call an OpenAI-compatible endpoint, and official-relay traffic is forwarded to the upstream named on the quote. That is different from receiving an official platform key, and different from pool capacity. The relay explainer is <a href="/openai-compatible-api-relay">/openai-compatible-api-relay</a>. Supply-type comparison is linked from <a href="/compare/supply-types">/compare/supply-types</a>.</p>
      <p>Upstream platforms still publish quotas and rate limits. A wholesale quote should not be read as a promise that the model maker has removed its limits. On ${BRAND}'s side there is no TPM limit and no region limit. Account tiers used in capacity conversations are T3–T6. How TPM and RPM work is on <a href="/tpm-rate-limit">/tpm-rate-limit</a>.</p>` },
    { h: "Payment, delivery, and what “cheap” should not hide", html: `
      <p>Business buyers often cannot use a consumer card checkout for the main balance. ${BRAND} accepts USDT or corporate bank transfer. The API key is delivered immediately after payment. The balance is prepaid; unused balance is refundable. About $10 of test credit is available for official-relay keys only. Official keys have no trial.</p>
      <p>A low per-million figure is not enough. Confirm the model, the supply type, and the statement you will receive. Contracts are available when the purchase needs written terms. Start with <a href="/pricing">pricing</a>, then <a href="/contact">contact</a> with models and monthly volume.</p>` },
  ],
  faqs: [
    ["What does an OpenAI-compatible API wholesale supplier sell?", "Prepaid, business-facing access quoted per model, usually discussed per million tokens, behind an OpenAI-compatible base URL and key. The quote should state supply type."],
    ["Is wholesale the same as the reseller program?", `Wholesale is buying capacity. Reselling is serving your own customers. The reseller program is on <a class="underline text-emerald-300" href="/resellers">/resellers</a>.`],
    ["How is price set?", `Pricing is quoted per model and supply type. See <a class="underline text-emerald-300" href="/pricing">/pricing</a> and request a written quote.`],
    ["What payment methods are used?", "USDT or corporate bank transfer. The key is delivered immediately after payment. Unused prepaid balance is refundable."],
    ["Is there a minimum wholesale order?", "No. There is no minimum order. B2B customers only."],
  ],
  related: [
    ["/openai-api-wholesale", "Existing", "OpenAI API wholesale", "Volume GPT purchasing for production use."],
    ["/wholesale", "Existing", "Multi-model wholesale", "Volume prepaid capacity across model families."],
    ["/buy-ai-api-tokens", "Guide", "Buy AI API tokens", "How prepaid token balances are purchased."],
    ["/resell-ai-api", "Guide", "Resell AI API", "How to resell API access as a business."],
  ],
});

add({
  path: "/cheap-openai-api",
  title: "Cheap OpenAI API and Cheaper GPT Access",
  description: "What a cheap OpenAI API or cheaper ChatGPT alternative API really changes: list price, supply type, and how B2B teams buy prepaid GPT access.",
  keywords: "cheap openai api, cheaper openai api, cheaper chat gpt alt api",
}, {
  eyebrow: "Cheap OpenAI API",
  h1: "Cheap OpenAI API: what a cheaper GPT alternative actually is",
  lead: "Searches for a cheap OpenAI API, a cheaper OpenAI API, or a cheaper ChatGPT alternative API usually mean the same job: keep calling GPT-class models, and pay less than the official list price for the tokens you use. The useful answer separates official discounts you can take yourself from third-party supply, and then explains how a B2B prepaid channel is quoted.",
  sections: [
    { h: "Official ways to lower an OpenAI bill first", html: `
      <p>Before any third-party channel, use the discounts OpenAI already documents. The Batch API is priced below Standard for workloads that can wait. Flex processing trades latency for a lower rate on supported models. Prompt caching bills repeated prefixes at the cached-input rate. Smaller models in the same family cost less per token than the flagship. Current figures belong on OpenAI’s ${ext("https://developers.openai.com/api/docs/pricing", "pricing page")}, because list prices change.</p>
      <p>Those options reduce cost without changing who bills you. They do not help if the blocker is payment method, account setup, or a need to buy through a business supplier. That is the point where a cheaper OpenAI API offer from a third party enters the search.</p>` },
    { h: "What “cheaper ChatGPT alternative API” usually refers to", html: `
      <p>ChatGPT is a consumer and team product. The API is a separate meter. A cheaper ChatGPT alternative API is rarely a different chat website. It is usually an API channel that serves GPT models, or models used as GPT substitutes, at a quoted rate below OpenAI list. Substitutes are a model-quality decision. A discounted GPT channel is a supply decision. Do not mix them in one comparison without saying which model answered.</p>
      <p>If the workload must stay on a named GPT model, verify the returned model id. A lower price on a different model is not a cheaper OpenAI API. The buyer checklist is <a href="/blog/cheap-openai-api-alternative-checklist">the 12-point alternative checklist</a>.</p>` },
    { h: "Why the cheapest headline is often the wrong channel", html: `
      <p>Third-party GPT access is sold as official keys, official relays, and pools. Pools are often the lowest headline rate and the most variable supply. Official relays sit in the middle and forward to a named upstream. Official keys are closest to the platform account. A cheap OpenAI API purchase should name which of those you are buying. The overview is <a href="/openai-api-proxy">/openai-api-proxy</a>; the relay explanation is <a href="/openai-compatible-api-relay">/openai-compatible-api-relay</a>.</p>
      <p>${BRAND} quotes pricing per model and supply type. This page does not state a fixed discount. Open <a href="/pricing">/pricing</a> for current channel tables, including GPT-5.6 Sol list context on <a href="/models/gpt-5-6-sol">/models/gpt-5-6-sol</a>.</p>` },
    { h: "How to compare a cheaper quote with official list", html: `
      <p>Take one real week of traffic. Count input tokens, output tokens, and cached tokens per model. Price that mix at official list, then at the quoted channel rate. Include retries: a channel that errors and forces repeats can cost more than a higher token rate that succeeds. Include rate limits: a cheap channel that cannot carry your peak minute is not cheaper in production. See <a href="/openai-api-usage-tiers">OpenAI usage tiers</a> and <a href="/tpm-rate-limit">TPM rate limits</a>.</p>
      <p>Also compare commercial terms. Can a business prepay by USDT or bank transfer? Is unused balance refundable? Is the key delivered immediately? Those terms decide whether a cheaper rate is usable.</p>` },
    { h: "Buying cheaper GPT access as a business", html: `
      <p>${BRAND} is for B2B customers only, with no minimum order. Pay by USDT or corporate bank transfer. The key arrives immediately after payment. Usage draws down a prepaid balance; unused balance is refundable. Official-relay keys can use about $10 of test credit. Official keys have no trial. Ask for a quote on <a href="/contact">/contact</a> with the models and the monthly token mix.</p>
      <p>If the goal is an alternative priced by use case rather than a single “cheap” label, read <a href="/openai-api-alternative-pricing">OpenAI API alternative pricing</a>. If you need to purchase a balance rather than compare rates, read <a href="/buy-ai-api-tokens">how to buy AI API tokens</a>.</p>` },
  ],
  faqs: [
    ["What is a cheap OpenAI API?", "Usually a way to call GPT models for less than official list price, either through OpenAI’s own Batch, Flex, caching, or smaller models, or through a third-party channel whose supply type is stated."],
    ["Is a cheaper ChatGPT alternative API the same as ChatGPT Plus?", "No. ChatGPT subscriptions and the API are billed separately. An API alternative is a way to call models from software, priced by tokens."],
    ["Does TokenDesk publish one cheap rate for every GPT model?", `No. Pricing is quoted per model and supply type. See <a class="underline text-emerald-300" href="/pricing">/pricing</a>.`],
    ["Can I test before a larger prepay?", "Official-relay keys can receive about $10 of test credit. Official keys have no trial."],
    ["Who can buy?", "B2B customers only. There is no minimum order. Payment is USDT or corporate bank transfer."],
  ],
  related: [
    ["/openai-api-proxy", "Existing", "OpenAI API proxy", "How a GPT relay is labelled and called."],
    ["/openai-api-alternative-pricing", "Guide", "Alternative pricing by use case", "Match price path to the workload."],
    ["/buy-ai-api-tokens", "Guide", "Buy AI API tokens", "How a prepaid token purchase works."],
    ["/blog/cheap-openai-api-alternative-checklist", "Blog", "Buyer checklist", "Twelve checks before you top up."],
  ],
});

add({
  path: "/buy-ai-api-tokens",
  title: "Buy AI API Tokens: How Prepaid Access Works",
  description: "How to buy AI API tokens and buy API tokens for business use: prepaid balances, USDT or bank transfer, and immediate key delivery.",
  keywords: "buy api tokens, how to buy ai tokens, buy ai api tokens",
}, {
  eyebrow: "Buy API tokens",
  h1: "How to buy AI API tokens for a business workload",
  lead: "“Buy API tokens” and “how to buy AI tokens” are purchase questions. The buyer wants a balance that software can spend, not a chat subscription. This page explains what is actually being bought, how prepaid API tokens are metered, and how a B2B purchase is paid and delivered.",
  sections: [
    { h: "Tokens are a meter, not a coin you hold", html: `
      <p>Model APIs bill by tokens: pieces of text, and for some models image or audio units. You do not usually receive a wallet of transferable tokens. You receive a credential — an API key — and a balance or a billing account. Each request consumes input tokens and output tokens. Cached input may be metered separately. When people say they want to buy AI API tokens, they mean they want the right to make those metered calls.</p>
      <p>Official platforms sell that right on their own billing systems. A supplier such as ${BRAND} sells a prepaid balance that usage draws down at the quoted rate for the model and supply type. The key is what your application uses. The balance is what finance tracks.</p>` },
    { h: "How to buy AI tokens without confusing products", html: `
      <p>ChatGPT, Claude, and Gemini subscriptions include product usage under those products’ rules. They are not the same as API tokens. An API purchase should name the models, the supply type, and the unit price basis — typically per million tokens. If a seller cannot say whether you are buying an official key, an official relay, or pool capacity, you cannot tell what the tokens will do under load.</p>
      <p>Read <a href="/cheap-openai-api">cheap OpenAI API</a> if price is the main question, and <a href="/openai-compatible-api-relay">OpenAI-compatible API relay</a> if you need to know how the key is called. Channel tables are on <a href="/pricing">/pricing</a>.</p>` },
    { h: "A practical purchase sequence", html: `
      <p>First, list the models and a rough monthly token mix. Second, decide supply type: official key, official relay, or pool. Third, request a quote. Fourth, prepay. Fifth, store the key and base URL, send a test call, and confirm the model id. Sixth, watch usage against the balance.</p>
      <p>On ${BRAND}, B2B customers have no minimum order. Payment is USDT or corporate bank transfer. The API key is delivered immediately after payment. About $10 of test credit is available for official-relay keys only; official keys have no trial. Unused prepaid balance is refundable. Payment-method detail is on <a href="/pay-with-usdt">/pay-with-usdt</a> and <a href="/pay-with-bank-transfer">/pay-with-bank-transfer</a>.</p>` },
    { h: "What the balance does and does not cover", html: `
      <p>A prepaid balance covers metered usage at the quoted rate. It does not by itself raise a model maker’s published quota. Upstream rate limits still exist; see <a href="/ai-api-budget-limits">AI API budget limits</a> and <a href="/openai-api-usage-tracking">usage tracking</a>. On ${BRAND}'s side there is no TPM limit and no region limit. Account tiers are T3–T6. Contracts and bill reconciliation are available when finance needs a written record of spend.</p>
      <p>Keep keys scoped. A production service and an experiment should not have to share one credential if you need separate statements. Ask for that when you request the quote.</p>` },
    { h: "After the first top-up", html: `
      <p>Export or request usage by key and model. Compare token counts with your application logs. If the numbers diverge, stop and reconcile before buying more. Refund rules for unused balance are on <a href="/refund">/refund</a>. If you are buying tokens in order to resell access, continue with <a href="/resell-ai-api">/resell-ai-api</a> and <a href="/resellers">/resellers</a>.</p>
      <p>To start, open <a href="/pricing">/pricing</a> and <a href="/contact">/contact</a>. Say which models you need and whether you want an official-relay key or an official key, because test credit applies only to official-relay keys.</p>` },
  ],
  faqs: [
    ["How do I buy AI API tokens?", "Choose models and supply type, request a quote, prepay, then use the API key that is delivered after payment. Usage is metered in tokens against the prepaid balance."],
    ["Are API tokens the same as a ChatGPT subscription?", "No. Subscriptions cover product usage. API tokens meter programmatic calls, usually per million tokens."],
    ["How can a business pay?", "TokenDesk accepts USDT or corporate bank transfer. There is no minimum order. B2B customers only."],
    ["When is the key delivered?", "Immediately after payment."],
    ["Is unused balance refundable?", `Yes. Unused prepaid balance is refundable. See <a class="underline text-emerald-300" href="/refund">/refund</a>.`],
  ],
  related: [
    ["/pricing", "Buying", "Pricing", "Quotes are per model and supply type."],
    ["/pay-with-usdt", "Existing", "Pay with USDT", "Prepaid USDT for API capacity."],
    ["/cheap-openai-api", "Guide", "Cheap OpenAI API", "How cheaper GPT access is compared."],
    ["/openai-api-usage-tracking", "Guide", "Usage tracking", "How to watch token spend after you buy."],
  ],
});

add({
  path: "/resell-ai-api",
  title: "Resell AI API Access as a B2B Business",
  description: "How to resell AI API access as a business: supply type, customer keys, prepaid upstream capacity, and where the reseller program lives.",
  keywords: "resell ai api, resell ai api access, ai api reseller business",
}, {
  eyebrow: "Resell AI API",
  h1: "How to resell AI API access as a business",
  lead: "Reselling AI API access means your company buys model capacity and lets your own customers consume it through your product, your keys, or your billing. The technical part is an API. The business part is supply type, metering, support, and clear terms. This guide covers that motion and points to the reseller program.",
  sections: [
    { h: "What you are reselling", html: `
      <p>You are reselling the ability to call models, metered in tokens. Your customer may never see the upstream. They see your application, your key, or your bill. That makes disclosure and reliability your problem. If the upstream is a pool, say so in your own offer if your customers need to know. If it is an official relay, name the upstream you were quoted.</p>
      <p>Buying capacity for your own internal tools is wholesale or direct use, not resale. Volume GPT purchasing is described on <a href="/openai-api-wholesale">/openai-api-wholesale</a>. The reseller program for platforms and agencies is <a href="/resellers">/resellers</a>. GPT-specific reseller channels are on <a href="/openai-api-reseller">/openai-api-reseller</a>.</p>` },
    { h: "A workable resale setup", html: `
      <p>Most small resellers put a gateway in front of the upstream. The customer calls your API. Your service checks the customer’s quota, forwards the request, records tokens, and returns the model output. You need per-customer usage, a way to stop a customer who exceeds the balance you sold them, and a log that can settle a billing dispute.</p>
      <p>Ask your upstream supplier for separate keys per end customer or per project when you need isolation. Usage statements by key and model make reconciliation possible. ${BRAND} can provide contracts and bill reconciliation for business buyers. Unit-economics traps — retries, long context, and underpriced output tokens — are discussed in <a href="/blog/resell-llm-api-multi-tenant-unit-economics">the multi-tenant guide</a>.</p>` },
    { h: "Supply type decides what you can promise", html: `
      <p>If you resell an official key, your customer’s traffic depends on that platform account’s limits and status. If you resell an official relay, your customer calls a gateway and the relay forwards to the named upstream. If you resell pool capacity, expect more variance and say less about stability. Compare labels on <a href="/compare/supply-types">/compare/supply-types</a> and in <a href="/blog/official-api-key-vs-relay-vs-pool">the supply-type article</a>.</p>
      <p>Do not promise your customers that a model maker has removed rate limits. Teach them TPM and RPM, or enforce those limits yourself. See <a href="/tpm-rate-limit">TPM rate limits</a> and <a href="/ai-api-budget-limits">budget limits and quotas</a>.</p>` },
    { h: "Commercial terms for the upstream purchase", html: `
      <p>${BRAND} sells to B2B customers only, with no minimum order. You prepay by USDT or corporate bank transfer. The API key is delivered immediately after payment. Unused prepaid balance is refundable. Pricing is quoted per model and supply type on <a href="/pricing">/pricing</a>. Official-relay keys can receive about $10 of test credit; official keys have no trial. On ${BRAND}'s side there is no TPM limit and no region limit. Account tiers are T3–T6.</p>
      <p>Your resale prices, your customer contracts, and your support hours are yours. ${BRAND}'s relationship is with the business that buys from ${BRAND}. Start the reseller conversation from <a href="/resellers">/resellers</a> or <a href="/contact">/contact</a>.</p>` },
    { h: "Checks before you take the first customer payment", html: `
      <p>Verify the model on a sample of requests. Confirm token counts match the statement. Decide what you will do if the upstream returns 429 or 503. Decide how unused customer balance is handled. Write down which models you actually offer. Then run a small paid pilot before you advertise capacity you have not measured.</p>
      <p>If you still need the upstream purchase explained as a token buy, read <a href="/buy-ai-api-tokens">how to buy AI API tokens</a>. If you need wholesale supply rather than resale operations, read <a href="/openai-compatible-api-wholesale-supplier">wholesale upstream supply</a>.</p>` },
  ],
  faqs: [
    ["How do I resell AI API access?", "Buy prepaid upstream capacity, meter your customers’ tokens, isolate keys where needed, and sell access under your own customer terms. Start with the reseller program on /resellers."],
    ["Where is the TokenDesk reseller program?", `On <a class="underline text-emerald-300" href="/resellers">/resellers</a>. This page is the how-to; that page is the program.`],
    ["Can I get separate keys for customers?", "Ask for separate keys per end customer or project when you request a quote, so usage can be reconciled."],
    ["Who can buy upstream capacity?", "B2B customers only. No minimum order. USDT or corporate bank transfer. Key delivered immediately after payment."],
    ["Does reselling remove upstream rate limits?", "No. Model platforms still publish limits. Design retries and customer quotas. TokenDesk’s side has no TPM limit and no region limit."],
  ],
  related: [
    ["/resellers", "Program", "Resellers", "Reseller hub for platforms and agencies."],
    ["/openai-api-reseller", "Existing", "OpenAI API reseller", "GPT channels for platforms that resell."],
    ["/blog/resell-llm-api-multi-tenant-unit-economics", "Blog", "Unit economics", "Multi-tenant cost traps when you resell."],
    ["/buy-ai-api-tokens", "Guide", "Buy AI API tokens", "How the upstream prepaid purchase works."],
  ],
});

add({
  path: "/openai-api-alternative-pricing",
  title: "OpenAI API Alternative Pricing by Use Case",
  description: "OpenAI API alternative pricing by use case: batch jobs, chat products, coding agents, and when a quoted B2B channel fits.",
  keywords: "openai api alternative pricing, openai api alternative, api pricing use case",
}, {
  eyebrow: "Alternative pricing",
  h1: "OpenAI API alternative pricing, matched to the use case",
  lead: "“OpenAI API alternative pricing” is a use-case question. The cheapest path for an overnight batch job is not the cheapest path for an interactive coding agent. This page maps common workloads to the price levers that actually change the bill, then shows where a quoted B2B channel fits.",
  sections: [
    { h: "Price the use case, not the logo", html: `
      <p>An alternative is only cheaper if it does the same job. Name the job first: classification, chat, retrieval, image input, coding agent, or offline batch. Then name the model that must answer. Then price a representative token mix. Official OpenAI rates are on the ${ext("https://developers.openai.com/api/docs/pricing", "OpenAI pricing page")}. A supplier rate should be quoted per model and supply type; ${BRAND} publishes channel tables on <a href="/pricing">/pricing</a>.</p>
      <p>A use-case comparison that ignores output tokens will mislead you. Chat and agents often spend more on output and on repeated context than a short classification call. Coding agents resend large prefixes; caching changes that bill if the channel supports it.</p>` },
    { h: "Batch and offline jobs", html: `
      <p>If the result can arrive later, OpenAI’s Batch pricing is the first alternative to Standard, and it stays on OpenAI’s own bill. A third-party channel is worth pricing only after Batch, smaller models, and caching are considered. Pool capacity can fit retry-tolerant offline work when the quote labels it as a pool. Do not put a customer-facing SLA on pool supply.</p>
      <p>Budget limits still apply. Batch has its own queue accounting on OpenAI; see <a href="/ai-api-budget-limits">AI API budget limits</a>.</p>` },
    { h: "Interactive products and support chat", html: `
      <p>Interactive traffic cares about latency and 429s as much as the token rate. A lower price that hits rate limits at the daily peak is not an alternative in practice. Check the usage tier and the model’s RPM and TPM on the official limits page, and design backoff. Guides: <a href="/openai-api-rate-limits">OpenAI API rate limits</a> and <a href="/openai-api-usage-tiers">usage tiers</a>.</p>
      <p>For this use case, buyers often compare an official OpenAI key with an Azure OpenAI path or a labelled relay. Azure quotas are a separate system; see <a href="/azure-openai-quota">Azure OpenAI quota</a> and <a href="/compare/azure-openai">Azure OpenAI vs OpenAI API</a>.</p>` },
    { h: "Coding agents and editor traffic", html: `
      <p>Coding agents generate many requests per task and large prompts. Alternative pricing here depends on cache hits, model choice, and whether the editor can use a custom base URL. Cursor setup is on <a href="/cursor-openai-compatible-api">/cursor-openai-compatible-api</a>. Claude Code setup is on <a href="/docs/claude-code">/docs/claude-code</a>. Price a full task, not a single completion.</p>
      <p>If the agent must call a specific GPT model, verify that model id. GPT-5.6 Sol official list pricing is summarized on <a href="/models/gpt-5-6-sol">/models/gpt-5-6-sol</a>; the TokenDesk rate is confirmed on the quote.</p>` },
    { h: "When a B2B alternative quote is the right next step", html: `
      <p>Use a supplier quote when official self-serve billing does not fit the business: USDT or corporate bank transfer, a prepaid balance, or one commercial relationship across model families. ${BRAND} serves B2B customers only, with no minimum order. The key is delivered immediately after payment. Unused balance is refundable. Official-relay keys can use about $10 of test credit; official keys have no trial.</p>
      <p>Compare the use case on <a href="/pricing">/pricing</a>, then <a href="/contact">contact</a> with the workload. If price is the only search, also read <a href="/cheap-openai-api">cheap OpenAI API</a>.</p>` },
  ],
  faqs: [
    ["How should OpenAI API alternative pricing be compared?", "By use case and by a real token mix: input, output, and cache. A single headline rate hides the workload that actually drives cost."],
    ["Is Batch an alternative to a third-party API?", "Batch is OpenAI’s own lower price for work that can wait. Consider it before changing supplier."],
    ["Does one alternative price fit chat and coding agents?", "No. Agents resend context and make many calls. Price a full task, including retries and cache behavior."],
    ["Where are TokenDesk rates?", `Pricing is quoted per model and supply type. See <a class="underline text-emerald-300" href="/pricing">/pricing</a>.`],
    ["How do I request a use-case quote?", `Send the workload, models, and monthly volume on <a class="underline text-emerald-300" href="/contact">/contact</a>.`],
  ],
  related: [
    ["/cheap-openai-api", "Guide", "Cheap OpenAI API", "What cheaper GPT access means."],
    ["/pricing", "Buying", "Pricing", "Channel tables by model and supply type."],
    ["/compare/azure-openai", "Existing", "Azure vs OpenAI", "Two official paths with different quotas."],
    ["/cursor-openai-compatible-api", "Guide", "Cursor compatible API", "Editor traffic on a custom base URL."],
  ],
});

add({
  path: "/azure-openai-quota",
  title: "Azure OpenAI Quota and How to Check It",
  description: "Azure OpenAI quota, quotas, and quota limits explained: subscription scope, quota tiers, and where to check current TPM in Microsoft’s docs.",
  keywords: "azure openai quota, azure openai quotas, azure openai quota limits",
}, {
  eyebrow: "Azure OpenAI quota",
  h1: "Azure OpenAI quota: what is limited and where to check",
  lead: "Azure OpenAI quota is the capacity Microsoft assigns so a subscription can deploy models and send tokens. People search for Azure OpenAI quotas and Azure OpenAI quota limits when deployments fail, when a TPM field will not increase, or when a 429 appears under load. The authoritative tables are Microsoft’s, and they change. This page explains the structure and how to check the current numbers.",
  sections: [
    { h: "Quota is not the same thing as the price you pay", html: `
      <p>Quota answers “how much can this subscription send?” Pricing answers “what does each token cost?” A resource can be on the standard pay-as-you-go price and still be unable to deploy more tokens per minute because quota is exhausted. The S0 pricing tier is a separate label; see <a href="/azure-openai-s0-pricing-tier">Azure OpenAI S0 pricing tier</a>. Rate-limit behavior at request time is covered on <a href="/azure-openai-rate-limits">Azure OpenAI rate limits</a>.</p>
      <p>Microsoft’s current reference is ${ext("https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits", "Azure OpenAI quotas and limits")} and the how-to ${ext("https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota", "Manage Azure OpenAI quota")}. Use those pages for model-specific TPM and RPM. Do not copy a number from an old blog post into a capacity plan.</p>` },
    { h: "Where quota is scoped", html: `
      <p>Microsoft documents that quotas and limits are not enforced at the tenant level. The highest level of quota restriction is the Azure subscription. Foundry has also been moving quota tracking toward subscription-level pools for newer deployments, so resources and regions can share a pool depending on model and deployment type. Global Standard and Data Zone Standard are documented as sharing quota in different ways. Read the scope section on the quotas page for the model you deploy, because the rollout is described as staged.</p>
      <p>A published default on that page is 30 Azure OpenAI resources per region per subscription. Other ceilings — deployments, files, batch — are listed in the same reference. Treat every figure as subject to change and confirm it on the live page.</p>` },
    { h: "Quota tiers", html: `
      <p>Microsoft documents quota tiers: a Free tier and Tiers 1 through 6, with Tier 6 offering the highest quotas. The starting tier depends on usage and the subscription’s relationship with Microsoft, including Enterprise Agreement status. Tiers can rise automatically as consumption grows. Free tier subscriptions are documented as not eligible for quota increases. Some subscription offers stay on the Free tier.</p>
      <p>Check the subscription’s current tier with the method Microsoft documents on the quotas page, and read the model’s tier table before you promise a TPM number to your own users. ${BRAND} account tiers used in business capacity conversations are T3–T6. Those labels are not a substitute for the Microsoft table on a subscription you control.</p>` },
    { h: "How quota becomes a deployment limit", html: `
      <p>Quota is the pool. When you create a deployment, you assign tokens-per-minute from that pool. The assigned TPM becomes the deployment’s token rate limit. RPM is derived from that assignment; the ratio varies by model. Microsoft’s quota how-to says you do not independently dial TPM and RPM as unrelated numbers. If the pool is fully assigned, a new deployment needs TPM freed from another deployment or an approved increase.</p>
      <p>Quota increase requests are reviewed. Approval is not automatic. Free tier subscriptions are not eligible. If your own subscription cannot get the quota you need on the timeline you need, a business buyer may instead request prepaid Azure official-relay or official-key capacity. Pricing is quoted per model and supply type on <a href="/pricing">/pricing</a>.</p>` },
    { h: "How TokenDesk fits a quota problem", html: `
      <p>${BRAND} does not replace Microsoft’s quota system on a subscription you own. If you buy through ${BRAND}, the commercial terms are B2B only, no minimum order, USDT or corporate bank transfer, key delivered immediately after payment, prepaid usage, and refundable unused balance. On ${BRAND}'s side there is no TPM limit and no region limit. Upstream Azure limits can still apply to the channel you are quoted. Ask what the quote covers, and verify with a real call.</p>
      <p>Related reading: <a href="/blog/azure-openai-quota-tiers-t3-t6-vs-openai">Azure quota tiers vs OpenAI usage tiers</a> and <a href="/tpm-rate-limit">TPM rate limits</a>. Request capacity on <a href="/contact">/contact</a>.</p>` },
  ],
  faqs: [
    ["What is Azure OpenAI quota?", "The capacity Microsoft assigns, primarily at subscription scope, that limits how much model throughput you can deploy and use. Check the current tables on Microsoft Learn."],
    ["Are Azure OpenAI quotas the same as rate limits?", "Quota is the pool. A deployment’s TPM and RPM rate limits come from the quota assigned to that deployment. Request-time 429s are the rate limit enforcing that assignment."],
    ["Where do I see my quota?", "Use the Foundry or Azure quota views and the control-plane method Microsoft documents, and compare with the quotas and limits page for your model and tier."],
    ["Can Free tier subscriptions request more quota?", "Microsoft documents that Free tier (Tier 0) subscriptions are not eligible for quota increases."],
    ["Does TokenDesk set Azure quota on my subscription?", "No. TokenDesk sells prepaid B2B access. Pricing is quoted per model and supply type. On TokenDesk’s side there is no TPM limit and no region limit; upstream limits can still apply."],
  ],
  related: [
    ["/azure-openai-rate-limits", "Guide", "Azure rate limits", "RPM, TPM, and 429 behavior."],
    ["/azure-openai-s0-pricing-tier", "Guide", "S0 pricing tier", "What Standard S0 does and does not change."],
    ["/blog/azure-openai-quota-tiers-t3-t6-vs-openai", "Blog", "T3–T6 vs OpenAI tiers", "Two different capacity ladders."],
    ["/compare/azure-openai", "Existing", "Azure vs OpenAI API", "Product-path comparison."],
  ],
});

add({
  path: "/azure-openai-rate-limits",
  title: "Azure OpenAI Rate Limits and Token Limits",
  description: "Azure OpenAI rate limits, token limits, and max tokens: how RPM and TPM work, why 429s happen, and where to check the current model limits.",
  keywords: "azure openai rate limits, azure openai limits, azure openai token limit, azure openai max tokens",
}, {
  eyebrow: "Azure OpenAI limits",
  h1: "Azure OpenAI rate limits, token limits, and max tokens",
  lead: "Azure OpenAI rate limits cap how fast a deployment can accept requests and tokens. Searches for Azure OpenAI limits, Azure OpenAI rate limit, OpenAI Azure rate limits, Azure OpenAI token limits, Azure OpenAI max tokens, and Azure OpenAI limit usually hit the same wall: a 429, a truncated answer, or a deployment that will not take more TPM. These are related limits, and they are not one number.",
  sections: [
    { h: "Rate limits versus context limits", html: `
      <p>A <strong>rate limit</strong> is a speed cap: requests per minute and tokens per minute on a deployment. A <strong>token limit</strong> or <strong>max tokens</strong> question is often about the model’s context window or the maximum output you asked for in one request. Microsoft’s quotas page says the maximum prompt tokens per request varies per model and points to the Azure OpenAI models documentation. Look up the model you deployed. Do not assume one max-token value for every GPT model on Azure.</p>
      <p>You can be under the per-request context limit and still receive a 429 because the deployment’s TPM or RPM is exhausted. You can also set <code>max_tokens</code> high enough that answers truncate or costs jump, without that setting being the deployment’s TPM quota. Quota assignment is explained on <a href="/azure-openai-quota">/azure-openai-quota</a>.</p>` },
    { h: "How Azure enforces TPM and RPM", html: `
      <p>Microsoft’s quota how-to says the TPM assigned to a deployment maps to the tokens-per-minute rate limit on inference. RPM is enforced as well, proportional to that TPM assignment, with a ratio that varies by model. When the deployment reaches its TPM limit, further requests receive HTTP 429 until capacity frees up. RPM is evaluated over short windows, so a burst can 429 even when the one-minute average looks acceptable.</p>
      <p>Microsoft also documents that token rate-limit calculations use actual input and generated tokens rather than reserving the full <code>max_tokens</code> value. That differs from older OpenAI behavior some teams still plan around. Confirm the current rule on ${ext("https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota", "Manage Azure OpenAI quota")} before you tune clients. Official OpenAI limits are a different system: <a href="/openai-api-rate-limits">OpenAI API rate limits</a>.</p>` },
    { h: "Why 429s appear below the dashboard number", html: `
      <p>Microsoft notes that 429 responses can appear even when token metrics look below quota. Short-window enforcement, shared subscription pools, and retries all contribute. A retry storm multiplies requests. Log the status, the error body, and the deployment name. Spread traffic. Use backoff. If the deployment’s assigned TPM is simply too small, raise the assignment within remaining quota or request more quota through Microsoft’s process.</p>
      <p>Dynamic quota, where documented for a deployment, can allow use of extra capacity when it is available. It is not a guarantee. Read the deployment settings in the portal for the resource you actually call. Azure deployment names matter: the API call uses the deployment name, which may differ from the model id.</p>` },
    { h: "Other Azure OpenAI limits buyers mix up", html: `
      <p>The quotas reference also lists resource counts, batch file limits, assistant file limits, and similar ceilings. Those are real limits, but they are not the chat rate limit. “Azure OpenAI limit” in a support ticket should say which one failed: deployment TPM, deployment RPM, context length, batch enqueue, or resource quota. The reference is ${ext("https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits", "Quotas and limits")}.</p>
      <p>S0 does not remove these limits. Standard S0 is the resource pricing tier. See <a href="/azure-openai-s0-pricing-tier">/azure-openai-s0-pricing-tier</a>. OpenAI platform limits on the other path are on <a href="/openai-api-usage-tiers">/openai-api-usage-tiers</a>.</p>` },
    { h: "If your own deployment keeps hitting the limit", html: `
      <p>First, measure peak TPM from real traffic, not from the daily average. Second, check assigned deployment TPM and remaining subscription quota. Third, request an increase if the subscription tier allows it. Fourth, if the business needs prepaid access without running that quota process, request a quote. ${BRAND} sells to B2B customers only, with no minimum order. On ${BRAND}'s side there is no TPM limit and no region limit. The upstream channel can still have limits; the quote should say what you are buying.</p>
      <p>Pricing is per model and supply type on <a href="/pricing">/pricing</a>. Payment is USDT or corporate bank transfer, and the key is delivered immediately after payment. See also <a href="/tpm-rate-limit">what a TPM rate limit is</a>.</p>` },
  ],
  faqs: [
    ["What are Azure OpenAI rate limits?", "Per-deployment caps on requests per minute and tokens per minute, derived from the quota assigned to that deployment. Exceeding them returns HTTP 429."],
    ["What is the Azure OpenAI max tokens value?", "It depends on the model. Microsoft says maximum prompt tokens per request vary by model. Check the Azure OpenAI models documentation for the model you deployed."],
    ["Why do I get 429 when usage looks under the limit?", "Azure evaluates rate over short windows, and subscription quota can be shared. Bursts and retries can 429 even if a one-minute chart looks fine."],
    ["Are OpenAI Azure rate limits the same as OpenAI API limits?", "No. Azure OpenAI limits follow Azure quota and deployment assignment. OpenAI API limits follow OpenAI organization usage tiers."],
    ["Can TokenDesk remove Azure’s published limits?", "TokenDesk’s side has no TPM limit and no region limit. Upstream platform limits can still apply. Confirm the channel on your quote."],
  ],
  related: [
    ["/azure-openai-quota", "Guide", "Azure OpenAI quota", "Subscription quota and tiers."],
    ["/tpm-rate-limit", "Guide", "TPM rate limit", "What TPM and RPM mean."],
    ["/openai-api-rate-limits", "Guide", "OpenAI API rate limits", "The OpenAI platform’s separate limits."],
    ["/azure-openai-s0-pricing-tier", "Guide", "S0 pricing tier", "Why S0 is not a rate-limit upgrade."],
  ],
});

add({
  path: "/azure-openai-s0-pricing-tier",
  title: "Azure OpenAI S0 Pricing Tier Explained",
  description: "Azure OpenAI S0 pricing tier: Standard S0 is the resource SKU, billed by usage, and separate from quota tiers and rate limits.",
  keywords: "azure openai s0 pricing tier, azure openai s0, standard s0",
}, {
  eyebrow: "S0 pricing tier",
  h1: "Azure OpenAI S0 pricing tier: what Standard S0 means",
  lead: "The Azure OpenAI S0 pricing tier shows up when you create a resource, in CLI examples as <code>--sku s0</code>, and in billing questions. It is the Standard resource SKU. It is not a quota tier, and it is not a promise of a particular tokens-per-minute limit. This page separates those ideas and points to Microsoft’s current pricing and quota docs.",
  sections: [
    { h: "S0 is the resource SKU", html: `
      <p>Microsoft’s classic resource-creation guide says that, currently, only the Standard tier is available for Azure OpenAI, and it links to the Azure OpenAI pricing page for prices. The Azure CLI example creates the account with <code>--sku s0</code>. PowerShell uses <code>-SkuName S0</code>. In the portal this appears as the pricing tier on the resource, often labelled Standard S0.</p>
      <p>Source: ${ext("https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/create-resource", "Create an Azure OpenAI resource")} and ${ext("https://azure.microsoft.com/en-us/pricing/details/azure-openai/", "Azure OpenAI pricing")}. If the portal you use has moved to a newer Foundry resource type, follow the labels in that portal and still treat S0 as the standard SKU name used in those creation examples.</p>` },
    { h: "What S0 does not change", html: `
      <p>Choosing S0 does not select Tier 3 or Tier 6 quota. Quota tiers are a separate Microsoft system described on the ${ext("https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits", "quotas and limits")} page. S0 also does not set your deployment’s TPM. You assign TPM when you deploy a model, within remaining quota. Rate limits then follow that assignment. See <a href="/azure-openai-quota">Azure OpenAI quota</a> and <a href="/azure-openai-rate-limits">Azure OpenAI rate limits</a>.</p>
      <p>There is no documented S1 upgrade path that raises chat rate limits by changing the resource SKU. Microsoft Q&amp;A threads repeatedly show the pricing tier fixed at Standard S0, with quota increases handled through the quota process instead. Use the Learn docs, not a forum answer, as the authority, and re-check if Microsoft later adds a SKU.</p>` },
    { h: "How S0 usage is priced", html: `
      <p>Azure OpenAI pricing is documented as Standard pay-as-you-go for input and output tokens, Provisioned throughput units for reserved capacity, and Batch for eligible deployments at a lower rate. Deployment types — Global, Data Zone, and Regional — also affect price and data processing. S0 is the resource tier under which those usage meters run. The dollar amounts are on Microsoft’s pricing page and vary by model, deployment type, and agreement. This page does not restate a full price list that can go stale.</p>
      <p>If you are comparing Azure list prices with a supplier quote, keep the deployment type the same. A Global Standard list price is not the same meter as a regional deployment. ${BRAND} quotes its own price per model and supply type on <a href="/pricing">/pricing</a>.</p>` },
    { h: "S0 and the limits people actually hit", html: `
      <p>A new S0 resource still receives whatever default quota the subscription’s quota tier allows. If that quota is small, chat calls 429 even though the pricing tier is the normal Standard S0. The fix is quota and deployment TPM, not a different S-number. Free-tier subscriptions are documented as ineligible for quota increases.</p>
      <p>Also remember the API uses your deployment name. Creating an S0 resource does not deploy a model by itself. You still create a deployment, assign TPM, and call that deployment name.</p>` },
    { h: "Buying Azure-backed access without managing S0 yourself", html: `
      <p>Some businesses want GPT through an Azure official relay or an Azure official key and do not want to operate the resource. ${BRAND} quotes that access per model and supply type. B2B customers only, no minimum order, USDT or corporate bank transfer, key delivered immediately after payment, prepaid balance, unused balance refundable. Official-relay keys can receive about $10 of test credit; official keys have no trial. On ${BRAND}'s side there is no TPM limit and no region limit. Account tiers are T3–T6.</p>
      <p>Compare paths on <a href="/compare/azure-openai">/compare/azure-openai</a>, then <a href="/contact">request a quote</a>. For OpenAI’s own capacity products, see <a href="/openai-scale-tier-priority">Scale Tier, service tier, and priority</a>.</p>` },
  ],
  faqs: [
    ["What is the Azure OpenAI S0 pricing tier?", "S0 is the Standard SKU used when creating an Azure OpenAI resource. Microsoft’s creation guide says only the Standard tier is currently available."],
    ["Does upgrading from S0 raise rate limits?", "S0 is not a quota tier. Rate limits follow quota and the TPM assigned to a deployment. Request quota through Microsoft’s quota process."],
    ["Is there an Azure OpenAI S1 tier?", "The official creation guide documents Standard as the available pricing tier, and CLI examples use SKU S0. Re-check Microsoft Learn if you see a different SKU in your portal."],
    ["Where is S0 pricing published?", "On the Azure OpenAI pricing page. Token prices depend on model and deployment type."],
    ["Can I buy Azure-backed GPT access from TokenDesk?", `Yes, as a B2B prepaid quote per model and supply type. See <a class="underline text-emerald-300" href="/pricing">/pricing</a> and <a class="underline text-emerald-300" href="/contact">/contact</a>.`],
  ],
  related: [
    ["/azure-openai-quota", "Guide", "Azure OpenAI quota", "Quota tiers sit beside the S0 SKU."],
    ["/azure-openai-rate-limits", "Guide", "Azure rate limits", "TPM and RPM after you deploy."],
    ["/compare/azure-openai", "Existing", "Azure vs OpenAI", "When the Azure path is the right product."],
    ["/pricing", "Buying", "Pricing", "Quoted per model and supply type."],
  ],
});

add({
  path: "/openai-api-rate-limits",
  title: "OpenAI API Rate Limits and Usage Limits",
  description: "OpenAI API rate limits, usage limits, and OpenAI limits explained: RPM, TPM, 429 errors, and where to check your organization’s current caps.",
  keywords: "openai api rate limits, openai rate limits, openai api limits, openai api usage limits, open ai rate limits",
}, {
  eyebrow: "OpenAI rate limits",
  h1: "OpenAI API rate limits, usage limits, and how to check yours",
  lead: "OpenAI API rate limits restrict how many requests and tokens an organization or project can use in a period. Searches for OpenAI rate limits, OpenAI API limits, OpenAI API usage limits, OpenAI limits, and Open AI rate limits are usually trying to explain a 429 or to plan capacity. The live limits are on OpenAI’s documentation and on your organization’s Limits page. This guide explains the system without freezing a number that your account may not have.",
  sections: [
    { h: "What OpenAI rate-limits", html: `
      <p>OpenAI’s ${ext("https://developers.openai.com/api/docs/guides/rate-limits", "rate limits guide")} lists RPM (requests per minute), RPD (requests per day), TPM (tokens per minute), TPD (tokens per day), IPM (images per minute), and audio minutes for some streaming models. You hit whichever limit fills first. A burst of tiny requests can exhaust RPM while TPM is still mostly unused.</p>
      <p>Limits apply to organizations and projects, and they vary by model. Some model families share a limit. Long-context requests can have a separate limit. Batch and background jobs have a queued-input-token limit that is distinct from synchronous RPM and TPM. Vector store ingestion has its own per-store request limit. Read the guide for the limit that matches the endpoint you call.</p>` },
    { h: "Usage limits are not the same as rate limits", html: `
      <p>OpenAI also sets an approved monthly usage limit for each organization. That monthly cap is separate from the spend limits you configure yourself. A spend alert notifies you. A hard spend limit makes affected requests return 429. Help Center articles on usage and spend limits tell you to inspect the error before you add credits or retry. A 429 can mean a temporary rate limit, an exhausted balance, or a spend or usage cap.</p>
      <p>Usage tiers — Build, Launch, and Grow, plus Free where available — describe how rate limits and monthly usage limits step up. The dedicated explanation is <a href="/openai-api-usage-tiers">OpenAI API usage tiers</a>. Your organization’s Limits page is the authority for the tier and the model limits you actually have.</p>` },
    { h: "How to read the limit you are on", html: `
      <p>In the developer console, open organization limits and review rate limits per model. At runtime, responses can include <code>x-ratelimit-limit-requests</code>, <code>x-ratelimit-remaining-tokens</code>, reset headers, and project token headers when a project limit applies. A temporary 429 may include <code>Retry-After</code>. If <code>x-should-retry</code> is false, stop retrying. Log these headers; they tell you which limit fired.</p>
      <p>OpenAI documents that rate limits can be enforced on shorter windows than one minute. A limit of 60 RPM can still 429 if requests arrive in a burst. Pace traffic. The practical client guide is <a href="/tpm-rate-limit">TPM rate limit</a>.</p>` },
    { h: "429, slow_down, and overload", html: `
      <p>Not every failure is “you are out of quota.” OpenAI documents <code>slow_down</code> when request rate rises too quickly, and <code>server_is_overloaded</code> with HTTP 503 when the model is temporarily overloaded. Official SDKs retry temporary failures with backoff. Each unsuccessful attempt can still count toward the per-minute limit. Billing errors can also return 429; adding retries will not fix an exhausted balance or a hard spend limit.</p>
      <p>Mitigations that match the docs: exponential backoff, respect retry headers, avoid huge unused output allowances where they affect your token accounting, move offline work to Batch, and set alerts before users see errors. A longer planning article is <a href="/blog/openai-api-rate-limits-usage-tiers">OpenAI rate limits and usage tiers</a>.</p>` },
    { h: "When the organization’s limit is the bottleneck", html: `
      <p>If backoff is in place and the Limits page shows a ceiling below your peak minute, you can wait for a tier change, request a higher usage limit where OpenAI offers that, or add another labelled channel. Azure OpenAI limits are separate; raising an OpenAI tier does not raise Azure quota. See <a href="/azure-openai-rate-limits">Azure OpenAI rate limits</a>.</p>
      <p>${BRAND} sells prepaid access to B2B customers only, with no minimum order. On ${BRAND}'s side there is no TPM limit and no region limit. That statement is about ${BRAND}'s own gateway controls. It does not rewrite OpenAI’s published limits for an official OpenAI organization you operate yourself. Pricing is quoted per model and supply type on <a href="/pricing">/pricing</a>. <a href="/contact">Contact</a> with the models you call.</p>` },
  ],
  faqs: [
    ["What are OpenAI API rate limits?", "Caps on requests, tokens, and some other units over time, applied per organization and project and varying by model. Check your Limits page for the numbers on your account."],
    ["Are OpenAI API usage limits the same as rate limits?", "No. Monthly usage limits and the spend limits you set are separate from RPM and TPM. A 429 can come from any of them."],
    ["Where do I see my OpenAI limits?", "Settings, Organization, Limits in the OpenAI developer console, and the rate-limit headers on API responses."],
    ["Do extra API keys raise rate limits?", "No. Keys in the same organization or project share that scope’s limits."],
    ["Does TokenDesk publish OpenAI’s limit table as a guarantee?", "No. OpenAI’s docs and your Limits page are authoritative. TokenDesk’s side has no TPM limit and no region limit."],
  ],
  related: [
    ["/openai-api-usage-tiers", "Guide", "OpenAI usage tiers", "Build, Launch, and Grow."],
    ["/tpm-rate-limit", "Guide", "TPM rate limit", "How to avoid hitting TPM and RPM."],
    ["/blog/openai-api-rate-limits-usage-tiers", "Blog", "Rate limits article", "Longer planning notes and tier tables."],
    ["/azure-openai-rate-limits", "Guide", "Azure rate limits", "Azure’s separate limit system."],
  ],
});

add({
  path: "/openai-api-usage-tiers",
  title: "OpenAI API Usage Tiers and Tier Limits",
  description: "OpenAI API tiers, tier limits, and usage tiers explained: Build, Launch, and Grow, what changes at each tier, and where to confirm your limits.",
  keywords: "openai api tiers, openai tier limits, openai usage tiers, openai tiers, openai tier",
}, {
  eyebrow: "OpenAI usage tiers",
  h1: "OpenAI API usage tiers, tier limits, and what a tier changes",
  lead: "OpenAI usage tiers are the account ladder behind rate limits and monthly usage limits. People search for OpenAI API tiers, OpenAI tier limits, OpenAI usage tiers, OpenAI tiers, and OpenAI tier when a new organization is capped or when a paid account still 429s. Tiers describe limits. They do not, by themselves, grant every model.",
  sections: [
    { h: "The current paid tiers", html: `
      <p>OpenAI’s ${ext("https://developers.openai.com/api/docs/guides/rate-limits", "rate limits guide")} documents three paid usage tiers: Build, Launch, and Grow. The organization upgrades automatically as total credit purchases reach each threshold. The same guide lists qualification amounts and monthly usage limits: Build at $5 in credit purchases and a $500 monthly usage limit, Launch at $100 and $5,000, and Grow at $500 and $200,000. Free tier access, where offered, depends on allowed geography and has its own monthly usage limit. Confirm these figures on the live guide before you rely on them; OpenAI has changed the tier structure before.</p>
      <p>Older articles that say Tier 1 through Tier 5 are describing a previous ladder. OpenAI’s help center says existing paid organizations were moved onto the new names. If your console shows Build, Launch, or Grow, use the current docs.</p>` },
    { h: "What tier limits actually control", html: `
      <p>A higher tier generally means higher rate limits across models, and a higher approved monthly usage limit. It does not mean unlimited use. Model rate limits still apply. OpenAI publishes example Standard RPM and TPM rows for model families on the rate limits guide, and tells you to open Settings, Organization, Limits for the limits on your account. Ultrafast processing has its own limits. A model’s presence in a rate-limit table does not prove your project can call that model.</p>
      <p>Help Center guidance also says an organization may be moved to Grow based on usage history and other account factors, even before the listed purchase threshold. Check the Limits page rather than assuming the threshold table is the only path.</p>` },
    { h: "Tier limits versus spend limits you set", html: `
      <p>The monthly usage limit OpenAI approves is not the same control as a spend alert or a hard spend limit you configure. You can raise a self-imposed spend limit and still sit under the organization’s approved usage limit. You can also have TPM headroom and still stop because the monthly usage limit or a hard spend limit was reached. The error body matters. See <a href="/openai-api-rate-limits">OpenAI API rate limits</a> and <a href="/ai-api-budget-limits">AI API budget limits</a>.</p>` },
    { h: "Planning around tier limits", html: `
      <p>Estimate peak requests per minute and tokens per request, multiply, and compare with the TPM and RPM on your Limits page for that model. Add headroom for retries. If the peak exceeds the tier, you can reduce tokens per request, move work to Batch, shift simple calls to a smaller model, or wait for the tier to rise. Scale Tier and Reserved Tier are separate capacity products for eligible enterprise customers; see <a href="/openai-scale-tier-priority">Scale Tier, service tier, and priority</a>.</p>
      <p>Azure OpenAI uses quota tiers, not OpenAI’s Build, Launch, and Grow names. The comparison article is <a href="/blog/azure-openai-quota-tiers-t3-t6-vs-openai">Azure quota tiers vs OpenAI usage tiers</a>.</p>` },
    { h: "Buying capacity without waiting on a tier", html: `
      <p>Some B2B teams want prepaid access while an official organization is still on a low tier. ${BRAND} quotes pricing per model and supply type. There is no minimum order. Payment is USDT or corporate bank transfer. The key is delivered immediately after payment. Unused balance is refundable. On ${BRAND}'s side there is no TPM limit and no region limit. Account tiers are T3–T6. That is ${BRAND}'s account labelling, not OpenAI’s Build, Launch, and Grow ladder.</p>
      <p>Review <a href="/pricing">/pricing</a> and <a href="/contact">/contact</a>. For the longer December 2026 planning notes, read <a href="/blog/openai-api-rate-limits-usage-tiers">the rate-limits article</a>.</p>` },
  ],
  faqs: [
    ["What are the current OpenAI API usage tiers?", "OpenAI documents paid tiers named Build, Launch, and Grow, plus Free where available. Confirm qualification amounts and limits on the official rate limits guide."],
    ["Do OpenAI tier limits unlock every model?", "No. OpenAI states that a rate-limit entry does not confirm model access. Check model availability separately."],
    ["Where do I see my OpenAI tier?", "On the organization’s Limits page in the OpenAI developer console."],
    ["Are OpenAI tiers the same as Azure quota tiers?", "No. They are different ladders on different platforms."],
    ["What are TokenDesk account tiers?", "TokenDesk account tiers are T3–T6. Pricing is quoted per model and supply type."],
  ],
  related: [
    ["/openai-api-rate-limits", "Guide", "OpenAI API rate limits", "RPM, TPM, and 429 handling."],
    ["/openai-scale-tier-priority", "Guide", "Scale Tier and priority", "Capacity products beyond standard tiers."],
    ["/blog/openai-api-rate-limits-usage-tiers", "Blog", "Rate limits article", "Tier tables and capacity planning."],
    ["/azure-openai-quota", "Guide", "Azure OpenAI quota", "Azure’s quota-tier ladder."],
  ],
});

add({
  path: "/openai-scale-tier-priority",
  title: "OpenAI Scale Tier, Service Tier, and Priority",
  description: "OpenAI Scale Tier, service tier, and priority processing explained, including Fast mode and Reserved Tier, and how they differ from usage tiers.",
  keywords: "openai scale tier, openai service tier, openai priority",
}, {
  eyebrow: "Scale Tier and priority",
  h1: "OpenAI Scale Tier, service tier, and priority processing",
  lead: "OpenAI Scale Tier, service tier, and priority are capacity and processing choices, not the same thing as Build, Launch, and Grow usage tiers. This page separates those products using OpenAI’s current docs, including the rename of priority processing to Fast mode and the Reserved Tier path for newer models.",
  sections: [
    { h: "Service tier is the request setting", html: `
      <p>On Chat Completions and Responses, OpenAI documents a <code>service_tier</code> parameter. Values include <code>auto</code>, <code>default</code>, <code>flex</code>, <code>scale</code>, <code>priority</code>, and <code>fast</code>. If you omit it or send <code>auto</code>, the project setting applies. <code>default</code> is standard processing. <code>flex</code> is Flex processing. The response reports the tier that actually served the request, which can differ from the value you sent.</p>
      <p>API reference: ${ext("https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create", "Chat Completions create")}. Project settings can restrict which tiers a project may use. An invalid tier returns an error rather than silently falling back in every case. Check the error guide if a request is rejected for <code>service_tier</code>.</p>` },
    { h: "Priority processing and Fast mode", html: `
      <p>OpenAI’s ${ext("https://developers.openai.com/api/docs/guides/fast-mode", "Fast mode guide")} says priority processing was renamed Fast mode on July 30, 2026. On supported models, <code>service_tier: "priority"</code> and <code>service_tier: "fast"</code> have the same effect. For GPT-5.6 and earlier models, the response can still show <code>priority</code> even when the request said <code>fast</code>. Fast mode costs more per token than Standard and is aimed at lower latency for steady interactive traffic.</p>
      <p>Fast mode shares rate limits with Standard for a given model. If traffic ramps too quickly, OpenAI may serve some Fast requests at standard speed and charge standard rates; the response then shows <code>service_tier: "default"</code>. The guide’s rule of thumb is to increase traffic by no more than 50 percent every 15 minutes once you are around 1 million input TPM. Confirm the live guide; the exact threshold can vary.</p>` },
    { h: "Scale Tier", html: `
      <p>OpenAI’s ${ext("https://openai.com/api-scale-tier/", "Scale Tier page")} describes Scale Tier as an enterprise offering: you purchase token units for a model snapshot, for a minimum term, to get more predictable latency and a documented uptime SLA on that traffic. Purchased Scale Tier quota is added to rate limits. Spillover beyond Scale Tier can be processed on the regular path, and OpenAI documents automatic spillover to Fast mode as of July 2026. Scale Tier is documented as available on models released before GPT-5.6. For GPT-5.6 and later, OpenAI points to Reserved Tier.</p>
      <p>Scale Tier prices and bundle sizes are listed on that OpenAI page and change by model. Use the live page. Do not treat a copied bundle price as a TokenDesk quote.</p>` },
    { h: "Reserved Tier for newer models", html: `
      <p>OpenAI’s ${ext("https://developers.openai.com/api/docs/guides/reserved-tier", "Reserved Tier guide")} describes reserved capacity for a specific model, denominated in dollars per minute, for enterprise customers. Eligible Standard and Fast usage within the reservation is covered by the reservation; usage above it is pay-as-you-go and still subject to usual rate limits. Batch and Flex are documented as outside Reserved Tier. Access is through OpenAI sales, then Capacity Management.</p>
      <p>Usage tiers still matter underneath these products. A service tier does not replace the need to understand <a href="/openai-api-usage-tiers">OpenAI usage tiers</a> and <a href="/openai-api-rate-limits">rate limits</a>.</p>` },
    { h: "What to ask a supplier instead", html: `
      <p>${BRAND} does not sell OpenAI Scale Tier, Fast mode, or Reserved Tier as OpenAI products. If you need prepaid GPT access, ${BRAND} quotes pricing per model and supply type. B2B only, no minimum order, USDT or corporate bank transfer, key delivered immediately after payment, unused balance refundable. On ${BRAND}'s side there is no TPM limit and no region limit. Ask the quote to name the supply type and the model ids.</p>
      <p>See <a href="/pricing">/pricing</a> and <a href="/contact">/contact</a>. If your issue is ordinary 429s rather than a capacity product, start with <a href="/tpm-rate-limit">TPM rate limits</a>.</p>` },
  ],
  faqs: [
    ["What is OpenAI Scale Tier?", "An enterprise capacity purchase of token units for eligible model snapshots, documented by OpenAI for models released before GPT-5.6. Newer models use Reserved Tier."],
    ["What is an OpenAI service tier?", "The processing mode for a request, set with service_tier or by project default. Examples include default, flex, scale, priority, and fast."],
    ["Is OpenAI priority the same as Fast mode?", "OpenAI says priority processing was renamed Fast mode on July 30, 2026, and that priority and fast have the same effect on supported models."],
    ["Does Fast mode raise rate limits?", "No. OpenAI documents that Fast mode shares the model’s rate limits with Standard processing."],
    ["Does TokenDesk sell OpenAI Scale Tier?", "No. TokenDesk quotes prepaid API access per model and supply type. Contact TokenDesk for a quote."],
  ],
  related: [
    ["/openai-api-usage-tiers", "Guide", "Usage tiers", "Build, Launch, and Grow."],
    ["/openai-api-rate-limits", "Guide", "Rate limits", "Limits that still apply under Fast mode."],
    ["/tpm-rate-limit", "Guide", "TPM rate limit", "Client-side ways to stay under TPM."],
    ["/pricing", "Buying", "Pricing", "Quoted per model and supply type."],
  ],
});

add({
  path: "/tpm-rate-limit",
  title: "TPM Rate Limit: What TPM and RPM Mean",
  description: "What a TPM rate limit is, how RPM differs, and how to avoid hitting tokens-per-minute and requests-per-minute caps on AI APIs.",
  keywords: "tpm rate limit, tpm, rpm, tokens per minute",
}, {
  eyebrow: "TPM rate limit",
  h1: "TPM rate limit: what TPM and RPM are, and how to avoid hitting them",
  lead: "A TPM rate limit is a tokens-per-minute cap. RPM is requests per minute. AI APIs enforce both, and the one you hit first depends on request size and burst shape. This page defines the terms, shows how to estimate peak TPM, and lists client habits that prevent avoidable 429 errors.",
  sections: [
    { h: "TPM and RPM in one minute of traffic", html: `
      <p>RPM counts calls. TPM counts tokens those calls consume. Ten requests of 20,000 tokens are 10 RPM and 200,000 TPM. Two hundred requests of 100 tokens are 200 RPM and 20,000 TPM. A chatty client with tiny prompts usually hits RPM first. A retrieval or coding client with large prompts usually hits TPM first. OpenAI’s rate limits guide uses this distinction explicitly, and Azure assigns deployment limits in TPM with RPM derived from that assignment.</p>
      <p>Other meters exist — requests per day, tokens per day, images per minute — but TPM and RPM are the pair most production 429s refer to. Platform-specific pages: <a href="/openai-api-rate-limits">OpenAI API rate limits</a> and <a href="/azure-openai-rate-limits">Azure OpenAI rate limits</a>.</p>` },
    { h: "How to estimate the TPM you need", html: `
      <p>For each feature, measure input tokens, including system prompt and retrieved context, plus typical output tokens. Measure peak requests in the busiest minute, not the daily average. Multiply peak RPM by tokens per request. Add headroom for retries and growth. Then compare that TPM, and the peak RPM, with the limit on the account or deployment you will actually call.</p>
      <p>Do this per model. Limits are usually per model or per shared model group. Moving easy traffic to a smaller model frees TPM on the flagship. Batch offline work so it does not compete with interactive TPM, where the platform gives Batch its own queue.</p>` },
    { h: "Why you hit the limit even when the average looks safe", html: `
      <p>Both OpenAI and Azure document enforcement on windows shorter than a minute. A smooth average can still burst. Retries multiply the burst. Parallel workers that start together create a spike at the top of the minute. Streaming does not remove the limit; it only changes when you see tokens arrive.</p>
      <p>On Azure, Microsoft documents that rate-limit token counts follow actual tokens, not the full <code>max_tokens</code> reservation. On OpenAI, check the current rate limits guide for how tokens are counted, because client advice copied from older posts may be stale. In both cases, an oversized output allowance still costs money when the model generates those tokens.</p>` },
    { h: "How to avoid hitting TPM and RPM limits", html: `
      <p>Pace requests with a queue instead of unbounded parallelism. Retry with exponential backoff and jitter, and honor <code>Retry-After</code>. Cap concurrency per model. Cache stable prompt prefixes when the model supports caching. Trim retrieved context. Set a realistic output limit. Split keys only when they map to separate limit scopes; extra keys in the same OpenAI project do not add TPM. Watch rate-limit headers and alert before the remaining budget hits zero.</p>
      <p>If the measured peak is above the platform limit, client tuning is not enough. Raise quota or tier where the platform allows it, or add another labelled channel. See <a href="/openai-api-usage-tiers">OpenAI usage tiers</a> and <a href="/azure-openai-quota">Azure OpenAI quota</a>.</p>` },
    { h: "TPM on TokenDesk’s side", html: `
      <p>On ${BRAND}'s side there is no TPM limit and no region limit. That is a statement about ${BRAND}'s own controls for B2B customers. It is not a statement that OpenAI, Azure, or another upstream has deleted its published limits. If your quote uses an official key on a platform you or the channel operates, that platform’s TPM and RPM can still apply. Measure, then ask.</p>
      <p>${BRAND} serves B2B customers only, with no minimum order. Pricing is quoted per model and supply type on <a href="/pricing">/pricing</a>. Payment is USDT or corporate bank transfer. The key is delivered immediately after payment. Unused balance is refundable. <a href="/contact">Contact</a> with peak traffic if you want the quote to reflect the workload.</p>` },
  ],
  faqs: [
    ["What is a TPM rate limit?", "A cap on tokens per minute. It is separate from RPM, which caps requests per minute. You can hit either one first."],
    ["How do I calculate TPM?", "Peak requests per minute times tokens per request, including input and output, plus headroom for retries."],
    ["Do more API keys increase TPM?", "Not when the keys share the same organization, project, or deployment limit. Check the platform’s scope."],
    ["How do I avoid TPM 429 errors?", "Queue and pace traffic, back off on 429, reduce tokens per request, cache prefixes, and keep peak TPM under the limit you actually have."],
    ["Does TokenDesk impose a TPM limit?", "On TokenDesk’s side there is no TPM limit and no region limit. Upstream platform limits can still apply."],
  ],
  related: [
    ["/openai-api-rate-limits", "Guide", "OpenAI rate limits", "OpenAI’s RPM and TPM system."],
    ["/azure-openai-rate-limits", "Guide", "Azure rate limits", "Deployment TPM and RPM on Azure."],
    ["/ai-api-budget-limits", "Guide", "Budget limits", "Spend caps versus rate limits."],
    ["/openai-api-usage-tracking", "Guide", "Usage tracking", "Charts that show token spikes."],
  ],
});

add({
  path: "/ai-api-budget-limits",
  title: "AI API Budget Limits, Plans, and Quotas",
  description: "AI API budget limits and API plans and quotas: spend caps, monthly usage limits, and platform quotas, and how they differ from rate limits.",
  keywords: "ai api budget limits, api plans and quotas, api spend limits",
}, {
  eyebrow: "Budget limits and quotas",
  h1: "AI API budget limits, plans, and quotas",
  lead: "AI API budget limits stop spend. API plans and quotas decide how much capacity an account may use. Rate limits decide how fast that capacity can be consumed. Teams mix these up when a 429 arrives, then change the wrong setting. This page separates the controls and shows how to check each one.",
  sections: [
    { h: "Three controls that all feel like “the API stopped”", html: `
      <p>A <strong>budget or spend limit</strong> is about money. A <strong>plan or quota</strong> is about entitlement: monthly usage allowance, subscription quota, or purchased capacity. A <strong>rate limit</strong> is about speed: TPM and RPM. OpenAI’s help center says a 429 can mean a temporary rate limit, an exhausted prepaid balance, or a spending or usage limit. Read the error before you retry or add funds.</p>
      <p>Speed problems are covered on <a href="/tpm-rate-limit">/tpm-rate-limit</a>. This page stays on money and entitlement.</p>` },
    { h: "OpenAI spend limits and usage limits", html: `
      <p>OpenAI’s ${ext("https://developers.openai.com/api/docs/guides/spend-limits", "spend limits guide")} distinguishes a spend alert, which notifies and lets traffic continue, from a hard spend limit, which returns 429 for affected requests. Those controls can be set for an organization or a project. Separately, OpenAI assigns an approved monthly usage limit based on usage tier. Raising your own hard spend limit does not automatically raise that approved usage limit. Tier context is on <a href="/openai-api-usage-tiers">/openai-api-usage-tiers</a>.</p>
      <p>Project and API-key spend limits can also stop traffic even when the organization still has budget. If only one service fails, check the project and the key, not only the organization total. Usage charts are covered on <a href="/openai-api-usage-tracking">/openai-api-usage-tracking</a>.</p>` },
    { h: "Azure quotas are not a monthly dollar budget", html: `
      <p>Azure OpenAI quota is mainly throughput capacity on a subscription, documented on Microsoft’s quotas and limits page. Azure cost budgets and alerts are a billing feature in Cost Management. You can be inside a generous Azure budget and still lack TPM quota, or have quota and still hit a cost budget you set. Check both. See <a href="/azure-openai-quota">Azure OpenAI quota</a>.</p>
      <p>Other model platforms use their own plan names. The habit is the same: find the entitlement page, the spend page, and the rate-limit page, and write down which one failed.</p>` },
    { h: "Prepaid balances as a budget", html: `
      <p>A prepaid balance is a budget you fund in advance. When the balance is gone, calls stop until you top up, unless the supplier’s rules say otherwise. That is simpler to reason about than an open postpaid account, and it still needs alerts. Track usage by key and model so one workload cannot silently consume the balance another team expected to use.</p>
      <p>${BRAND} billing is prepaid. Unused balance is refundable. B2B customers only, no minimum order. Payment is USDT or corporate bank transfer. The key is delivered immediately after payment. Bill reconciliation is available. About $10 of test credit applies to official-relay keys only; official keys have no trial.</p>` },
    { h: "A budget checklist before launch", html: `
      <p>Set a spend alert below the hard stop. Set a hard stop if a runaway loop would be worse than downtime. Give each production key its own cap where the platform allows it. Estimate monthly tokens from peak traffic, not from a quiet demo. Reconcile the first week of statements against application logs. If the platform quota is the blocker rather than money, switch to the quota guide for that platform.</p>
      <p>Pricing for ${BRAND} is quoted per model and supply type on <a href="/pricing">/pricing</a>. Ask for reconciliation terms on <a href="/contact">/contact</a>. Reseller budgets for downstream customers are discussed on <a href="/resell-ai-api">/resell-ai-api</a>.</p>` },
  ],
  faqs: [
    ["What are AI API budget limits?", "Spend controls that notify or stop API usage when a money threshold is reached. They are separate from TPM rate limits and from platform quotas."],
    ["What is the difference between API plans and quotas?", "A plan or quota is the entitlement an account has, such as a monthly usage limit or a subscription TPM pool. A budget is the money cap. A rate limit is the speed cap."],
    ["Why did a hard spend limit return 429?", "OpenAI documents that a hard spend limit makes affected requests return 429. Check the error code before treating it as a temporary rate limit."],
    ["Does a prepaid balance replace rate limits?", "No. A balance limits spend. Rate limits and upstream quotas can still stop traffic while balance remains."],
    ["Can TokenDesk reconcile usage against the balance?", "Yes. Contracts and bill reconciliation are available. Unused prepaid balance is refundable."],
  ],
  related: [
    ["/openai-api-usage-tracking", "Guide", "Usage tracking", "Charts and exports for spend."],
    ["/tpm-rate-limit", "Guide", "TPM rate limit", "Speed caps versus money caps."],
    ["/openai-api-usage-tiers", "Guide", "Usage tiers", "Monthly usage limits by tier."],
    ["/buy-ai-api-tokens", "Guide", "Buy AI API tokens", "How a prepaid balance is purchased."],
  ],
});

add({
  path: "/openai-api-usage-tracking",
  title: "OpenAI API Usage Tracking and Spend Charts",
  description: "OpenAI models API usage chart and spend tracking: where to read usage, how to filter by model and key, and how to reconcile a prepaid balance.",
  keywords: "openai models api usage chart, openai api usage, api usage tracking, openai spend",
}, {
  eyebrow: "Usage tracking",
  h1: "OpenAI API usage tracking: models, usage charts, and spend",
  lead: "An OpenAI models API usage chart is how teams see which models consumed tokens and what that usage cost. Tracking matters after the first production week, when a single average hides a spike. This page explains OpenAI’s usage and cost views, what to log in your own application, and how to reconcile spend against a prepaid balance.",
  sections: [
    { h: "Where OpenAI shows usage", html: `
      <p>OpenAI’s help article ${ext("https://help.openai.com/en/articles/10478918-reviewing-api-usage-and-costs", "Reviewing API usage and costs")} says you can review usage in the dashboard, in an API response, or through organization reporting APIs. In the API platform, Analytics and Usage show activity for the selected project. Organization analytics covers projects you are allowed to see. Dashboard times are UTC. Recent usage can take time to appear.</p>
      <p>You can filter by API source, API key, model, user, and processing tier, and group charts by project, user, or model where those controls exist. Interval controls can show tokens by day, hour, or minute. If a filter is unavailable, that is not the same as zero usage. Export is documented separately in OpenAI’s usage-dashboard export article, including CSV activity and cost data.</p>` },
    { h: "What the usage chart should answer", html: `
      <p>A useful chart answers four questions. Which model drove the tokens? Which key or project sent them? Was the spike input, cached input, or output? Did cost move with tokens, or did a higher service tier change the rate? Group by model first, then by key. Compare the spike hour with your deploy log. Playground calls count as API usage, so a debugging session can appear on the same chart as production.</p>
      <p>Programmatic cost detail is available from OpenAI’s organization costs endpoint for callers with the right admin credential. Use it if finance needs a scheduled pull rather than a screenshot. Keep admin keys off application servers.</p>` },
    { h: "Track usage in your own application too", html: `
      <p>The provider dashboard will not know your customer id or your feature name. Log model, input tokens, output tokens, cached tokens, latency, status, and request id for each call. Aggregate by hour. Alert when tokens per minute approach the limit you measured on <a href="/tpm-rate-limit">/tpm-rate-limit</a>. Alert again when daily spend crosses the budget on <a href="/ai-api-budget-limits">/ai-api-budget-limits</a>.</p>
      <p>If you call a relay, the dashboard you can open may be the supplier’s statement rather than OpenAI’s organization page. Ask how usage is exported by key and model before you depend on it for customer billing.</p>` },
    { h: "Reconcile the chart with the bill", html: `
      <p>Pick one UTC day. Sum tokens by model from your logs. Compare with the usage export. Price the difference. Common gaps are retries, streaming requests that failed after partial output, Playground use, and a model alias that routed to a different billed id. GPT-5.6 Sol list prices, for example, should be checked on OpenAI’s pricing page and on <a href="/models/gpt-5-6-sol">/models/gpt-5-6-sol</a> before you assume a cached-input rate.</p>
      <p>${BRAND} offers bill reconciliation for business customers. Usage draws down a prepaid balance. Unused balance is refundable. Contracts are available. Ask for a statement by key and model when you <a href="/contact">contact</a> us.</p>` },
    { h: "From tracking to a purchase decision", html: `
      <p>Once the chart shows a stable monthly mix, you can compare official list cost with a quoted channel. Pricing is per model and supply type on <a href="/pricing">/pricing</a>. ${BRAND} serves B2B customers only, with no minimum order. Payment is USDT or corporate bank transfer. The key is delivered immediately after payment. On ${BRAND}'s side there is no TPM limit and no region limit; still track TPM, because upstream limits and your own budgets remain real.</p>
      <p>If the chart shows spend you cannot explain, pause top-ups and reconcile first. Buying more tokens does not fix a logging gap. See <a href="/buy-ai-api-tokens">how to buy AI API tokens</a>.</p>` },
  ],
  faqs: [
    ["Where is the OpenAI API usage chart?", "In the OpenAI API platform under Analytics, Usage, or Organization analytics if you have permission. Times are shown in UTC."],
    ["Can I filter usage by model?", "Yes. OpenAI documents filters for models, API keys, projects, users, and processing tier, subject to the capability and your permissions."],
    ["Why is recent usage missing?", "OpenAI says recent usage may take time to appear. Check again later and compare with your own logs."],
    ["How do I track spend on a TokenDesk key?", "Request bill reconciliation and a usage statement by key and model. Usage draws down the prepaid balance."],
    ["Does usage tracking replace rate-limit headers?", "No. Charts explain history. Rate-limit headers and 429 bodies explain the current minute."],
  ],
  related: [
    ["/ai-api-budget-limits", "Guide", "Budget limits", "Spend caps and quotas."],
    ["/tpm-rate-limit", "Guide", "TPM rate limit", "Minute-level token spikes."],
    ["/models/gpt-5-6-sol", "Model", "GPT-5.6 Sol pricing", "Official list context for one model."],
    ["/buy-ai-api-tokens", "Guide", "Buy AI API tokens", "Fund the balance you are tracking."],
  ],
});

add({
  path: "/cursor-openai-compatible-api",
  title: "Cursor OpenAI-Compatible API Key and Base URL",
  description: "How to use a Cursor OpenAI-compatible API: custom base URL and key in the Cursor editor, what still bypasses the override, and how to verify the model.",
  keywords: "cursor openai compatible api, cursor custom base url, cursor openai api key",
}, {
  eyebrow: "Cursor compatible API",
  h1: "Cursor OpenAI-compatible API: base URL and key in the editor",
  lead: "Cursor can send some editor requests to an OpenAI-compatible API when you supply a key and, where the build allows it, a custom base URL. This page explains that setup, what to verify, and which Cursor features do not use your key. UI labels change between Cursor versions, so match the fields you see to the values from your quote.",
  sections: [
    { h: "What Cursor needs from an OpenAI-compatible API", html: `
      <p>An OpenAI-compatible API accepts a bearer key and a chat-style request at a base URL. Cursor’s own-key flow is documented by Cursor as a Models settings path: add the provider key, save it, and pick the model. OpenAI’s help article on using OpenAI models in Cursor describes the same idea for local Chat and Agent, and notes that a compatible gateway can be used when Cursor is pointed at that provider. Read Cursor’s current help page for the build you have, because menu names move.</p>
      <p>The short TokenDesk setup notes are on <a href="/docs/cursor">/docs/cursor</a>. Generic request examples are on <a href="/docs/openai-compatible">/docs/openai-compatible</a>. This page is the longer explanation of the Cursor OpenAI-compatible API path.</p>` },
    { h: "Base URL and key", html: `
      <p>After payment you receive a key and a base URL. In Cursor, open Settings, then Models, and find the API key section. Paste the key into the OpenAI key field if that is the provider path you are using. If your Cursor build shows an override for the OpenAI base URL, enable it and paste the base URL from the welcome message, including the path prefix the quote specifies. Do not invent a hostname from this website. There is no public API host published here.</p>
      <p>Add or select the model id named on the quote. A model that works in curl can still be missing from Cursor’s picker until you add that id. Send one short chat. Confirm the reply succeeds. Then check that the model you asked for is the model that answered, using <a href="/verify">/verify</a>.</p>` },
    { h: "What a custom key does not cover", html: `
      <p>OpenAI’s Cursor guidance says bring-your-own-key applies to supported local Chat and Agent features, and not to Cursor Tab, Auto routing, cloud or background agents, automations, the Cursor CLI, or Cursor’s API and SDK. Those surfaces use models supplied or routed by Cursor. If Tab still works while chat fails, that split is expected. Do not assume every Cursor feature is billed to your API key.</p>
      <p>Cursor may send own-key requests through Cursor’s servers. Treat the key as exposed to that path, and rotate it if it leaks. Cursor plan charges, if any, are Cursor’s; model tokens are billed by whoever issued the API key. A ChatGPT subscription does not pay for API usage.</p>` },
    { h: "Compatibility problems specific to editors", html: `
      <p>Editors send tool definitions, streaming, and sometimes request shapes that differ slightly from a plain SDK call. If chat works in curl but fails in Cursor, capture the error body. A 400 on tools is a format problem. A 401 is the key or the base URL. A 404 is often the model id or a missing path prefix. A 429 is a rate limit or a budget stop; see <a href="/tpm-rate-limit">/tpm-rate-limit</a> and <a href="/ai-api-budget-limits">/ai-api-budget-limits</a>.</p>
      <p>Coding sessions use many tokens because the editor resends context. Watch usage on <a href="/openai-api-usage-tracking">/openai-api-usage-tracking</a>. Claude Code is a different client; its setup is <a href="/docs/claude-code">/docs/claude-code</a>. Broader coding-tool notes are on <a href="/use-cases/ai-coding-tools">/use-cases/ai-coding-tools</a>.</p>` },
    { h: "Getting a key for Cursor", html: `
      <p>${BRAND} issues prepaid keys to B2B customers only, with no minimum order. Pricing is quoted per model and supply type on <a href="/pricing">/pricing</a>. Pay by USDT or corporate bank transfer. The key is delivered immediately after payment. Unused balance is refundable. Official-relay keys can receive about $10 of test credit; official keys have no trial. On ${BRAND}'s side there is no TPM limit and no region limit.</p>
      <p>Request a quote on <a href="/contact">/contact</a> and say the key will be used in Cursor. Then follow <a href="/docs/cursor">/docs/cursor</a> with the values you receive. Relay background is on <a href="/openai-compatible-api-relay">/openai-compatible-api-relay</a>.</p>` },
  ],
  faqs: [
    ["Can Cursor use an OpenAI-compatible API?", "Yes, for supported local Chat and Agent use, when you configure a key and the base URL Cursor expects. Check Cursor’s current docs for your version."],
    ["Where do I paste the base URL in Cursor?", "In Cursor Settings, Models, using the OpenAI key field and the base URL override if your build shows it. Labels vary by version."],
    ["Does a custom key apply to Cursor Tab?", "OpenAI’s Cursor guidance says Tab, Auto, cloud agents, automations, CLI, and Cursor’s API do not use your own key."],
    ["What base URL should I enter?", "The base URL delivered with your key after payment. This site does not publish a public API hostname."],
    ["How do I get a key?", `B2B customers request a quote, prepay, and receive the key immediately after payment. Start at <a class="underline text-emerald-300" href="/contact">/contact</a>.`],
  ],
  related: [
    ["/docs/cursor", "Docs", "Cursor setup", "Short configuration steps."],
    ["/docs/openai-compatible", "Docs", "OpenAI-compatible setup", "Curl and Python examples."],
    ["/openai-compatible-api-relay", "Guide", "Compatible relay", "What the base URL is forwarding to."],
    ["/use-cases/ai-coding-tools", "Existing", "AI coding tools", "Cursor, Claude Code, and Codex."],
  ],
});

export const KEYWORD_GUIDES = pages.map((p) => ({ path: p.path, title: p.title, description: p.description }));

export function allKeywordPages() {
  return pages;
}
