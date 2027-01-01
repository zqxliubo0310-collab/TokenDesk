import { SITE_URL } from "./data.mjs";
import { listOverseasModels, listOnlyModels } from "./models-catalog.mjs";

const VENDOR_CRUMB = {
  gpt: ["OpenAI", "/gpt-api"],
  claude: ["Anthropic", "/claude-api"],
  gemini: ["Google", "/gemini-api"],
};

const STATIC = {
  "/pricing": [["Pricing", "/pricing"]],
  "/models": [["Models", "/models"]],
  "/gpt-api": [["Models", "/models"], ["OpenAI", "/gpt-api"]],
  "/claude-api": [["Models", "/models"], ["Anthropic", "/claude-api"]],
  "/gemini-api": [["Models", "/models"], ["Google", "/gemini-api"]],
  "/chinese-models": [["Models", "/models"], ["Chinese models", "/chinese-models"]],
  "/channels": [["Channels", "/channels"]],
  "/channels/official-key": [["Channels", "/channels"], ["Official key", "/channels/official-key"]],
  "/channels/official-relay": [["Channels", "/channels"], ["Official relay", "/channels/official-relay"]],
  "/channels/pool": [["Channels", "/channels"], ["Pool", "/channels/pool"]],
  "/channels/self-hosted": [["Channels", "/channels"], ["Self-hosted", "/channels/self-hosted"]],
  "/playground": [["Playground", "/playground"]],
  "/contact": [["Get a quote", "/contact"]],
  "/enterprise": [["Solutions", "/enterprise"], ["Enterprise", "/enterprise"]],
  "/resellers": [["Solutions", "/resellers"], ["Resellers", "/resellers"]],
  "/wholesale": [["Solutions", "/wholesale"], ["Wholesale", "/wholesale"]],
  "/bulk-api-credits": [["Solutions", "/bulk-api-credits"], ["Bulk API credits", "/bulk-api-credits"]],
  "/faq": [["FAQ", "/faq"]],
  "/docs": [["Docs", "/docs"]],
  "/docs/quickstart": [["Docs", "/docs"], ["Quickstart", "/docs/quickstart"]],
  "/docs/openai-compatible": [["Docs", "/docs"], ["OpenAI-compatible setup", "/docs/openai-compatible"]],
  "/docs/verify-model": [["Docs", "/docs"], ["Verify the model", "/docs/verify-model"]],
  "/docs/cursor": [["Docs", "/docs"], ["Cursor", "/docs/cursor"]],
  "/docs/claude-code": [["Docs", "/docs"], ["Claude Code", "/docs/claude-code"]],
  "/docs/codex": [["Docs", "/docs"], ["Codex CLI", "/docs/codex"]],
  "/blog": [["Blog", "/blog"]],
  "/about": [["About", "/about"]],
  "/terms": [["Terms of Service", "/terms"]],
  "/privacy": [["Privacy Policy", "/privacy"]],
  "/refund": [["Refund & Balance Policy", "/refund"]],
  "/compare/supply-types": [["Compare", "/compare/supply-types"], ["Supply types", "/compare/supply-types"]],
  "/compare/openrouter": [["Compare", "/compare/openrouter"], ["OpenRouter alternative", "/compare/openrouter"]],
  "/compare/azure-openai": [["Compare", "/compare/azure-openai"], ["Azure OpenAI vs OpenAI API", "/compare/azure-openai"]],
  "/compare/buyers-checklist": [["Compare", "/compare/buyers-checklist"], ["Buyer checklist", "/compare/buyers-checklist"]],
  "/compare/glm-5-4-vs-deepseek-v4-1-flash": [["Compare", "/compare/glm-5-4-vs-deepseek-v4-1-flash"], ["GLM-5.4 vs DeepSeek V4.1 Flash", "/compare/glm-5-4-vs-deepseek-v4-1-flash"]],
  "/pay-with-usdt": [["Pay with USDT", "/pay-with-usdt"]],
  "/pay-with-bank-transfer": [["Bank transfer", "/pay-with-bank-transfer"]],
  "/procurement": [["Procurement", "/procurement"]],
  "/verify": [["Verify the model", "/verify"]],
  "/openai-api-proxy": [["OpenAI API proxy", "/openai-api-proxy"]],
  "/claude-bedrock-relay": [["Claude Bedrock relay", "/claude-bedrock-relay"]],
  "/deepseek-v4-api": [["Chinese models", "/chinese-models"], ["DeepSeek V4 API", "/deepseek-v4-api"]],
  "/glm-5-3": [["Chinese models", "/chinese-models"], ["GLM-5.3", "/glm-5-3"]],
  "/gpt-ada": [["Models", "/models"], ["GPT-Ada", "/gpt-ada"]],
  "/deepseek-v4-1-flash-1214-api-price": [["Chinese models", "/chinese-models"], ["DeepSeek V4.1 Flash 1214", "/deepseek-v4-1-flash-1214-api-price"]],
  "/glm-5-4-api-pricing": [["Chinese models", "/chinese-models"], ["GLM 5.4 API pricing", "/glm-5-4-api-pricing"]],
  "/openai-api-reseller": [["Resellers", "/resellers"], ["OpenAI API reseller", "/openai-api-reseller"]],
  "/openai-api-wholesale": [["Wholesale", "/wholesale"], ["OpenAI API wholesale", "/openai-api-wholesale"]],
  "/gemini-api-reseller": [["Resellers", "/resellers"], ["Gemini API reseller", "/gemini-api-reseller"]],
  "/use-cases/ai-coding-tools": [["Use cases", "/use-cases/ai-coding-tools"], ["AI coding tools", "/use-cases/ai-coding-tools"]],
  "/use-cases/agent-workloads": [["Use cases", "/use-cases/agent-workloads"], ["Agent workloads", "/use-cases/agent-workloads"]],
  "/use-cases/overseas-teams": [["Use cases", "/use-cases/overseas-teams"], ["Overseas teams", "/use-cases/overseas-teams"]],
  "/zh": [["中文", "/zh"]],
  "/openai-compatible-api-relay": [["Guides", "/blog#guides"], ["OpenAI-compatible API relay", "/openai-compatible-api-relay"]],
  "/openai-compatible-api-wholesale-supplier": [["Guides", "/blog#guides"], ["Wholesale supplier", "/openai-compatible-api-wholesale-supplier"]],
  "/cheap-openai-api": [["Guides", "/blog#guides"], ["Cheap OpenAI API", "/cheap-openai-api"]],
  "/buy-ai-api-tokens": [["Guides", "/blog#guides"], ["Buy AI API tokens", "/buy-ai-api-tokens"]],
  "/resell-ai-api": [["Guides", "/blog#guides"], ["Resell AI API", "/resell-ai-api"]],
  "/openai-api-alternative-pricing": [["Guides", "/blog#guides"], ["Alternative pricing", "/openai-api-alternative-pricing"]],
  "/azure-openai-quota": [["Guides", "/blog#guides"], ["Azure OpenAI quota", "/azure-openai-quota"]],
  "/azure-openai-rate-limits": [["Guides", "/blog#guides"], ["Azure OpenAI rate limits", "/azure-openai-rate-limits"]],
  "/azure-openai-s0-pricing-tier": [["Guides", "/blog#guides"], ["Azure OpenAI S0 pricing tier", "/azure-openai-s0-pricing-tier"]],
  "/openai-api-rate-limits": [["Guides", "/blog#guides"], ["OpenAI API rate limits", "/openai-api-rate-limits"]],
  "/openai-api-usage-tiers": [["Guides", "/blog#guides"], ["OpenAI API usage tiers", "/openai-api-usage-tiers"]],
  "/openai-scale-tier-priority": [["Guides", "/blog#guides"], ["Scale Tier and priority", "/openai-scale-tier-priority"]],
  "/tpm-rate-limit": [["Guides", "/blog#guides"], ["TPM rate limit", "/tpm-rate-limit"]],
  "/ai-api-budget-limits": [["Guides", "/blog#guides"], ["AI API budget limits", "/ai-api-budget-limits"]],
  "/openai-api-usage-tracking": [["Guides", "/blog#guides"], ["Usage tracking", "/openai-api-usage-tracking"]],
  "/compare": [["Compare", "/compare"]],
  "/apps": [["Apps", "/apps"]],
  "/apps/cursor": [["Apps", "/apps"], ["Cursor", "/apps/cursor"]],
  "/apps/claude-code": [["Apps", "/apps"], ["Claude Code", "/apps/claude-code"]],
};

function modelCrumbs(path) {
  const overseas = listOverseasModels().find((e) => e.path === path);
  if (overseas) {
    const [vendorLabel, vendorHref] = VENDOR_CRUMB[overseas.vendor.id] || [overseas.vendor.name, "/models"];
    return [
      ["Models", "/models"],
      [vendorLabel, vendorHref],
      [overseas.model.id, path],
    ];
  }
  const listOnly = listOnlyModels().find((e) => e.path === path);
  if (listOnly) {
    return [
      ["Models", "/models"],
      ["OpenAI", "/gpt-api"],
      [listOnly.displayName || listOnly.id, path],
    ];
  }
  return null;
}

export function crumbsFor(path, title = "") {
  if (!path || path === "/" || path === "/404") return [];
  if (path.startsWith("/models/")) {
    const crumbs = modelCrumbs(path);
    if (crumbs) return [["Home", "/"], ...crumbs];
  }
  if (path.startsWith("/compare/") && path.includes("-vs-")) {
    return [["Home", "/"], ["Compare", "/compare"], [title.replace(/\s+\|\s+TokenDesk$/, "") || path.slice(9), path]];
  }
  if (path.startsWith("/blog/")) {
    const label = String(title).replace(/\s+[—-]\s+TokenDesk$/, "") || path.slice(6);
    return [["Home", "/"], ["Blog", "/blog"], [label, path]];
  }
  const rest = STATIC[path];
  if (rest) return [["Home", "/"], ...rest];
  const fallback = String(title).replace(/\s+[—|].*$/, "") || path;
  return [["Home", "/"], [fallback, path]];
}

export function breadcrumbHtml(path, title) {
  const crumbs = crumbsFor(path, title);
  if (!crumbs.length) return "";
  const items = crumbs.map(([label, href], i) => {
    const last = i === crumbs.length - 1;
    if (last) return `<li class="text-slate-300" aria-current="page">${label}</li>`;
    return `<li><a class="text-emerald-300 hover:text-emerald-200" href="${href}">${label}</a></li>`;
  }).join(`<li class="text-slate-600" aria-hidden="true">›</li>`);
  return `<nav class="mx-auto max-w-6xl px-5 pt-6" aria-label="Breadcrumb"><ol class="flex flex-wrap items-center gap-2 text-sm">${items}</ol></nav>`;
}

export function breadcrumbLd(path, title) {
  const crumbs = crumbsFor(path, title);
  if (!crumbs.length) return null;
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([label, href], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: label,
      item: SITE_URL + (href === "/" ? "/" : href),
    })),
  };
}
