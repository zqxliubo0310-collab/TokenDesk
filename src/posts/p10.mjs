export default {
  slug: "gpt-api-pricing-by-channel-2026",
  title: "GPT API pricing by channel (December 2026): official relay, official key and pool",
  description: "Side-by-side GPT prices: official list vs Azure official relay 40%, Azure official key 60%, OpenAI official relay 68%, OpenAI official key 70%, and OpenAI pool 10% — with worked examples for gpt-6.2-sol, gpt-5.5 and gpt-image-2.",
  date: "2026-12-06",
  html: `
<p>The same GPT model can cost very different amounts depending on <strong>which channel</strong> serves it. This page compares OpenAI's published Standard list prices with TokenDesk's public GPT channels, using figures checked on 5 December 2026 against <a href="https://developers.openai.com/api/docs/pricing" target="_blank" rel="nofollow noopener">OpenAI's pricing page</a>.</p>

<h2>The numbers that matter</h2>
<ol>
<li><strong>Official list</strong> — what OpenAI charges per million tokens on Standard, short-context processing.</li>
<li><strong>Azure official relay (40% of list)</strong> — TokenDesk official relay to Azure OpenAI.</li>
<li><strong>Azure official key (60% of list)</strong> — a key issued on Azure OpenAI and handed to you. Text-family models only.</li>
<li><strong>OpenAI official relay (68% of list)</strong> — TokenDesk official relay to OpenAI's API.</li>
<li><strong>OpenAI official key (70% of list)</strong> — a key issued on the official OpenAI platform and handed to you. Text-family models only; suitable for coding and distillation.</li>
<li><strong>OpenAI pool (10% of list)</strong> — shared pool capacity for the GPT text family. More variability than official key or official relay.</li>
</ol>
<p>Supply type is labelled on each row of <a href="/pricing#gpt">/pricing</a>, and the <a href="/openai-api-proxy">OpenAI API proxy overview</a> explains what those channel labels mean for a client. We do not claim partnership or authorization from OpenAI or Microsoft. Prices exclude tax; invoices add 6%.</p>

<h2>Per-model comparison (USD per 1M tokens, input / output)</h2>
<table>
<thead><tr><th>Model</th><th>Official list</th><th>Azure official relay 40%</th><th>Azure official key 60%</th><th>OpenAI official relay 68%</th><th>OpenAI official key 70%</th><th>OpenAI pool 10%</th></tr></thead>
<tbody>
<tr><td>gpt-6.2-astra</td><td>$8.00 / $40.00</td><td>$3.20 / $16.00</td><td>$4.80 / $24.00</td><td>$5.44 / $27.20</td><td>$5.60 / $28.00</td><td>$0.80 / $4.00</td></tr>
<tr><td>gpt-6.2-sol</td><td>$2.00 / $10.00</td><td>$0.80 / $4.00</td><td>$1.20 / $6.00</td><td>$1.36 / $6.80</td><td>$1.40 / $7.00</td><td>$0.20 / $1.00</td></tr>
<tr><td>gpt-6-luna</td><td>$0.10 / $0.50</td><td>$0.04 / $0.20</td><td>$0.06 / $0.30</td><td>$0.068 / $0.34</td><td>$0.07 / $0.35</td><td>$0.01 / $0.05</td></tr>
<tr><td>gpt-5.5 (&lt;272K)</td><td>$5.00 / $30.00</td><td>$2.00 / $12.00</td><td>$3.00 / $18.00</td><td>$3.40 / $20.40</td><td>$3.50 / $21.00</td><td>$0.50 / $3.00</td></tr>
<tr><td>gpt-5.4 (&lt;272K)</td><td>$2.50 / $15.00</td><td>$1.00 / $6.00</td><td>$1.50 / $9.00</td><td>$1.70 / $10.20</td><td>$1.75 / $10.50</td><td>$0.25 / $1.50</td></tr>
<tr><td>gpt-image-2 (image tokens)</td><td>$8.00 / $30.00</td><td>$3.20 / $12.00</td><td>—</td><td>$5.44 / $20.40</td><td>—</td><td>—</td></tr>
</tbody>
</table>
<p>Cached-input tokens are billed at the same percentage of their official cached rate. Full tables including gpt-5.6 and gpt-image-2.5 are on the <a href="/pricing#gpt">pricing page</a>.</p>

<h2>Worked example: 50M input + 10M output of gpt-6.2-sol per month</h2>
<ul>
<li><strong>Official list:</strong> 50×$2 + 10×$10 = <strong>$200</strong></li>
<li><strong>Azure official relay 40%:</strong> <strong>$80</strong></li>
<li><strong>Azure official key 60%:</strong> <strong>$120</strong></li>
<li><strong>OpenAI official relay 68%:</strong> <strong>$136</strong></li>
<li><strong>OpenAI official key 70%:</strong> <strong>$140</strong></li>
<li><strong>OpenAI pool 10%:</strong> <strong>$20</strong></li>
</ul>
<p>If half of that input is cache hits at OpenAI's cached rate ($0.10 / 1M on gpt-6.2-sol), the official bill drops further — and so do the channel bills, because we apply the same percentage to cached rates.</p>

<h2>When to pick which channel</h2>
<ul>
<li><strong>Azure official relay (40%)</strong> — lowest published official-relay GPT rate; official relay to Azure OpenAI. Good default for production text workloads. Quota follows Azure subscription tiers (see <a href="/blog/azure-openai-vs-openai-api">Azure vs OpenAI</a> and our <a href="/#tiers">T3–T6 section</a>).</li>
<li><strong>Azure official key (60%)</strong> — when you want an Azure OpenAI resource key handed to you. Text-family models only; not gpt-image-2 / 2.5.</li>
<li><strong>OpenAI official relay (68%)</strong> — when you specifically need OpenAI's API as the upstream, including gpt-image-2.5.</li>
<li><strong>OpenAI official key (70%)</strong> — when you want an official OpenAI platform key handed to you. Text-family models only; suitable for coding and distillation.</li>
<li><strong>OpenAI pool (10%)</strong> — lowest published GPT rate; shared pool capacity for the text family. Expect more variability than official key or official relay. Not for image models.</li>
</ul>
<p>Channel availability and contracted TPM/RPM are confirmed in your quote. Upstream outages and provider limits still apply.</p>

<h2>Batch, Flex and cached input</h2>
<p>OpenAI's list has more than Standard rates. <strong>Batch</strong> is half of Standard for many models; <strong>Flex</strong> and faster processing modes have their own columns on the <a href="https://developers.openai.com/api/docs/pricing" target="_blank" rel="nofollow noopener">official pricing page</a>. TokenDesk's published % of list applies to the Standard short-context rates shown on our pricing tables unless your quote says otherwise. If your workload is batch-friendly, ask us whether a batch path exists on your channel before you assume the Standard % applies.</p>
<p><strong>Cached input</strong> is billed at the same percentage of OpenAI's cached-input list rate. On gpt-6.2-sol, official cached input is $0.10 / 1M tokens; at 40% that is $0.04, at 60% that is $0.06, at 68% that is $0.068, at 70% that is $0.07, at 10% that is $0.01. Turning on caching is often a larger saving than switching channels.</p>
<h2>Image models</h2>
<p>gpt-image-2 and gpt-image-2.5 are billed in image and text tokens at the rates on OpenAI's pricing page. Our Azure official relay covers gpt-image-2; Azure official key, OpenAI official key and OpenAI pool are text-family only; the OpenAI official relay covers gpt-image-2 and 2.5. Resolution and n=1 limits can apply depending on the channel — they are stated in the quote when relevant. For Gemini image models (Nano Banana), see the separate <a href="/blog/gemini-nano-banana-api-pricing">Nano Banana pricing guide</a>.</p>
<h2>How this compares to “up to 90% off” marketing</h2>
<p>Many gateways advertise a single headline discount. That number is usually the best case on the cheapest model or a pooled channel. TokenDesk publishes the % per channel and the dollar prices for named models so you can calculate the bill before you top up. If a competitor's offer is cheaper on the same official-relay supply type, ask them for the same table: official list, their price, supply type, and checked date.</p>
<h2>Taxes and prepaid balance</h2>
<p>The dollar figures above exclude tax. Invoices add 6%. Payment is prepaid; usage is deducted until you top up again. Unused balance is refundable per our <a href="/refund">Refund &amp; Balance Policy</a>.</p>

<h2>Choosing TPM for GPT workloads</h2>
<p>Price per token is only half the decision. A channel that is 40% of list but cannot sustain your peak TPM is more expensive than a slightly higher rate that stays up. Use the planning method in our <a href="/blog/openai-api-rate-limits-usage-tiers">rate-limits article</a>: peak RPM × tokens per request × headroom. Put that TPM in the quote. On Azure official relay and Azure official key channels, Microsoft publishes default Global Standard quotas by tier (T1–T6); our homepage shows T3–T6 reference figures for gpt-5.5. Those defaults are not a guarantee of capacity on your key — contracted TPM/RPM in the quote is.</p>

<h2>What this page is not</h2>
<ul>
<li>It is not an OpenAI or Microsoft price list — those live on the official pages linked above.</li>
<li>It is not a promise of “no rate limits”. Capacity is contracted per model.</li>
<li>It is not a partnership claim. TokenDesk is an independent supplier.</li>
</ul>
<p><a href="/contact">Get a quote</a> with your model mix and monthly volume at list price. We reply with the channel, the effective rate, and the minimum top-up (USDT or corporate bank transfer).</p>
`,
};
