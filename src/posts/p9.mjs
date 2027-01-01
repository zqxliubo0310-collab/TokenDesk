export default {
  slug: "claude-code-api-setup-cheaper",
  title: "Using Claude Code (or Codex / Cursor) with a cheaper Claude API channel",
  description: "How coding agents like Claude Code talk to the Claude API, what rate limits and prompt caching mean for agent workloads, and how to point them at a prepaid official-relay channel without changing your workflow.",
  date: "2026-12-06",
  html: `
<p>Coding agents — Claude Code, OpenAI Codex-style CLIs, Cursor agent mode, and similar tools — spend most of their money on <strong>repeated context</strong>: system prompts, repository summaries, tool schemas and prior turns. That makes them sensitive to both token price and prompt-caching behaviour. This guide explains how to run those agents against a prepaid Claude channel without changing how you work day to day.</p>

<h2>What the agent actually calls</h2>
<p>Most coding agents speak one of three wire formats:</p>
<ul>
<li><strong>Anthropic Messages API</strong> — Claude Code's native path.</li>
<li><strong>OpenAI Chat Completions or Responses</strong> — Codex-style tools and many Cursor setups.</li>
<li><strong>A gateway that accepts both</strong> — common for multi-model agents.</li>
</ul>
<p>Anthropic documents Claude pricing, caching and batch on the <a href="https://platform.claude.com/docs/en/about-claude/pricing" target="_blank" rel="nofollow noopener">Claude pricing page</a>. OpenAI documents rate limits in its <a href="https://developers.openai.com/api/docs/guides/rate-limits" target="_blank" rel="nofollow noopener">rate limits guide</a>. Your agent only needs a base URL, an API key and a model id that the upstream understands.</p>

<h2>Why agent bills spike</h2>
<ol>
<li><strong>Large cached prefixes.</strong> Every turn may resend tens of thousands of tokens of repo context. Without prompt caching, you pay full input price every time.</li>
<li><strong>Long agent loops.</strong> A single “fix this bug” session can be dozens of tool-call turns.</li>
<li><strong>Output tokens.</strong> On Claude, output is typically 5× the input price (for example Sonnet 5 at $2 / $10 per million tokens). Verbose tools get expensive.</li>
<li><strong>Peak TPM.</strong> Parallel agents or a busy team share one organization's limits. OpenAI and Azure both enforce TPM/RPM; Anthropic and Bedrock do too.</li>
</ol>

<h2>Prompt caching is non-negotiable for agents</h2>
<p>Anthropic's prompt cache writes cost 1.25× (5-minute) or 2× (1-hour) the base input price; cache hits cost 0.1× on most models and 0.05× on Opus 5.5 / Sonnet 5.5. A coding agent that hits the cache on every turn after the first can cut input cost by well over half. When you buy Claude through a relay, ask explicitly:</p>
<ul>
<li>Is prompt caching passed through to the upstream?</li>
<li>Are cache-write and cache-hit tokens billed at the same % of Anthropic's list as ordinary input?</li>
</ul>
<p>On TokenDesk's Claude AWS Bedrock official-relay channels, caching is supported and billed at the same percentage of the official rate. See <a href="/pricing#claude">Claude pricing</a> and our longer <a href="/blog/claude-api-pricing-2026">Claude pricing guide</a>.</p>

<h2>Pointing Claude Code at a relay</h2>
<p>Exact env var names change with agent versions, but the pattern is always:</p>
<ol>
<li>Set the API base URL to the host issued with your quote.</li>
<li>Set the API key to the key you received.</li>
<li>Set the model id to a Claude model your channel supports (for example Claude Sonnet 5 or Claude Opus 5).</li>
<li>Send one trivial request and confirm the response <code>model</code> field matches what you asked for.</li>
</ol>
<p>Do the same for Codex / Cursor: most accept an OpenAI-compatible base URL. If your agent needs the Anthropic Messages format, confirm the relay exposes it — TokenDesk quotes state which protocols each channel supports. Step-by-step env vars are in the <a href="/docs/claude-code">Claude Code setup guide</a>.</p>

<h2>Capacity planning for a small team</h2>
<ol>
<li>Measure tokens per agent turn (input including cache + output) on a real task.</li>
<li>Estimate peak concurrent agents × turns per minute.</li>
<li>Multiply to get peak TPM; add 30–50% headroom.</li>
<li>Put that number in your quote request as <strong>contracted TPM/RPM per model</strong>.</li>
</ol>
<p>Do not rely on “no limit” marketing. Every upstream has limits; good suppliers put contracted capacity in writing. See <a href="/blog/openai-api-rate-limits-usage-tiers">rate limits explained</a> for how OpenAI and Azure tiers work when your agents also call GPT.</p>

<h2>Claude on Bedrock vs Claude on the Anthropic API</h2>
<p>TokenDesk's public Claude channels include <strong>AWS Bedrock official relays</strong> at 65% and 70% of Anthropic's published Claude API base rates, an <strong>Anthropic enterprise-subscription official relay</strong> at 85%, and an <strong>Anthropic ccmax official relay</strong> at 30%, unless your quote states otherwise. Anthropic's own pricing page notes that Bedrock and Google Cloud have their own price lists, and that regional endpoints can carry a premium over global ones. If you need a specific Bedrock region or data-residency setup, say so in the quote — it can change both availability and price. Channel details for that route are on the <a href="/claude-bedrock-relay">Claude Bedrock relay page</a>.</p>
<h2>Common integration mistakes</h2>
<ul>
<li><strong>Wrong model id.</strong> Agents sometimes default to an old Sonnet or Opus id. Use the ids in your welcome message.</li>
<li><strong>Caching not enabled.</strong> If the agent does not mark cacheable prefixes, you pay full input every turn.</li>
<li><strong>One key for everything.</strong> Give CI and interactive agents different keys with different spend caps so a runaway loop cannot drain the whole balance.</li>
<li><strong>Ignoring 429s.</strong> Implement backoff; contracted TPM is a ceiling, not a reason to omit retries.</li>
</ul>
<h2>Measuring cost per merged pull request</h2>
<p>Token spend is easier to manage when you attribute it. Tag requests by repo or ticket id if your agent supports metadata, export TokenDesk usage by key, and compute cost per merged PR or per resolved issue. Teams that do this usually find that a minority of agent sessions create the majority of spend — those are the ones to route to smaller models or to tighten with caching.</p>

<h2>A sensible setup</h2>
<ul>
<li><strong>Daily coding:</strong> Claude Sonnet 5 / 5.5 on an official-relay Bedrock channel, with caching on — current channel rates are on the <a href="/pricing">channel pricing page</a>.</li>
<li><strong>Hard reasoning steps:</strong> route only those turns to Opus.</li>
<li><strong>Bulk / offline jobs:</strong> Batch API where the agent supports it, or a separate lower-priority key.</li>
<li><strong>Payment:</strong> prepaid USDT or corporate bank transfer so a card decline never stops the team mid-sprint.</li>
</ul>
<p><a href="/contact">Request a quote</a> with “Claude Code / Cursor agents”, your peak concurrent sessions, and whether you need Anthropic Messages, OpenAI-compatible, or both. Testing: about $10 test credit available for official-relay keys only; no trial for official keys.</p>
`,
};
