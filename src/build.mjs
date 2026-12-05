import { mkdirSync, writeFileSync, rmSync, copyFileSync } from "node:fs";
import { BRAND, DISCOUNT } from "./data.mjs";
import { page } from "./layout.mjs";
import * as P from "./pages.mjs";

const OUT = new URL("../www/", import.meta.url).pathname;
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const pct = Math.round(DISCOUNT * 100);
const pages = [
  ["index.html", `${BRAND} — GPT official direct keys at ${pct}% of list price`, "Prepaid OpenAI API keys at account tiers T3–T6, paid by USDT or corporate bank transfer. Claude and Gemini also available.", P.home()],
  ["pricing.html", `Pricing — ${BRAND}`, `GPT API pricing at ${pct}% of OpenAI's official list price.`, P.pricing()],
  ["contact.html", `Get a quote — ${BRAND}`, "Request a written quote for API capacity.", P.contact()],
  ["terms.html", `Terms of Service — ${BRAND}`, "Terms of Service (placeholder).", P.legal("terms")],
  ["privacy.html", `Privacy Policy — ${BRAND}`, "Privacy Policy (placeholder).", P.legal("privacy")],
  ["refund.html", `Refund & Balance Policy — ${BRAND}`, "Refund and balance policy (placeholder).", P.legal("refund")],
  ["404.html", `Not found — ${BRAND}`, "Page not found.", P.notFound()],
];
for (const [file, title, description, body] of pages) {
  writeFileSync(OUT + file, page({ title, description, body }));
}
copyFileSync(new URL("./favicon.svg", import.meta.url), OUT + "favicon.svg");
writeFileSync(OUT + "robots.txt", "User-agent: *\nDisallow: /\n");
console.log(`built ${pages.length} pages -> ${OUT}`);
