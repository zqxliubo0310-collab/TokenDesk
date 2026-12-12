// Single source of truth for catalog content. Edit, then `npm run build`.
export const BRAND = "TokenDesk"; // working brand name (placeholder until Nik picks a final name)
export const SITE_URL = process.env.SITE_URL || "https://tokendesk.vercel.app";
export const CHECKED = "5 Dec 2026";

// Public contact channel. X is the channel Nik already uses for this offer.
export const CONTACT = {
  xHandle: "yamada573147",
  xUrl: "https://x.com/yamada573147",
  telegram: null, // e.g. "https://t.me/yourhandle" — set when available
  whatsapp: null,
  email: "zqx0310liubo@gmail.com",
};

export const SOURCES = {
  openai: "https://developers.openai.com/api/docs/pricing",
  anthropic: "https://platform.claude.com/docs/en/about-claude/pricing",
  google: "https://ai.google.dev/gemini-api/docs/pricing",
};

export const SUPPLY = {
  key: { label: "Official key", cls: "badge-blue", desc: "A key issued on the official platform (for example an Azure OpenAI resource key) and handed to you." },
  relay: { label: "Official relay", cls: "badge-cyan", desc: "We forward your requests to the official API or cloud endpoint. You call our gateway." },
  pool: { label: "Pool", cls: "badge-amber", desc: "Shared capacity across many accounts or subscription plans behind one gateway." },
  hosted: { label: "Self-hosted", cls: "badge-slate", desc: "Open-weight model served on dedicated or third-party infrastructure." },
};

// ---------------- Overseas catalog (prices exclude tax) ----------------
// Channel ids are internal. `internal` keeps Nik's original label for the mapping note (never rendered).
export const VENDORS = [
  {
    id: "gpt", name: "OpenAI GPT", source: "openai", sourceName: "OpenAI API pricing",
    channels: [
      { id: "az", internal: "AZ官转", label: "Azure official relay", supply: ["relay"], pct: 0.40, covers: "Full GPT text family + gpt-image-2", note: "Official relay to Azure OpenAI." },
      { id: "az-key", internal: "AZ官key", label: "Azure official key", supply: ["key"], pct: 0.60, covers: "GPT text family", note: "A key issued on Azure OpenAI (the official platform) and handed to you." },
      { id: "oai", internal: "OpenAI官转", label: "OpenAI official relay", supply: ["relay"], pct: 0.68, covers: "Full GPT text family + gpt-image-2 / 2.5", note: "Requests forwarded to OpenAI's API." },
      { id: "oai-key", internal: "OpenAI官key", label: "OpenAI official key", supply: ["key"], pct: 0.70, covers: "GPT text family", note: "A key issued on the official OpenAI platform and handed to you. Suitable for coding and distillation." },
      // Sheet type column lists 资源池 as 中转, but the product name is 资源池 (号池). Priced as a distinct pool channel at 1折, not as official relay.
      { id: "oai-pool", internal: "OpenAI资源池", label: "OpenAI pool", supply: ["pool"], pct: 0.10, covers: "GPT text family", note: "Shared pool capacity for the GPT text family." },
    ],
    models: [
      { id: "gpt-6.2-astra", in: 8, out: 40, cache: 0.4 },
      { id: "gpt-6.2-sol", in: 2, out: 10, cache: 0.1 },
      { id: "gpt-6-astra", in: 10, out: 50, cache: 1 },
      { id: "gpt-6.1-sol", in: 2, out: 10, cache: 0.1 },
      { id: "gpt-6.1-terra", in: 1, out: 5, cache: 0.05 },
      { id: "gpt-6-luna", in: 0.1, out: 0.5, cache: 0.01 },
      { id: "gpt-5.6-sol", in: 5, out: 30, cache: 0.5 },
      { id: "gpt-5.6-terra", in: 2, out: 12, cache: 0.2 },
      { id: "gpt-5.6-luna", in: 0.2, out: 1.2, cache: 0.02 },
      { id: "gpt-5.5", in: 5, out: 30, cache: 0.5, note: "<272K context" },
      { id: "gpt-5.4", in: 2.5, out: 15, cache: 0.25, note: "<272K context" },
      { id: "gpt-image-2", in: 8, out: 30, cache: 2, note: "image tokens", only: ["az", "oai"] },
      { id: "gpt-image-2.5", in: 8, out: 30, cache: 2, note: "image tokens (sunburst / flare)", only: ["oai"] },
    ],
    footnote: "Official list = OpenAI Standard processing, short-context rates. Cached-input tokens are billed at the same percentage of their official rate.",
  },
  {
    id: "claude", name: "Anthropic Claude", source: "anthropic", sourceName: "Claude API pricing",
    channels: [
      { id: "bra", internal: "AWS官转", label: "AWS Bedrock relay — channel A", supply: ["relay"], pct: 0.65, covers: "All Claude models except Fable 5 / 5.1", note: "Suitable for coding agents." },
      { id: "brb", internal: "AWSB官转", label: "AWS Bedrock relay — channel B", supply: ["relay"], pct: 0.70, covers: "All Claude models and versions", note: "Suitable for coding agents." },
      { id: "an-ent", internal: "an 企业订官转", label: "Anthropic enterprise-subscription official relay", supply: ["relay"], pct: 0.85, covers: "Coding", note: "Official relay on an Anthropic enterprise subscription. Suitable for coding." },
      { id: "an-ccmax", internal: "an ccmax官转", label: "Anthropic ccmax official relay", supply: ["relay"], pct: 0.30, covers: "Coding", note: "Official relay suitable for coding. Distillation-resource discounts are quoted case by case." },
      // awsb-官key (暂无资源) at 10折 / 100% is out of stock — not published as a buyable public channel.
    ],
    models: [
      { id: "Claude Opus 5", in: 5, out: 25, cache: 0.5 },
      { id: "Claude Sonnet 5", in: 2, out: 10, cache: 0.2 },
      { id: "Claude Fable 5.1", in: 10, out: 50, cache: 0.25, only: ["brb"], note: "limited" },
      { id: "Claude Fable 5", in: 10, out: 50, cache: 1, only: ["brb"], note: "limited" },
      { id: "Claude Opus 4.8", in: 5, out: 25, cache: 0.5 },
      { id: "Claude Opus 4.7", in: 5, out: 25, cache: 0.5 },
      { id: "Claude Opus 4.6", in: 5, out: 25, cache: 0.5 },
      { id: "Claude Sonnet 4.6", in: 3, out: 15, cache: 0.3 },
    ],
    footnote: "Official list = Anthropic Claude API base rates. Cache writes (1.25× / 2× input) and cache hits are billed at the same percentage of their official rate. Prompt caching is supported.",
  },
  {
    id: "gemini", name: "Google Gemini", source: "google", sourceName: "Gemini API pricing",
    channels: [
      { id: "gcp", internal: "GCP官转", label: "Google Cloud relay", supply: ["relay"], pct: 0.45, covers: "Full Gemini text family + image models (Nano Banana)", note: "Prompt caching supported on Pro models." },
    ],
    models: [
      { id: "gemini-4-carbon", in: 4, out: 20 },
      { id: "gemini-4-neon", in: 3, out: 15 },
      { id: "gemini-4-hydrogen", in: 1.5, out: 7.5 },
      { id: "gemini-3.8-flash", in: 0.75, out: 3.75, note: "Google list rises to $1.50 / $7.50 on 1 Jan 2027" },
      { id: "gemini-3.1-pro-preview", in: 2, out: 12, note: "prompts ≤200K tokens" },
      { id: "gemini-3-pro-image", in: 2, out: 120, note: "Nano Banana Pro · output = image tokens" },
      { id: "gemini-3.1-flash-image", in: 0.5, out: 60, note: "Nano Banana 2 · output = image tokens" },
    ],
    footnote: "Official list = Google Gemini Developer API paid-tier rates. Google Cloud (Vertex AI) list prices can differ; your quote states the base used.",
  },
];

// ---------------- List-price-only models ----------------
// Models sold at the official list price because no channel discount is available yet.
// Their USD per-1M rate is not published on the site until the official price is confirmed;
// the written quote states the USD amount at 100% of list.
export const LIST_ONLY_MODELS = [
  {
    id: "gpt-6.3-astra",
    displayName: "GPT-6.3 Astra",
    slug: "gpt-6-3-astra",
    anchor: "gpt63astra",
    vendorId: "gpt",
    vendorName: "OpenAI GPT",
    pct: 1,
    note: "Temporarily billed at 100% of OpenAI's official list price — no channel discount is applied yet. The USD per-1M rate is confirmed in your written quote.",
  },
];

// ---------------- Chinese models (prices include 6% tax) ----------------
export const CN_MODELS = [
  { vendor: "Zhipu", model: "GLM-5.3 / GLM-5.4", channel: "Zhipu coding-plan capacity", supply: "pool", pct: 0.35, note: "Indicative capacity 50M–100M TPM.", internal: "GLM-5.3/5.4-cdplan" },
  { vendor: "Zhipu", model: "GLM-5.3", channel: "Zhipu official", supply: "key", pct: 0.60, note: "Official key for large volumes; official relay for smaller volumes.", internal: "GLM-5.3官key&转" },
  { vendor: "DeepSeek", model: "DeepSeek V4 Pro (0813)", channel: "Volcano Engine", supply: "relay", pct: 0.50, note: "Billed at peak-hour rates.", internal: "火山" },
  { vendor: "DeepSeek", model: "DeepSeek V4 Pro (0813)", channel: "Alibaba Cloud", supply: "relay", pct: 0.55, note: "Billed at peak-hour rates.", internal: "阿里" },
  { vendor: "DeepSeek", model: "DeepSeek V4 Flash (0731)", channel: "Volcano Engine", supply: "relay", pct: 0.50, note: "Billed at peak-hour rates.", internal: "火山" },
  { vendor: "DeepSeek", model: "DeepSeek V4 Flash (0731)", channel: "Alibaba Cloud", supply: "relay", pct: 0.55, note: "Billed at peak-hour rates.", internal: "阿里" },
  { vendor: "DeepSeek", model: "DeepSeek V4.1 Flash", channel: "Volcano Engine", supply: "relay", pct: 0.40, note: "Off-peak and peak rates apply.", internal: "火山" },
  { vendor: "DeepSeek", model: "deepseek-v4.1-flash-261017", channel: "Volcano Engine", supply: "relay", pct: 0.40, note: "Off-peak and peak rates apply.", internal: "火山" },
  { vendor: "Moonshot", model: "Kimi K3", channel: "Volcano Engine / Moonshot agent-plan capacity", supply: "pool", pct: 0.40, note: "Agent tasks and coding.", internal: "Kimi K3 agplan" },
  { vendor: "Moonshot", model: "Kimi K3", channel: "Self-hosted (outside China)", supply: "hosted", pct: 0.50, note: "Agent tasks and coding.", internal: "海外自部署" },
  { vendor: "Moonshot", model: "Kimi K3", channel: "Hosted in China (third-party platform)", supply: "hosted", pct: 0.65, note: "Agent tasks and coding.", internal: "国内自部署 Kimi K3-硅基" },
  { vendor: "Moonshot", model: "Kimi K3.1", channel: "Volcano Engine / Moonshot agent-plan capacity", supply: "pool", pct: 0.40, note: "Agent tasks and coding.", internal: "Kimi K3.1 agplan" },
  { vendor: "Moonshot", model: "Kimi K3.1", channel: "Volcano Engine official", supply: "key", pct: 0.75, note: "Official key or official relay.", internal: "Kimi K3.1官key&转" },
  { vendor: "ByteDance", model: "Seedance 2.0 (China)", channel: "Volcano Engine / China Mobile Cloud", supply: "key", pct: 0.75, note: "Official key for large volumes; full pass-through official relay for smaller volumes.", internal: "seedance-2.0国内" },
  { vendor: "ByteDance", model: "Seedance 2.0 (international)", channel: "Volcano Engine / China Mobile Cloud", supply: "relay", pct: 0.85, note: "USD settlement; paying in CNY adds tax.", internal: "seedance-2.0海外解限" },
  { vendor: "ByteDance", model: "Seedance 2.5 (China)", channel: "Volcano Engine / China Mobile Cloud", supply: "key", pct: 0.75, note: "Official key for large volumes; full pass-through official relay for smaller volumes.", internal: "seedance-2.5国内" },
  { vendor: "ByteDance", model: "Seedance 2.5 (international)", channel: "Volcano Engine / China Mobile Cloud", supply: "relay", pct: 0.85, note: "USD settlement; paying in CNY adds tax.", internal: "seedance-2.5海外解限" },
  { vendor: "Alibaba", model: "Wan3 Standard", channel: "Alibaba Cloud", supply: "relay", pct: 0.50, note: "", internal: "Wan3 标准版" },
  { vendor: "Alibaba", model: "Wan3 Prime", channel: "Alibaba Cloud", supply: "relay", pct: 0.60, note: "", internal: "Wan3 Prime" },
  { vendor: "Alibaba", model: "Qwen-3.8 MAX", channel: "Alibaba coding-plan capacity", supply: "pool", pct: 0.40, note: "Indicative capacity 300M TPM.", internal: "Qwen-3.8 MAX cdplan" },
  { vendor: "Alibaba", model: "Qwen-4 MAX", channel: "Alibaba coding-plan capacity", supply: "pool", pct: 0.40, note: "Indicative capacity 300M TPM.", internal: "Qwen-4 MAX cdplan" },
];

export const fmt = (n) => {
  if (n >= 1) return "$" + n.toFixed(2);
  if (n >= 0.1) return "$" + (+n.toFixed(3)).toString().replace(/^0/, "0").padEnd(4, "0");
  return "$" + (+n.toPrecision(2)).toString();
};
export const pctOf = (p) => Math.round(p * 100) + "%";

export const vendorById = (id) => {
  const v = VENDORS.find((x) => x.id === id);
  if (!v) throw new Error(`Unknown vendor: ${id}`);
  return v;
};
export const channelById = (vendorOrId, channelId) => {
  const v = typeof vendorOrId === "string" ? vendorById(vendorOrId) : vendorOrId;
  const c = v.channels.find((x) => x.id === channelId);
  if (!c) throw new Error(`Unknown channel ${channelId} on ${v.id}`);
  return c;
};
