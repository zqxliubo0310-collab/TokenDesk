import { mkdirSync, writeFileSync, rmSync, copyFileSync, existsSync } from "node:fs";
import { BRAND, SITE_URL, CHECKED } from "./data.mjs";
import { page } from "./layout.mjs";
import * as P from "./pages.mjs";
import p1 from "./posts/p1.mjs"; import p2 from "./posts/p2.mjs"; import p3 from "./posts/p3.mjs";
import p4 from "./posts/p4.mjs"; import p5 from "./posts/p5.mjs"; import p6 from "./posts/p6.mjs";
import p7 from "./posts/p7.mjs"; import p8 from "./posts/p8.mjs"; import p9 from "./posts/p9.mjs";
import p10 from "./posts/p10.mjs";

const OUT = new URL("../www/", import.meta.url).pathname;
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT + "blog", { recursive: true });
mkdirSync(OUT + "docs", { recursive: true });

const words = (h) => h.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
const posts = [p1, p2, p6, p7, p8, p9, p3, p4, p5, p10].map((p) => ({
  ...p, words: words(p.html), minutes: Math.max(4, Math.round(words(p.html) / 220)),
}));

const strip = (s) => s.replace(/<[^>]+>/g, "");
const home = P.home(posts);
const out = [
  ["index.html", "/", `${BRAND} — GPT official channels from 40% of list price · Claude & Gemini API`, "Prepaid GPT, Claude and Gemini API capacity for businesses: Azure OpenAI channel from 40% of list, Claude via AWS Bedrock relay, Gemini via Google Cloud relay. USDT or corporate bank transfer.", home.html,
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: home.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) }],
  ["pricing.html", "/pricing", `API pricing by channel: GPT, Claude, Gemini — ${BRAND}`, `GPT from 40% (Azure OpenAI channel) and 65% (OpenAI official relay), Claude from 65%, Gemini 45% of official list price. Per-model prices, supply type stated. Checked ${CHECKED}.`, P.pricing()],
  ["chinese-models.html", "/chinese-models", `Chinese model APIs: DeepSeek, Kimi, GLM, Qwen, Seedance, Wan — ${BRAND}`, "DeepSeek V4, Kimi K3, GLM-5.3, Qwen MAX, Seedance and Wan3 through Volcano Engine, Alibaba Cloud, Zhipu and Moonshot channels, from 35% of list price.", P.chinese()],
  ["contact.html", "/contact", `Get a quote — ${BRAND}`, "Request a written quote for GPT, Claude, Gemini or Chinese-model API capacity. Prepaid by USDT or corporate bank transfer.", P.contact()],
  ["enterprise.html", "/enterprise", `Enterprise API capacity — ${BRAND}`, "Written quotes, prepaid USDT or bank transfer, contracted TPM/RPM, official-relay channels for GPT, Claude and Gemini.", P.enterprise()],
  ["resellers.html", "/resellers", `Reseller API keys — ${BRAND}`, "Separate keys per customer, per-key spend caps, usage by key. Prepaid official-relay capacity for platforms and agencies.", P.resellers()],
  ["faq.html", "/faq", `FAQ — ${BRAND}`, "Supply types, rate limits, USDT and bank transfer, refunds, and how TokenDesk works.", P.faqPage(home.faqs)],
  ["docs.html", "/docs", `Docs: getting started — ${BRAND}`, "From quote to first API call: prepay, receive key and base URL, call the OpenAI-compatible API.", P.docsHome()],
  ["docs/openai-compatible.html", "/docs/openai-compatible", `OpenAI-compatible setup — ${BRAND}`, "Curl and Python examples for TokenDesk's OpenAI-compatible API. Base URL and key are issued after you prepay.", P.docsOpenai()],
  ["docs/verify-model.html", "/docs/verify-model", `Verify the model — ${BRAND}`, "A one-hour checklist to confirm the upstream model matches what you paid for before you scale.", P.docsVerify()],
  ["blog.html", "/blog", `Blog: guides for AI API buyers — ${BRAND}`, "Sourced guides on OpenAI, Claude and Gemini API pricing, rate limits, USDT payment and supply types.", P.blogIndex(posts)],
  ["terms.html", "/terms", `Terms of Service — ${BRAND}`, `Terms of Service for ${BRAND}.`, P.legal("terms")],
  ["privacy.html", "/privacy", `Privacy Policy — ${BRAND}`, `Privacy Policy for ${BRAND}.`, P.legal("privacy")],
  ["refund.html", "/refund", `Refund & Balance Policy — ${BRAND}`, `Refund and prepaid balance policy for ${BRAND}.`, P.legal("refund")],
];
for (const p of posts) {
  out.push([`blog/${p.slug}.html`, `/blog/${p.slug}`, `${p.title} — ${BRAND}`, p.description, P.article(p, posts.filter((o) => o !== p).slice(0, 5)),
    { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, author: { "@type": "Organization", name: BRAND }, publisher: { "@type": "Organization", name: BRAND }, mainEntityOfPage: SITE_URL + "/blog/" + p.slug }, "article"]);
}
for (const [file, path, title, description, body, jsonld, type] of out) writeFileSync(OUT + file, page({ title, description, path, body, jsonld, type }));
writeFileSync(OUT + "404.html", page({ title: `Not found — ${BRAND}`, description: "Page not found.", path: "/404", body: P.notFound() }).replace('<link rel="canonical"', '<meta name="robots" content="noindex"><link rel="canonical"'));

const today = "2026-12-06";
writeFileSync(OUT + "sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${out.map(([, path]) => `  <url><loc>${SITE_URL}${path === "/" ? "/" : path}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(OUT + "robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
copyFileSync(new URL("./favicon.svg", import.meta.url), OUT + "favicon.svg");
if (existsSync(new URL("./og.png", import.meta.url))) copyFileSync(new URL("./og.png", import.meta.url), OUT + "og.png");
copyFileSync(new URL("./googlea050d084b5f189f3.html", import.meta.url), OUT + "googlea050d084b5f189f3.html");
copyFileSync(new URL("./BingSiteAuth.xml", import.meta.url), OUT + "BingSiteAuth.xml");
console.log(`built ${out.length + 1} pages -> ${OUT}`);
for (const p of posts) console.log(`  ${p.slug}: ${p.words} words`);
