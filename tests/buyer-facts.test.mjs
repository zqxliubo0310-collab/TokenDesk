import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { pricing, resellers, PRICING_FAQS, RESELLERS_FAQS } from "../src/pages.mjs";
import { compareSupplyTypes, wholesale } from "../src/seo-pages.mjs";
import { openaiApiReseller, openaiApiWholesale, geminiApiReseller } from "../src/geo-pages.mjs";
import { BUYER_FACTS } from "../src/buyer-facts.mjs";
import { page } from "../src/layout.mjs";
import { faqPageLd, pricingOffersLd } from "../src/schema.mjs";
import p2 from "../src/posts/p2.mjs";
import { buildLlmsTxt } from "../src/llms.mjs";

describe("buyer facts", () => {
  it("renders key facts and FAQ JSON-LD on pricing and resellers", () => {
    const pricingHtml = pricing();
    const resellersHtml = resellers();
    for (const html of [pricingHtml, resellersHtml]) {
      assert.match(html, /id="key-facts"/);
      for (const fact of BUYER_FACTS) assert.match(html, new RegExp(fact.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    }
    const rendered = page({
      title: "Pricing",
      description: "Pricing",
      path: "/pricing",
      body: pricingHtml,
      jsonld: [pricingOffersLd(), faqPageLd(PRICING_FAQS)],
    });
    assert.match(rendered, /"@type":"FAQPage"/);
    assert.match(rendered, /No minimum order/);
    assert.ok(RESELLERS_FAQS.length >= 8);
  });

  it("aligns supply-types, wholesale and reseller cluster pages", () => {
    const pages = [
      compareSupplyTypes(),
      wholesale(),
      openaiApiReseller().html,
      openaiApiWholesale().html,
      geminiApiReseller().html,
    ];
    for (const html of pages) {
      assert.match(html, /No minimum order/);
      assert.match(html, /USDT or corporate bank transfer/);
    }
    assert.match(compareSupplyTypes(), /no trial for official keys/);
    assert.match(compareSupplyTypes(), /about \$10 test credit/);
  });

  it("links the rate-limits article to pricing and bulk credits", () => {
    assert.match(p2.html, /href="\/pricing"/);
    assert.match(p2.html, /href="\/bulk-api-credits"/);
  });

  it("states the confirmed facts in llms.txt", () => {
    const txt = buildLlmsTxt();
    for (const fact of BUYER_FACTS) assert.match(txt, new RegExp(fact.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.equal(/invoice/i.test(txt), false);
    assert.equal(/not affiliated/i.test(txt), false);
  });
});
