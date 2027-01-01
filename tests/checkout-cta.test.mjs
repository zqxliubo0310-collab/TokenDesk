import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { page } from "../src/layout.mjs";
import { home, pricing, resellers } from "../src/pages.mjs";
import { openaiApiProxy } from "../src/landing-pages.mjs";
import { CHECKOUT_FALLBACKS } from "../src/playground-api.mjs";
import { playgroundPage } from "../src/playground-page.mjs";

describe("self-serve checkout CTAs", () => {
  it("puts Get a quote in the header and keeps Buy Test Pack in the Solutions menu", () => {
    const html = page({
      title: "Test",
      description: "Test",
      path: "/",
      body: "<p>body</p>",
    });
    assert.match(html, /Get a quote/);
    assert.match(html, /Buy Test Pack \(\$20\)/);
    assert.match(html, /href="\/playground#tiers"/);
    assert.match(html, /data-checkout/);
    assert.match(html, /\/api\/playground/);
    assert.equal(html.includes("https://pancake.waffo.ai"), false);
  });

  it("adds an above-the-fold checkout CTA and updated payment copy on home", () => {
    const html = home([]).html;
    assert.match(html, /Buy Test Pack \(\$20\)/);
    assert.match(html, /immediate online checkout/);
    assert.match(html, /Bulk prepaid balances support USDT or corporate bank transfer/);
    assert.equal(html.includes("No cards, no subscriptions"), false);
    assert.match(html, /Azure official relay/);
  });

  it("adds a quick-checkout banner above pricing tables", () => {
    const html = pricing();
    const bannerAt = html.indexOf('id="quick-checkout"');
    const gptTableAt = html.indexOf('id="gpt"');
    assert.ok(bannerAt >= 0, "expected a quick-checkout banner");
    assert.ok(gptTableAt >= 0, "expected the GPT pricing table section");
    assert.ok(bannerAt < gptTableAt, "quick checkout should appear above the pricing tables");
    assert.match(html, /data-checkout="gpt63Test"/);
    assert.match(html, /data-checkout="priceSheet"/);
    assert.match(html, /data-checkout="onboarding"/);
    assert.match(html, /immediate online checkout/);
    assert.ok(html.includes(CHECKOUT_FALLBACKS.gpt63Test));
  });

  it("adds a compact checkout block below the resellers and proxy heroes", () => {
    const resellersHtml = resellers();
    const proxyHtml = openaiApiProxy().html;
    for (const html of [resellersHtml, proxyHtml]) {
      const heroAt = html.search(/<h1[\s>]/);
      const checkoutAt = html.indexOf('id="self-serve-checkout"');
      assert.ok(heroAt >= 0);
      assert.ok(checkoutAt > heroAt, "checkout block should sit below the hero intro");
      assert.match(html, /Pay online now — no email quote required/);
      assert.match(html, /GPT-6.3 Astra Live Test Pack/);
      assert.match(html, /Full Supplier Price Sheet &amp; Test Availability/);
      assert.match(html, /Production Onboarding &amp; Integration/);
      assert.match(html, /\$20/);
      assert.match(html, /\$200/);
      assert.ok(html.includes(CHECKOUT_FALLBACKS.gpt63Test));
      assert.ok(html.includes(CHECKOUT_FALLBACKS.priceSheet));
      assert.ok(html.includes(CHECKOUT_FALLBACKS.onboarding));
    }
  });

  it("keeps playground checkout buttons on the existing fallback URLs", () => {
    const html = playgroundPage();
    assert.match(html, /id="checkout-gpt63"/);
    assert.match(html, /data-checkout="gpt63Test"/);
    assert.ok(html.includes(CHECKOUT_FALLBACKS.gpt63Test));
    assert.equal(html.includes("https://pancake.waffo.ai"), false);
  });
});
