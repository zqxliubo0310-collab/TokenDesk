import { describe, it, before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { KEYWORD_GUIDE_PATHS } from "../src/ia.mjs";
import { listOverseasModels, listOnlyModels } from "../src/models-catalog.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const WWW = join(ROOT, "www");

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, acc);
    else if (name.endsWith(".html") && name !== "googlea050d084b5f189f3.html") acc.push(p);
  }
  return acc;
}

function pathFromFile(file) {
  const rel = file.slice(WWW.length).replace(/\\/g, "/");
  if (rel === "/index.html") return "/";
  return rel.replace(/\.html$/, "");
}

function hrefs(html) {
  return [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].split("#")[0].split("?")[0]);
}

function inboundMap(pages) {
  const inbound = new Map();
  for (const [path, html] of pages) {
    const seen = new Set();
    for (const href of hrefs(html)) {
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      if (href === path) continue;
      if (seen.has(href)) continue;
      seen.add(href);
      if (!inbound.has(href)) inbound.set(href, new Set());
      inbound.get(href).add(path);
    }
  }
  return inbound;
}

describe("batch 1 information architecture", () => {
  let pages;
  let inbound;

  before(() => {
    execFileSync(process.execPath, ["src/build.mjs"], { cwd: ROOT, stdio: "pipe" });
    pages = walk(WWW).map((file) => [pathFromFile(file), readFileSync(file, "utf8")]);
    inbound = inboundMap(pages);
  });

  it("gives every model page inbound links from /models, its vendor page, and /pricing", () => {
    const vendorPath = { gpt: "/gpt-api", claude: "/claude-api", gemini: "/gemini-api" };
    for (const entry of [...listOverseasModels(), ...listOnlyModels().map((m) => ({ ...m, vendor: { id: "gpt" } }))]) {
      const sources = inbound.get(entry.path) || new Set();
      assert.ok(sources.has("/models"), `${entry.path} missing /models`);
      assert.ok(sources.has(vendorPath[entry.vendor.id]), `${entry.path} missing vendor page`);
      assert.ok(sources.has("/pricing"), `${entry.path} missing /pricing`);
      assert.ok(sources.size >= 3, `${entry.path} has ${sources.size} inbound sources`);
    }
  });

  it("gives every keyword page at least 3 inbound sources including guides hub and a main page", () => {
    const htmlByPath = new Map(pages);
    for (const path of KEYWORD_GUIDE_PATHS) {
      const sources = inbound.get(path) || new Set();
      assert.ok(sources.size >= 3, `${path} has ${sources.size} inbound sources: ${[...sources].join(", ")}`);
      assert.ok(sources.has("/blog"), `${path} missing /blog guides hub`);
      const home = htmlByPath.get("/") || "";
      assert.match(home, new RegExp(`href="${path}"`));
      assert.match(home, /Buying guides/);
      assert.match(home, /Limits and Azure/);
      const main = ["/pricing", "/resellers", "/docs", "/docs/openai-compatible", "/enterprise", "/gpt-api"].some((p) => sources.has(p))
        || [...sources].some((p) => p.startsWith("/blog/"));
      assert.ok(main, `${path} missing a related main page`);
    }
  });

  it("links /compare/openrouter from the required comparison pages", () => {
    const sources = inbound.get("/compare/openrouter") || new Set();
    assert.ok(sources.size >= 1, "compare/openrouter is orphaned");
    for (const src of ["/blog/openrouter-alternative-for-b2b", "/compare/supply-types", "/compare/buyers-checklist"]) {
      assert.ok(sources.has(src), `/compare/openrouter missing inbound from ${src}`);
    }
  });

  it("renders visible breadcrumbs and BreadcrumbList on inner pages", () => {
    const htmlByPath = new Map(pages);
    for (const path of ["/pricing", "/models/gpt-6-2-sol", "/cheap-openai-api", "/docs"]) {
      const html = htmlByPath.get(path);
      assert.match(html, /aria-label="Breadcrumb"/);
      assert.match(html, /"@type":"BreadcrumbList"/);
    }
    const home = htmlByPath.get("/");
    assert.equal(home.includes('aria-label="Breadcrumb"'), false);
  });

  it("keeps titles and descriptions unique and omits banned claims", () => {
    const titles = [];
    const descriptions = [];
    for (const [path, html] of pages) {
      if (path === "/404") continue;
      const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
      const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
      assert.ok(title, path);
      assert.ok(description, path);
      titles.push(title);
      descriptions.push(description);
      assert.equal(/invoice/i.test(html), false, `${path} mentions invoice`);
      assert.equal(/not affiliated|no affiliation/i.test(html), false, `${path} has affiliation disclaimer`);
    }
    assert.equal(new Set(titles).size, titles.length, "duplicate titles");
    assert.equal(new Set(descriptions).size, descriptions.length, "duplicate descriptions");
  });
});
