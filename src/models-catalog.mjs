import { VENDORS, SUPPLY, fmt, pctOf, LIST_ONLY_MODELS } from "./data.mjs";

/** Stable URL slug from a model id that exists in data.mjs. */
export function modelSlug(id) {
  return String(id)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Overseas vendor models only (have USD list in/out). */
export function listOverseasModels() {
  const out = [];
  const seen = new Set();
  for (const v of VENDORS) {
    for (const m of v.models) {
      const slug = modelSlug(m.id);
      if (seen.has(slug)) {
        throw new Error(`Duplicate model slug: ${slug} (from ${m.id})`);
      }
      seen.add(slug);
      const channels = v.channels.filter((c) => !m.only || m.only.includes(c.id));
      out.push({ vendor: v, model: m, slug, channels, path: `/models/${slug}` });
    }
  }
  return out;
}

/**
 * Showcase-only models: dedicated overview pages with no published rates.
 * Keep these out of VENDORS and LIST_ONLY_MODELS so pricing tables stay unchanged.
 */
export const SHOWCASE_MODELS = [
  {
    id: "GPT-Ada",
    displayName: "GPT-Ada",
    slug: "gpt-ada",
    path: "/gpt-ada",
  },
];

/** Models sold at official list price only (no channel % yet). */
export function listOnlyModels() {
  return LIST_ONLY_MODELS.map((m) => ({
    ...m,
    path: `/models/${m.slug}`,
    channels: [{ id: "list", label: "Official list price", supply: ["relay"], pct: m.pct }],
  }));
}

export function channelRateLine(m, c) {
  const parts = [`In ${fmt(m.in * c.pct)} / Out ${fmt(m.out * c.pct)}`];
  if (m.cache != null) parts.push(`Cache ${fmt(m.cache * c.pct)}`);
  return `${parts.join(" · ")} (${pctOf(c.pct)} of list · ${c.supply.map((s) => SUPPLY[s].label).join(", ")})`;
}
