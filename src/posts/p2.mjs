export default {
  slug: "openai-api-rate-limits-usage-tiers",
  title: "Planning API capacity after 429 errors and tier changes",
  description: "A planning method for peak RPM and TPM, backoff, and Azure quota comparisons, with links to the OpenAI rate-limit and usage-tier guides.",
  faqs: [
    ["Where are the OpenAI API rate limit guides?", "The keyword guides are /openai-api-rate-limits and /openai-api-usage-tiers. This article is the capacity-planning companion. OpenAI’s own rate limits guide remains the authority for live numbers."],
    ["Do extra API keys raise OpenAI rate limits?", "No. Keys in the same organization or project share that scope’s limits."],
    ["Are Azure quota tiers the same as OpenAI usage tiers?", "No. They are separate ladders. See /azure-openai-quota and /azure-openai-rate-limits."],
    ["How does TokenDesk quote capacity?", "Pricing is quoted per model and supply type. On TokenDesk’s side there is no TPM limit and no region limit. Upstream platform limits can still apply."],
  ],
  date: "2026-12-05",
  html: `
<p>Rate limits are the most common reason a working prototype falls over in production. For the keyword guides, read <a href="/openai-api-rate-limits">OpenAI API rate limits</a> and <a href="/openai-api-usage-tiers">OpenAI API usage tiers</a>. This article is the planning companion: how to estimate peak traffic, compare Azure quota tiers, and stop avoidable 429 errors. Live numbers stay on OpenAI's <a href="https://developers.openai.com/api/docs/guides/rate-limits" target="_blank" rel="nofollow noopener">rate limits guide</a>.</p>
<p>Companion guides: <a href="/tpm-rate-limit">TPM rate limit</a>, <a href="/openai-scale-tier-priority">OpenAI Scale Tier and priority</a>, <a href="/azure-openai-quota">Azure OpenAI quota</a>, <a href="/azure-openai-rate-limits">Azure OpenAI rate limits</a>, and <a href="/azure-openai-s0-pricing-tier">Azure OpenAI S0 pricing tier</a>.</p>
<p>See <a href="/pricing">pricing</a>, the <a href="/resellers">reseller program</a>, or <a href="/contact">contact</a> for a quote. Pricing is quoted per model and supply type.</p>


<div class="not-prose my-8 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5 md:p-6">
<p class="m-0 text-sm md:text-base text-slate-200 leading-relaxed"><strong class="text-white">Don't want to grind OpenAI tiers from Build upward?</strong> TokenDesk has no TPM limit on its side; account tiers T3–T6. Compare labelled channel rates on <a class="text-emerald-300 underline underline-offset-2 hover:text-emerald-200" href="/pricing">pricing</a>, or buy a prepaid balance on <a class="text-emerald-300 underline underline-offset-2 hover:text-emerald-200" href="/bulk-api-credits">bulk API credits</a>. <a class="text-emerald-300 underline underline-offset-2 hover:text-emerald-200" href="/#tiers">See account tiers T3–T6</a> · <a class="text-emerald-300 underline underline-offset-2 hover:text-emerald-200" href="/contact">Get a quote</a>.</p>
</div>


<h2>What is limited</h2>
<p>OpenAI measures usage in several dimensions at once: <strong>RPM</strong> (requests per minute), <strong>RPD</strong> (requests per day), <strong>TPM</strong> (tokens per minute), <strong>TPD</strong> (tokens per day), <strong>IPM</strong> (images per minute) and, for some streaming audio models, audio minutes per minute. You hit whichever limit fills first. OpenAI's own example: with an RPM of 20, twenty tiny requests exhaust your limit even if you have used almost none of your TPM.</p>
<p>A few rules from the documentation that often surprise teams:</p>
<ul>
<li>Limits apply at the <strong>organization and project level</strong>, not per user or per key. Ten keys in one project share one limit.</li>
<li>Limits <strong>vary by model</strong>, and some model families have a <strong>shared limit</strong>: every model in the group counts against the same TPM.</li>
<li>Long-context models such as GPT-5.5 have a <strong>separate limit for long-context requests</strong>.</li>
<li>OpenAI also sets an <strong>approved monthly usage limit</strong> per organization, separate from any spend limit you configure.</li>
<li>The token count for rate limiting uses the maximum of your <code>max_tokens</code> setting and the estimated tokens in the request, so an oversized <code>max_tokens</code> wastes limit.</li>
</ul>

<h2>OpenAI usage tiers</h2>
<p>OpenAI now has three paid usage tiers. Your organization moves up automatically as its total credit purchases cross each threshold:</p>
<table>
<thead><tr><th>Tier</th><th>Qualification</th><th>Monthly usage limit</th></tr></thead>
<tbody>
<tr><td>Free</td><td>Allowed geography</td><td>$100</td></tr>
<tr><td>Build</td><td>$5 total credit purchases</td><td>$500</td></tr>
<tr><td>Launch</td><td>$100 total credit purchases</td><td>$5,000</td></tr>
<tr><td>Grow</td><td>$500 total credit purchases</td><td>$200,000</td></tr>
</tbody>
</table>
<p>OpenAI publishes these default Standard rate limits per tier:</p>
<table>
<thead><tr><th>Tier</th><th>Models</th><th>RPM</th><th>TPM</th></tr></thead>
<tbody>
<tr><td>Build</td><td>Astra, Sol, Terra</td><td>5,000</td><td>1,000,000</td></tr>
<tr><td>Build</td><td>Luna</td><td>5,000</td><td>2,000,000</td></tr>
<tr><td>Launch</td><td>Astra, Sol, Terra</td><td>10,000</td><td>4,000,000</td></tr>
<tr><td>Launch</td><td>Luna</td><td>10,000</td><td>10,000,000</td></tr>
<tr><td>Grow</td><td>Astra, Sol, Terra</td><td>15,000</td><td>40,000,000</td></tr>
<tr><td>Grow</td><td>Luna</td><td>30,000</td><td>180,000,000</td></tr>
</tbody>
</table>
<p>Two caveats from OpenAI: a tier describes rate limits, not model access — reaching a tier does not unlock every model — and your actual limits are shown in the dashboard under <em>Settings → Organization → Limits</em>. Ultrafast processing has its own limits.</p>
<p>If you read older blog posts that mention “Tier 1 to Tier 5”, those describe OpenAI's previous tier structure. Check the live documentation before planning capacity.</p>

<h2>Azure OpenAI quota tiers (T1–T6)</h2>
<p>Azure OpenAI uses a different system. Quota is scoped to the <strong>Azure subscription</strong>, and Microsoft's <a href="https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits" target="_blank" rel="nofollow noopener">quotas and limits</a> page lists seven tiers: a Free tier and Tiers 1 through 6, with Tier 6 offering the highest quotas. Microsoft assigns the starting tier based on usage and your relationship with Microsoft (Enterprise Agreement customers start higher) and upgrades subscriptions automatically as consumption grows, also considering payment history.</p>
<p>Default Global Standard quotas differ by model. For <code>gpt-5.5</code>, Microsoft lists:</p>
<table>
<thead><tr><th>Azure tier</th><th>RPM</th><th>TPM</th></tr></thead>
<tbody>
<tr><td>Tier 1</td><td>1,000</td><td>1,000,000</td></tr>
<tr><td>Tier 2</td><td>2,000</td><td>2,000,000</td></tr>
<tr><td>Tier 3</td><td>4,000</td><td>4,000,000</td></tr>
<tr><td>Tier 4</td><td>7,000</td><td>7,000,000</td></tr>
<tr><td>Tier 5</td><td>10,000</td><td>10,000,000</td></tr>
<tr><td>Tier 6</td><td>15,000</td><td>15,000,000</td></tr>
</tbody>
</table>
<p>Newer models start lower: at Tier 1, <code>gpt-6.2-sol</code> has a default Global Standard quota of 250 RPM and 250,000 TPM. You can request more quota in the Foundry portal, but Microsoft states that a request does not guarantee approval and that priority goes to customers actively using their existing quota.</p>


<p class="not-prose rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300 leading-relaxed">Need T3–T6 account tiers without waiting on OpenAI spend tiers? TokenDesk has no TPM limit on its side. See <a class="text-emerald-300 underline hover:text-emerald-200" href="/pricing">pricing</a> for quoted rates and <a class="text-emerald-300 underline hover:text-emerald-200" href="/bulk-api-credits">bulk API credits</a> for prepaid wholesale balances. <a class="text-emerald-300 underline hover:text-emerald-200" href="/#tiers">Account tiers</a> · <a class="text-emerald-300 underline hover:text-emerald-200" href="/contact">Request a quote</a>.</p>


<h2>Reading your limits at runtime</h2>
<p>OpenAI returns rate-limit headers on responses, including <code>x-ratelimit-limit-requests</code>, <code>x-ratelimit-remaining-tokens</code> and <code>x-ratelimit-reset-tokens</code>, plus project-scoped token headers when a project limit applies. On a temporary <code>429</code> you may receive <code>Retry-After</code>, the minimum number of seconds to wait. Log these headers — they tell you which limit you are actually hitting.</p>

<h2>How to stop hitting 429s</h2>
<ol>
<li><strong>Retry with exponential backoff and jitter.</strong> OpenAI's guide recommends it explicitly; respect <code>Retry-After</code> when present.</li>
<li><strong>Right-size <code>max_tokens</code></strong> so you are not reserving limit you never use.</li>
<li><strong>Batch small tasks</strong> into fewer requests if you are RPM-bound but have TPM headroom.</li>
<li><strong>Move offline work to the Batch API.</strong> Batch jobs do not consume your synchronous limits (they have their own queued-token limit) and are billed at a discount.</li>
<li><strong>Cache prompts.</strong> Stable prefixes billed at cached-input rates are cheaper, and fewer fresh tokens help with throughput.</li>
<li><strong>Spread load across projects, platforms or channels.</strong> Limits are per organization/project and per platform, so combining OpenAI direct, Azure OpenAI and other channels raises the ceiling.</li>
<li><strong>Set alerts.</strong> OpenAI supports approaching-rate-limit alerts and spend alerts; use them before your users notice.</li>
</ol>


<p class="not-prose rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300 leading-relaxed">If 429s persist after backoff and right-sizing, the bottleneck is usually the upstream tier ceiling — not your client. Compare TokenDesk rates on <a class="text-emerald-300 underline hover:text-emerald-200" href="/pricing">/pricing</a> or top up <a class="text-emerald-300 underline hover:text-emerald-200" href="/bulk-api-credits">bulk / wholesale credits</a>. Account tiers T3–T6 are listed on <a class="text-emerald-300 underline hover:text-emerald-200" href="/#tiers">/#tiers</a>.</p>


<h2>Planning capacity: a quick method</h2>
<p>Most teams underestimate peak TPM because they size from averages. A simple way to plan:</p>
<ol>
<li><strong>Measure tokens per request</strong> for each feature: input (including system prompt and retrieved context) plus expected output.</li>
<li><strong>Estimate peak requests per minute</strong> — the busiest minute of the busiest hour, not the daily average. For user-facing apps, peak is often three to five times the average.</li>
<li><strong>Multiply</strong>: peak RPM × tokens per request = required TPM. Add 30–50% headroom for retries and growth.</li>
<li><strong>Check both limits.</strong> A chat feature with 1,500-token requests at 3,000 RPM needs 4.5M TPM — above OpenAI's Launch-tier default of 4M TPM for Astra/Sol/Terra models, even though 3,000 RPM is well under its 10,000 RPM limit.</li>
<li><strong>Split by model.</strong> Limits are per model (or per shared group), so moving simple traffic to a smaller model frees capacity on the flagship.</li>
</ol>
<p>Repeat the calculation for each platform you route to. If the total exceeds what your current tiers allow, you can wait for tiers to rise, request more quota, or add capacity through another platform or supplier.</p>

<h2>When a supplier makes sense</h2>
<p>Climbing OpenAI tiers takes time and spend. Every upstream platform still has its own limits. TokenDesk has no TPM limit and no region limit on its side; account tiers T3–T6; contracts and bill reconciliation available. Our <a href="/pricing">pricing page</a> lists GPT official relay from 40% of the official list price (Azure official key 60%; OpenAI official relay 68%; OpenAI official key 70%; OpenAI pool 10%), with the supply type stated. For prepaid volume, see <a href="/bulk-api-credits">bulk API credits</a> and <a href="/wholesale">wholesale</a>. <a href="/contact">Request a quote</a> with your models and supply type.</p>
`,
};
