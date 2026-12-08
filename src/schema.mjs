import { BRAND, CHECKED, SITE_URL, SUPPLY, fmt, pctOf } from "./data.mjs";
import { listOverseasModels } from "./models-catalog.mjs";

export const stripHtml = (s) => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

/** FAQPage JSON-LD. Questions and answers must match the visible FAQ text. */
export function faqPageLd(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: stripHtml(a) },
    })),
  };
}

/** Per-channel Offer for a model. price = USD per 1M input tokens at the channel rate. No invented listPrice or priceValidUntil. */
export function channelOffers(entry) {
  const { vendor: v, model: m, channels, path } = entry;
  return channels.map((c) => {
    const price = Number((m.in * c.pct).toFixed(6));
    return {
      "@type": "Offer",
      name: `${c.label} (${pctOf(c.pct)} of list)`,
      priceCurrency: "USD",
      price,
      priceSpecification: {
        "@type": "PriceSpecification",
        price,
        priceCurrency: "USD",
        unitText: "1M input tokens",
      },
      description: `Per 1M input tokens at ${pctOf(c.pct)} of official list. Output ${fmt(m.out * c.pct)}/1M${m.cache != null ? `; cached input ${fmt(m.cache * c.pct)}/1M` : ""}. Official list input ${fmt(m.in)} / output ${fmt(m.out)} per 1M. Supply: ${c.supply.map((s) => SUPPLY[s].label).join(", ")}. Prepaid. Official list checked ${CHECKED}.`,
      url: SITE_URL + path,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: BRAND, url: SITE_URL, "@id": `${SITE_URL}/#organization` },
    };
  });
}

export function productLd(entry) {
  const { vendor: v, model: m, channels, path } = entry;
  const offers = channelOffers(entry);
  const prices = offers.map((o) => Number(o.price));
  return {
    "@type": "Product",
    name: `${m.id} API capacity — ${BRAND}`,
    description: `Prepaid ${v.name} model ${m.id} via labelled ${BRAND} channels (${channels.map((c) => `${c.label} ${pctOf(c.pct)}`).join(", ")} of official list). Official list checked ${CHECKED}.`,
    brand: { "@type": "Brand", name: v.name },
    sku: m.id,
    url: SITE_URL + path,
    offers: offers.length === 1
      ? offers[0]
      : { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: Math.min(...prices), highPrice: Math.max(...prices), offerCount: offers.length, offers },
  };
}

/** Pricing page: ItemList of Products, each with real channel Offers (USD input / 1M). Overseas catalog only. */
export function pricingOffersLd() {
  const entries = listOverseasModels();
  return {
    "@type": "ItemList",
    name: `${BRAND} API pricing by model and channel`,
    description: `Prepaid GPT, Claude and Gemini API capacity. You pay a labelled channel's fixed percentage of official list. Official list prices checked ${CHECKED}.`,
    numberOfItems: entries.length,
    itemListElement: entries.map((entry, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: SITE_URL + entry.path,
      item: productLd(entry),
    })),
  };
}
