import { CHECKOUT_FALLBACKS } from "./playground-api.mjs";

/** Existing paid-pack checkout lives on the playground page. */
export const CHECKOUT_PAGE = "/playground#tiers";

export const CHECKOUT_PACKS = [
  {
    key: "gpt63Test",
    name: "GPT-6.3 Astra Live Test Pack",
    price: "$20",
    cadence: "one-time",
    label: "Buy $20 test pack",
    blurb: "Paid browser evaluation of gpt-6.3-astra. Access code delivered after payment.",
  },
  {
    key: "priceSheet",
    name: "Full Supplier Price Sheet &amp; Test Availability",
    price: "$20",
    cadence: "one-time",
    label: "Buy $20 price sheet",
    blurb: "Private multi-supplier price matrix, emailed within 1 day after payment.",
  },
  {
    key: "onboarding",
    name: "Production Onboarding &amp; Integration",
    price: "$200",
    cadence: "upgrade",
    label: "Buy $200 onboarding",
    blurb: "Dedicated routing, key provisioning, concurrency setup, and onboarding support.",
  },
];

export function checkoutBtn(key, label, extraClass = "w-full justify-center text-sm") {
  const href = CHECKOUT_FALLBACKS[key];
  return `<a data-checkout="${key}" href="${href}" class="btn-primary ${extraClass}">${label}</a>`;
}

/** Compact 3-pack block for high-intent landing pages. Uses the same checkout URLs as /playground. */
export function selfServeCheckoutBlock() {
  const cards = CHECKOUT_PACKS.map((pack, i) => `
    <article class="flex flex-col rounded-xl border ${i === 0 ? "border-emerald-400/40 bg-emerald-400/[0.06]" : "border-white/10 bg-white/[0.02]"} p-4">
      <div class="text-xs font-semibold uppercase tracking-[0.18em] ${i === 2 ? "text-cyan-300" : "text-emerald-400"}">${pack.price} · ${pack.cadence}</div>
      <h3 class="mt-1.5 text-sm font-semibold text-white leading-snug">${pack.name}</h3>
      <p class="mt-2 text-xs text-slate-400 leading-relaxed flex-1">${pack.blurb}</p>
      <div class="mt-3">${checkoutBtn(pack.key, pack.label)}</div>
    </article>`).join("");

  return `
<section id="self-serve-checkout" class="mx-auto max-w-6xl px-5 pt-8 scroll-mt-24">
  <div class="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.06] p-5 md:p-6">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div class="max-w-2xl">
        <div class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">Self-serve checkout</div>
        <h2 class="mt-1.5 text-xl md:text-2xl font-semibold tracking-tight text-white">Pay online now — no email quote required</h2>
        <p class="mt-2 text-sm text-slate-400 leading-relaxed">Buy a test pack, the private price sheet, or production onboarding immediately. Checkout uses the same payment links as the playground. Bulk prepaid balances still settle by USDT or corporate bank transfer.</p>
      </div>
      <a href="${CHECKOUT_PAGE}" class="btn-ghost text-sm">All checkout packs →</a>
    </div>
    <div class="mt-4 grid gap-3 md:grid-cols-3">${cards}</div>
  </div>
</section>`;
}

/** Compact banner for /pricing so visitors can check out without scrolling the tables. */
export function quickCheckoutBanner() {
  const buttons = CHECKOUT_PACKS.map((pack) => checkoutBtn(pack.key, pack.label, "text-sm")).join("");
  return `
<aside id="quick-checkout" class="mt-8 rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.08] px-5 py-4">
  <div class="flex flex-wrap items-start justify-between gap-4">
    <div class="max-w-xl">
      <p class="text-sm font-semibold text-white">Quick checkout</p>
      <p class="mt-1 text-sm text-slate-300 leading-relaxed">Small test packs, the price sheet, and onboarding support immediate online checkout. You can pay now without waiting for an email quote. Bulk prepaid balances support USDT or corporate bank transfer.</p>
    </div>
    <a href="${CHECKOUT_PAGE}" class="text-sm text-emerald-300 underline underline-offset-2 hover:text-emerald-200">Open checkout packs →</a>
  </div>
  <div class="mt-4 flex flex-wrap gap-2">${buttons}</div>
</aside>`;
}

/**
 * Hydrate [data-checkout] links from GET /api/playground, which already
 * returns the configured WAFFO_CHECKOUT_* URLs (or the existing mailto fallbacks).
 */
export function checkoutHydrationScript() {
  return `<script>
(function () {
  var FALLBACK = ${JSON.stringify(CHECKOUT_FALLBACKS)};
  function applyCheckout(checkout) {
    document.querySelectorAll("[data-checkout]").forEach(function (el) {
      var key = el.getAttribute("data-checkout");
      var href = (checkout && checkout[key]) || FALLBACK[key];
      if (href) el.setAttribute("href", href);
    });
  }
  if (!document.querySelector("[data-checkout]")) return;
  fetch("/api/playground", { headers: { accept: "application/json" } })
    .then(function (r) { return r.json(); })
    .then(function (data) { applyCheckout(data && data.checkout); })
    .catch(function () { applyCheckout(null); });
})();
</script>`;
}
