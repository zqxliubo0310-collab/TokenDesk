export default {
  slug: "gemini-nano-banana-api-pricing",
  title: "Gemini Nano Banana API pricing: Nano Banana, Nano Banana 2 and Nano Banana Pro compared",
  description: "Per-image and per-token API prices for Google's Nano Banana image models — Gemini 2.5 Flash Image, 3.1 Flash Image, 3.1 Flash Lite Image, Nano Banana 2.1 and 3 Pro Image — with cost examples.",
  date: "2026-12-05",
  html: `
<p>“Nano Banana” is Google's name for its Gemini image generation and editing models. There are now several of them, priced very differently. This guide lists the official paid-tier prices from Google's <a href="https://ai.google.dev/gemini-api/docs/pricing" target="_blank" rel="nofollow noopener">Gemini Developer API pricing page</a>, checked on 5 December 2026, and converts them into cost per image.</p>

<h2>How image pricing works</h2>
<p>Gemini image models charge for <strong>input tokens</strong> (your text prompt and any reference images) and <strong>output tokens</strong>. Generated images are billed as image output tokens at a higher rate than text. Each output image consumes a fixed number of tokens depending on resolution, so Google also quotes an equivalent price per image. Text and “thinking” output from the same model is billed at the lower text-output rate.</p>

<h2>The Nano Banana family</h2>
<table>
<thead><tr><th>Model (API ID)</th><th>Nickname</th><th>Input / 1M</th><th>Image output / 1M</th><th>≈ per 1K image</th></tr></thead>
<tbody>
<tr><td><code>gemini-3-pro-image</code></td><td>Nano Banana Pro</td><td>$2.00</td><td>$120</td><td>$0.134</td></tr>
<tr><td><code>gemini-3.1-flash-image</code></td><td>Nano Banana 2</td><td>$0.50</td><td>$60</td><td>$0.067</td></tr>
<tr><td><code>gemini-nano-banana-2.1</code></td><td>Nano Banana 2.1</td><td>$1.50</td><td>$30</td><td>$0.0336</td></tr>
<tr><td><code>gemini-3.1-flash-lite-image</code></td><td>Nano Banana 2 Lite</td><td>$0.25</td><td>$30</td><td>$0.0336</td></tr>
<tr><td><code>gemini-2.5-flash-image</code></td><td>Nano Banana (original)</td><td>$0.30</td><td>$30</td><td>$0.039</td></tr>
</tbody>
</table>

<h3>Price per image by resolution</h3>
<table>
<thead><tr><th>Model</th><th>0.5K</th><th>1K</th><th>2K</th><th>4K</th></tr></thead>
<tbody>
<tr><td>Nano Banana Pro</td><td>—</td><td>$0.134</td><td>$0.134</td><td>$0.24</td></tr>
<tr><td>Nano Banana 2</td><td>$0.045</td><td>$0.067</td><td>$0.101</td><td>$0.151</td></tr>
<tr><td>Nano Banana 2.1</td><td>—</td><td>$0.0336</td><td>$0.0504</td><td>$0.113</td></tr>
<tr><td>Nano Banana 2 Lite</td><td>—</td><td>$0.0336</td><td>—</td><td>—</td></tr>
<tr><td>Nano Banana (2.5)</td><td>—</td><td>$0.039 (up to 1024px)</td><td>—</td><td>—</td></tr>
</tbody>
</table>
<p>Token counts behind these figures, per Google: a 1K image is 1,120 output tokens on Nano Banana Pro, Nano Banana 2, 2.1 and 2 Lite; a 4K image is 2,000 tokens on Pro, 2,520 on Nano Banana 2 and 3,780 on 2.1. The original Nano Banana uses 1,290 tokens per image up to 1024×1024.</p>

<h2>Things to know before you choose</h2>
<ul>
<li><strong>The original Nano Banana is deprecated.</strong> Google says <code>gemini-2.5-flash-image</code> will shut down on 15 March 2027 and recommends migrating to Gemini 3.1 Flash Lite Image.</li>
<li><strong>Nano Banana Pro</strong> prices its text input and output the same as Gemini 3.1 Pro, and charges reference images at 560 tokens (about $0.0011) each.</li>
<li><strong>Nano Banana 2.1</strong> is Google's update to Nano Banana 2, with improved quality, multi-turn character consistency and text rendering at 1K, 2K and 4K. At list price it is about half the per-image cost of Nano Banana 2 at 1K.</li>
<li><strong>Batch pricing</strong> halves the cost where supported — Google lists Nano Banana 2.1 image output at $15 per million tokens on Batch versus $30 on Standard.</li>
<li><strong>Grounding</strong> with Google Search or image search is billed separately per query after a monthly free allowance shared across Gemini 3 and newer models.</li>
<li><strong>Vertex AI vs Gemini API.</strong> The prices above are for the Gemini Developer API. Google Cloud's Vertex AI has its own price list and quotas; check it if you deploy there.</li>
</ul>

<h2>Cost examples</h2>
<p><strong>E-commerce catalogue, 100,000 product images at 1K:</strong></p>
<ul>
<li>Nano Banana Pro: 100,000 × $0.134 = <strong>$13,400</strong></li>
<li>Nano Banana 2: 100,000 × $0.067 = <strong>$6,700</strong></li>
<li>Nano Banana 2.1 or 2 Lite: 100,000 × $0.0336 = <strong>$3,360</strong></li>
</ul>
<p><strong>Marketing assets, 5,000 images at 4K:</strong> Nano Banana Pro 5,000 × $0.24 = <strong>$1,200</strong>; Nano Banana 2 5,000 × $0.151 = <strong>$755</strong>; Nano Banana 2.1 5,000 × $0.113 = <strong>$565</strong>.</p>
<p>Prompt and reference-image input is usually a small share of the bill for image generation, but iterative editing (many turns per final image) multiplies output cost. Budget per <em>final</em> image, not per request.</p>

<h2>Keeping image costs under control</h2>
<ol>
<li><strong>Generate at the resolution you need.</strong> On Nano Banana 2, a 4K image costs more than twice a 1K image. Upscale only the images you keep.</li>
<li><strong>Prototype on a cheaper model.</strong> Explore prompts and layouts on Nano Banana 2 Lite or 2.1, then render finals on Pro if the quality gain is visible.</li>
<li><strong>Use batch for catalogue work.</strong> Where batch is available, it halves image-output cost.</li>
<li><strong>Limit editing turns.</strong> Each conversational edit produces a new image and is billed again. Tighten prompts so fewer turns reach an acceptable result.</li>
<li><strong>Watch grounding.</strong> Search-grounded generation adds per-query charges once the free monthly allowance is used.</li>
<li><strong>Track cost per accepted image.</strong> Divide total spend by the images you actually publish; that is the number to optimise.</li>
</ol>

<h2>Choosing a model</h2>
<ul>
<li><strong>Highest fidelity and complex compositions:</strong> Nano Banana Pro.</li>
<li><strong>High volume at 1K–2K with good quality:</strong> Nano Banana 2.1, then Nano Banana 2.</li>
<li><strong>Lowest latency and cost, 1K only:</strong> Nano Banana 2 Lite.</li>
<li><strong>Existing Nano Banana (2.5) integrations:</strong> plan the migration before March 2027.</li>
</ul>

<h2>Frequently asked questions</h2>
<h3>Is “Nano Banana” an official name?</h3>
<p>Yes. Google uses the Nano Banana names alongside the model IDs on its own pricing page — for example “Gemini 3 Pro Image (Nano Banana Pro)” and “Gemini 3.1 Flash Image (Nano Banana 2)”. Always call the API by model ID.</p>
<h3>Is there a free tier for these models?</h3>
<p>Google's pricing page lists the image models above as not available on the free tier for the API, so budget for paid usage from the first request.</p>
<h3>Does the prompt cost much?</h3>
<p>Rarely. A short text prompt is a few hundred tokens; even on Nano Banana Pro at $2 per million input tokens that is a fraction of a cent. Output images dominate the bill.</p>

<h2>Paying less than list</h2>
<p>On our <a href="/pricing#gemini">Gemini price list</a>, the full Gemini text and image family — including Nano Banana Pro (<code>gemini-3-pro-image</code>) and Nano Banana 2 (<code>gemini-3.1-flash-image</code>) — is available through a <strong>Google Cloud relay at 45% of Google's list price</strong>. At that rate a 1K Nano Banana Pro image works out to about $0.060 and a 1K Nano Banana 2 image to about $0.030. <a href="/contact">Request a quote</a> with your monthly image volume and resolutions.</p>
`,
};
