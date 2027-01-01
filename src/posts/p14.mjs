export default {
  slug: "azure-openai-quota-tiers-t3-t6-vs-openai",
  title: "Azure OpenAI Quota Tiers (T3–T6) vs OpenAI Usage Tiers: How to Guarantee 4M–15M TPM Before Launch",
  description: "Why 429s are often TPM reservation, not raw QPS: Azure OpenAI T3–T6 default TPM/RPM (4M–15M) versus OpenAI usage tiers, production backoff and multi-region design, and how to contract Azure T3–T6 official relay (40%) or official key (60%) capacity in writing.",
  date: "2026-12-08",
  faqs: [
    ["What are Azure OpenAI T3–T6 default quotas?", "On the gpt-5.5 Global Standard reference table we publish on the homepage, Tier 3 is 4M TPM / 4K RPM, Tier 4 7M / 7K, Tier 5 10M / 10K, Tier 6 15M / 15K. Exact entitlements depend on model, deployment type and Microsoft’s current documentation. TokenDesk has no TPM limit on its side; account tiers T3–T6."],
    ["How is this different from OpenAI Build / Launch / Grow tiers?", "OpenAI’s usage tiers are spend-and-history gated on the OpenAI platform. Azure OpenAI uses a separate quota-tier ladder on the Azure resource. Raising OpenAI tier does not automatically raise Azure quota (and the reverse). See our OpenAI rate-limits guide for Build/Launch/Grow detail."],
    ["Does creating more API keys raise TPM?", "No. TPM and RPM are enforced at the project / deployment / resource scope the upstream defines. Extra keys in the same quota pool share the same ceiling. Split traffic across regions or contracted channels instead."],
    ["Can TokenDesk promise Microsoft will approve my own T5 application?", "No. Direct Microsoft quota increases are not guaranteed and can take weeks. TokenDesk can quote prepaid Azure official-relay (40%) or official-key (60%) access. No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available."],
  ],
  html: `
<aside class="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.08] px-5 py-4 mb-10">
  <p class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">TL;DR</p>
  <p class="mt-2 text-sm text-slate-300 leading-relaxed">Production 429s usually mean you reserved more <strong>tokens-per-minute</strong> than your tier allows — often because <code>max_tokens</code> pre-debit and long context inflate the reservation. OpenAI usage tiers and Azure OpenAI T3–T6 are different ladders. For launch capacity, design backoff + multi-region failover, and contract Azure T3–T6-class TPM (reference defaults 4M–15M) in writing. Companion: <a class="underline text-emerald-300" href="/blog/openai-api-rate-limits-usage-tiers">OpenAI rate limits &amp; usage tiers</a>.</p>
  <div class="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/20">
    <table class="w-full min-w-[480px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr><th class="py-2 pl-3">Azure tier*</th><th class="py-2">TPM</th><th class="py-2 pr-3">RPM</th></tr></thead>
      <tbody class="text-slate-300">
        <tr class="border-t border-white/5"><td class="py-2 pl-3">T3</td><td class="py-2">4,000,000</td><td class="py-2 pr-3">4,000</td></tr>
        <tr class="border-t border-white/5"><td class="py-2 pl-3">T4</td><td class="py-2">7,000,000</td><td class="py-2 pr-3">7,000</td></tr>
        <tr class="border-t border-white/5"><td class="py-2 pl-3">T5</td><td class="py-2">10,000,000</td><td class="py-2 pr-3">10,000</td></tr>
        <tr class="border-t border-white/5"><td class="py-2 pl-3">T6</td><td class="py-2">15,000,000</td><td class="py-2 pr-3">15,000</td></tr>
      </tbody>
    </table>
    <p class="px-3 py-2 text-xs text-slate-500">*Reference defaults for gpt-5.5 Global Standard as summarised on TokenDesk’s homepage. Confirm per model on your quote.</p>
  </div>
</aside>

<p>When a launch spike hits, founders often assume “our QPS is too high.” On OpenAI and Azure OpenAI, the limiter that fires first is frequently <strong>TPM</strong> — tokens per minute — not requests per second. This article focuses on <strong>Azure T3–T6</strong> capacity planning and production architecture. For OpenAI Build / Launch / Grow numbers and the full RPM/TPM vocabulary, use the earlier guide: <a href="/blog/openai-api-rate-limits-usage-tiers">OpenAI API rate limits and usage tiers</a>.</p>

<h2>Why 429 is often a reservation problem</h2>
<p>Both OpenAI and Azure estimate how many tokens a request <em>might</em> consume and reserve against your TPM budget. A chat call with a large <code>max_tokens</code>, even if the model returns a short answer, can debit as if you will use the ceiling. Long-context prompts (agents stuffing 50–100K tokens of repo) multiply that reservation. Parallel workers each hold a reservation until the request finishes. Result: you “only” sent 20 requests and still trip 429.</p>
<ul>
<li>Set <code>max_tokens</code> to what you need, not 32k “just in case.”</li>
<li>Stream when possible so reservations clear sooner on some stacks.</li>
<li>Measure <strong>tokens in flight</strong>, not only completed RPM.</li>
<li>Read provider docs: OpenAI’s <a href="https://developers.openai.com/api/docs/guides/rate-limits" target="_blank" rel="nofollow noopener">rate limits guide</a> and Microsoft’s Azure OpenAI quota documentation for the authoritative tables.</li>
</ul>

<h2>Azure OpenAI T3–T6 vs OpenAI usage tiers</h2>
<p><strong>OpenAI platform tiers</strong> move with account spend and verification history (Build → Launch → Grow in the December 2026 framing we document elsewhere). <strong>Azure OpenAI</strong> attaches quota to the Azure subscription / resource and deployment type (Global Standard vs regional, PTU vs pay-as-you-go, etc.).</p>
<p>Homepage reference for <strong>gpt-5.5 Global Standard–style defaults</strong>:</p>
<ul>
<li><strong>T3</strong> — 4M TPM / 4K RPM</li>
<li><strong>T4</strong> — 7M TPM / 7K RPM</li>
<li><strong>T5</strong> — 10M TPM / 10K RPM</li>
<li><strong>T6</strong> — 15M TPM / 15K RPM</li>
</ul>
<p>Quota assignment and S0 billing are separate topics: see <a href="/azure-openai-quota">Azure OpenAI quota</a>, <a href="/azure-openai-rate-limits">Azure OpenAI rate limits</a>, and <a href="/azure-openai-s0-pricing-tier">Azure OpenAI S0 pricing tier</a>. Asking Microsoft to jump you from a low tier to T5/T6 for a product launch is possible but slow and not guaranteed. Model-specific quotas differ; treat the table as a planning anchor for Azure itself. TokenDesk has no TPM limit on its side; account tiers T3–T6. Side-by-side of Azure vs OpenAI product paths: <a href="/compare/azure-openai">Azure OpenAI vs OpenAI API</a> and <a href="/blog/azure-openai-vs-openai-api">the blog comparison</a>.</p>

<h2>Production architecture that survives spikes</h2>
<ol>
<li><strong>Exponential backoff with jitter</strong> on 429/5xx. Cap retries; surface a user-visible degradation path instead of a thundering herd.</li>
<li><strong>Multi-endpoint load balancing.</strong> Split Global Standard and regional deployments when your latency and data-residency needs allow. Pin sticky sessions only where the product requires it.</li>
<li><strong>Dual-channel failover.</strong> Keep an Azure path and an OpenAI official-relay path with separate keys and separate TPM pools. Fail over on error budget, not on a single timeout.</li>
<li><strong>Per-feature budgets.</strong> Interactive UI, batch jobs and coding agents should not share one unprotected key. Spend caps and separate keys stop one agent loop from starving checkout.</li>
<li><strong>Pre-launch soak.</strong> Replay production-shaped traffic at 1.2–1.5× expected peak TPM for 30–60 minutes. Record 429 rate, p95 latency and reservation waste from oversized <code>max_tokens</code>.</li>
</ol>
<p>Coding agents are especially TPM-hungry — see <a href="/use-cases/agent-workloads">agent workloads</a> and the Claude-side cost article if your spike is agent-driven rather than chat QPS.</p>

<h2>OpenAI usage tiers still matter on the failover leg</h2>
<p>If your dual-channel design includes OpenAI official relay or official key, that leg still sits on OpenAI’s Build / Launch / Grow-style usage tiers (documented with December 2026 numbers in <a href="/blog/openai-api-rate-limits-usage-tiers">the rate-limits article</a>). Azure headroom does not raise OpenAI TPM. Plan failover capacity explicitly — for example Azure T4-class primary plus OpenAI relay with its own contracted TPM — instead of assuming the secondary path is infinite.</p>
<p>Pool capacity (OpenAI pool at 10% of list) can absorb overflow for non-critical batch, but it is the wrong primary for a launch where you need predictable identity and written TPM. Label the SKU in your runbook the same way TokenDesk labels the channel.</p>

<h2>Contracting capacity instead of hoping for a portal approval</h2>
<p>TokenDesk sells <strong>Azure official relay at 40%</strong> of OpenAI list and <strong>Azure official key at 60%</strong>, prepaid. TokenDesk does not rubber-stamp Azure Portal quota tickets. No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available. OpenAI official relay (68%), official key (70%) and pool (10%) remain separate products — pool is a different supply type from official relay.</p>
<p>Live model pages (example <a href="/models/gpt-5-5">gpt-5.5</a>, <a href="/models/gpt-6-2-sol">gpt-6.2-sol</a>) show channel percentages. Homepage tier cards: <a href="/#tiers">/#tiers</a>.</p>
<h2>Checklist the week before launch</h2>
<ul>
<li>Freeze expected peak TPM/RPM per model from a load test, not from hope.</li>
<li>Confirm Azure deployment type (Global Standard vs regional) matches the quota table you planned against.</li>
<li>Turn on backoff + dual-channel runbooks; page a human when 429 rate exceeds budget for N minutes.</li>
<li>Put supply type and quoted rates in the same written quote as pricing — verbal Slack promises evaporate at 2 a.m.</li>
</ul>

<p><a href="/contact">Request a quote</a> with models, supply type, and whether you need Azure relay, Azure key, or dual-channel failover. Payment: USDT or corporate bank transfer. Testing: about $10 test credit available for official-relay keys only; no trial for official keys.</p>
`,
};
