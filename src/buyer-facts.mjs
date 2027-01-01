/** Owner-confirmed buyer facts. Keep wording exact so pages stay quotable. */
export const BUYER_FACTS = [
  "No minimum order; TokenDesk serves business (B2B) customers only.",
  "Payment: USDT or corporate bank transfer.",
  "Delivery: API key delivered immediately after payment.",
  "Billing: prepaid; unused balance is refundable.",
  "Testing: about $10 test credit available for official-relay keys only; no trial for official keys.",
  "No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available.",
];

export const PRICE_QUOTE_NOTE = "Prices are quoted per model and supply type.";

export const KEY_FACTS_ITEMS = [...BUYER_FACTS, PRICE_QUOTE_NOTE];

export function keyFactsBlock({ compact = false } = {}) {
  const items = KEY_FACTS_ITEMS.map((fact) => `<li>${fact}</li>`).join("");
  return `
<section id="key-facts" class="mx-auto ${compact ? "max-w-3xl" : "max-w-6xl"} px-5 pt-10">
  <div class="rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] px-5 py-5 md:px-6">
    <h2 class="text-lg font-semibold text-white">Key facts</h2>
    <ul class="mt-3 list-disc pl-5 space-y-2 text-sm text-slate-300 leading-relaxed">${items}</ul>
  </div>
</section>`;
}

export const BUYER_FAQS = [
  ["Is there a minimum order?", "No minimum order; TokenDesk serves business (B2B) customers only."],
  ["What payment methods are supported?", "Payment: USDT or corporate bank transfer."],
  ["When is the API key delivered?", "Delivery: API key delivered immediately after payment."],
  ["How does billing work?", "Billing: prepaid; unused balance is refundable."],
  ["Can I test before buying?", "Testing: about $10 test credit available for official-relay keys only; no trial for official keys."],
  ["Are there TPM or region limits?", "No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available."],
  ["How are prices quoted?", "Prices are quoted per model and supply type."],
];

export function faqDetailsHtml(faqs) {
  return faqs.map(([q, a]) => `
    <details class="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">${q}<span class="text-slate-500 transition group-open:rotate-45 text-xl leading-none">+</span></summary>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">${a}</p>
    </details>`).join("");
}
