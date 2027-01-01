import { BRAND, fmt } from "./data.mjs";
import { sectionHead, ctaBlock } from "./pages.mjs";
import { catalogBySlug, catalogModels } from "./price-catalog.mjs";

export const COMPARE_PAIRS = [
  ["gpt-6-2-astra", "gpt-6-astra"],
  ["gpt-6-2-sol", "gpt-6-2-astra"],
  ["gpt-6-3-astra", "gpt-6-2-astra"],
  ["gpt-5-6-sol", "gpt-5-6-terra"],
  ["gpt-5-6-terra", "gpt-5-6-luna"],
  ["gpt-6-luna", "gpt-5-6-luna"],
  ["gpt-5-5", "gpt-5-4"],
  ["gpt-image-2", "gpt-image-2-5"],
  ["claude-opus-5", "claude-sonnet-5"],
  ["claude-opus-5", "claude-opus-4-8"],
  ["claude-sonnet-5", "claude-sonnet-4-6"],
  ["claude-fable-5-1", "claude-fable-5"],
  ["gemini-4-carbon", "gemini-4-neon"],
  ["gemini-4-neon", "gemini-4-hydrogen"],
  ["gemini-3-8-flash", "gemini-3-1-pro-preview"],
  ["gemini-3-pro-image", "gemini-3-1-flash-image"],
  ["gpt-6-2-sol", "claude-sonnet-5"],
  ["gpt-6-2-astra", "claude-opus-5"],
  ["gpt-5-6-sol", "gemini-3-1-pro-preview"],
  ["claude-sonnet-5", "gemini-4-neon"],
];

function pairPath(a, b) {
  return `/compare/${a}-vs-${b}`;
}

function priceLine(m) {
  if (m.kind === "reference") return `OpenRouter ref. ${fmt(m.titleInput)} / ${fmt(m.titleOutput)}`;
  return `${fmt(m.titleInput)} / ${fmt(m.titleOutput)} · ${m.titleChannel}`;
}

export function compareHub() {
  const options = catalogModels().map((m) => `<option value="${m.slug}">${m.displayName}</option>`).join("");
  const groups = [
    ["Flagship", COMPARE_PAIRS.filter(([a, b]) => /astra|opus-5|carbon/.test(a + b))],
    ["Coding", COMPARE_PAIRS.filter(([a, b]) => /sol|sonnet/.test(a + b))],
    ["Lower price", COMPARE_PAIRS.filter(([a, b]) => /luna|flash|hydrogen/.test(a + b))],
    ["Same vendor versions", COMPARE_PAIRS.filter(([a, b]) => a.split("-")[0] === b.split("-")[0] || a.startsWith("claude") && b.startsWith("claude") || a.startsWith("gemini") && b.startsWith("gemini") || a.startsWith("gpt") && b.startsWith("gpt"))],
  ];
  const html = `
<section class="mx-auto max-w-6xl px-5 pt-10 md:pt-14">
  ${sectionHead("Compare", "Compare models", "Pick two published models. Only generated pairs have pages; other combinations can be quoted.", "h1")}
  <form id="compare-pick" class="mt-8 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
    <select class="input" name="a">${options}</select>
    <select class="input" name="b">${options}</select>
    <button class="btn-primary" type="submit">Compare</button>
  </form>
  <p id="compare-missing" class="mt-3 hidden text-sm text-amber-200">That pair is not published. <a class="underline" href="/contact">Request a quote</a> for a custom comparison.</p>
</section>
${groups.map(([title, pairs]) => `
<section class="mx-auto max-w-6xl px-5 pt-12">
  <h2 class="text-xl font-semibold text-white">${title}</h2>
  <ul class="mt-4 grid gap-2 sm:grid-cols-2 text-sm">${pairs.map(([a, b]) => `<li><a class="text-emerald-300 hover:text-emerald-200" href="${pairPath(a, b)}">${a} vs ${b}</a></li>`).join("")}</ul>
</section>`).join("")}
<section class="mx-auto max-w-6xl px-5 pt-12">
  <h2 class="text-xl font-semibold text-white">Buying comparisons</h2>
  <ul class="mt-4 space-y-2 text-sm">
    <li><a class="text-emerald-300" href="/compare/supply-types">Official key vs relay vs pool</a></li>
    <li><a class="text-emerald-300" href="/compare/openrouter">OpenRouter alternative for B2B</a></li>
    <li><a class="text-emerald-300" href="/compare/azure-openai">Azure OpenAI vs OpenAI API</a></li>
    <li><a class="text-emerald-300" href="/compare/buyers-checklist">Buyer checklist</a></li>
    <li><a class="text-emerald-300" href="/compare/glm-5-4-vs-deepseek-v4-1-flash">GLM-5.4 vs DeepSeek V4.1 Flash</a></li>
  </ul>
</section>
<script>
(() => {
  const published = new Set(${JSON.stringify(COMPARE_PAIRS.map(([a, b]) => `${a}-vs-${b}`))});
  document.getElementById("compare-pick").addEventListener("submit", (e) => {
    e.preventDefault();
    const a = e.target.a.value, b = e.target.b.value;
    const key = published.has(a + "-vs-" + b) ? a + "-vs-" + b : published.has(b + "-vs-" + a) ? b + "-vs-" + a : "";
    if (!key) { document.getElementById("compare-missing").classList.remove("hidden"); return; }
    location.href = "/compare/" + key;
  });
})();
</script>
${ctaBlock()}`;
  return {
    path: "/compare",
    file: "compare.html",
    title: `Compare models | ${BRAND}`,
    description: "Compare published TokenDesk model pairs on price source, modality and supply channels, plus buying comparisons for supply type and gateways.",
    html,
  };
}

export function comparePairPage(aSlug, bSlug) {
  const a = catalogBySlug(aSlug);
  const b = catalogBySlug(bSlug);
  const path = pairPath(aSlug, bSlug);
  const faqs = [
    [`When should I pick ${a.displayName}?`, `${a.displayName} fits workloads that already call that model id. Confirm the returned model before you scale.`],
    [`When should I pick ${b.displayName}?`, `${b.displayName} fits workloads that already call that model id. Confirm the returned model before you scale.`],
    ["Are these TokenDesk quotes?", "Title and table prices follow the same catalog as the model pages. GPT-6.3 Astra uses an OpenRouter reference, not a TokenDesk quote."],
  ];
  const example = a.kind !== "reference" && b.kind !== "reference"
    ? `Example only: 1M input + 1M output tokens. ${a.displayName} at the title channel is ${fmt(a.titleInput + a.titleOutput)}. ${b.displayName} is ${fmt(b.titleInput + b.titleOutput)}. This is not a bill.`
    : `A cost example is omitted when either side uses a competitor reference price.`;
  const html = `
<section class="mx-auto max-w-6xl px-5 pt-10 md:pt-14">
  ${sectionHead("Compare", `${a.displayName} vs ${b.displayName}`, `${a.displayName} and ${b.displayName} are listed separately. Choose by the model id your application already calls, then compare labelled channel prices.`, "h1")}
</section>
<section class="mx-auto max-w-6xl px-5 pt-10 grid gap-5 md:grid-cols-2">
  ${[a, b].map((m) => `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-6"><div class="text-xs uppercase tracking-wider text-emerald-400">${m.vendorName}</div><h2 class="mt-2 text-xl font-semibold text-white"><a class="hover:text-emerald-200" href="${m.path}">${m.displayName}</a></h2><p class="mt-2 font-mono text-sm text-slate-300">${priceLine(m)}</p><a class="btn-primary mt-4 text-sm" href="/contact?model=${m.slug}">Get a quote</a></div>`).join("")}
</section>
<section class="mx-auto max-w-6xl px-5 pt-12 overflow-x-auto">
  <h2 class="text-2xl font-semibold text-white">Overview</h2>
  <table class="mt-4 w-full min-w-[560px] text-sm"><thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr><th class="py-2">Field</th><th class="py-2">${a.displayName}</th><th class="py-2">${b.displayName}</th></tr></thead>
  <tbody>
    <tr class="border-t border-white/5"><td class="py-2 text-slate-400">Vendor</td><td>${a.vendorName}</td><td>${b.vendorName}</td></tr>
    <tr class="border-t border-white/5"><td class="py-2 text-slate-400">Modality</td><td>${a.modality}</td><td>${b.modality}</td></tr>
    <tr class="border-t border-white/5"><td class="py-2 text-slate-400">Title price /1M</td><td class="font-mono">${priceLine(a)}</td><td class="font-mono">${priceLine(b)}</td></tr>
    <tr class="border-t border-white/5"><td class="py-2 text-slate-400">Context</td><td>${a.model.id === "gpt-5.6-sol" ? "1,050,000" : "—"}</td><td>${b.model.id === "gpt-5.6-sol" ? "1,050,000" : "—"}</td></tr>
  </tbody></table>
</section>
<section class="mx-auto max-w-3xl px-5 pt-12">
  <h2 class="text-2xl font-semibold text-white">Cost example</h2>
  <p class="mt-3 text-sm text-slate-400">${example}</p>
  <p class="mt-4 text-sm text-slate-400">Keep the model your prompts already use unless a verification run shows the other model meets the same tasks. Price a full workload, including retries and output tokens.</p>
</section>
<section class="mx-auto max-w-3xl px-5 pt-12">
  <h2 class="text-2xl font-semibold text-white">FAQ</h2>
  <div class="mt-4 space-y-3">${faqs.map(([q, ans]) => `<details class="rounded-xl border border-white/10 px-5 py-4"><summary class="cursor-pointer text-white">${q}</summary><p class="mt-2 text-sm text-slate-400">${ans}</p></details>`).join("")}</div>
</section>
${ctaBlock()}`;
  return {
    path,
    file: `compare/${aSlug}-vs-${bSlug}.html`,
    title: `${a.displayName} vs ${b.displayName} | ${BRAND}`,
    description: `Compare ${a.displayName} and ${b.displayName}: vendor, modality, labelled channel prices and when each model fits.`,
    html,
    faqs,
  };
}

export function allComparePairPages() {
  return COMPARE_PAIRS.map(([a, b]) => comparePairPage(a, b));
}
