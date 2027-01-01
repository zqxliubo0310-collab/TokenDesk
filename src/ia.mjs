import { CHECKOUT_PAGE } from "./checkout.mjs";

/** Keyword guides that exist in batch 1. Cursor URL changes in batch 3. */
export const BUYING_GUIDES = [
  ["/openai-compatible-api-relay", "OpenAI-compatible API relay"],
  ["/openai-compatible-api-wholesale-supplier", "OpenAI-compatible wholesale supplier"],
  ["/cheap-openai-api", "Cheap OpenAI API"],
  ["/buy-ai-api-tokens", "Buy AI API tokens"],
  ["/resell-ai-api", "Resell AI API access"],
  ["/openai-api-alternative-pricing", "OpenAI API alternative pricing"],
];

export const LIMITS_GUIDES = [
  ["/openai-api-rate-limits", "OpenAI API rate limits"],
  ["/openai-api-usage-tiers", "OpenAI API usage tiers"],
  ["/openai-scale-tier-priority", "OpenAI Scale Tier and priority"],
  ["/tpm-rate-limit", "TPM rate limit"],
  ["/ai-api-budget-limits", "AI API budget limits"],
  ["/openai-api-usage-tracking", "OpenAI API usage tracking"],
];

export const AZURE_GUIDES = [
  ["/azure-openai-quota", "Azure OpenAI quota"],
  ["/azure-openai-rate-limits", "Azure OpenAI rate limits"],
  ["/azure-openai-s0-pricing-tier", "Azure OpenAI S0 pricing tier"],
];

export const CURSOR_GUIDE_PATH = "/apps/cursor";

export const KEYWORD_GUIDE_PATHS = [
  ...BUYING_GUIDES.map(([href]) => href),
  ...LIMITS_GUIDES.map(([href]) => href),
  ...AZURE_GUIDES.map(([href]) => href),
  CURSOR_GUIDE_PATH,
];

export const BUYING_GUIDE_PATHS = new Set(BUYING_GUIDES.map(([href]) => href));

/** Related model pages for buying guides (PRD 6.2.4). */
export const BUYING_MODEL_LINKS = {
  "/openai-compatible-api-relay": [["/models/gpt-6-2-sol", "gpt-6.2-sol"], ["/models/claude-sonnet-5", "Claude Sonnet 5"]],
  "/openai-compatible-api-wholesale-supplier": [["/models/gpt-6-2-astra", "gpt-6.2-astra"], ["/models/gpt-5-6-sol", "gpt-5.6-sol"]],
  "/cheap-openai-api": [["/models/gpt-6-2-sol", "gpt-6.2-sol"], ["/models/gpt-6-luna", "gpt-6-luna"]],
  "/buy-ai-api-tokens": [["/models/gpt-6-2-sol", "gpt-6.2-sol"], ["/models/claude-sonnet-4-6", "Claude Sonnet 4.6"]],
  "/resell-ai-api": [["/models/gpt-5-6-terra", "gpt-5.6-terra"], ["/models/gemini-3-1-pro-preview", "gemini-3.1-pro-preview"]],
  "/openai-api-alternative-pricing": [["/models/gpt-6-luna", "gpt-6-luna"], ["/models/gpt-5-6-sol", "gpt-5.6-sol"]],
};

export const NAV_MENUS = [
  {
    id: "models",
    label: "Models",
    items: [
      ["/models", "All models"],
      ["/gpt-api", "OpenAI"],
      ["/claude-api", "Anthropic"],
      ["/gemini-api", "Google"],
      ["/chinese-models", "Chinese models"],
      ["/compare", "Compare"],
    ],
  },
  {
    id: "channels",
    label: "Channels",
    items: [
      ["/channels", "All channels"],
      ["/channels/official-key", "Official key"],
      ["/channels/official-relay", "Official relay"],
      ["/channels/pool", "Pool"],
      ["/channels/self-hosted", "Self-hosted"],
      ["/compare/supply-types", "Supply types"],
      ["/verify", "Verify the model"],
    ],
  },
  { id: "pricing", label: "Pricing", href: "/pricing" },
  {
    id: "solutions",
    label: "Solutions",
    items: [
      ["/enterprise", "Enterprise"],
      ["/resellers", "Resellers"],
      ["/wholesale", "Wholesale"],
      ["/bulk-api-credits", "Bulk credits"],
      ["/use-cases/ai-coding-tools", "AI coding tools"],
      ["/use-cases/agent-workloads", "Agent workloads"],
      ["/use-cases/overseas-teams", "Overseas teams"],
      ["/apps", "Apps"],
      [CHECKOUT_PAGE, "Buy Test Pack ($20)"],
    ],
  },
  {
    id: "docs",
    label: "Docs",
    items: [
      ["/docs", "Docs home"],
      ["/docs/quickstart", "Quickstart"],
      ["/docs/cursor", "Cursor"],
      ["/docs/claude-code", "Claude Code"],
      ["/playground", "Playground"],
      ["/blog", "Blog"],
      ["/faq", "FAQ"],
    ],
  },
];

export function footerColumns() {
  return [
    {
      title: "Models",
      links: [
        ["/models", "All models"],
        ["/compare", "Compare"],
        ["/gpt-api", "OpenAI GPT"],
        ["/claude-api", "Anthropic Claude"],
        ["/gemini-api", "Google Gemini"],
        ["/chinese-models", "Chinese models"],
        ["/channels", "Channels"],
      ],
    },
    {
      title: "Solutions",
      links: [
        ["/pricing", "Pricing"],
        ["/enterprise", "Enterprise"],
        ["/resellers", "Resellers"],
        ["/wholesale", "Wholesale"],
        ["/bulk-api-credits", "Bulk API credits"],
        ["/procurement", "Procurement"],
        ["/playground", "Playground"],
        [CHECKOUT_PAGE, "Test packs"],
      ],
    },
    { title: "Buying guides", links: BUYING_GUIDES },
    {
      title: "Limits and Azure",
      links: [...LIMITS_GUIDES, ...AZURE_GUIDES],
    },
    {
      title: "Developers",
      links: [
        ["/docs", "Docs"],
        ["/docs/quickstart", "Quickstart"],
        ["/docs/openai-compatible", "OpenAI-compatible setup"],
        ["/apps", "Apps"],
        ["/apps/cursor", "Cursor"],
        ["/apps/claude-code", "Claude Code"],
        ["/verify", "Verify the model"],
        ["/llms.txt", "llms.txt"],
      ],
    },
    {
      title: "Company and support",
      links: [
        ["/about", "About"],
        ["/contact", "Get a quote"],
        ["/blog", "Blog"],
        ["/blog#guides", "Guides"],
        ["/faq", "FAQ"],
        ["/terms", "Terms of Service"],
        ["/privacy", "Privacy Policy"],
        ["/refund", "Refund & Balance Policy"],
        ["/zh-CN", "简体中文"],
      ],
    },
  ];
}

const linkList = (items) =>
  `<ul class="mt-3 space-y-2 text-sm">${items
    .map(([href, label]) => `<li><a class="text-slate-300 hover:text-white" href="${href}">${label}</a></li>`)
    .join("")}</ul>`;

export function relatedGuidesBlock({ heading, intro, items }) {
  return `
<section class="mx-auto max-w-6xl px-5 pt-16" id="related-guides">
  <h2 class="text-2xl font-semibold text-white">${heading}</h2>
  ${intro ? `<p class="mt-3 max-w-3xl text-sm text-slate-400 leading-relaxed">${intro}</p>` : ""}
  <ul class="mt-6 grid gap-2 sm:grid-cols-2 text-sm">${items
    .map(([href, label]) => `<li><a class="text-emerald-300 hover:text-emerald-200" href="${href}">${label}</a></li>`)
    .join("")}</ul>
</section>`;
}

export function pricingRelatedGuides() {
  return relatedGuidesBlock({
    heading: "Related buying and limits guides",
    intro: "Use these pages when you compare prepaid token purchases, budget caps, and upstream rate limits before you request a quote.",
    items: [
      ...BUYING_GUIDES,
      ["/ai-api-budget-limits", "AI API budget limits"],
      ["/openai-api-usage-tracking", "OpenAI API usage tracking"],
      ["/tpm-rate-limit", "TPM rate limit"],
      ["/openai-api-rate-limits", "OpenAI API rate limits"],
      ["/openai-api-usage-tiers", "OpenAI API usage tiers"],
      ["/openai-scale-tier-priority", "OpenAI Scale Tier and priority"],
      ...AZURE_GUIDES,
    ],
  });
}

export function resellersRelatedGuides() {
  return relatedGuidesBlock({
    heading: "Related reseller and wholesale guides",
    intro: "These guides cover resale operations, wholesale upstream supply, and the limits a platform still has to explain to its own customers.",
    items: [
      ["/resell-ai-api", "Resell AI API access"],
      ["/openai-compatible-api-wholesale-supplier", "OpenAI-compatible wholesale supplier"],
      ["/buy-ai-api-tokens", "Buy AI API tokens"],
      ["/openai-compatible-api-relay", "OpenAI-compatible API relay"],
      ["/cheap-openai-api", "Cheap OpenAI API"],
      ["/openai-api-alternative-pricing", "OpenAI API alternative pricing"],
      ["/tpm-rate-limit", "TPM rate limit"],
      ["/ai-api-budget-limits", "AI API budget limits"],
      [CURSOR_GUIDE_PATH, "Cursor OpenAI-compatible API"],
    ],
  });
}

export function vendorGuideLinks(vendorId) {
  if (vendorId === "gpt") {
    return [
      ["/openai-api-rate-limits", "OpenAI API rate limits"],
      ["/openai-api-usage-tiers", "OpenAI API usage tiers"],
      ["/openai-scale-tier-priority", "OpenAI Scale Tier and priority"],
      ["/azure-openai-quota", "Azure OpenAI quota"],
      ["/azure-openai-rate-limits", "Azure OpenAI rate limits"],
      ["/cheap-openai-api", "Cheap OpenAI API"],
      ["/openai-api-alternative-pricing", "OpenAI API alternative pricing"],
    ];
  }
  if (vendorId === "claude") {
    return [
      ["/tpm-rate-limit", "TPM rate limit"],
      ["/ai-api-budget-limits", "AI API budget limits"],
      ["/openai-api-usage-tracking", "OpenAI API usage tracking"],
      ["/buy-ai-api-tokens", "Buy AI API tokens"],
    ];
  }
  if (vendorId === "gemini") {
    return [
      ["/tpm-rate-limit", "TPM rate limit"],
      ["/ai-api-budget-limits", "AI API budget limits"],
      ["/buy-ai-api-tokens", "Buy AI API tokens"],
      ["/openai-api-alternative-pricing", "OpenAI API alternative pricing"],
    ];
  }
  return [
    ["/buy-ai-api-tokens", "Buy AI API tokens"],
    ["/ai-api-budget-limits", "AI API budget limits"],
    ["/tpm-rate-limit", "TPM rate limit"],
  ];
}

export function keywordNextSteps(path) {
  if (BUYING_GUIDE_PATHS.has(path)) {
    const models = (BUYING_MODEL_LINKS[path] || [])
      .map(([href, label]) => `<a href="${href}">${label}</a>`)
      .join(", ");
    return `<p>Channel tables are on <a href="/pricing">/pricing</a>. Representative model pages: ${models}. Request a written quote on <a href="/contact">/contact</a>.</p>`;
  }
  return `<p>Quoted channel rates are on <a href="/pricing">/pricing</a>. Prepaid volume balances are described on <a href="/bulk-api-credits">/bulk-api-credits</a>.</p>`;
}

export { linkList };
