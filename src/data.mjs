// Single source of truth for site content. Edit here, then `npm run build`.
export const BRAND = "TokenDesk"; // PLACEHOLDER brand name — not final, no domain bought.
export const PRICES_CHECKED = "5 Dec 2026";
export const PRICE_SOURCE = "https://developers.openai.com/api/docs/pricing";
export const DISCOUNT = 0.6; // you pay 60% of OpenAI's official list price

// OpenAI official list prices, USD per 1M tokens, Standard tier, short context.
// Copied from PRICE_SOURCE on PRICES_CHECKED. Re-check before every price change.
export const GPT_MODELS = [
  { id: "gpt-6.2-astra", input: 8.0, cached: 0.4, output: 40.0 },
  { id: "gpt-6.2-sol", input: 2.0, cached: 0.1, output: 10.0 },
  { id: "gpt-6-astra", input: 10.0, cached: 1.0, output: 50.0 },
  { id: "gpt-6.1-terra", input: 1.0, cached: 0.05, output: 5.0 },
  { id: "gpt-6-luna", input: 0.1, cached: 0.01, output: 0.5 },
  { id: "gpt-5.6-sol", input: 5.0, cached: 0.5, output: 30.0 },
  { id: "gpt-5.5", input: 5.0, cached: 0.5, output: 30.0, note: "<272K context" },
  { id: "gpt-5.4", input: 2.5, cached: 0.25, output: 15.0, note: "<272K context" },
  { id: "gpt-5.4-mini", input: 0.75, cached: 0.075, output: 4.5 },
  { id: "gpt-4.1", input: 2.0, cached: 0.5, output: 8.0 },
  { id: "gpt-4o", input: 2.5, cached: 1.25, output: 10.0 },
  { id: "gpt-4o-mini", input: 0.15, cached: 0.075, output: 0.6 },
];
export const HOME_MODELS = ["gpt-6.2-astra", "gpt-6.2-sol", "gpt-5.5", "gpt-4.1"];

export const OTHER_MODELS = [
  { family: "Claude (Anthropic)", supply: "Relay / pool", note: "Model list and rates per quote" },
  { family: "Gemini (Google)", supply: "Relay / pool", note: "Model list and rates per quote" },
];

export const TIERS = [
  { name: "T3", blurb: "Entry production tier for steady workloads." },
  { name: "T4", blurb: "Higher contracted throughput for growing teams." },
  { name: "T5", blurb: "High-volume tier for platforms and resellers." },
  { name: "T6", blurb: "Top tier for the largest contracted volumes.", confirm: "T6 mapping" },
];

export const NTC = (what) =>
  `<span class="ntc" title="Placeholder — Nik to confirm">[NIK TO CONFIRM${what ? ": " + what : ""}]</span>`;

export const fmt = (n) => {
  const s = n < 0.1 ? n.toFixed(4) : n < 1 ? n.toFixed(3) : n.toFixed(2);
  return "$" + s.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, ".00").replace(/\.(\d)$/, ".$10");
};
