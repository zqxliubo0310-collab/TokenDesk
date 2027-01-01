import { describe, it, before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { COMPARE_PAIRS, allComparePairPages } from "../src/compare-pages.mjs";
import { catalogModels } from "../src/price-catalog.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

describe("batch 3 compare, apps, and model llms", () => {
  before(() => {
    execFileSync(process.execPath, ["src/build.mjs"], { cwd: ROOT, stdio: "pipe" });
  });

  it("publishes 20 unique compare pairs and a compare hub", () => {
    assert.equal(COMPARE_PAIRS.length, 20);
    const pages = allComparePairPages();
    assert.equal(new Set(pages.map((p) => p.path)).size, 20);
    assert.equal(new Set(pages.map((p) => p.title)).size, 20);
    const hub = readFileSync(join(ROOT, "www/compare.html"), "utf8");
    assert.match(hub, /href="\/compare\/openrouter"/);
    for (const [a, b] of COMPARE_PAIRS) {
      assert.match(hub, new RegExp(`href="/compare/${a}-vs-${b}"`));
      const html = readFileSync(join(ROOT, `www/compare/${a}-vs-${b}.html`), "utf8");
      assert.match(html, new RegExp(`href="/models/${a}"`));
      assert.match(html, new RegExp(`href="/models/${b}"`));
    }
  });

  it("publishes apps pages and model llms.txt files", () => {
    assert.equal(existsSync(join(ROOT, "www/apps.html")), true);
    assert.equal(existsSync(join(ROOT, "www/apps/cursor.html")), true);
    assert.equal(existsSync(join(ROOT, "www/apps/claude-code.html")), true);
    assert.equal(existsSync(join(ROOT, "www/cursor-openai-compatible-api.html")), false);
    const llms = readFileSync(join(ROOT, "www/llms.txt"), "utf8");
    for (const m of catalogModels()) {
      const file = join(ROOT, `www/models/${m.slug}/llms.txt`);
      assert.equal(existsSync(file), true, m.slug);
      const txt = readFileSync(file, "utf8");
      assert.match(txt, /BASE_URL/);
      assert.equal(/invoice|not affiliated/i.test(txt), false);
      assert.match(llms, new RegExp(`${m.path}/llms\\.txt`));
    }
  });
});
