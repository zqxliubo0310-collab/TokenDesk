import { BRAND, SITE_URL, CONTACT } from "./data.mjs";
import { CHECKOUT_PAGE, checkoutHydrationScript } from "./checkout.mjs";

const NAV = [
  ["/pricing", "Pricing"],
  ["/models", "Models"],
  ["/playground", "Playground"],
  ["/chinese-models", "CN models"],
  ["/docs", "Docs"],
  ["/enterprise", "Enterprise"],
  ["/resellers", "Resellers"],
  ["/blog", "Blog"],
  ["/faq", "FAQ"],
];

export const DISCLAIMER = `${BRAND} is an independent supplier. We are not affiliated with, endorsed by, sponsored by, or authorized by OpenAI, Anthropic, Google, Microsoft, Amazon Web Services, or any other model provider. Product and model names are trademarks of their respective owners and are used only to describe compatibility and supply. Buying from ${BRAND} does not give you any partnership, authorization or resale rights from those companies.`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function organizationLd() {
  const org = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
  };
  if (CONTACT.email) org.email = CONTACT.email;
  if (CONTACT.xUrl) org.sameAs = [CONTACT.xUrl];
  return org;
}

function websiteLd() {
  // WebSite only — TokenDesk is a B2B API capacity supplier, not an installable app, so no SoftwareApplication.
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BRAND,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en",
  };
}

/** Strip page-level @context so we can nest under a shared @graph. */
function asGraphNodes(jsonld) {
  if (!jsonld) return [];
  const list = Array.isArray(jsonld) ? jsonld : [jsonld];
  return list.map((node) => {
    if (!node || typeof node !== "object") return node;
    const { "@context": _ctx, ...rest } = node;
    return rest;
  });
}


function articleQuoteCta() {
  return `<aside id="article-quote-cta" class="fixed bottom-0 inset-x-0 z-50 border-t border-emerald-400/25 bg-[#070a12]/95 backdrop-blur px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.45)]" role="complementary" aria-label="Get a quote">
  <div class="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-3">
    <p class="text-sm text-slate-200 leading-snug min-w-0 flex-1"><span class="text-emerald-300 font-semibold">Skip OpenAI tier grind</span> · Azure relay from 40% of list</p>
    <div class="flex items-center gap-2 shrink-0">
      <a href="/contact" class="btn-primary text-sm py-2 px-4">Get a quote</a>
      <button type="button" class="rounded-lg border border-white/15 px-2.5 py-2 text-xs text-slate-400 hover:text-white hover:bg-white/5" aria-label="Dismiss quote bar" onclick="const el=document.getElementById('article-quote-cta'); if(el){el.remove();} document.documentElement.classList.remove('has-article-cta'); try{sessionStorage.setItem('td_hide_article_cta','1');}catch(e){}">Dismiss</button>
    </div>
  </div>
</aside>
<script>(function(){try{if(sessionStorage.getItem('td_hide_article_cta')==='1'){var el=document.getElementById('article-quote-cta'); if(el)el.remove(); document.documentElement.classList.remove('has-article-cta');}else{document.documentElement.classList.add('has-article-cta');}}catch(e){document.documentElement.classList.add('has-article-cta');}})();</script>`;
}

export function page({ title, description, keywords = "", path, body, type = "website", jsonld = null, lang = "en", altUrls = null }) {
  const url = SITE_URL + (path === "/" ? "/" : path);
  const articleCtaHtml = type === "article" ? articleQuoteCta() : "";
  const nav = NAV.map(([href, label]) => `<a href="${href}" class="text-sm text-slate-300 hover:text-white transition whitespace-nowrap">${label}</a>`).join("");
  const ogLocale = String(lang).toLowerCase().startsWith("zh") ? "zh_CN" : "en_US";

  const hreflangTags = altUrls
    ? Object.entries(altUrls)
        .map(([hreflang, href]) => {
          const abs = href.startsWith("http") ? href : SITE_URL + (href === "/" ? "/" : href);
          return `<link rel="alternate" hreflang="${esc(hreflang)}" href="${abs}">`;
        })
        .join("\n")
    : "";

  const graph = [organizationLd(), websiteLd(), ...asGraphNodes(jsonld)];
  const schemaScript = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c")}</script>`;

  return `<!doctype html>
<html lang="${lang}" class="scroll-smooth">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${keywords ? `<meta name="keywords" content="${esc(keywords)}">\n` : ""}<link rel="canonical" href="${url}">
${hreflangTags ? hreflangTags + "\n" : ""}<link rel="alternate" type="text/plain" title="LLMs.txt" href="${SITE_URL}/llms.txt">
<meta property="og:type" content="${type}">
<meta property="og:locale" content="${ogLocale}">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE_URL}/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE_URL}/og.png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
${type === "article" ? `<style>.has-article-cta body{padding-bottom:5.5rem}@media(min-width:640px){.has-article-cta body{padding-bottom:4.25rem}}</style>` : ""}
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-6RPRYXW0E3"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-6RPRYXW0E3');
</script>
<meta name="google-site-verification" content="ZJZIjrzjG-TNIhk6ngLUqfFr3UtDx_d5n5FzO9z4zAU">
<meta name="msvalidate.01" content="B6C6438DDA7235AAF2E848E08DB87F0D">
${schemaScript}
</head>
<body class="bg-[#070a12] text-slate-200 antialiased font-sans">
<a href="/gpt-ada" class="block bg-amber-400 text-[#1a1205] hover:bg-amber-300 transition" aria-label="GPT-Ada model overview and inquiry">
  <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-2 text-center text-xs font-semibold leading-snug sm:text-sm">
    <span class="shrink-0 rounded bg-[#1a1205] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-300">New</span>
    <span>GPT-Ada (Epoch #1) — View model overview &amp; inquire for access →</span>
  </div>
</a>
<header class="sticky top-0 z-40 backdrop-blur bg-[#070a12]/85 border-b border-white/5">
  <div class="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between gap-4 md:gap-6">
    <a href="/" class="flex items-center gap-2 font-semibold text-white shrink-0">
      <span class="grid place-items-center h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 text-[#04110c] text-sm font-bold">TD</span>
      <span>${BRAND}</span>
    </a>
    <nav class="hidden md:flex items-center gap-5 lg:gap-6" aria-label="Primary">${nav}</nav>
    <div class="flex items-center gap-2 shrink-0">
      <a href="${CHECKOUT_PAGE}" class="btn-primary text-sm py-2 px-3 sm:px-4 whitespace-nowrap">Buy Test Pack ($20)</a>
      <a href="/contact" class="btn-ghost text-sm py-2 px-3 hidden lg:inline-flex">Get a quote</a>
    </div>
  </div>
  <nav class="md:hidden flex gap-5 overflow-x-auto px-5 pb-3 -mt-1" aria-label="Mobile">${nav}</nav>
</header>
<main>
${body}
</main>
<footer class="border-t border-white/5 mt-24">
  <div class="mx-auto max-w-6xl px-5 py-12 grid gap-10 md:grid-cols-4">
    <div class="md:col-span-2">
      <div class="font-semibold text-white">${BRAND}</div>
      <p class="mt-3 text-sm text-slate-400 max-w-md">Prepaid API capacity for businesses and resellers: GPT, Claude, Gemini and leading Chinese models, with the supply type stated for every channel. Small test packs, the price sheet, and onboarding support immediate online checkout. Bulk prepaid balances support USDT or corporate bank transfer.</p>
      <p class="mt-3 text-sm text-slate-400">Contact: <a class="underline hover:text-white" href="mailto:${CONTACT.email}">${CONTACT.email}</a> · <a class="underline hover:text-white" href="${CONTACT.xUrl}" rel="noopener" target="_blank">@${CONTACT.xHandle} on X</a> · <a class="underline hover:text-white" href="/contact">quote form</a></p>
      <p class="mt-3 text-sm text-slate-400">Popular: <a class="underline hover:text-white" href="/openai-api-proxy">OpenAI API proxy</a> · <a class="underline hover:text-white" href="/resellers">Resellers</a> · <a class="underline hover:text-white" href="/openai-api-reseller">OpenAI API reseller</a> · <a class="underline hover:text-white" href="/bulk-api-credits">Bulk API credits</a> · <a class="underline hover:text-white" href="/pay-with-usdt">Pay with USDT</a> · <a class="underline hover:text-white" href="/claude-bedrock-relay">Claude Bedrock relay</a> · <a class="underline hover:text-white" href="/deepseek-v4-api">DeepSeek V4 API</a> · <a class="underline hover:text-white" href="/pricing">pricing</a></p>
    </div>
    <div>
      <div class="text-xs uppercase tracking-wider text-slate-500">Site</div>
      <ul class="mt-3 space-y-2 text-sm">
        <li><a class="text-slate-300 hover:text-white" href="/pricing">Pricing</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/models">Models</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/playground">Playground</a></li>
        <li><a class="text-slate-300 hover:text-white" href="${CHECKOUT_PAGE}">Checkout</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/docs">Docs</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/enterprise">Enterprise</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/resellers">Resellers</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/chinese-models">Chinese models</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/about">About</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/zh">中文</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/blog">Blog</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/blog#guides">Guides</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/faq">FAQ</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/contact">Get a quote</a></li>
      </ul>
    </div>
    <div>
      <div class="text-xs uppercase tracking-wider text-slate-500">Legal</div>
      <ul class="mt-3 space-y-2 text-sm">
        <li><a class="text-slate-300 hover:text-white" href="/terms">Terms of Service</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/privacy">Privacy Policy</a></li>
        <li><a class="text-slate-300 hover:text-white" href="/refund">Refund &amp; Balance Policy</a></li>
      </ul>
    </div>
  </div>
  <div class="border-t border-white/5">
    <p class="mx-auto max-w-6xl px-5 py-6 text-xs leading-relaxed text-slate-500">${DISCLAIMER}</p>
  </div>
</footer>
${articleCtaHtml}
${checkoutHydrationScript()}
</body>
</html>`;
}
