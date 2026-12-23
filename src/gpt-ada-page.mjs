import { BRAND, CONTACT } from "./data.mjs";
import { sectionHead } from "./pages.mjs";
import { SHOWCASE_MODELS } from "./models-catalog.mjs";

export const GPT_ADA = SHOWCASE_MODELS[0];

export const GPT_ADA_SOURCES = {
  voyager: "https://openai.com/index/voyager/",
  epoch: "https://epoch.ai/models/gpt-ada",
  foundry: "https://azure.microsoft.com/en-us/blog/gpt-ada-joins-6-3-astra-in-microsoft-foundry-frontier-intelligence-for-the-worlds-hardest-problems-from-the-cloud-customers-trust/",
  systemCard: "https://deploymentsafety.openai.com/gpt-ada",
};

const src = (href, label) =>
  `<a class="underline text-emerald-300" href="${href}" target="_blank" rel="noopener">${label}</a>`;

export const GPT_ADA_FAQS = [
  [
    "Is GPT-Ada generally available?",
    "No. OpenAI released GPT-Ada on 21 December 2026 as the first model in the invitation-only OpenAI Voyager enterprise and research program. Microsoft also opened a private preview on Microsoft Foundry for a select group of customers.",
  ],
  [
    "What is this TokenDesk page for?",
    "It is a public model overview and inquiry page. Availability and commercial terms — if any — are confirmed in writing after you contact us. This page is not a promise of supply.",
  ],
  [
    "Is TokenDesk affiliated with OpenAI or Microsoft?",
    `No. ${BRAND} is an independent supplier and is not affiliated with, endorsed by, or authorized by OpenAI or Microsoft. Product and model names are used only to describe the public model.`,
  ],
  [
    "How do I inquire about GPT-Ada?",
    `Use the <a class="underline text-emerald-300" href="/contact">quote form</a> or email <a class="underline text-emerald-300" href="mailto:${CONTACT.email}">${CONTACT.email}</a>. Tell us the workload (for example frontier mathematics, chip design, kernel work or another engineering task) and the capacity you need.`,
  ],
];

/** Dedicated /gpt-ada showcase. No rates, discounts or supply guarantees. */
export function gptAdaPage() {
  const S = GPT_ADA_SOURCES;
  const card = (n, title, body) =>
    `<section class="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8"><div class="font-mono text-sm text-emerald-400">${n}</div><h2 class="mt-2 text-xl md:text-2xl font-semibold text-white">${title}</h2><div class="mt-3 space-y-3 text-sm text-slate-300 leading-relaxed">${body}</div></section>`;

  const faqHtml = GPT_ADA_FAQS.map(([q, a]) => `
    <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
    </details>`).join("");

  const html = `<section class="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
  ${sectionHead("GPT-Ada", "GPT-Ada: OpenAI’s invitation-only frontier reasoning model", `Released 21 December 2026 as the first model in OpenAI Voyager, with a private preview on Microsoft Foundry. Closed weights. Epoch AI ranks it #1 on the Epoch Capabilities Index (ECI score 177). This page is an independent overview — inquire if you want to discuss access.`, "h1")}
  <div class="mt-8 flex flex-wrap gap-3">
    <a href="/contact" class="btn-primary">Inquire for access →</a>
    <a href="mailto:${CONTACT.email}" class="btn-ghost">Email ${CONTACT.email}</a>
  </div>
  <aside class="mt-8 rounded-2xl border border-amber-400/30 bg-amber-400/[0.06] px-5 py-4">
    <p class="text-sm font-semibold text-white">Showcase and inquiry only</p>
    <p class="mt-2 text-sm text-slate-300 leading-relaxed">This page is a public overview of GPT-Ada and a way to inquire. It does not promise direct supply. ${BRAND} is an independent supplier — not affiliated with or authorized by OpenAI or Microsoft.</p>
  </aside>
</section>

<section class="mx-auto max-w-6xl px-5 pt-12">
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    ${[
      ["Released", "21 December 2026"],
      ["Maker", "OpenAI"],
      ["Access", "Voyager invite · Foundry preview"],
      ["Epoch AI ECI", "#1 · score 177"],
    ].map(([k, v]) => `<div class="rounded-2xl border border-white/10 bg-white/[0.02] p-5"><div class="text-xs uppercase tracking-wider text-slate-500">${k}</div><div class="mt-2 font-semibold text-white">${v}</div></div>`).join("")}
  </div>
</section>

<div class="mx-auto max-w-6xl px-5 pt-12 grid gap-6">
  ${card("01", "What OpenAI and Microsoft have published", `
    <p>OpenAI introduced GPT-Ada on 21 December 2026 as the first model in <strong>OpenAI Voyager</strong>, an invitation-only program for selected companies and research organizations. Voyager partners can use emerging models on specific use cases; GPT-Ada is the inaugural model. Source: ${src(S.voyager, "Introducing OpenAI Voyager (OpenAI)")}.</p>
    <p>On the same day, Microsoft announced GPT-Ada in <strong>private preview</strong> on Microsoft Foundry for a select group of customers, alongside GPT-6.3 Astra general availability on that platform. Source: ${src(S.foundry, "GPT-Ada and GPT-6.3 Astra in Microsoft Foundry")}.</p>
    <p>OpenAI’s system-card addendum describes a limited, invitation-only preview for trusted enterprises, with eligibility checks and preview terms. Source: ${src(S.systemCard, "GPT-Ada system card addendum")}.</p>`)}
  ${card("02", "Epoch AI ranking", `
    <p>Epoch AI lists GPT-Ada as a closed-weights OpenAI model released 21 December 2026. It ranks <strong>#1 of 273 tracked models</strong> on the Epoch Capabilities Index, with an <strong>ECI score of 177</strong>. Source: ${src(S.epoch, "GPT-Ada on Epoch AI")}.</p>
    <p>Use the inquiry form if you want ${BRAND} to confirm whether any GPT-Ada access can be discussed for your workload.</p>`)}
  ${card("03", "Workloads OpenAI highlighted", `
    <p>OpenAI positions GPT-Ada for hard, multi-step work rather than everyday chat. Public highlights include:</p>
    <ul class="list-disc pl-5 space-y-2">
      <li><strong>Frontier mathematics</strong> — Epoch reports GPT-Ada at 37% on FrontierMath Erdős and 100% on FrontierMath Tier 4 (v2). Source: ${src(S.epoch, "Epoch AI")}.</li>
      <li><strong>Chip and RISC-V architecture</strong> — OpenAI asked GPT-Ada to design a high-performance 64-bit out-of-order RISC-V CPU core from a written specification, then write the RTL. Source: ${src(S.voyager, "OpenAI Voyager")}.</li>
      <li><strong>Kernel optimization</strong> — OpenAI says GPT-Ada helped rewrite GPU kernels and scheduling for inference workloads, with less engineer guidance than earlier models. Source: ${src(S.voyager, "OpenAI Voyager")}.</li>
      <li><strong>Complex engineering</strong> — Voyager write-ups also cover software engineering, physical engineering and other long-horizon technical work. Source: ${src(S.voyager, "OpenAI Voyager")}.</li>
    </ul>
    <p class="text-xs text-slate-500">Figures above are quoted from the linked public sources. They are not ${BRAND} benchmarks.</p>`)}
</div>

<section id="inquire" class="mx-auto max-w-6xl px-5 pt-16">
  ${sectionHead("Inquire", "Ask TokenDesk about GPT-Ada", `Tell us the workload and the capacity you need. We reply by email. Use the quote form or write to ${CONTACT.email}.`)}
  <div class="mt-8 flex flex-wrap gap-3">
    <a href="/contact" class="btn-primary">Open the inquiry form →</a>
    <a href="mailto:${CONTACT.email}?subject=${encodeURIComponent("GPT-Ada inquiry")}" class="btn-ghost">Email ${CONTACT.email}</a>
  </div>
  <p class="mt-5 text-xs text-slate-500">Independent supplier — not affiliated with or authorized by OpenAI or Microsoft. Third-party findings are quoted from the linked sources. This page is not an offer of GPT-Ada capacity.</p>
</section>

<section class="mx-auto max-w-3xl px-5 pt-14">
  <h2 class="text-xl font-semibold text-white">FAQ</h2>
  <div class="mt-8 space-y-3">${faqHtml}</div>
</section>

<section class="mx-auto max-w-6xl px-5 pt-24">
  <div class="rounded-3xl border border-emerald-400/30 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.2),transparent_60%)] p-10 md:p-14 text-center">
    <h2 class="text-3xl md:text-4xl font-semibold text-white">Inquire about GPT-Ada</h2>
    <p class="mt-4 text-slate-400 max-w-xl mx-auto">Send the workload, expected volume and region. We reply with what we can confirm in writing.</p>
    <div class="mt-8 flex flex-wrap justify-center gap-3"><a href="/contact" class="btn-primary">Inquire for access →</a><a href="mailto:${CONTACT.email}" class="btn-ghost">${CONTACT.email}</a></div>
  </div>
</section>`;

  return {
    html,
    faqs: GPT_ADA_FAQS,
    path: GPT_ADA.path,
    file: "gpt-ada.html",
    title: `GPT-Ada: Epoch #1 invitation-only OpenAI model | ${BRAND}`,
    description: "GPT-Ada overview: released 21 December 2026 via OpenAI Voyager and Microsoft Foundry private preview. Closed-weight reasoning model, Epoch AI ECI #1 (score 177). Independent TokenDesk showcase — inquire for access. Not affiliated with OpenAI or Microsoft.",
    keywords: "gpt-ada, openai voyager, gpt-ada model, epoch eci, microsoft foundry gpt-ada",
  };
}
