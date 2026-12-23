import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  LOCKED_MODEL,
  MAX_OUTPUT_TOKENS,
  computeCostUsd,
  createMemoryUsageStore,
  handlePlaygroundRequest,
  parseAccessCodes,
} from "../src/playground-api.mjs";
import { playgroundPage } from "../src/playground-page.mjs";

const ENV = {
  APIMART_API_KEY: "test-key-not-real",
  APIMART_BASE_URL: "https://api.apimart.ai/v1/chat/completions",
  PLAYGROUND_ACCESS_CODES: "GOODCODE,BUDGETCODE:0.0001",
  PLAYGROUND_MAX_COST_USD: "8",
};

function jsonRequest(method, body, url = "https://tokendesk.vercel.app/api/playground") {
  return new Request(url, {
    method,
    headers: { "content-type": "application/json" },
    body: body == null ? undefined : JSON.stringify(body),
  });
}

describe("playground page layout", () => {
  it("places the three paid packs above the chat widget", () => {
    const html = playgroundPage();
    const tiersAt = html.indexOf('id="tiers"');
    const playgroundAt = html.indexOf('id="playground"');
    assert.ok(tiersAt >= 0, "expected a #tiers section");
    assert.ok(playgroundAt >= 0, "expected a #playground section");
    assert.ok(tiersAt < playgroundAt, "paid packs should appear above the playground chat");
    assert.match(html, /GPT-6.3 Astra Live Test Pack/);
    assert.match(html, /Full Supplier Price Sheet &amp; Test Availability/);
    assert.match(html, /Production Onboarding &amp; Integration/);
    assert.match(html, /Already have an access code\? Jump to Playground/);
    assert.match(html, /href="#pg-card"/);
    assert.match(html, /id="checkout-gpt63"/);
    assert.match(html, /id="checkout-sheet"/);
    assert.match(html, /id="checkout-onboarding"/);
    assert.match(html, /Supplier prices and discount percentages are not published on this page/);
  });
});

describe("playground access codes", () => {
  it("parses comma-separated codes and CODE:BUDGET", () => {
    const codes = parseAccessCodes("AAA, BBB:2.5, CCC", 8);
    assert.equal(codes.get("AAA"), 8);
    assert.equal(codes.get("BBB"), 2.5);
    assert.equal(codes.get("CCC"), 8);
  });
});

describe("playground API handler", () => {
  let store;
  let captured;

  beforeEach(() => {
    store = createMemoryUsageStore();
    captured = [];
  });

  function mockFetch(usage = { prompt_tokens: 10, completion_tokens: 20, total_tokens: 30 }) {
    return async (url, init) => {
      captured.push({ url, init, body: JSON.parse(init.body) });
      return new Response(
        JSON.stringify({
          choices: [{ message: { role: "assistant", content: "pong" } }],
          usage,
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    };
  }

  it("rejects a missing or invalid access code", async () => {
    const missing = await handlePlaygroundRequest(
      jsonRequest("POST", { messages: [{ role: "user", content: "hi" }] }),
      { env: ENV, store, fetchImpl: mockFetch() },
    );
    assert.equal(missing.status, 401);
    assert.equal((await missing.json()).error, "missing_access_code");

    const invalid = await handlePlaygroundRequest(
      jsonRequest("POST", { code: "NOPE", messages: [{ role: "user", content: "hi" }] }),
      { env: ENV, store, fetchImpl: mockFetch() },
    );
    assert.equal(invalid.status, 401);
    assert.equal((await invalid.json()).error, "invalid_access_code");
    assert.equal(captured.length, 0);
  });

  it("hard-locks the upstream model to gpt-6.3-astra", async () => {
    const res = await handlePlaygroundRequest(
      jsonRequest("POST", {
        code: "GOODCODE",
        model: "gpt-4o",
        messages: [{ role: "user", content: "ping" }],
      }),
      { env: ENV, store, fetchImpl: mockFetch() },
    );
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.model, LOCKED_MODEL);
    assert.equal(captured[0].body.model, LOCKED_MODEL);
    assert.equal(captured[0].init.headers.authorization, "Bearer test-key-not-real");
  });

  it("clamps max_tokens to 4096", async () => {
    const res = await handlePlaygroundRequest(
      jsonRequest("POST", {
        code: "GOODCODE",
        max_tokens: 99999,
        messages: [{ role: "user", content: "ping" }],
      }),
      { env: ENV, store, fetchImpl: mockFetch() },
    );
    assert.equal(res.status, 200);
    assert.equal(captured[0].body.max_tokens, MAX_OUTPUT_TOKENS);
  });

  it("rejects prompts over the 16K input ceiling", async () => {
    const huge = "x".repeat(16000 * 3 + 30);
    const res = await handlePlaygroundRequest(
      jsonRequest("POST", {
        code: "GOODCODE",
        messages: [{ role: "user", content: huge }],
      }),
      { env: ENV, store, fetchImpl: mockFetch() },
    );
    assert.equal(res.status, 413);
    assert.equal((await res.json()).error, "input_too_large");
    assert.equal(captured.length, 0);
  });

  it("enforces the per-code USD cost cap", async () => {
    const usage = { prompt_tokens: 1000, completion_tokens: 1000, total_tokens: 2000 };
    const first = await handlePlaygroundRequest(
      jsonRequest("POST", {
        code: "BUDGETCODE",
        messages: [{ role: "user", content: "ping" }],
      }),
      { env: ENV, store, fetchImpl: mockFetch(usage) },
    );
    assert.equal(first.status, 200);
    const firstBody = await first.json();
    const expected = computeCostUsd(usage);
    assert.ok(firstBody.usedCostUsd >= expected - 1e-9);
    assert.equal(firstBody.exhausted, true);

    const second = await handlePlaygroundRequest(
      jsonRequest("POST", {
        code: "BUDGETCODE",
        messages: [{ role: "user", content: "again" }],
      }),
      { env: ENV, store, fetchImpl: mockFetch(usage) },
    );
    assert.equal(second.status, 402);
    const secondBody = await second.json();
    assert.equal(secondBody.error, "budget_exhausted");
    assert.equal(captured.length, 1);
  });

  it("returns 503 when the backend is unconfigured", async () => {
    const res = await handlePlaygroundRequest(
      jsonRequest("POST", { code: "GOODCODE", messages: [{ role: "user", content: "hi" }] }),
      { env: {}, store, fetchImpl: mockFetch() },
    );
    assert.equal(res.status, 503);
    assert.equal((await res.json()).error, "backend_unconfigured");
  });

  it("does not expose the API key on GET config", async () => {
    const res = await handlePlaygroundRequest(
      new Request("https://tokendesk.vercel.app/api/playground"),
      { env: { ...ENV, WAFFO_CHECKOUT_GPT63_TEST_URL: "https://checkout.example/gpt63" }, store },
    );
    const text = await res.text();
    assert.equal(res.status, 200);
    assert.equal(text.includes("test-key-not-real"), false);
    const data = JSON.parse(text);
    assert.equal(data.checkout.gpt63Test, "https://checkout.example/gpt63");
    assert.match(data.checkout.priceSheet, /^mailto:zqx0310liubo@gmail.com/);
  });
});
