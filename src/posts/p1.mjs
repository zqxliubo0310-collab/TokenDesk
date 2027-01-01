export default {
  slug: "official-api-key-vs-relay-vs-pool",
  title: "Official API key vs relay vs pool: what you are actually buying",
  description: "Three very different products are all sold as “API access”. How official keys, official relays and account pools work, what can go wrong with each, and how to choose.",
  date: "2026-12-05",
  html: `
<p>If you shop for discounted GPT, Claude or Gemini capacity, you will see the same words everywhere: “official”, “direct”, “stable”, “unlimited”. Underneath the marketing there are really only three ways a third party can sell you model access. They differ in who owns the upstream account, where your traffic goes, and what happens when something breaks. Knowing which one you are buying matters more than the headline discount — our <a href="/verify">verification checklist</a> covers how to confirm what you actually received.</p>

<h2>1. Official key</h2>
<p>An <strong>official key</strong> is a credential issued on the model provider's own platform, or on a cloud platform that hosts the model, and handed to you to use. The clearest example is an <strong>Azure OpenAI resource key</strong>: Microsoft hosts OpenAI models inside Azure subscriptions, and each Azure OpenAI resource has its own endpoint and API keys. Your application calls the official endpoint directly with that key.</p>
<p><strong>What you get:</strong> no gateway in the middle, the provider's own latency and error behaviour, and quotas that follow the official platform's rules. On Azure, for example, quota is managed at the subscription level and grows through published quota tiers (Microsoft lists a Free tier and Tiers 1–6 in its <a href="https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits" target="_blank" rel="nofollow noopener">Azure OpenAI quotas and limits</a> documentation).</p>
<p><strong>What to check:</strong> who owns the subscription or organization the key belongs to, who pays the provider, and what happens if the provider suspends that account. Provider terms matter here. OpenAI's <a href="https://openai.com/policies/services-agreement/" target="_blank" rel="nofollow noopener">Services Agreement</a>, for example, restricts buying, selling or transferring API keys and reselling account access, so ask your supplier exactly how keys are provisioned and what the remedy is if one is revoked.</p>

<h2>2. Official relay</h2>
<p>An <strong>official relay</strong> (often called a “direct relay”, or 官转 in Chinese-language markets) is a gateway operated by the supplier that forwards your requests to an official endpoint: the OpenAI API, Azure OpenAI, AWS Bedrock, or Google Cloud. You receive a key for the supplier's gateway, not for the upstream provider.</p>
<p><strong>What you get:</strong> the real model, served by the official platform, usually behind an OpenAI-compatible API so you can switch with a one-line base-URL change. The supplier can spread your traffic across several upstream accounts or regions, which can give you more throughput than a single new account would.</p>
<p><strong>What to check:</strong></p>
<ul>
<li><strong>Which upstream?</strong> “Claude via AWS Bedrock” and “Claude via the Anthropic API” are both official, but they have different model availability and regional pricing. Anthropic notes on its <a href="https://platform.claude.com/docs/en/about-claude/pricing" target="_blank" rel="nofollow noopener">pricing page</a> that regional endpoints on Bedrock and Google Cloud carry a 10% premium over global endpoints.</li>
<li><strong>Is the model ever swapped?</strong> A good relay passes the <code>model</code> field through unchanged. Ask how they guarantee that, and test it.</li>
<li><strong>Data handling.</strong> Your prompts pass through the supplier's gateway. Ask what is logged and for how long.</li>
<li><strong>Limits in writing.</strong> Ask how the seller handles TPM and region. TokenDesk has no TPM limit and no region limit on its side. Every upstream platform still has its own limits.</li>
</ul>

<h2>3. Pool</h2>
<p>A <strong>pool</strong> (号池) spreads traffic across many accounts. Sometimes those are pay-as-you-go API accounts; often they are consumer or developer subscription plans — for example plans that include a monthly usage allowance — whose capacity is aggregated behind one gateway.</p>
<p><strong>What you get:</strong> the lowest price. Pool capacity is commonly sold at 10–40% of list price because the underlying cost is lower or subsidised.</p>
<p><strong>What to check:</strong> pools are the most variable supply. Individual accounts hit plan limits or get restricted, so error rates and latency move around, some models may be offered in limited quantity, and features such as very long context, image sizes or batch may be capped. Pools suit cost-sensitive, retry-tolerant workloads — bulk generation, evaluation runs, internal tools — better than customer-facing production paths.</p>

<h2>Side-by-side</h2>
<table>
<thead><tr><th></th><th>Official key</th><th>Official relay</th><th>Pool</th></tr></thead>
<tbody>
<tr><td>You call</td><td>The official endpoint</td><td>Supplier gateway → official endpoint</td><td>Supplier gateway → many accounts</td></tr>
<tr><td>Typical price</td><td>Highest of the three</td><td>Middle</td><td>Lowest</td></tr>
<tr><td>Stability</td><td>Platform-level</td><td>Platform-level plus gateway</td><td>Variable</td></tr>
<tr><td>Quota</td><td>The platform's tier rules</td><td>Contracted per model</td><td>Contracted per model, more caveats</td></tr>
<tr><td>Best for</td><td>Production, compliance-sensitive apps</td><td>Production, multi-model apps</td><td>Batch, evaluation, internal tools</td></tr>
</tbody>
</table>

<h2>How to verify what you bought</h2>
<ol>
<li><strong>Ask for the supply type in writing</strong>, per model — the <a href="/compare/supply-types">supply-type comparison</a> shows what each one can promise. If a supplier will not say whether a channel is a key, relay or pool, treat it as a pool.</li>
<li><strong>Check the response metadata.</strong> Compare the returned <code>model</code> field, token usage and behaviour with the official API documentation. Run the same fixed prompts through the supplier and through a small official account and compare.</li>
<li><strong>Test the edges</strong> you depend on: long context, tool calls, structured outputs, image sizes, streaming. Pools tend to fail first at the edges.</li>
<li><strong>Load-test at your real peak</strong> TPM/RPM for 30–60 minutes, not just a few requests.</li>
<li><strong>Start small and prepaid.</strong> A refundable test top-up costs little and tells you more than any marketing page — size it against the <a href="/pricing">per-channel pricing</a> first.</li>
</ol>

<h2>Questions to ask a supplier, by supply type</h2>
<p>Use these as a script when you <a href="/contact">request a written quote</a>. Good suppliers answer them in writing without hesitation.</p>
<h3>For an official key</h3>
<ul>
<li>Which platform issues the key — OpenAI, Azure, AWS, Google Cloud — and which region or deployment type is it in?</li>
<li>Whose subscription or organization owns the resource, and who pays the platform's bill?</li>
<li>What quota or tier does the subscription have today, for the exact models you need?</li>
<li>If the platform suspends the resource, how fast is a replacement issued, and what happens to your balance?</li>
</ul>
<h3>For an official relay</h3>
<ul>
<li>Which upstream platform serves each model, and can you pin traffic to one?</li>
<li>Is the gateway OpenAI-compatible, native (for example the Anthropic Messages format), or both?</li>
<li>Is prompt caching passed through, and are cached tokens billed at the discounted rate?</li>
<li>What is logged at the gateway, and can logging be disabled?</li>
</ul>
<h3>For a pool</h3>
<ul>
<li>What kind of accounts make up the pool, and which models are limited or rationed?</li>
<li>What is a realistic error rate at your peak load, and how are failed requests billed?</li>
<li>Which features are capped — context length, image size, number of images per request, batch?</li>
</ul>
<p>Whatever the supply type, confirm payment, delivery, testing and the refund rule for unused balance before you pay. No minimum order; TokenDesk serves business (B2B) customers only.</p>

<h2>Which should you choose?</h2>
<p>Many teams mix them. A common pattern is an official key or official relay for user-facing traffic, and pool capacity for offline jobs where a retry costs nothing. Price the workload, not the token: if a 20% cheaper channel causes 2% failed requests in a checkout flow, it is not cheaper.</p>
<p>On our <a href="/pricing">pricing page</a> every channel is labelled with its supply type and its percentage of the official list price, so you can make that trade-off explicitly. If you are unsure, <a href="/contact">ask for a quote</a> and tell us what the workload is — we will recommend a channel and put the contracted capacity in writing.</p>
<p>Related guides: <a href="/openai-compatible-api-relay">OpenAI-compatible API relay</a>, <a href="/cheap-openai-api">cheap OpenAI API</a>, and <a href="/compare/openrouter">OpenRouter alternative for B2B</a>.</p>
`,
};
