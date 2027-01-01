import { BRAND, SITE_URL, CONTACT } from "./data.mjs";
import { checkoutHydrationScript } from "./checkout.mjs";
import { NAV_MENUS, footerColumns } from "./ia.mjs";
import { breadcrumbHtml, breadcrumbLd } from "./breadcrumbs.mjs";
import { LOCALES, UI, localizedPath } from "./i18n.mjs";

export const DISCLAIMER = `No minimum order; ${BRAND} serves business (B2B) customers only. Payment: USDT or corporate bank transfer. Billing: prepaid; unused balance is refundable. Product and model names are trademarks of their respective owners and are used only to describe compatibility and supply.`;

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

export function page({ title, description, keywords = "", path, body, type = "website", jsonld = null, lang = "en", altUrls = null, locale = "en" }) {
  const localePath = localizedPath(path, locale);
  const url = SITE_URL + (localePath === "/" ? "/" : localePath);
  const ui = UI[locale] || UI.en;
  const articleCtaHtml = type === "article" ? articleQuoteCta() : "";
  const crumbs = breadcrumbHtml(path, title);
  const crumbLd = breadcrumbLd(path, title);
  const localeMeta = LOCALES.find((l) => l.id === locale) || LOCALES[0];
  const ogLocale = localeMeta.og;

  const desktopNav = NAV_MENUS.map((menu) => {
    if (menu.href) {
      return `<a href="${menu.href}" class="text-sm text-slate-300 hover:text-white transition whitespace-nowrap">${menu.label}</a>`;
    }
    const items = menu.items.map(([href, label]) => `<a href="${href}" class="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white">${label}</a>`).join("");
    return `<div class="relative group">
      <button type="button" class="text-sm text-slate-300 hover:text-white transition whitespace-nowrap" aria-expanded="false" aria-haspopup="true" data-nav-toggle="${menu.id}">${menu.label}</button>
      <div class="invisible absolute left-0 top-full z-50 mt-2 min-w-[14rem] rounded-xl border border-white/10 bg-[#0b1120] p-2 opacity-0 shadow-xl transition" data-nav-menu="${menu.id}">${items}</div>
    </div>`;
  }).join("");

  const mobileNav = NAV_MENUS.map((menu) => {
    if (menu.href) return `<a href="${menu.href}" class="block py-2 text-sm text-slate-200">${menu.label}</a>`;
    return `<details class="border-b border-white/5 py-1"><summary class="cursor-pointer py-2 text-sm text-slate-200">${menu.label}</summary><div class="pb-2 pl-3">${menu.items.map(([href, label]) => `<a href="${href}" class="block py-1.5 text-sm text-slate-400">${label}</a>`).join("")}</div></details>`;
  }).join("");

  const footerHtml = footerColumns().map((col) => `
      <details class="md:open" open>
        <summary class="cursor-pointer text-xs uppercase tracking-wider text-slate-500 md:pointer-events-none">${col.title}</summary>
        <ul class="mt-3 space-y-2 text-sm">${col.links.map(([href, label]) => `<li><a class="text-slate-300 hover:text-white" href="${href}">${label}</a></li>`).join("")}</ul>
      </details>`).join("");

  const hreflangTags = altUrls
    ? Object.entries(altUrls)
        .map(([hreflang, href]) => {
          const abs = href.startsWith("http") ? href : SITE_URL + (href === "/" ? "/" : href);
          return `<link rel="alternate" hreflang="${esc(hreflang)}" href="${abs}">`;
        })
        .join("\n")
    : "";

  const graph = [organizationLd(), websiteLd(), ...asGraphNodes(jsonld), ...(crumbLd ? [crumbLd] : [])];
  const schemaScript = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c")}</script>`;

  return `<!doctype html>
<html lang="${localeMeta.htmlLang}" class="scroll-smooth">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${keywords ? `<meta name="keywords" content="${esc(keywords)}">\n` : ""}<link rel="canonical" href="${url}">
${hreflangTags ? hreflangTags + "\n" : ""}<link rel="alternate" type="text/plain" title="LLMs.txt" href="${SITE_URL}/llms.txt">
${path.startsWith("/models/") && path.split("/").length === 3 ? `<link rel="alternate" type="text/plain" title="Model LLMs.txt" href="${SITE_URL}${path}/llms.txt">` : ""}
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
    <div class="hidden lg:flex items-center gap-3 min-w-0 flex-1">
      <label class="relative min-w-0 flex-1 max-w-xs">
        <span class="sr-only">Search models and docs</span>
        <input id="site-search" type="search" placeholder="${ui.search}" class="input py-2 text-sm" autocomplete="off" aria-autocomplete="list" aria-controls="site-search-results">
        <div id="site-search-results" class="absolute left-0 right-0 top-full z-50 mt-1 hidden max-h-72 overflow-auto rounded-xl border border-white/10 bg-[#0b1120] p-2 shadow-xl"></div>
      </label>
      <nav class="flex items-center gap-4" aria-label="Primary">${desktopNav}</nav>
    </div>
    <div class="flex items-center gap-2 shrink-0">
      <details class="relative">
        <summary class="cursor-pointer list-none rounded-lg border border-white/15 px-2.5 py-2 text-xs text-slate-200">${localeMeta.native}</summary>
        <div class="absolute right-0 z-50 mt-2 min-w-[10rem] rounded-xl border border-white/10 bg-[#0b1120] p-2">${LOCALES.map((l) => `<a data-lang-switch="1" class="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5" href="${localizedPath(path, l.id)}">${l.native}</a>`).join("")}</div>
      </details>
      <button type="button" id="mobile-menu-btn" class="lg:hidden rounded-lg border border-white/15 px-3 py-2 text-sm text-slate-200" aria-expanded="false" aria-controls="mobile-menu">${ui.menu}</button>
      <a href="${localizedPath("/contact", locale)}" class="btn-primary text-sm py-2 px-3 sm:px-4 whitespace-nowrap">${ui.quote}</a>
    </div>
  </div>
  <div id="mobile-menu" class="lg:hidden hidden border-t border-white/5 px-5 py-3">
    <label class="block mb-3">
      <span class="sr-only">Search models and docs</span>
      <input id="site-search-mobile" type="search" placeholder="${ui.search}" class="input py-2 text-sm" autocomplete="off">
      <div id="site-search-results-mobile" class="mt-1 hidden max-h-56 overflow-auto rounded-xl border border-white/10 bg-[#0b1120] p-2"></div>
    </label>
    <nav aria-label="Mobile">${mobileNav}<a href="${localizedPath("/contact", locale)}" class="mt-2 block py-2 text-sm text-emerald-300">${ui.quote}</a></nav>
  </div>
</header>
<main>
${crumbs}
${body}
</main>
<footer class="border-t border-white/5 mt-24">
  <div class="mx-auto max-w-6xl px-5 py-12">
    <div class="mb-10 max-w-xl">
      <div class="font-semibold text-white">${BRAND}</div>
      <p class="mt-3 text-sm text-slate-400">Prepaid API capacity for businesses and resellers: GPT, Claude, Gemini and leading Chinese models, with the supply type stated for every channel. No minimum order; TokenDesk serves business (B2B) customers only. Payment: USDT or corporate bank transfer.</p>
      <p class="mt-3 text-sm text-slate-400">Contact: <a class="underline hover:text-white" href="mailto:${CONTACT.email}">${CONTACT.email}</a> · <a class="underline hover:text-white" href="${CONTACT.xUrl}" rel="noopener" target="_blank">@${CONTACT.xHandle} on X</a> · <a class="underline hover:text-white" href="/contact">quote form</a></p>
    </div>
    <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">${footerHtml}</div>
  </div>
  <div class="border-t border-white/5">
    <p class="mx-auto max-w-6xl px-5 py-6 text-xs leading-relaxed text-slate-500">${DISCLAIMER}</p>
  </div>
</footer>
<script>
(() => {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (btn && menu) btn.addEventListener("click", () => {
    const open = menu.classList.toggle("hidden") === false;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  const closeMenus = () => {
    document.querySelectorAll("[data-nav-toggle]").forEach((toggle) => toggle.setAttribute("aria-expanded", "false"));
    document.querySelectorAll("[data-nav-menu]").forEach((panel) => {
      panel.classList.add("invisible", "opacity-0");
      panel.classList.remove("visible", "opacity-100");
    });
  };
  const openMenu = (id) => {
    closeMenus();
    const toggle = document.querySelector('[data-nav-toggle="' + id + '"]');
    const panel = document.querySelector('[data-nav-menu="' + id + '"]');
    if (toggle) toggle.setAttribute("aria-expanded", "true");
    if (panel) {
      panel.classList.remove("invisible", "opacity-0");
      panel.classList.add("visible", "opacity-100");
    }
  };
  document.querySelectorAll("[data-nav-toggle]").forEach((toggle) => {
    const id = toggle.getAttribute("data-nav-toggle");
    const wrap = toggle.parentElement;
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = toggle.getAttribute("aria-expanded") === "true";
      if (open) closeMenus();
      else openMenu(id);
    });
    if (wrap) {
      wrap.addEventListener("click", (e) => e.stopPropagation());
    }
    toggle.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenus();
      if (e.key === "ArrowDown") { e.preventDefault(); openMenu(id); }
    });
  });
  document.addEventListener("click", () => closeMenus());
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenus(); });
  const bindSearch = (inputId, boxId) => {
    const input = document.getElementById(inputId);
    const box = document.getElementById(boxId);
    if (!input || !box) return;
    let index = [];
    const render = (q) => {
      const query = q.trim().toLowerCase();
      if (!query) { box.classList.add("hidden"); box.innerHTML = ""; return; }
      const hits = index.filter((row) => (row.title + " " + row.path + " " + (row.extra || "")).toLowerCase().includes(query)).slice(0, 8);
      box.innerHTML = hits.length
        ? hits.map((row) => '<a class="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white" href="' + row.path + '">' + row.title + (row.english ? ' <span class="text-xs text-slate-500">English</span>' : "") + "</a>").join("")
        : '<p class="px-3 py-2 text-sm text-slate-500">No matches. Try a model id or docs page.</p>';
      box.classList.remove("hidden");
    };
    fetch("/search-index.json").then((r) => r.json()).then((data) => { index = data; }).catch(() => {});
    input.addEventListener("input", () => render(input.value));
    input.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); input.focus(); }
    });
  };
  bindSearch("site-search", "site-search-results");
  bindSearch("site-search-mobile", "site-search-results-mobile");
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      const input = document.getElementById("site-search") || document.getElementById("site-search-mobile");
      if (input) { e.preventDefault(); input.focus(); }
    }
  });
  if (window.matchMedia("(max-width: 767px)").matches) {
    document.querySelectorAll("footer details").forEach((d) => { d.open = false; });
  }
})();
</script>
${articleCtaHtml}
${checkoutHydrationScript()}
</body>
</html>`;
}
