import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { allKeywordPages } from "../src/keyword-pages.mjs";
import { modelPage, listOverseasModels } from "../src/model-pages.mjs";

const pages = allKeywordPages();
const words = (html) => html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
const h1 = (html) => {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  return m ? m[1].replace(/<[^>]+>/g, "") : "";
};

describe("keyword landing pages", () => {
  it("exports the requested guides with unique titles under 60 characters", () => {
    assert.equal(pages.length, 16);
    assert.equal(new Set(pages.map((p) => p.path)).size, 16);
    assert.equal(new Set(pages.map((p) => p.title)).size, 16);
    assert.equal(new Set(pages.map((p) => p.description)).size, 16);
    for (const p of pages) {
      assert.ok(p.title.length < 60, `${p.path} title ${p.title.length}`);
      assert.ok(p.description.length > 70, p.path);
      assert.ok(h1(p.html).length > 10, p.path);
      const n = words(p.html);
      assert.ok(n >= 600 && n <= 1200, `${p.path} has ${n} words`);
      assert.match(p.html, /href="\/pricing"/);
      assert.match(p.html, /href="\/resellers"/);
      assert.match(p.html, /href="\/contact"/);
      assert.ok(p.faqs.length >= 4, p.path);
      assert.equal(/invoice|affiliated/i.test(p.html), false, p.path);
    }
  });

  it("retargets GPT-5.6 Sol pricing onto the existing model page", () => {
    const entry = listOverseasModels().find((m) => m.slug === "gpt-5-6-sol");
    const page = modelPage(entry);
    assert.equal(page.title, "GPT-5.6 Sol API Pricing and Docs | TokenDesk");
    assert.ok(page.title.length < 60);
    assert.match(page.description, /GPT-5\.6 Sol API pricing/);
    assert.match(page.body, /\$5\.00 per 1M input/);
    assert.match(page.body, /contact TokenDesk for a quote/i);
    assert.ok(page.faqs.length >= 4);
  });
});
