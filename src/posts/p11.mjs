export default {
  slug: "claude-code-api-cost-coding-agent",
  title: "Why Your Coding Agent Burns $100/Day on Claude (And How to Cut Costs by 35%–70% Without Losing Quality)",
  description: "Break down a 50-turn Claude Code / agentic coding bill, enable cache_control the right way, route Opus as planner and Sonnet as executor, trim tool schemas, and compare Anthropic direct vs AWS Bedrock 65–70% vs ccmax 30%.",
  date: "2026-12-08",
  faqs: [
    ["Does prompt caching work on AWS Bedrock Claude relays?", "On TokenDesk's AWS Bedrock official-relay channels (65% and 70% of Anthropic list), prompt caching is supported and cache-write / cache-hit tokens are billed at the same percentage of Anthropic's published rates as ordinary input. Confirm the protocol (Messages API) and cache TTL you need in the quote."],
    ["Is the Anthropic ccmax relay suitable for production agents?", "ccmax is an official-relay channel priced at 30% of list and labelled for coding. Treat it as a capacity and supply decision: ask for contracted TPM/RPM, caching behaviour, and whether distillation discounts apply. It is not an Anthropic partnership claim."],
    ["Should every agent turn use Claude Opus 5?", "No. Use Opus (or Opus 4.8) for architecture and hard planning turns; route file edits, tests and routine tool loops to Sonnet 5 / Sonnet 4.6 (or a cheaper Haiku tier on Anthropic's list). Most teams cut spend 35%+ with routing alone before channel discounts."],
    ["How do I point Claude Code at a prepaid relay?", "Set the Anthropic base URL and API key to the values issued after you prepay (placeholders: https://BASE_URL and REPLACE_WITH_YOUR_KEY), pick a model id your channel supports, then send one trivial request and verify the returned model field. See /docs/claude-code and our Claude Code setup guide."],
  ],
  html: `
<aside class="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.08] px-5 py-4 mb-10">
  <p class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">TL;DR</p>
  <p class="mt-2 text-sm text-slate-300 leading-relaxed">A 50-turn coding-agent loop that resends ~80K input tokens each turn without prompt caching can cost ~$25 on Claude Opus 5 at Anthropic list — four such sessions land near $100/day. Cache hits, planner/executor routing, lean tool schemas, and a labelled relay (Bedrock 65–70% or ccmax 30%) stack. This piece is about cost maths; for wiring Claude Code to a cheaper channel see <a class="underline text-emerald-300" href="/blog/claude-code-api-setup-cheaper">the setup guide</a>.</p>
  <div class="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/20">
    <table class="w-full min-w-[520px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr><th class="py-2 pl-3">Lever</th><th class="py-2 pr-3">Typical effect</th></tr></thead>
      <tbody class="text-slate-300">
        <tr class="border-t border-white/5"><td class="py-2 pl-3">Prompt caching on</td><td class="py-2 pr-3">Often &gt;50% off repeated input</td></tr>
        <tr class="border-t border-white/5"><td class="py-2 pl-3">Opus planner / Sonnet executor</td><td class="py-2 pr-3">~35%+ before channel %</td></tr>
        <tr class="border-t border-white/5"><td class="py-2 pl-3">Bedrock relay 65–70% / ccmax 30%</td><td class="py-2 pr-3">Multiplies list after the above</td></tr>
      </tbody>
    </table>
  </div>
</aside>

<p>Teams running <strong>Claude Code</strong> or a self-built coding agent against a large repo often see days that land between $50 and $200. The spike is rarely “one expensive completion.” It is dozens of tool-call turns that resend the same system prompt, MCP schemas and repository context — then hit Tier 1/2 RPM or TPM ceilings mid-refactor. Anthropic documents base rates and caching on the <a href="https://platform.claude.com/docs/en/about-claude/pricing" target="_blank" rel="nofollow noopener">Claude pricing page</a>. Below is how that bill is built, and how to cut it without swapping to a weaker model for every decision.</p>

<h2>What a 50-turn agentic loop actually burns</h2>
<p>Take a concrete session: fix a cross-cutting bug. The agent reads files, calls tools, keeps a long conversation, and may emit chain-of-thought style planning tokens. Assume:</p>
<ul>
<li><strong>50 turns</strong> (tools + file reads + replies).</li>
<li><strong>~80,000 input tokens per turn</strong> if the full prefix is resent and caching is off (system + tools + repo summary + prior turns truncated poorly).</li>
<li><strong>~4,000 output tokens per turn</strong> average (plans, patches, tool args).</li>
</ul>
<p>On <a href="/models/claude-opus-5">Claude Opus 5</a> at Anthropic list ($5 / $25 per 1M input / output):</p>
<ul>
<li>Input: 50 × 80,000 = 4,000,000 tokens → 4 × $5 = <strong>$20</strong>.</li>
<li>Output: 50 × 4,000 = 200,000 tokens → 0.2 × $25 = <strong>$5</strong>.</li>
<li><strong>≈ $25 per session</strong> at 100% list. Four sessions in a day ≈ <strong>$100</strong> before anyone opens a second terminal.</li>
</ul>
<p>Same shape on <a href="/models/claude-sonnet-5">Claude Sonnet 5</a> ($2 / $10): ≈ $8 input + $2 output = <strong>$10 per session</strong>. Teams that run Opus for every turn pay a 2.5× premium for work Sonnet could finish. Without caching, every turn pays full input again — that is why “we turned caching on” often looks like a 5× input swing on the prefix, not a rounding error.</p>

<h2>Code-level savings: four steps</h2>

<h3>1. Place <code>cache_control</code> breakpoints correctly</h3>
<p>Anthropic prompt cache <strong>writes</strong> cost 1.25× (5-minute TTL) or 2× (1-hour TTL) of base input; <strong>hits</strong> are a small fraction of input (commonly 0.1× on many models). Mark stable blocks — system instructions, tool definitions, pinned repo digests — as cacheable. Keep volatile user turns and fresh tool results outside the breakpoint.</p>
<ul>
<li><strong>5-minute writes (1.25×)</strong> fit interactive Claude Code where the prefix changes often but turns cluster within minutes.</li>
<li><strong>1-hour writes (2×)</strong> fit longer unattended agent jobs that reuse the same repo snapshot for an hour. Pay the write premium only when hit rate is high.</li>
</ul>
<p>Illustrative redo of the Opus session if ~60K of each turn’s 80K is a cache hit after the first write: you still pay uncached ~20K × 50 + one cache write + hit tokens. Input cost drops well below the $20 figure above — often by more than half — before any channel discount. Ask your relay whether caching is passed through; TokenDesk’s Bedrock channels bill cache tokens at the same % of Anthropic list as ordinary tokens. Details: <a href="/blog/claude-api-pricing-2026">Claude API pricing 2026</a>.</p>

<h3>2. Planner / executor routing</h3>
<p>Use <strong>Claude Opus 5 or Opus 4.8</strong> for architecture, risk analysis and “what should we change?” turns. Use <strong>Sonnet 5 or Sonnet 4.6</strong> (and, where your stack allows, a Haiku-class model from Anthropic’s list) for patches, test runs and mechanical refactors. A 10% Opus / 90% Sonnet mix on the $25 session shape lands closer to ~$11.5 at list — roughly <strong>35%+ off</strong> before Bedrock or ccmax percentages.</p>

<h3>3. Trim MCP and tool schemas</h3>
<p>Every tool definition rides on almost every turn. Bloated JSON Schema (unused properties, duplicated enums, verbose descriptions) is a fixed tax. Keep only tools the agent needs for the current mode; shorten descriptions; avoid shipping three overlapping “read file” variants. Saving 5K tokens of tools × 50 turns = 250K input tokens — $1.25 on Opus list, every session, forever.</p>

<h3>4. Cap runaway loops</h3>
<p>Hard-cap turns per ticket, separate keys for CI vs interactive agents, and spend caps per key. A stuck retry loop is an economics problem, not a model-quality problem. See also <a href="/blog/resell-llm-api-multi-tenant-unit-economics">multi-tenant unit-economics traps</a> if you expose agents to customers.</p>

<h2>Infrastructure: Anthropic direct vs Bedrock vs ccmax</h2>
<div class="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02] my-6">
<table class="w-full min-w-[640px] text-sm">
<thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
<th class="py-3 pl-4">Channel</th><th class="px-3 py-3">You pay</th><th class="px-3 py-3">Supply</th><th class="px-3 py-3 pr-4">Notes for coding agents</th>
</tr></thead>
<tbody class="text-slate-300">
<tr class="border-t border-white/5"><td class="py-3 pl-4">Anthropic API (direct)</td><td class="px-3">100% list</td><td class="px-3">Official platform</td><td class="px-3 pr-4">Full Messages API + caching; org Tier limits apply.</td></tr>
<tr class="border-t border-white/5"><td class="py-3 pl-4">AWS Bedrock relay — A</td><td class="px-3">65% of list</td><td class="px-3">Official relay</td><td class="px-3 pr-4">Caching supported; good default for agents. Covers all Claude models except Fable 5 / 5.1.</td></tr>
<tr class="border-t border-white/5"><td class="py-3 pl-4">AWS Bedrock relay — B</td><td class="px-3">70% of list</td><td class="px-3">Official relay</td><td class="px-3 pr-4">All Claude models including Fable where quoted.</td></tr>
<tr class="border-t border-white/5"><td class="py-3 pl-4">Anthropic enterprise-subscription relay</td><td class="px-3">85% of list</td><td class="px-3">Official relay</td><td class="px-3 pr-4">Coding-oriented enterprise subscription path.</td></tr>
<tr class="border-t border-white/5"><td class="py-3 pl-4">Anthropic ccmax relay</td><td class="px-3">30% of list</td><td class="px-3">Official relay</td><td class="px-3 pr-4">Coding-labelled; confirm TPM/RPM and caching on the quote. Distillation discounts case by case.</td></tr>
</tbody>
</table>
</div>
<p>TokenDesk is an independent supplier — not an Anthropic, AWS or Microsoft partner. Live per-model numbers: <a href="/pricing#claude">Claude pricing</a>, <a href="/models/claude-opus-5">Opus 5</a>, <a href="/models/claude-sonnet-5">Sonnet 5</a>.</p>
<p>Worked stack: Opus session ~$25 at list → Bedrock A → ≈ <strong>$16.25</strong>; same session after caching + Sonnet-heavy routing might be ~$12 at list → Bedrock ≈ <strong>$7.8</strong> or ccmax ≈ <strong>$3.6</strong>. Latency and regional routing differ; put peak concurrent agents in the quote.</p>

<h2>Switching Claude Code with <code>ANTHROPIC_BASE_URL</code></h2>
<pre class="overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-emerald-100 font-mono">export ANTHROPIC_BASE_URL="https://BASE_URL"
export ANTHROPIC_API_KEY="REPLACE_WITH_YOUR_KEY"
# Model id must match your channel (example):
export ANTHROPIC_MODEL="claude-sonnet-5"</pre>
<p>Exact variable names can differ by Claude Code version — use the names in your agent’s docs, filled with the base URL and key from your welcome message. Then: <a href="/docs/claude-code">Claude Code docs</a>, verify one call, enable caching in the agent/system prompt path, and only then move production traffic.</p>

<p><a href="/contact">Request a quote</a> with “Claude Code / coding agent”, peak concurrent sessions, whether you need Messages API and prompt caching, and whether you want Bedrock 65–70% or ccmax 30%. Prepaid USDT or corporate bank transfer; limited test credit for qualified business buyers.</p>
`,
};
