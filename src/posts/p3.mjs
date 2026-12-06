export default {
  slug: "claude-api-pricing-2026",
  title: "Claude API pricing in 2026: every model, prompt caching, batch and Bedrock",
  description: "Current Claude API prices for Opus, Sonnet, Fable and Haiku, how prompt caching and batch discounts stack, what changes on AWS Bedrock and Google Cloud, and worked cost examples.",
  date: "2026-12-05",
  html: `
<p>Anthropic's pricing has become more varied in 2026: new model families, a newer tokenizer, different cache-hit multipliers and regional premiums on cloud platforms. This guide summarises the official numbers from Anthropic's <a href="https://platform.claude.com/docs/en/about-claude/pricing" target="_blank" rel="nofollow noopener">pricing documentation</a>, checked on 5 December 2026, and shows how to estimate a real bill.</p>

<h2>Base prices per million tokens</h2>
<table>
<thead><tr><th>Model</th><th>Input</th><th>Output</th><th>Cache hit</th></tr></thead>
<tbody>
<tr><td>Claude Fable 5.2</td><td>$8</td><td>$40</td><td>$0.20</td></tr>
<tr><td>Claude Fable 5.1</td><td>$10</td><td>$50</td><td>$0.25</td></tr>
<tr><td>Claude Fable 5</td><td>$10</td><td>$50</td><td>$1.00</td></tr>
<tr><td>Claude Opus 5.5</td><td>$4</td><td>$20</td><td>$0.20</td></tr>
<tr><td>Claude Opus 5</td><td>$5</td><td>$25</td><td>$0.50</td></tr>
<tr><td>Claude Opus 4.8 / 4.7 / 4.6 / 4.5</td><td>$5</td><td>$25</td><td>$0.50</td></tr>
<tr><td>Claude Sonnet 5.5</td><td>$2</td><td>$10</td><td>$0.10</td></tr>
<tr><td>Claude Sonnet 5</td><td>$2</td><td>$10</td><td>$0.20</td></tr>
<tr><td>Claude Sonnet 4.6</td><td>$3</td><td>$15</td><td>$0.30</td></tr>
<tr><td>Claude Haiku 5.5 (prompts ≤100K tokens)</td><td>$0.10</td><td>$0.50</td><td>$0.01</td></tr>
<tr><td>Claude Haiku 4.5</td><td>$1</td><td>$5</td><td>$0.10</td></tr>
</tbody>
</table>
<p>Notes from Anthropic's page worth knowing:</p>
<ul>
<li><strong>Sonnet 5</strong> launched with $2 / $10 “introductory” pricing; Anthropic has since made that the standard price and cancelled the planned rise to $3 / $15.</li>
<li><strong>Haiku 5.5</strong> has two price bands: prompts over 100,000 tokens cost $0.50 input and $2.50 output.</li>
<li><strong>Opus 4.1 and Opus 4</strong> ($15 / $75) are retired on the Claude API but may still be available on some cloud platforms.</li>
<li><strong>Tokenizer:</strong> Claude 4.7 and later models use a newer tokenizer that produces roughly 30% more tokens for the same text. Compare models on cost per task, not just price per token.</li>
<li><strong>Long context:</strong> Claude 4.6 and later models (except Haiku 5.5) include the full 1M-token context at standard pricing — a 900K-token request is billed at the same per-token rate as a 9K one.</li>
</ul>

<h2>Prompt caching: the biggest lever</h2>
<p>Prompt caching lets you pay a small premium once to store a prompt prefix, then pay a fraction of the input price each time it is reused. Anthropic's multipliers, relative to base input price:</p>
<table>
<thead><tr><th>Operation</th><th>Multiplier</th></tr></thead>
<tbody>
<tr><td>5-minute cache write</td><td>1.25×</td></tr>
<tr><td>1-hour cache write</td><td>2×</td></tr>
<tr><td>Cache hit / refresh (most models)</td><td>0.1×</td></tr>
<tr><td>Cache hit on Opus 5.5 and Sonnet 5.5</td><td>0.05×</td></tr>
<tr><td>Cache hit on Fable 5.1 / 5.2 (and Mythos 5.1 / 5.2)</td><td>0.025×</td></tr>
</tbody>
</table>
<p>A 5-minute cache write pays for itself after a single cache read. For agents and coding tools that resend a large system prompt and repository context on every turn, caching commonly cuts input cost by well over half.</p>

<h2>Batch processing</h2>
<p>The Batch API processes requests asynchronously at a <strong>50% discount on input and output tokens</strong>. Batch and caching discounts stack, and Anthropic notes caching multipliers also stack with data-residency pricing. Fast mode is not available with batch.</p>

<h2>Data residency and cloud platforms</h2>
<ul>
<li><strong>US-only inference</strong> on the Claude API (<code>inference_geo: "us"</code>) applies a <strong>1.1× multiplier</strong> to all token categories for Claude 4.6 and later models.</li>
<li><strong>AWS Bedrock and Google Cloud</strong> (Google-managed) have their own price lists. Anthropic states that their regional and multi-region endpoints carry a <strong>10% premium</strong> over global endpoints for Claude 4.5 models and later.</li>
<li><strong>Model availability differs by platform.</strong> Some retired models remain on Bedrock or Google Cloud, and limited-access models may not be on every platform.</li>
</ul>

<h2>Worked example</h2>
<p>A coding assistant on <strong>Claude Sonnet 5</strong> handles 2,000 sessions a day. Each session sends 40K tokens of cached context, 5K fresh input tokens and 3K output tokens, with one 5-minute cache write per session.</p>
<ul>
<li>Cache writes: 2,000 × 40K = 80M tokens × $2.50 = <strong>$200/day</strong></li>
<li>Cache hits (say 10 turns per session): 2,000 × 10 × 40K = 800M × $0.20 = <strong>$160/day</strong></li>
<li>Fresh input: 2,000 × 10 × 5K = 100M × $2 = <strong>$200/day</strong></li>
<li>Output: 2,000 × 10 × 3K = 60M × $10 = <strong>$600/day</strong></li>
</ul>
<p>Total about <strong>$1,160/day</strong> at list price. Without caching, the 800M context tokens would cost $1,600 on their own. Output dominates what remains, so keeping responses concise is the next lever.</p>

<h2>Choosing the right Claude model for the job</h2>
<ul>
<li><strong>Sonnet 5 and Sonnet 5.5</strong> ($2 / $10) are the default choice for coding assistants, agents and most production chat. Sonnet 5.5's 0.05× cache-hit multiplier makes it especially cheap for long, repeated contexts.</li>
<li><strong>Opus 5 and Opus 5.5</strong> suit the hardest reasoning and long-horizon agent work. Opus 5.5 ($4 / $20) is cheaper than Opus 5 ($5 / $25) at list price.</li>
<li><strong>Fable 5.x</strong> is the most expensive family ($8–$10 input, $40–$50 output). Reserve it for tasks where it measurably beats Opus.</li>
<li><strong>Haiku 5.5</strong> at $0.10 / $0.50 (prompts up to 100K tokens) is the cost floor for classification, extraction and routing.</li>
</ul>
<p>Because Claude 4.7 and later use a tokenizer that produces about 30% more tokens for the same text, an older model can look cheaper per token than it is per task. Benchmark on your own prompts and compare cost per completed task.</p>
<h2>Five ways to cut a Claude bill</h2>
<ol>
<li>Cache every stable prefix: system prompt, tool definitions, documents, repository context.</li>
<li>Send anything non-interactive through the Batch API for 50% off.</li>
<li>Cap output length; output tokens cost five times input on most models.</li>
<li>Route easy steps of an agent to Haiku or Sonnet and keep Opus for planning.</li>
<li>Avoid regional endpoints and US-only inference unless you need them — they add 10% on cloud platforms and 1.1× on the Claude API respectively.</li>
</ol>

<h2>Paying less than list</h2>
<p>Beyond caching and batch, the other route is buying capacity below list from a supplier. Know what you are buying:</p>
<ul>
<li><strong>Official relay via AWS Bedrock</strong> — the real model served by AWS, forwarded through the supplier's gateway. On our <a href="/pricing#claude">Claude price list</a> the AWS Bedrock official-relay channels are 65% and 70% of Anthropic's list price; we also list an Anthropic enterprise-subscription official relay at 85% and a ccmax official relay at 30%.</li>
<li><strong>Pooled plan capacity</strong> — traffic spread across subscription-plan capacity. Much cheaper (30% of list on our price list) but more variable, and the newest models may be limited.</li>
</ul>
<p>Read <a href="/blog/official-api-key-vs-relay-vs-pool">official key vs relay vs pool</a> for the trade-offs, then <a href="/contact">request a quote</a> with your model mix and peak TPM.</p>
`,
};
