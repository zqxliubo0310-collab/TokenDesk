import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { allGeoPages } from "../src/geo-pages.mjs";
import { faqPageLd } from "../src/schema.mjs";
import { page } from "../src/layout.mjs";
import { resellers, RESELLERS_FAQS, contact } from "../src/pages.mjs";
import { openaiApiProxy } from "../src/landing-pages.mjs";
import { payWithUsdt, PAY_USDT_FAQS } from "../src/seo-pages.mjs";

const pages = allGeoPages();

const h1 = (html) => {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  return m ? m[1].replace(/<[^>]+>/g, "") : "";
};

describe("GEO content cluster", () => {
  it("exports four distinct new paths with unique titles and H1s", () => {
    assert.deepEqual(pages.map((p) => p.path), [
      "/openai-api-reseller",
      "/openai-api-wholesale",
      "/bulk-api-credits",
      "/gemini-api-reseller",
    ]);
    assert.equal(new Set(pages.map((p) => p.title)).size, 4);
    assert.equal(new Set(pages.map((p) => p.description)).size, 4);
    assert.match(h1(pages[0].html), /GPT channels for platforms that resell/i);
    assert.match(h1(pages[1].html), /Volume prepaid GPT capacity/i);
    assert.match(h1(pages[2].html), /Prepaid API credits/i);
    assert.match(h1(pages[3].html), /Gemini capacity for platforms/i);
  });

  it("keeps reseller hub title facts honest and answers the required questions", () => {
    const html = resellers();
    assert.match(h1(html), /OpenAI API Reseller and Wholesale Solutions/);
    assert.match(html, /prepaid API supplier/);
    assert.match(html, /No minimum order/);
    assert.ok(RESELLERS_FAQS.length >= 8);
    for (const q of [
      "Who is TokenDesk?",
      "Does TokenDesk offer wholesale API credits?",
      "How does the reseller program work?",
      "What is the minimum order amount?",
      "What payment methods are supported?",
      "How are prices calculated?",
      "How can businesses contact TokenDesk?",
      "What is the delivery process?",
    ]) {
      assert.ok(RESELLERS_FAQS.some(([question]) => question === q), q);
      assert.match(html, new RegExp(q.replace(/[?]/g, "\\?")));
    }
    assert.match(html, /No minimum order; TokenDesk serves business \(B2B\) customers only/);
    assert.match(html, /Payment: USDT or corporate bank transfer/);
    assert.match(html, /API key delivered immediately after payment/);
    assert.equal(html.includes("official OpenAI reseller"), false);
  });

  it("adds extractable FAQs to proxy and USDT pages without inventing networks", () => {
    const proxy = openaiApiProxy();
    assert.match(proxy.html, /prepaid API supplier/);
    assert.ok(proxy.faqs.some(([q]) => /USDT/.test(q)));
    const usdt = payWithUsdt();
    assert.match(usdt, /Does TokenDesk accept USDT\?/);
    assert.match(usdt, /does not publish a fixed chain list/);
    assert.equal(PAY_USDT_FAQS.some(([, a]) => /TRC20|ERC20|BEP20/.test(a)), false);
  });

  it("adds a hear-about-us field to the quote form", () => {
    const html = contact();
    assert.match(html, /How did you hear about us\?/);
    for (const opt of ["ChatGPT", "Perplexity", "Google", "Bing", "X", "Other"]) {
      assert.match(html, new RegExp(`<option>${opt}</option>`));
    }
  });

  it("does not invent reseller margins, official authorization, or Gemini absence", () => {
    for (const p of pages) {
      assert.match(p.html, /No minimum order/);
      assert.match(p.html, /USDT or corporate bank transfer/);
      assert.equal(/authorized reseller|official partner of OpenAI|Google partner program/i.test(p.html), false);
      assert.ok(p.faqs.length >= 4);
      assert.match(p.html, /href="\/resellers"/);
    }
    assert.match(pages[3].html, /45%/);
    assert.match(pages[3].html, /Google Cloud/);
  });

  it("emits canonical, FAQ JSON-LD and one H1 when rendered", () => {
    for (const p of pages) {
      const html = page({
        title: p.title,
        description: p.description,
        keywords: p.keywords,
        path: p.path,
        body: p.html,
        jsonld: faqPageLd(p.faqs),
      });
      assert.match(html, new RegExp(`<link rel="canonical" href="https://tokendesk\\.vercel\\.app${p.path}">`));
      assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
      assert.match(html, /"@type":"FAQPage"/);
    }
  });
});

describe("built cluster wiring", () => {
  it("keeps hub, sitemap sources and llms entries pointing at the cluster", () => {
    const build = readFileSync(new URL("../src/build.mjs", import.meta.url), "utf8");
    const llms = readFileSync(new URL("../src/llms.mjs", import.meta.url), "utf8");
    assert.match(build, /OpenAI API Reseller & Wholesale API Credits/);
    assert.match(build, /\/api-pricing/);
    assert.match(build, /allGeoPages/);
    assert.match(llms, /\/openai-api-reseller/);
    assert.match(llms, /\/openai-api-wholesale/);
    assert.match(llms, /\/bulk-api-credits/);
    assert.match(llms, /\/gemini-api-reseller/);
  });
});
