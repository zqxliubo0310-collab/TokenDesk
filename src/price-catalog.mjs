import { CHECKED, LIST_ONLY_MODELS, SOURCES, VENDORS, fmt } from "./data.mjs";
import { listOnlyModels, listOverseasModels, modelSlug } from "./models-catalog.mjs";

export const OPENROUTER_ASTRA = {
  in: 8,
  out: 40,
  sourceName: "OpenRouter",
  sourceUrl: "https://openrouter.ai/openai/gpt-6.3-astra",
  checked: "1 Jan 2027",
  note: "Reference only. TokenDesk USD rates for this model are confirmed on the quote.",
};

const SHORT = {
  az: "Azure",
  "az-key": "Azure key",
  oai: "OpenAI",
  "oai-key": "OpenAI key",
  "oai-pool": "OpenAI pool",
  bra: "Bedrock A",
  brb: "Bedrock B",
  "an-ent": "Anthropic enterprise",
  "an-ccmax": "ccmax",
  gcp: "Google Cloud",
};

export function shortChannelLabel(channel) {
  return SHORT[channel.id] || channel.label;
}

export function money(n) {
  if (n == null || Number.isNaN(n)) return "";
  if (n >= 1) return "$" + n.toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1");
  return fmt(n).replace(/\.00$/, "");
}

function titleMoney(n) {
  const rounded = Math.round(Number(n) * 10000) / 10000;
  if (Number.isInteger(rounded)) return "$" + String(rounded);
  if (rounded >= 1) return "$" + rounded.toFixed(2);
  return "$" + String(rounded);
}

/** Lowest non-pool TokenDesk channel; pool stays in the channel table only. */
export function bestTitleChannel(channels) {
  const preferred = channels.filter((c) => !(c.supply || []).includes("pool"));
  const pool = preferred.length ? preferred : channels;
  return pool.slice().sort((a, b) => a.pct - b.pct || String(a.label).localeCompare(b.label))[0];
}

export function channelPriceRecord(model, channel, vendor) {
  return {
    model: model.id,
    channel: channel.label,
    channelId: channel.id,
    supply: channel.supply,
    tier: "standard",
    input: model.in * channel.pct,
    output: model.out * channel.pct,
    cacheRead: model.cache != null ? model.cache * channel.pct : null,
    cacheWrite: null,
    currency: "USD",
    unit: model.note && /image tokens/i.test(model.note) ? "1M image tokens" : "1M tokens",
    priceType: "tokendesk-channel",
    source: "TokenDesk channel catalog",
    sourceUrl: SOURCES[vendor.source] || null,
    checked: CHECKED,
  };
}

export function officialPriceRecord(model, vendor) {
  return {
    model: model.id,
    channel: "Official list",
    input: model.in,
    output: model.out,
    cacheRead: model.cache ?? null,
    cacheWrite: null,
    currency: "USD",
    unit: model.note && /image tokens/i.test(model.note) ? "1M image tokens" : "1M tokens",
    priceType: "official-list",
    source: vendor.sourceName,
    sourceUrl: SOURCES[vendor.source] || null,
    checked: CHECKED,
  };
}

export function catalogModels() {
  const overseas = listOverseasModels().map((entry) => {
    const best = bestTitleChannel(entry.channels);
    return {
      ...entry,
      kind: "tokendesk",
      displayName: entry.model.id,
      vendorId: entry.vendor.id,
      vendorName: entry.vendor.name,
      modality: /image/i.test(entry.model.id) || /image tokens/i.test(entry.model.note || "") ? "image" : "text",
      best,
      titleInput: entry.model.in * best.pct,
      titleOutput: entry.model.out * best.pct,
      titleChannel: shortChannelLabel(best),
      official: officialPriceRecord(entry.model, entry.vendor),
      channels: entry.channels.map((c) => ({ ...c, price: channelPriceRecord(entry.model, c, entry.vendor) })),
    };
  });
  const astra = listOnlyModels()[0];
  overseas.push({
    ...astra,
    kind: "reference",
    displayName: astra.displayName || astra.id,
    vendorId: "gpt",
    vendorName: astra.vendorName,
    modality: "text",
    best: null,
    titleInput: OPENROUTER_ASTRA.in,
    titleOutput: OPENROUTER_ASTRA.out,
    titleChannel: "OpenRouter Ref.",
    official: null,
    channels: [],
    model: { id: astra.id, in: null, out: null, cache: null, note: astra.note },
    path: astra.path,
    slug: astra.slug,
  });
  return overseas;
}

export function catalogByPath(path) {
  return catalogModels().find((m) => m.path === path);
}

export function catalogBySlug(slug) {
  return catalogModels().find((m) => m.slug === slug);
}

export function modelTitle(entry) {
  if (entry.kind === "reference") {
    return `${entry.displayName} API - OpenRouter Ref. ${titleMoney(entry.titleInput)}/M In, ${titleMoney(entry.titleOutput)}/M Out | TokenDesk`;
  }
  return `${entry.displayName} API - TokenDesk ${titleMoney(entry.titleInput)}/M In, ${titleMoney(entry.titleOutput)}/M Out (${entry.titleChannel})`;
}

export function modelDescription(entry) {
  if (entry.kind === "reference") {
    return `${entry.displayName} API pricing uses an OpenRouter reference of ${titleMoney(entry.titleInput)} input and ${titleMoney(entry.titleOutput)} output per 1M tokens. TokenDesk USD rates are confirmed on the quote. Model id ${entry.model.id}.`;
  }
  const unit = entry.modality === "image" ? "image tokens" : "tokens";
  return `${entry.displayName} API from TokenDesk ${titleMoney(entry.titleInput)}/M input and ${titleMoney(entry.titleOutput)}/M output (${entry.titleChannel}). Official list ${fmt(entry.model.in)} / ${fmt(entry.model.out)} per 1M ${unit}. Prices quoted per model and supply type. Checked ${CHECKED}.`;
}

export function modelsForVendor(vendorId) {
  return catalogModels().filter((m) => m.vendorId === vendorId);
}

export function modelsForSupply(supply) {
  return catalogModels().filter((m) => (m.channels || []).some((c) => (c.supply || []).includes(supply)));
}

export { modelSlug, LIST_ONLY_MODELS, VENDORS };
