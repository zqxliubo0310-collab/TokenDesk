import { BRAND, NTC } from "./data.mjs";

const NAV = [
  ["/", "Home"],
  ["/pricing", "Pricing"],
  ["/#tiers", "Tiers"],
  ["/#payment", "Payment"],
  ["/#faq", "FAQ"],
];

export const DISCLAIMER = `${BRAND} is an independent supplier. We are not affiliated with, endorsed by, sponsored by, or authorized by OpenAI, Anthropic, Google, or Microsoft. GPT, Claude and Gemini are trademarks of their respective owners and are named only to describe compatibility and supply. Buying from ${BRAND} does not give you any partnership, authorization or resale rights from those companies.`;

export function page({ title, description, path, body }) {
  const nav = NAV.map(
    ([href, label]) =>
      `<a href="${href}" class="text-sm text-slate-300 hover:text-white transition">${label}</a>`
  ).join("");
  return `<!doctype html>
<html lang="en" class="scroll-smooth">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
</head>
<body class="bg-[#070a12] text-slate-200 antialiased font-sans">
<div class="bg-amber-400/10 border-b border-amber-400/30 text-amber-200 text-xs text-center px-4 py-2">
  Preview build — placeholder brand "${BRAND}". Items marked <span class="ntc">[NIK TO CONFIRM]</span> are not final. Not open for orders.
</div>
<header class="sticky top-0 z-40 backdrop-blur bg-[#070a12]/80 border-b border-white/5">
  <div class="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between gap-6">
    <a href="/" class="flex items-center gap-2 font-semibold text-white">
      <span class="grid place-items-center h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 text-[#04110c] text-sm font-bold">TD</span>
      <span>${BRAND}</span><span class="hidden sm:inline text-[10px] uppercase tracking-wider text-slate-500 border border-white/10 rounded px-1.5 py-0.5">placeholder name</span>
    </a>
    <nav class="hidden md:flex items-center gap-7">${nav}</nav>
    <a href="/contact" class="btn-primary text-sm">Get a quote</a>
  </div>
  <nav class="md:hidden flex gap-5 overflow-x-auto px-5 pb-3 -mt-1">${nav}</nav>
</header>
<main>
${body}
</main>
<footer class="border-t border-white/5 mt-24">
  <div class="mx-auto max-w-6xl px-5 py-12 grid gap-10 md:grid-cols-4">
    <div class="md:col-span-2">
      <div class="font-semibold text-white">${BRAND} <span class="text-xs text-slate-500">(placeholder name)</span></div>
      <p class="mt-3 text-sm text-slate-400 max-w-md">Prepaid API access for businesses and resellers. GPT via official direct keys; Claude and Gemini via relay / pool supply, labelled per model.</p>
      <p class="mt-3 text-sm text-slate-400">Operating entity: ${NTC("receiving entity / company name")}</p>
      <p class="mt-1 text-sm text-slate-400">Contact: ${NTC("email, Telegram, WhatsApp handles")}</p>
    </div>
    <div>
      <div class="text-xs uppercase tracking-wider text-slate-500">Site</div>
      <ul class="mt-3 space-y-2 text-sm">
        <li><a class="text-slate-300 hover:text-white" href="/pricing">Pricing</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/contact">Get a quote</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/#faq">FAQ</a></li>
      </ul>
    </div>
    <div>
      <div class="text-xs uppercase tracking-wider text-slate-500">Legal</div>
      <ul class="mt-3 space-y-2 text-sm">
        <li><a class="text-slate-300 hover:text-white" href="/terms">Terms of Service</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/privacy">Privacy Policy</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/refund">Refund &amp; Balance Policy</a></li>
      </ul>
    </div>
  </div>
  <div class="border-t border-white/5">
    <p class="mx-auto max-w-6xl px-5 py-6 text-xs leading-relaxed text-slate-500">${DISCLAIMER}</p>
  </div>
</footer>
</body>
</html>`;
}
