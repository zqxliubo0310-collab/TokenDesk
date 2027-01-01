import { describe, it, before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { CORE_PATHS, LOCALES } from "../src/i18n.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

describe("batch 4 i18n", () => {
  before(() => {
    execFileSync(process.execPath, ["src/build.mjs"], { cwd: ROOT, stdio: "pipe" });
  });

  it("publishes core pages in five non-English locales with self-canonical and hreflang", () => {
    for (const locale of LOCALES.filter((l) => l.id !== "en")) {
      for (const path of CORE_PATHS) {
        const file = path === "/" ? join(ROOT, `www/${locale.id}/index.html`) : join(ROOT, `www/${locale.id}${path}.html`);
        assert.equal(existsSync(file), true, file);
        const html = readFileSync(file, "utf8");
        assert.match(html, new RegExp(`<html lang="${locale.htmlLang}"`));
        const canon = path === "/" ? `https://tokendesk.vercel.app/${locale.id}` : `https://tokendesk.vercel.app/${locale.id}${path}`;
        assert.match(html, new RegExp(`rel="canonical" href="${canon}"`));
        assert.match(html, /hreflang="x-default"/);
        assert.match(html, /hreflang="zh-CN"/);
        assert.match(html, /hreflang="ja"/);
        assert.equal(/invoice|not affiliated/i.test(html), false, file);
      }
    }
  });

  it("writes a sitemap index and per-locale sitemaps, and keeps docs English-only", () => {
    const index = readFileSync(join(ROOT, "www/sitemap.xml"), "utf8");
    assert.match(index, /<sitemapindex/);
    for (const locale of LOCALES) {
      assert.equal(existsSync(join(ROOT, `www/sitemaps/${locale.id}.xml`)), true);
    }
    assert.equal(existsSync(join(ROOT, "www/zh-CN/docs.html")), false);
    assert.equal(existsSync(join(ROOT, "www/ja/blog.html")), false);
    const enHome = readFileSync(join(ROOT, "www/index.html"), "utf8");
    assert.match(enHome, /hreflang="zh-TW"/);
    assert.match(enHome, /hreflang="es"/);
  });
});
