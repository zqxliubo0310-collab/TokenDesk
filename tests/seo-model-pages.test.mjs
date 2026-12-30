import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { allSeoModelPages, DS_FLASH, DEEPSEEK_FLASH_PCT, GLM54 } from "../src/seo-model-pages.mjs";
import { faqPageLd } from "../src/schema.mjs";
import { page } from "../src/layout.mjs";

const pages = allSeoModelPages();

describe("SEO model landing pages", () => {
  it("exports three unique paths, titles, descriptions and H1s with the primary keywords", () => {
    assert.equal(pages.length, 3);
    const paths = pages.map((p) => p.path);
    assert.deepEqual(paths, [
      "/deepseek-v4-1-flash-1214-api-price",
      "/glm-5-4-api-pricing",
      "/compare/glm-5-4-vs-deepseek-v4-1-flash",
    ]);
    assert.equal(new Set(pages.map((p) => p.title)).size, 3);
    assert.equal(new Set(pages.map((p) => p.description)).size, 3);

    const h1 = (html) => {
      const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      return m ? m[1].replace(/<[^>]+>/g, "") : "";
    };
    assert.match(h1(pages[0].html), /DeepSeek V4\.1 Flash 1214 API price/i);
    assert.match(h1(pages[1].html), /GLM 5\.4 API pricing/i);
    assert.match(h1(pages[2].html), /GLM-5\.4 vs DeepSeek V4\.1 Flash/i);
  });

  it("shows official DeepSeek Flash prices and TokenDesk at 80% of list", () => {
    const html = pages[0].html;
    assert.match(html, /deepseek-flash/);
    assert.match(html, /\$0\.006/);
    assert.match(html, /\$0\.30/);
    assert.match(html, /\$1\.20/);
    assert.equal(DEEPSEEK_FLASH_PCT, 0.8);
    assert.equal(DS_FLASH.peak.cacheMiss * DEEPSEEK_FLASH_PCT, 0.24);
    assert.match(html, /\$0\.24/);
    assert.match(html, /80%/);
    assert.match(html, /curl /);
    assert.match(html, /from openai import OpenAI/);
    assert.match(html, /Sources/);
    assert.ok(pages[0].faqs.length >= 4);
  });

  it("shows official GLM-5.4 prices and a contact CTA without inventing a new discount", () => {
    const html = pages[1].html;
    assert.equal(GLM54.input, 1.4);
    assert.match(html, /\$1\.40/);
    assert.match(html, /\$0\.26/);
    assert.match(html, /\$4\.40/);
    assert.match(html, /Contact us for GLM-5\.4 access and volume pricing/);
    assert.match(html, /href="\/glm-5-3"/);
    assert.match(html, /glm-5\.4/);
  });

  it("links the comparison page to both price pages", () => {
    const html = pages[2].html;
    assert.match(html, /href="\/deepseek-v4-1-flash-1214-api-price"/);
    assert.match(html, /href="\/glm-5-4-api-pricing"/);
    assert.match(html, /comparison table/i);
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
      assert.match(html, /<meta name="description"/);
    }
  });
});

describe("built hub pages link the new URLs", () => {
  it("keeps hub source files pointing at the new pages", () => {
    const chinese = readFileSync(new URL("../src/pages.mjs", import.meta.url), "utf8");
    const glm = readFileSync(new URL("../src/glm-page.mjs", import.meta.url), "utf8");
    assert.match(chinese, /\/deepseek-v4-1-flash-1214-api-price/);
    assert.match(chinese, /\/glm-5-4-api-pricing/);
    assert.match(glm, /\/glm-5-4-api-pricing/);
  });
});
