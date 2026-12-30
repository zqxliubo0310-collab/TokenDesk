import { CN_MODELS, pctOf } from "./data.mjs";
import { sectionHead, ctaBlock, badge } from "./pages.mjs";

export const GLM_SOURCES = {
  nist: "https://www.nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities",
  anthropic: "https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities",
};

const src = (href, label) => `<a class="underline text-emerald-300" href="${href}" target="_blank" rel="noopener">${label}</a>`;

/** Homepage feature card for GLM-5.3 (sits directly below the GPT-6.3 Astra card). */
export function glmFeature() {
  return `<section class="mx-auto max-w-6xl px-5 pt-6">
  <a href="/glm-5-3" class="group block rounded-3xl border-2 border-emerald-400/50 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.16),transparent_65%)] p-6 md:p-8 hover:border-emerald-300 transition">
    <div class="flex flex-wrap items-center gap-2">
      <span class="rounded-full bg-emerald-400 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[#04140d]">Featured</span>
      <span class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">Open-weight · Security research</span>
    </div>
    <div class="mt-4 flex flex-wrap items-end justify-between gap-5">
      <div class="max-w-3xl">
        <div class="text-2xl md:text-3xl font-semibold text-white">GLM-5.3: the open-weight model security teams are testing</div>
        <p class="mt-2 text-sm text-slate-300 leading-relaxed">Rated by NIST's CAISI as the most cyber-capable open-weight model released so far, and the subject of Anthropic's September 2026 report. Available through TokenDesk from <strong class="text-emerald-200">35% of list</strong>.</p>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <span class="rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#04140d]">Why GLM-5.3 →</span>
        <span class="rounded-xl border border-white/15 px-4 py-2.5 text-xs text-slate-300">Open weights · Abliteration research · From 35% of list</span>
      </div>
    </div>
  </a>
</section>`;
}

/** Dedicated /glm-5-3 page. */
export function glmPage() {
  const glm = CN_MODELS.filter((m) => m.vendor === "Zhipu");
  const low = pctOf(Math.min(...glm.map((m) => m.pct)));
  const rows = glm.map((m) => `
    <tr class="border-t border-white/5 align-top">
      <td class="py-3 pl-4 pr-3 text-white">${m.model}</td>
      <td class="px-3 py-3 text-slate-300">${m.channel}</td>
      <td class="px-3 py-3 whitespace-nowrap">${badge(m.supply)}</td>
      <td class="px-3 py-3 text-right font-semibold text-emerald-300">${pctOf(m.pct)}</td>
      <td class="px-3 py-3 pr-4 text-xs text-slate-400">${m.note || "—"}</td>
    </tr>`).join("");
  const N = GLM_SOURCES.nist, A = GLM_SOURCES.anthropic;
  const card = (n, title, body) => `<section class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8"><div class="font-mono text-sm text-emerald-400">${n}</div><h2 class="mt-2 text-xl md:text-2xl font-semibold text-white">${title}</h2><div class="mt-3 space-y-3 text-sm text-slate-300 leading-relaxed">${body}</div></section>`;

  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("GLM-5.3", "GLM-5.3: the open-weight model security teams are testing", `GLM-5.3 from Zhipu AI (Z.ai) is the most cyber-capable open-weight model released so far, according to NIST's CAISI, and the subject of a dedicated Anthropic report in September 2026. TokenDesk supplies GLM-5.3 / GLM-5.4 API capacity from ${low} of list. Prices include 6% tax.`, "h1")}
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Get a quote →</a><a href="/contact#test-credit" class="btn-ghost !border-emerald-400/40 !bg-emerald-400/10">Get free test credit</a><a href="/glm-5-4-api-pricing" class="btn-ghost">GLM 5.4 API pricing</a><a href="/chinese-models" class="btn-ghost">All Chinese models</a></div>
</section>

<div class="mx-auto max-w-6xl px-5 pt-12 grid gap-6">
  ${card("01", "Closest open model to the frontier", `
    <p>In its September 17, 2026 assessment, NIST's Center for AI Standards and Innovation (CAISI) found that GLM-5.3 is "the most cyber-capable open-weight model released to date", and that it lags the U.S. frontier by about four months on an aggregate of CAISI's cyber benchmarks. Source: ${src(N, "CAISI's Assessment of Z.ai's GLM-5.3 Cyber Capabilities (NIST)")}.</p>
    <p>On ExploitBench, which tests end-to-end exploitation of known bugs in the V8 browser engine, Anthropic reports that GLM-5.3 succeeded in 50 of 410 attempts, compared with 56 of 410 for Claude Mythos Preview. Source: ${src(A, "GLM-5.3 and the spread of advanced cyber capabilities (Anthropic)")}.</p>`)}
  ${card("02", "Open weights make comparison testing possible", `
    <p>GLM-5.3 is an open-weight model: Z.ai published the weights, so teams can deploy it locally and modify it. Closed models such as GPT and Claude are only available through vendor APIs, with guardrails controlled by the vendor.</p>
    <h3 class="pt-2 text-lg font-semibold text-white">Abliteration</h3>
    <p>Abliteration is the name for a refusal-reduction technique applied to open-weight models. Comparing an original model with an abliterated variant is a standard security-evaluation topic, and only open-weight models allow it. Anthropic's report covers abliteration as part of its analysis of GLM-5.3's safeguards. Source: ${src(A, "Anthropic")}.</p>
    <p class="text-xs text-slate-500">TokenDesk supplies standard GLM API capacity through the channels listed below. We do not supply abliterated or modified models.</p>`)}
  ${card("03", "Why everyone is looking at it", `
    <p>On September 29, 2026, Anthropic's Frontier Red Team published a dedicated report on GLM-5.3 and the spread of advanced cyber capabilities, after CAISI's own assessment earlier that month. Together they brought GLM-5.3 into mainstream security attention. Sources: ${src(A, "Anthropic report")}, ${src(N, "NIST CAISI assessment")}.</p>`)}
</div>

<section id="access" class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Get access", "GLM-5.3 / GLM-5.4 through TokenDesk", `You pay the percentage shown of Zhipu's official list price, from ${low} of list. Prices include 6% tax. Prepaid by USDT or corporate bank transfer.`)}
  <div class="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
    <table class="w-full min-w-[720px] text-sm">
      <thead class="text-left text-xs uppercase tracking-wider text-slate-400"><tr>
        <th class="py-3 pl-4 pr-3 font-medium">Model</th><th class="px-3 py-3 font-medium">Channel</th><th class="px-3 py-3 font-medium">Supply type</th><th class="px-3 py-3 font-medium text-right">You pay</th><th class="px-3 py-3 pr-4 font-medium">Notes</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
  <p class="mt-5 text-sm text-slate-400">GLM-5.4 official prices, specs and call example: <a class="underline text-emerald-300" href="/glm-5-4-api-pricing">GLM 5.4 API pricing</a>. Compare with DeepSeek: <a class="underline text-emerald-300" href="/compare/glm-5-4-vs-deepseek-v4-1-flash">GLM-5.4 vs DeepSeek V4.1 Flash</a>.</p>
  <div class="mt-8 flex flex-wrap gap-3"><a href="/contact" class="btn-primary">Get a quote →</a><a href="/contact#test-credit" class="btn-ghost !border-emerald-400/40 !bg-emerald-400/10">Get free test credit</a></div>
  <p class="mt-5 text-xs text-slate-500">Independent supplier — not affiliated with or authorized by Zhipu AI (Z.ai), OpenAI, Anthropic or Google. Third-party findings are quoted from the linked sources. <a class="underline hover:text-slate-300" href="/contact#test-credit">Limited test credit</a> is available for qualified business buyers.</p>
</section>
${ctaBlock()}`;
  return { html };
}
