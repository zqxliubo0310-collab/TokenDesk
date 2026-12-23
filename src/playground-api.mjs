/**
 * GPT-6.3 Astra playground proxy — shared by the Vercel function and tests.
 *
 * Stateless / serverless caveat:
 * Per-code spend is tracked in an in-memory Map on the current isolate.
 * A cold start, a new region, or a second concurrent instance resets or
 * splits that counter, so a determined caller could exceed the USD cap
 * across instances. For production-grade enforcement, replace
 * `createMemoryUsageStore()` with a persistent KV (Vercel KV, Upstash Redis,
 * or similar): GET the used USD for the code, reject if remaining <= 0,
 * then INCRBYFLOAT after a successful upstream response. Keep the same
 * `getUsed` / `addUsed` interface so this handler does not need to change.
 *
 * APIMART_API_KEY must stay server-side. Never send it to the browser.
 */

export const LOCKED_MODEL = "gpt-6.3-astra";
export const MAX_OUTPUT_TOKENS = 4096;
export const MAX_INPUT_TOKENS = 16000;
export const MAX_HISTORY_MESSAGES = 10;
export const DEFAULT_MAX_COST_USD = 8;
export const INPUT_USD_PER_MILLION = 6.4;
export const OUTPUT_USD_PER_MILLION = 32;
export const DEFAULT_APIMART_BASE_URL = "https://api.apimart.ai/v1/chat/completions";
export const CONTACT_EMAIL = "zqx0310liubo@gmail.com";

const ALLOWED_ROLES = new Set(["system", "user", "assistant"]);

export function createMemoryUsageStore() {
  const used = new Map();
  return {
    getUsed(code) {
      return used.get(code) || 0;
    },
    addUsed(code, amount) {
      const next = (used.get(code) || 0) + amount;
      used.set(code, next);
      return next;
    },
  };
}

const defaultStore = createMemoryUsageStore();

export function defaultMaxCostUsd(env = process.env) {
  const n = Number(env.PLAYGROUND_MAX_COST_USD);
  return Number.isFinite(n) && n > 0 ? n : DEFAULT_MAX_COST_USD;
}

/** Parse `CODE1,CODE2` or optional `CODE:BUDGET` entries. */
export function parseAccessCodes(raw, defaultBudget = DEFAULT_MAX_COST_USD) {
  const codes = new Map();
  for (const part of String(raw || "").split(",")) {
    const item = part.trim();
    if (!item) continue;
    let code = item;
    let budget = defaultBudget;
    const colon = item.lastIndexOf(":");
    if (colon > 0) {
      const maybeBudget = item.slice(colon + 1).trim();
      if (/^\d+(\.\d+)?$/.test(maybeBudget)) {
        code = item.slice(0, colon).trim();
        budget = Number(maybeBudget);
      }
    }
    if (code && Number.isFinite(budget) && budget > 0) codes.set(code, budget);
  }
  return codes;
}

/** Conservative token estimate (~3 characters per token) used as a hard input ceiling. */
export function estimateTokens(text) {
  return Math.ceil(String(text || "").length / 3);
}

export function computeCostUsd(usage = {}) {
  const prompt = Number(usage.prompt_tokens) || 0;
  const completion = Number(usage.completion_tokens) || 0;
  return (prompt * INPUT_USD_PER_MILLION + completion * OUTPUT_USD_PER_MILLION) / 1_000_000;
}

export function clampMaxTokens(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return MAX_OUTPUT_TOKENS;
  return Math.min(Math.floor(n), MAX_OUTPUT_TOKENS);
}

export function inquiryMailto(subject, body) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const CHECKOUT_FALLBACKS = {
  gpt63Test: inquiryMailto(
    "GPT-6.3 Astra Live Test Pack ($20)",
    "I would like to purchase the $20 GPT-6.3 Astra Live Test Pack. Please send checkout instructions.",
  ),
  priceSheet: inquiryMailto(
    "Full Supplier Price Sheet ($20)",
    "I would like to purchase the $20 Full Supplier Price Sheet & Test Availability pack. I understand the latest sheet is sent privately by email within 1 day (T+1) after payment confirmation.",
  ),
  onboarding: inquiryMailto(
    "Production Onboarding & Integration ($200)",
    "I would like to purchase the $200 Production Onboarding & Integration upgrade. Please send checkout instructions.",
  ),
};

export function safeCheckoutUrl(value, fallback) {
  const url = String(value || "").trim();
  if (/^https?:\/\//i.test(url)) return url;
  return fallback;
}

export function publicCheckoutUrls(env = process.env) {
  return {
    gpt63Test: safeCheckoutUrl(env.WAFFO_CHECKOUT_GPT63_TEST_URL, CHECKOUT_FALLBACKS.gpt63Test),
    priceSheet: safeCheckoutUrl(env.WAFFO_CHECKOUT_PRICE_SHEET_URL, CHECKOUT_FALLBACKS.priceSheet),
    onboarding: safeCheckoutUrl(env.WAFFO_CHECKOUT_ONBOARDING_URL, CHECKOUT_FALLBACKS.onboarding),
  };
}

export function isBackendConfigured(env = process.env) {
  return Boolean(String(env.APIMART_API_KEY || "").trim() && String(env.PLAYGROUND_ACCESS_CODES || "").trim());
}

function json(status, body, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...corsHeaders(),
      ...extraHeaders,
    },
  });
}

function corsHeaders() {
  return {
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type",
  };
}

function messageText(content) {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content.map((part) => (typeof part === "string" ? part : part?.text || "")).join("\n");
  }
  return "";
}

export function sanitizeMessages(messages) {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter((m) => m && ALLOWED_ROLES.has(m.role))
    .map((m) => ({ role: m.role, content: messageText(m.content).slice(0, 80_000) }))
    .filter((m) => m.content.trim().length > 0)
    .slice(-MAX_HISTORY_MESSAGES);
}

export function conversationTokenEstimate(messages) {
  return messages.reduce((sum, m) => sum + estimateTokens(m.content), 0);
}

function budgetPayload(code, codes, store) {
  const cap = codes.get(code);
  const used = store.getUsed(code);
  const remaining = Math.max(0, cap - used);
  return {
    usedCostUsd: Number(used.toFixed(6)),
    remainingBudgetUsd: Number(remaining.toFixed(6)),
    budgetCapUsd: cap,
    exhausted: remaining <= 0,
  };
}

function lookupCode(rawCode, codes) {
  const code = String(rawCode || "").trim();
  if (!code) return { error: json(401, { error: "missing_access_code", message: "Enter the access code delivered after payment." }) };
  if (!codes.has(code)) return { error: json(401, { error: "invalid_access_code", message: "That access code is not valid." }) };
  return { code };
}

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

/**
 * Handle a playground Request. Tests inject env, store, and fetchImpl.
 */
export async function handlePlaygroundRequest(request, options = {}) {
  const env = options.env || process.env;
  const store = options.store || defaultStore;
  const fetchImpl = options.fetchImpl || fetch;
  const method = request.method.toUpperCase();

  if (method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders() });
  }

  if (method !== "GET" && method !== "POST") {
    return json(405, { error: "method_not_allowed", message: "Use GET or POST." });
  }

  const checkout = publicCheckoutUrls(env);
  const configured = isBackendConfigured(env);
  const codes = parseAccessCodes(env.PLAYGROUND_ACCESS_CODES, defaultMaxCostUsd(env));

  if (method === "GET") {
    const url = new URL(request.url);
    const rawCode = url.searchParams.get("code");
    const payload = {
      ok: true,
      configured,
      model: LOCKED_MODEL,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      maxInputTokens: MAX_INPUT_TOKENS,
      checkout,
    };
    if (!rawCode) return json(200, payload);
    if (!configured) {
      return json(503, { ...payload, error: "backend_unconfigured", message: "The playground backend is not configured yet." });
    }
    const found = lookupCode(rawCode, codes);
    if (found.error) return found.error;
    return json(200, { ...payload, ...budgetPayload(found.code, codes, store) });
  }

  // POST — chat completion
  if (!configured) {
    return json(503, {
      error: "backend_unconfigured",
      message: "The playground backend is not configured yet. Checkout links still work; live tests need server environment variables.",
      checkout,
    });
  }

  const body = await readJson(request);
  if (!body || typeof body !== "object") {
    return json(400, { error: "invalid_json", message: "Send a JSON body with code and messages." });
  }

  const found = lookupCode(body.code, codes);
  if (found.error) return found.error;

  const budget = budgetPayload(found.code, codes, store);
  if (budget.exhausted) {
    return json(402, {
      error: "budget_exhausted",
      message: "This access code has reached its test budget.",
      ...budget,
    });
  }

  const messages = sanitizeMessages(body.messages);
  if (!messages.length) {
    return json(400, { error: "missing_messages", message: "Send at least one chat message." });
  }

  const inputTokens = conversationTokenEstimate(messages);
  if (inputTokens > MAX_INPUT_TOKENS) {
    return json(413, {
      error: "input_too_large",
      message: `This conversation is over the ${MAX_INPUT_TOKENS.toLocaleString("en-US")} token input ceiling. Shorten the prompt or start a new chat.`,
      estimatedInputTokens: inputTokens,
      ...budget,
    });
  }

  const maxTokens = clampMaxTokens(body.max_tokens);
  const upstreamUrl = String(env.APIMART_BASE_URL || DEFAULT_APIMART_BASE_URL).trim() || DEFAULT_APIMART_BASE_URL;

  let upstream;
  try {
    upstream = await fetchImpl(upstreamUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${env.APIMART_API_KEY}`,
      },
      body: JSON.stringify({
        model: LOCKED_MODEL, // hard-lock: ignore any client-supplied model
        messages,
        max_tokens: maxTokens,
        stream: false,
      }),
    });
  } catch {
    return json(502, { error: "upstream_unreachable", message: "The upstream model API could not be reached.", ...budget });
  }

  let upstreamBody = null;
  try {
    upstreamBody = await upstream.json();
  } catch {
    upstreamBody = null;
  }

  if (!upstream.ok) {
    return json(502, {
      error: "upstream_error",
      message: "The upstream model API returned an error.",
      status: upstream.status,
      ...budget,
    });
  }

  const usage = {
    prompt_tokens: Number(upstreamBody?.usage?.prompt_tokens) || 0,
    completion_tokens: Number(upstreamBody?.usage?.completion_tokens) || 0,
    total_tokens: Number(upstreamBody?.usage?.total_tokens) || 0,
  };
  if (!usage.total_tokens) usage.total_tokens = usage.prompt_tokens + usage.completion_tokens;

  const callCost = computeCostUsd(usage);
  store.addUsed(found.code, callCost);
  const after = budgetPayload(found.code, codes, store);

  const choice = upstreamBody?.choices?.[0];
  const content = messageText(choice?.message?.content) || "";

  return json(200, {
    ok: true,
    model: LOCKED_MODEL,
    content,
    usage,
    callCostUsd: Number(callCost.toFixed(6)),
    ...after,
  });
}
