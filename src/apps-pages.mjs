import { BRAND } from "./data.mjs";
import { sectionHead, ctaBlock } from "./pages.mjs";
import { catalogModels } from "./price-catalog.mjs";

function modelLinks(filter) {
  return catalogModels().filter(filter).slice(0, 8).map((m) => `<li><a class="font-mono text-emerald-300" href="${m.path}">${m.displayName}</a></li>`).join("");
}

export function appsIndex() {
  const html = `
<section class="mx-auto max-w-6xl px-5 pt-10 md:pt-14">
  ${sectionHead("Apps", "Integrations", "Cursor and Claude Code can call prepaid TokenDesk channels when the quote includes a compatible base URL and key. These pages cover buying and setup entry points. Detailed configuration stays in Docs.", "h1")}
</section>
<section class="mx-auto max-w-6xl px-5 pt-10 grid gap-5 md:grid-cols-2">
  <a href="/apps/cursor" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40"><div class="text-xs uppercase tracking-wider text-emerald-400">Editor</div><h2 class="mt-2 text-xl font-semibold text-white">Cursor</h2><p class="mt-2 text-sm text-slate-400">OpenAI-compatible key and base URL for supported local Chat and Agent use.</p><div class="mt-4 text-sm text-emerald-300">View setup →</div></a>
  <a href="/apps/claude-code" class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-400/40"><div class="text-xs uppercase tracking-wider text-emerald-400">CLI</div><h2 class="mt-2 text-xl font-semibold text-white">Claude Code</h2><p class="mt-2 text-sm text-slate-400">Prepaid Claude channels for Claude Code, with setup notes in Docs.</p><div class="mt-4 text-sm text-emerald-300">View setup →</div></a>
</section>
<p class="mx-auto max-w-6xl px-5 pt-8 text-sm text-slate-400">Docs: <a class="underline text-emerald-300" href="/docs/openai-compatible">OpenAI-compatible setup</a> · <a class="underline text-emerald-300" href="/docs/cursor">Cursor docs</a> · <a class="underline text-emerald-300" href="/docs/claude-code">Claude Code docs</a>.</p>
${ctaBlock()}`;
  return { path: "/apps", file: "apps.html", title: `Integrations | ${BRAND}`, description: "Cursor and Claude Code integrations for prepaid TokenDesk API channels, with setup links and recommended model pages.", html };
}

export function appsCursor() {
  const faqs = [
    ["Can Cursor use a TokenDesk key?", "Yes, for supported local Chat and Agent features, when Cursor accepts the key and base URL from your quote."],
    ["Does a custom key apply to Cursor Tab?", "Cursor Tab, Auto, cloud agents, CLI and Cursor's API do not use your own key."],
    ["Where is the detailed config?", "See /docs/cursor. This page is the buying and setup overview."],
  ];
  const html = `
<section class="mx-auto max-w-3xl px-5 pt-10 md:pt-14">
  ${sectionHead("Apps", "Cursor on prepaid OpenAI-compatible channels", "Use this page to choose a channel and model for Cursor. After payment you receive a base URL, API key and model id. Detailed field names are on the Cursor docs page.", "h1")}
  <div class="mt-6 flex flex-wrap gap-3"><a href="/contact?model=gpt-6-2-sol" class="btn-primary">Get a quote →</a><a href="/docs/cursor" class="btn-ghost">Read docs</a></div>
</section>
<section class="mx-auto max-w-3xl px-5 pt-12">
  <h2 class="text-2xl font-semibold text-white">Recommended models</h2>
  <ul class="mt-4 space-y-2 text-sm">${modelLinks((m) => m.vendorId === "gpt" && m.modality === "text")}</ul>
</section>
<section class="mx-auto max-w-3xl px-5 pt-12 prose-td">
  <h2>Before you start</h2>
  <p>You need the base URL, API key and model id from the quote. This site does not publish a public API hostname.</p>
  <h2>Setup</h2>
  <ol>
    <li>Open Cursor Settings, then Models.</li>
    <li>Paste the key. If your build shows an OpenAI base URL override, paste the base URL from the welcome message.</li>
    <li>Select the model id from the quote and send one short chat.</li>
    <li>Verify the returned model on <a href="/verify">/verify</a>.</li>
  </ol>
  <h2>Limits</h2>
  <p>A 401 is usually the key or base URL. A 404 is often the model id. A 429 is a rate or budget stop; see <a href="/tpm-rate-limit">TPM rate limit</a>.</p>
  <p>Related: <a href="/apps/claude-code">Claude Code</a> · <a href="/openai-compatible-api-relay">OpenAI-compatible API relay</a> · <a href="/blog/claude-code-api-setup-cheaper">Claude Code setup article</a>.</p>
</section>
<section class="mx-auto max-w-3xl px-5 pt-12">
  <h2 class="text-2xl font-semibold text-white">FAQ</h2>
  <div class="mt-4 space-y-3">${faqs.map(([q, a]) => `<details class="rounded-xl border border-white/10 px-5 py-4"><summary class="cursor-pointer text-white">${q}</summary><p class="mt-2 text-sm text-slate-400">${a}</p></details>`).join("")}</div>
</section>
${ctaBlock()}`;
  return { path: "/apps/cursor", file: "apps/cursor.html", title: `Cursor integration | ${BRAND}`, description: "Use Cursor with a prepaid TokenDesk OpenAI-compatible key and base URL. Buying overview, recommended GPT models, and links to Cursor docs.", html, faqs };
}

export function appsClaudeCode() {
  const faqs = [
    ["Can Claude Code use a TokenDesk Claude channel?", "Yes, when the quote includes a compatible base URL and key for Claude Code."],
    ["Where is the detailed config?", "See /docs/claude-code. This page is the buying overview."],
    ["Which models should I start with?", "Start with a Claude model listed on /claude-api and named on your quote."],
  ];
  const html = `
<section class="mx-auto max-w-3xl px-5 pt-10 md:pt-14">
  ${sectionHead("Apps", "Claude Code on prepaid Claude channels", "Use this page to choose a Claude channel for Claude Code. Detailed environment variables stay on the Claude Code docs page.", "h1")}
  <div class="mt-6 flex flex-wrap gap-3"><a href="/contact?model=claude-sonnet-5" class="btn-primary">Get a quote →</a><a href="/docs/claude-code" class="btn-ghost">Read docs</a></div>
</section>
<section class="mx-auto max-w-3xl px-5 pt-12">
  <h2 class="text-2xl font-semibold text-white">Recommended models</h2>
  <ul class="mt-4 space-y-2 text-sm">${modelLinks((m) => m.vendorId === "claude")}</ul>
</section>
<section class="mx-auto max-w-3xl px-5 pt-12 prose-td">
  <h2>Before you start</h2>
  <p>You need the base URL, API key and model id from the quote. Do not invent a hostname from this site.</p>
  <h2>Setup</h2>
  <ol>
    <li>Install Claude Code from Anthropic's current docs.</li>
    <li>Set the base URL and key from the welcome message.</li>
    <li>Run one short task and confirm the model id.</li>
  </ol>
  <p>Related: <a href="/apps/cursor">Cursor</a> · <a href="/claude-bedrock-relay">Claude Bedrock relay</a> · <a href="/blog/claude-code-api-setup-cheaper">Claude Code setup article</a>.</p>
</section>
<section class="mx-auto max-w-3xl px-5 pt-12">
  <h2 class="text-2xl font-semibold text-white">FAQ</h2>
  <div class="mt-4 space-y-3">${faqs.map(([q, a]) => `<details class="rounded-xl border border-white/10 px-5 py-4"><summary class="cursor-pointer text-white">${q}</summary><p class="mt-2 text-sm text-slate-400">${a}</p></details>`).join("")}</div>
</section>
${ctaBlock()}`;
  return { path: "/apps/claude-code", file: "apps/claude-code.html", title: `Claude Code integration | ${BRAND}`, description: "Use Claude Code with prepaid TokenDesk Claude channels. Buying overview, recommended Claude models, and links to Claude Code docs.", html, faqs };
}
