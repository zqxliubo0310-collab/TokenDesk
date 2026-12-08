export default {
  slug: "resell-llm-api-multi-tenant-unit-economics",
  title: "Building an AI Wrapper or Reselling API Access? 5 Unit-Economics Traps That Kill Margins",
  description: "How AI wrappers and API resellers lose money: hidden thinking/tool tokens, mixed official-key vs relay vs pool SKUs, missing per-tenant spend caps, and a healthier prepaid wholesale design with separate keys — plus TokenDesk reseller options.",
  date: "2026-12-08",
  faqs: [
    ["What supply types must I disclose to my customers?", "State whether each SKU is an official key, an official relay or a pool (or self-hosted). Mixing them under one “GPT-4-class API” label creates support debt when latency, identity or ToS expectations diverge. TokenDesk labels every channel; your storefront should too."],
    ["How do I stop one tenant from draining the whole balance?", "Issue a separate key (or key + project) per tenant, attach a spend cap and rate limit, meter usage asynchronously, and cut off at the cap. Never put all customers on one shared upstream key without hard isolation."],
    ["Does TokenDesk support reseller-style isolation?", "Yes. The /resellers programme is built around separate keys per customer, per-key spend caps, usage-by-key reporting, and prepaid top-ups via USDT or corporate bank transfer under contract."],
    ["Are thinking tokens billed like normal output?", "On models that emit charged reasoning/thinking tokens, those tokens usually bill at output (or a stated thinking rate). If your retail price only modelled “visible answer” tokens, your margin is fictional. Measure end-to-end usage from the provider statement."],
  ],
  html: `
<aside class="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.08] px-5 py-4 mb-10">
  <p class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">TL;DR</p>
  <p class="mt-2 text-sm text-slate-300 leading-relaxed">Wrappers and regional resellers die from unit economics, not model quality: unmetered thinking/tool tokens, SKUs that hide pool behind “official” branding, and one master key for every tenant. Fix wholesale first — labelled supply types, prepaid balance, per-customer keys and spend caps — then set retail prices off measured cost, not list screenshots.</p>
  <div class="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/20">
    <table class="w-full min-w-[480px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr><th class="py-2 pl-3">Trap</th><th class="py-2 pr-3">Symptom</th></tr></thead>
      <tbody class="text-slate-300">
        <tr class="border-t border-white/5"><td class="py-2 pl-3">Hidden tokens</td><td class="py-2 pr-3">COGS &gt; retail after “smart” models</td></tr>
        <tr class="border-t border-white/5"><td class="py-2 pl-3">Mixed supply types</td><td class="py-2 pr-3">Chargebacks / trust collapse</td></tr>
        <tr class="border-t border-white/5"><td class="py-2 pl-3">No spend caps</td><td class="py-2 pr-3">One abuse ticket zeros the float</td></tr>
      </tbody>
    </table>
  </div>
</aside>

<p>Shipping an AI wrapper or reselling API access looks simple: buy tokens wholesale, mark up, issue keys. The teams that survive treat it as <strong>fintech-grade metering</strong> with model risk attached. Below are five margin traps we see repeatedly, and a wholesale shape that matches how TokenDesk’s <a href="/resellers">resellers</a> page is built.</p>

<h2>Trap 1 — Pricing the visible answer only</h2>
<p>Agent and “reasoning” models may bill <strong>thinking tokens</strong>, tool-result echoes and large system prompts you never show in the UI. Tool schemas add fixed input on every call. If your calculator uses “average chat = 500 in + 150 out” while production agents run 40K-in tool loops, your gross margin is a spreadsheet fiction. Fix: export usage by model daily; attribute thinking/tool tokens explicitly; rebuild SKU prices monthly. Claude agent cost shape: <a href="/blog/claude-code-api-cost-coding-agent">coding-agent burn guide</a>.</p>

<h2>Trap 2 — Mixing official key, relay and pool in one SKU</h2>
<p>Customers hear “official GPT.” You ship a <strong>pool</strong> at 10% of list on Tuesday and an Azure official relay at 40% on Wednesday. When identity, latency or ToS expectations diverge, you eat the support load. Rule: one retail SKU → one supply type → one disclosure string. Vocabulary: <a href="/blog/official-api-key-vs-relay-vs-pool">official key vs relay vs pool</a>. TokenDesk overseas examples — Azure relay 40%, Azure key 60%, OpenAI relay 68%, OpenAI key 70%, OpenAI pool 10%; Claude Bedrock 65–70%, ccmax 30%; Gemini GCP 45% — are separate products, not interchangeable adjectives.</p>

<h2>Trap 3 — One upstream key for every tenant</h2>
<p>A single compromised or abusive customer can exhaust the prepaid float, trigger upstream abuse signals, or noisy-neighbour everyone else’s latency. Isolation means <strong>per-tenant keys</strong> (or projects), separate spend caps, and preferably separate upstream credentials for enterprise tiers.</p>

<h2>Trap 4 — No hard spend caps</h2>
<p>Soft dashboards without enforcement are decoration. Caps need to be checked on the hot path or via a near-real-time worker that disables the key. Pair caps with RPM/TPM limits so a tight loop cannot burn the monthly cap in four minutes before the worker wakes up.</p>

<h2>Trap 5 — Ignoring payment and FX float</h2>
<p>If you charge cards on Stripe while buying prepaid USDT wholesale (or the reverse), FX, settlement delay and chargebacks destroy thin API margins. Align retail collection with wholesale: many B2B resellers prepaid USDT or invoice wire on both sides. TokenDesk wholesale is prepaid USDT or corporate bank transfer only — no card billing on our side.</p>

<h2>Support and ToS boundaries</h2>
<p>Your customers will file tickets that belong to the model vendor (“why did GPT refuse this?”). Train support to separate upstream model behaviour from your gateway (auth, caps, routing). Put in the contract: you are not OpenAI/Anthropic/Google; refunds follow your prepaid policy; abuse that triggers upstream suspension can freeze the tenant key immediately. Link public supply-type definitions so sales cannot improvise. TokenDesk’s footer disclaimer is a useful template for the “independent supplier” sentence — adapt it; do not claim official partnership.</p>

<h2>A healthier wholesale + billing architecture</h2>
<ol>
<li><strong>Segment customers.</strong> Regulated / brand-sensitive accounts → official key or official relay SKUs. Price-sensitive batch → explicitly labelled pool or Chinese-model pool/hosted rows.</li>
<li><strong>Prepaid float.</strong> Customer pays you; you top up TokenDesk (or your other suppliers). Unused balance policies should be written on both legs.</li>
<li><strong>Key minting API.</strong> On signup, create a sub-key, attach model allow-list, spend cap and rate limit; store only hashed secrets.</li>
<li><strong>Metering.</strong> Ingest usage by key; invoice or debit internal balance; alert at 50/80/100% of cap.</li>
<li><strong>Quote dual channels</strong> for launch accounts that need TPM headroom — see <a href="/blog/azure-openai-quota-tiers-t3-t6-vs-openai">Azure T3–T6 vs OpenAI tiers</a>.</li>
</ol>


<h2>Worked margin sketch (illustrative)</h2>
<p>Suppose you retail an Azure official-relay GPT SKU. Wholesale is 40% of list; you sell at 55% of list to your tenants. On gpt-6.2-sol list $2 / $10 per 1M, a tenant that burns 50M input + 10M output in a month costs you <code>0.4*(50*2 + 10*10) = $60</code> and pays <code>0.55*(100+100) = $110</code> — $50 gross before support, payment FX and unused-balance refunds. Shrink that spread to “list minus 2 points” and a single abusive weekend wipeout erases months of profit. Build the SKU sheet from measured COGS, then add a risk buffer for thinking tokens and 429 retries.</p>
<p>Checklist before opening the waitlist: supply-type matrix, per-key caps, prepaid float policy, dual-channel launch plan, and a written statement that you are not the model vendor. Pair with <a href="/compare/buyers-checklist">the buyer checklist</a> your own customers should run on you.</p>

<h2>Reseller programme CTA</h2>
<p><a href="/resellers">TokenDesk resellers</a> get separate keys per customer, per-key spend caps, usage broken down by key, and prepaid top-ups (USDT or corporate bank transfer) under contract. We are an independent supplier — not an authorized OpenAI/Anthropic/Google reseller programme in the trademark sense; buying from us does not grant you those companies’ resale rights. Your customer contracts are yours.</p>
<p><a href="/contact">Contact us</a> with expected tenants, models, supply types you will sell, and peak aggregate TPM. Bring a one-page margin model; we will map channels to SKUs without blurring pool and official relay.</p>
`,
};
