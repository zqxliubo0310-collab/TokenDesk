import { describe, it, before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { catalogModels, modelTitle } from "../src/price-catalog.mjs";
import { allModelPageEntries, allListOnlyModelPages } from "../src/model-pages.mjs";
import { allChannelPages, channelsIndex } from "../src/channel-pages.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

describe("batch 2 model catalog", () => {
  it("builds 29 model pages with PRD title prices and no invented performance stats", () => {
    const pages = [...allModelPageEntries(), ...allListOnlyModelPages()];
    assert.equal(pages.length, 29);
    assert.equal(new Set(pages.map((p) => p.title)).size, 29);
    const astra = pages.find((p) => p.path === "/models/gpt-6-3-astra");
    assert.match(astra.title, /OpenRouter Ref\. \$8\/M In, \$40\/M Out/);
    assert.match(astra.body, /Reference only/);
    assert.equal(/latency|uptime|throughput/i.test(astra.body), false);
    const sol = pages.find((p) => p.path === "/models/gpt-5-6-sol");
    assert.equal(sol.title, modelTitle(catalogModels().find((m) => m.slug === "gpt-5-6-sol")));
    for (const p of pages) {
      assert.equal(/latency|uptime|throughput/i.test(p.body), false, p.path);
      assert.equal(/invoice|not affiliated/i.test(p.body), false, p.path);
      assert.match(p.body, /Get a quote/);
      assert.match(p.body, /BASE_URL/);
    }
    const flash = catalogModels().find((m) => m.slug === "gemini-3-8-flash");
    assert.equal(flash.model.in, 0.75);
    assert.equal(flash.model.out, 3.75);
  });

  it("exports channel directory pages", () => {
    assert.match(channelsIndex().html, /\/channels\/official-relay/);
    assert.deepEqual(allChannelPages().map((p) => p.path), [
      "/channels/official-key",
      "/channels/official-relay",
      "/channels/pool",
      "/channels/self-hosted",
    ]);
  });

  it("keeps every model link in the models index HTML", () => {
    execFileSync(process.execPath, ["src/build.mjs"], { cwd: ROOT, stdio: "pipe" });
    const html = readFileSync(join(ROOT, "www/models.html"), "utf8");
    for (const m of catalogModels()) {
      assert.match(html, new RegExp(`href="${m.path}"`));
    }
    const pricing = readFileSync(join(ROOT, "www/pricing.html"), "utf8");
    assert.match(pricing, /href="\/models\/gpt-6-2-sol"/);
  });
});
