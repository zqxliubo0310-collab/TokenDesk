export default {
  slug: "gpt-6-2-vs-claude-opus-5-vs-kimi-k3-coding-cost",
  title: "GPT-6.2 vs Claude Opus 5 vs Kimi K3: Real-World Cost per Resolved Issue in Coding Agents",
  description: "Cost-per-task math for coding agents: 120K input + 8K output on gpt-6.2-astra/sol, Claude Opus 5, Sonnet 5 and gemini-4-carbon at official list and TokenDesk channel %, plus DeepSeek/Kimi as % of list only — and when to pick each.",
  date: "2026-12-08",
  faqs: [
    ["Why use cost per resolved issue instead of arena scores?", "Leaderboards do not price tool-call loops, cached prefixes or channel discounts. A fixed token recipe (120K input + 8K output plus tool overhead) lets engineering leads compare USD per bug fix under the rates they will actually pay."],
    ["Why is Kimi / DeepSeek shown without a USD cost-per-task?", "TokenDesk’s Chinese-model catalogue publishes % of the provider list (tax included), not a frozen USD list price. Peak/off-peak and plan type change the upstream meter. We show channel % and treat any dollar task cost as unavailable until your quote locks the list basis."],
    ["Which channel % should I assume for GPT and Claude?", "Public TokenDesk overseas channels: Azure official relay 40%, Azure official key 60%, OpenAI official relay 68%, OpenAI official key 70%, OpenAI pool 10%; Claude AWS Bedrock relays 65% and 70%, enterprise-subscription relay 85%, ccmax 30%; Gemini Google Cloud relay 45%. Official lists checked on the pricing page date."],
    ["Can one gateway route GPT, Claude and Kimi together?", "Yes if your supplier exposes OpenAI-compatible (and, where needed, Anthropic Messages) endpoints with per-model ids. Keep supply type labelled per model — do not mix pool and official key behind one customer-facing SKU without disclosure."],
  ],
  html: `
<aside class="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.08] px-5 py-4 mb-10">
  <p class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">TL;DR</p>
  <p class="mt-2 text-sm text-slate-300 leading-relaxed">Ignore vanity benchmarks for a moment. Price one standard coding-agent issue at <strong>120K input + 8K output</strong> tokens (plus a note for three tool-definition passes). At Anthropic/OpenAI/Google list, Opus 5 ≈ $0.80/task, gpt-6.2-sol ≈ $0.32, gpt-6.2-astra ≈ $1.28, Sonnet 5 ≈ $0.32, gemini-4-carbon ≈ $0.64. Apply Azure 40%, Bedrock 65% or GCP 45% on top. DeepSeek V4 / Kimi K3 stay as % of list only — no invented USD list.</p>
</aside>

<p>Model names move every quarter — GPT-6.2, Claude Opus 5, Gemini 4 Carbon, DeepSeek V4, Kimi K3. Platform owners still have to pick a default for production agents. This article ranks options by <strong>cost per resolved issue</strong> under a transparent token recipe, using TokenDesk’s overseas list prices from <a href="/pricing">Pricing</a> (checked date on that page). Chinese models are compared on channel % and role, not fabricated dollars.</p>

<h2>Methodology (no hidden multipliers)</h2>
<p>Assumed completed bug-fix task:</p>
<ul>
<li><strong>120,000 input tokens</strong> (system + retrieved files + dialogue).</li>
<li><strong>8,000 output tokens</strong> (plan + patch + explanations).</li>
<li><strong>Three tool-call rounds</strong>: we do <em>not</em> double-count tool args inside the 120K; instead treat tool <em>schema</em> overhead as already inside the input budget. If your schemas are fat, add 5–15K input and scale linearly.</li>
<li>No prompt-cache hits in the base table (worst case). Caching improves Claude/GPT input further — see <a href="/blog/claude-code-api-cost-coding-agent">Claude Code cost guide</a>.</li>
</ul>
<p>Formula: <code>cost = (in_tokens/1e6)*in_price + (out_tokens/1e6)*out_price</code>, then multiply by channel %.</p>

<h2>Official list vs channel cost per task</h2>
<div class="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02] my-6">
<table class="w-full min-w-[720px] text-sm">
<thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
<th class="py-3 pl-4">Model</th><th class="px-3 py-3">List $/1M in·out</th><th class="px-3 py-3">List $/task</th><th class="px-3 py-3 pr-4">Example channel $/task</th>
</tr></thead>
<tbody class="text-slate-300">
<tr class="border-t border-white/5"><td class="py-3 pl-4"><a class="text-emerald-300 underline" href="/models/gpt-6-2-astra">gpt-6.2-astra</a></td><td class="px-3">$8 / $40</td><td class="px-3">$1.28</td><td class="px-3 pr-4">Azure relay 40% → <strong>$0.512</strong></td></tr>
<tr class="border-t border-white/5"><td class="py-3 pl-4"><a class="text-emerald-300 underline" href="/models/gpt-6-2-sol">gpt-6.2-sol</a></td><td class="px-3">$2 / $10</td><td class="px-3">$0.32</td><td class="px-3 pr-4">Azure relay 40% → <strong>$0.128</strong>; OpenAI relay 68% → $0.218</td></tr>
<tr class="border-t border-white/5"><td class="py-3 pl-4"><a class="text-emerald-300 underline" href="/models/claude-opus-5">Claude Opus 5</a></td><td class="px-3">$5 / $25</td><td class="px-3">$0.80</td><td class="px-3 pr-4">Bedrock A 65% → <strong>$0.52</strong>; ccmax 30% → $0.24</td></tr>
<tr class="border-t border-white/5"><td class="py-3 pl-4"><a class="text-emerald-300 underline" href="/models/claude-sonnet-5">Claude Sonnet 5</a></td><td class="px-3">$2 / $10</td><td class="px-3">$0.32</td><td class="px-3 pr-4">Bedrock A 65% → <strong>$0.208</strong></td></tr>
<tr class="border-t border-white/5"><td class="py-3 pl-4"><a class="text-emerald-300 underline" href="/models/gemini-4-carbon">gemini-4-carbon</a></td><td class="px-3">$4 / $20</td><td class="px-3">$0.64</td><td class="px-3 pr-4">GCP relay 45% → <strong>$0.288</strong></td></tr>
<tr class="border-t border-white/5"><td class="py-3 pl-4">DeepSeek V4 Pro / V4.1 Flash</td><td class="px-3">— (no USD list published here)</td><td class="px-3">—</td><td class="px-3 pr-4">Volcano/Alibaba relays <strong>40–55%</strong> of provider list (tax in)</td></tr>
<tr class="border-t border-white/5"><td class="py-3 pl-4">Kimi K3 / K3.1</td><td class="px-3">—</td><td class="px-3">—</td><td class="px-3 pr-4">Agent-plan pool <strong>40%</strong>; overseas self-hosted <strong>50%</strong>; Volcano official key path <strong>75%</strong></td></tr>
</tbody>
</table>
</div>
<p>Math check for Opus 5: 0.12×$5 + 0.008×$25 = $0.60 + $0.20 = $0.80. gpt-6.2-sol: 0.12×$2 + 0.008×$10 = $0.24 + $0.08 = $0.32. Same recipe, different list.</p>

<h2>Sensitivity: what if the issue is 2× larger?</h2>
<p>Double the recipe to 240K input + 16K output and every dollar figure doubles — Opus list becomes $1.60/task, gpt-6.2-sol $0.64, astra $2.56. Channel percentages scale linearly. That is why cache hit rate and executor routing dominate at scale: a 40% input reduction from caching beats arguing about 5 points of relay discount on an uncached Opus firehose. Keep a spreadsheet with three rows (P50 / P90 / runaway session) rather than one marketing average.</p>
<p>Also separate <strong>cost per attempt</strong> from <strong>cost per merge</strong>. A cheap model that fails twice and escalates to Opus can lose to “expensive first” on hard tickets. Log both.</p>

<h2>Pick by stage, not by hype</h2>
<ul>
<li><strong>Complex system refactors / high-risk design:</strong> Claude Opus 5 on Bedrock ~65%, or gpt-6.2-astra when you need that GPT behaviour — or gpt-6.2-sol on Azure 40% when Sol quality is enough and budget dominates.</li>
<li><strong>Day-to-day coding agent executor:</strong> Claude Sonnet 5 or gpt-6.2-sol; keep Opus for planner turns only.</li>
<li><strong>High-concurrency batch / CI swarms:</strong> DeepSeek V4.1 Flash (Volcano 40% of list, peak/off-peak) or Kimi K3 agent-plan pool (40%). Validate quality on your eval set first — cheap tokens on the wrong model are expensive incidents.</li>
<li><strong>Multimodal / Gemini-shaped stacks:</strong> gemini-4-carbon at GCP 45% with the same OpenAI-compatible client where supported.</li>
</ul>


<h2>Reading the table without fooling yourself</h2>
<p>Cost per task is a planning tool, not a promise. Real sessions vary:</p>
<ul>
<li><strong>Cache hits</strong> can cut Claude/GPT input sharply after the first turn — the table above is uncached on purpose.</li>
<li><strong>Retries and eval loops</strong> multiply spend; a “one issue” in Jira may be three agent sessions.</li>
<li><strong>Output verbosity</strong> matters more on Opus-class models where output is 5× input.</li>
<li><strong>Pool SKUs</strong> (OpenAI pool 10%, Kimi agent-plan 40%) change the reliability story even when the percentage looks attractive — label them for internal buyers the same way you label them for customers.</li>
</ul>
<p>Run a weekly bake-off: twenty fixed issues, same harness, log tokens and dollars per channel. Promote a default model only when cost-per-success (not cost-per-token) wins. For overseas access constraints on DeepSeek/Kimi, read <a href="/blog/deepseek-v4-kimi-k3-api-outside-china">APIs outside China</a>.</p>

<h2>One gateway, many models</h2>
<p>Architecturally: a single edge that accepts Chat Completions (and Messages for Claude-native agents), authenticates per customer key, and routes <code>model</code> → upstream channel. Map:</p>
<ul>
<li><code>gpt-6.2-*</code> → Azure or OpenAI official relay/key (never silently to pool unless the SKU says pool).</li>
<li><code>claude-*</code> → Bedrock or ccmax relay with caching flags preserved.</li>
<li><code>deepseek-*</code> / <code>kimi-*</code> → Volcano/Alibaba/hosted rows on <a href="/chinese-models">Chinese models</a>.</li>
</ul>
<p>That avoids vendor lock-in without pretending every supply type is identical. Resellers: read <a href="/blog/resell-llm-api-multi-tenant-unit-economics">unit-economics traps</a>. GPT channel deep-dive: <a href="/blog/gpt-api-pricing-by-channel-2026">GPT pricing by channel</a>.</p>
<h2>Related reading on TokenDesk</h2>
<p>Channel mathematics for GPT alone: <a href="/blog/gpt-api-pricing-by-channel-2026">GPT API pricing by channel</a>. Claude caching and Bedrock detail: <a href="/blog/claude-api-pricing-2026">Claude pricing 2026</a>. Setup for Claude Code env vars (not cost maths): <a href="/blog/claude-code-api-setup-cheaper">cheaper Claude Code setup</a>.</p>

<p><a href="/contact">Get a quote</a> with your default and failover model ids, peak TPM and whether agents need Anthropic Messages. Prepaid USDT or corporate bank transfer only.</p>
`,
};
