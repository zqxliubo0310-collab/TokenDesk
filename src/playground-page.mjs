import { CONTACT } from "./data.mjs";
import { CHECKOUT_FALLBACKS } from "./playground-api.mjs";
import { sectionHead } from "./pages.mjs";

const mailto = CONTACT.email;

function checkoutBtn(id, href, label, key) {
  return `<a id="${id}" data-checkout="${key}" href="${href}" class="btn-primary w-full justify-center text-sm">${label}</a>`;
}

export function playgroundPage() {
  return `
<section class="relative overflow-hidden">
  <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.16),transparent_60%)]"></div>
  <div class="relative mx-auto max-w-6xl px-5 pt-5 pb-1 md:pt-6">
    <div class="max-w-3xl">
      <div class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">Paid access</div>
      <h1 class="mt-1.5 text-2xl md:text-3xl font-semibold tracking-tight text-white">GPT-6.3 Astra live test playground</h1>
      <p class="mt-2 text-sm text-slate-400 leading-relaxed">Evaluate gpt-6.3-astra in the browser, request the private multi-supplier price sheet after payment, or upgrade to production onboarding. Access codes and the price sheet are delivered after payment — nothing on this page is a free public API.</p>
      <p class="mt-1.5 text-sm text-slate-400 leading-relaxed">TokenDesk is an independent supplier. This playground is a paid evaluation tool, not an official OpenAI product. Live calls stay locked to <span class="font-mono text-slate-200">gpt-6.3-astra</span>.</p>
    </div>
    <p class="mt-3 text-sm">
      <a href="#pg-card" class="text-emerald-300 underline underline-offset-2 hover:text-emerald-200">Already have an access code? Jump to Playground ↓</a>
    </p>
  </div>
</section>

<section id="tiers" class="mx-auto max-w-6xl px-5 pt-5 scroll-mt-24">
  <div class="flex flex-wrap items-end justify-between gap-3">
    <div class="max-w-2xl">
      <div class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">Three paid packs</div>
      <h2 class="mt-1.5 text-xl md:text-2xl font-semibold tracking-tight text-white">Pick the pack that matches the next step</h2>
      <p class="mt-2 text-sm text-slate-400 leading-relaxed">Each checkout button uses a configured payment URL when one is set. Until then it opens a prefilled email so there is always a working contact path.</p>
    </div>
  </div>
  <div class="mt-5 grid gap-4 lg:grid-cols-3">
    <article class="flex flex-col rounded-2xl border border-emerald-400/40 bg-emerald-400/[0.05] p-5">
      <div class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">Tier 1</div>
      <h2 class="mt-2 text-lg font-semibold text-white">GPT-6.3 Astra Live Test Pack</h2>
      <div class="mt-2 text-2xl font-semibold text-white">$20 <span class="text-sm font-medium text-slate-400">one-time</span></div>
      <div class="mt-3">${checkoutBtn("checkout-gpt63", CHECKOUT_FALLBACKS.gpt63Test, "Buy $20 test pack", "gpt63Test")}</div>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">Paid browser evaluation of <span class="font-mono text-slate-200">gpt-6.3-astra</span>. After payment we send an access code for this playground.</p>
      <ul class="mt-3 space-y-1.5 text-sm text-slate-300">
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Model locked to <span class="font-mono">gpt-6.3-astra</span></span></li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Fair-use cap: up to <strong class="text-white">$8</strong> actual upstream API cost per access code</span></li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Max <strong class="text-white">4,096</strong> output tokens per request</span></li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Max <strong class="text-white">16K</strong> input context</span></li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Access code delivered after payment</span></li>
      </ul>
    </article>

    <article class="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">Tier 2</div>
      <h2 class="mt-2 text-lg font-semibold text-white">Full Supplier Price Sheet &amp; Test Availability</h2>
      <div class="mt-2 text-2xl font-semibold text-white">$20 <span class="text-sm font-medium text-slate-400">one-time</span></div>
      <div class="mt-3">${checkoutBtn("checkout-sheet", CHECKOUT_FALLBACKS.priceSheet, "Buy $20 price sheet", "priceSheet")}</div>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">For buyers who need the current multi-supplier model price matrix across GPT, Claude, Gemini and DeepSeek routes, plus which routes support testing and the prepayment terms.</p>
      <ul class="mt-3 space-y-1.5 text-sm text-slate-300">
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>GPT / Claude / Gemini / DeepSeek route coverage</span></li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Which routes currently support testing</span></li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Prepayment terms for each available route</span></li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Latest sheet sent privately via email within 1 day (T+1) after payment confirmation</span></li>
      </ul>
      <p class="mt-3 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-3 py-2 text-xs text-amber-100/90 leading-relaxed">Supplier prices and discount percentages are not published on this page. The latest sheet is sent privately via email within 1 day (T+1) after payment confirmation.</p>
    </article>

    <article class="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div class="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Tier 3 · Upgrade</div>
      <h2 class="mt-2 text-lg font-semibold text-white">Production Onboarding &amp; Integration</h2>
      <div class="mt-2 text-2xl font-semibold text-white">$200 <span class="text-sm font-medium text-slate-400">upgrade</span></div>
      <div class="mt-3">${checkoutBtn("checkout-onboarding", CHECKOUT_FALLBACKS.onboarding, "Buy $200 onboarding", "onboarding")}</div>
      <p class="mt-3 text-sm text-slate-400 leading-relaxed">For buyers moving from evaluation to production or wholesale: dedicated upstream routing, key and account provisioning, concurrency setup, and direct onboarding support.</p>
      <ul class="mt-3 space-y-1.5 text-sm text-slate-300">
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Dedicated upstream routing</span></li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Key and account provisioning</span></li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Concurrency setup</span></li>
        <li class="flex gap-2"><span class="text-emerald-400">✓</span><span>Direct onboarding support</span></li>
      </ul>
    </article>
  </div>
  <div class="mt-3 flex flex-wrap items-center justify-between gap-2">
    <p class="text-xs text-slate-500">Questions before paying? Email <a class="underline text-emerald-300" href="mailto:${mailto}">${mailto}</a>.</p>
    <a href="#pg-card" class="text-sm text-emerald-300 underline underline-offset-2 hover:text-emerald-200">Already have an access code? Jump to Playground ↓</a>
  </div>
</section>

<section id="playground" class="mx-auto max-w-6xl px-5 pt-12 scroll-mt-24">
  ${sectionHead("Live playground", "GPT-6.3 Astra chat", "Enter the access code from your $20 test pack. The server locks the model, clamps output tokens, and meters remaining test budget from returned usage.")}
  <div id="pg-banner" class="mt-8 hidden rounded-2xl border px-5 py-4 text-sm leading-relaxed" role="status"></div>
  <div class="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
    <div id="pg-card" class="scroll-mt-28 rounded-2xl border border-white/10 bg-[#0b1120] overflow-hidden">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-4 py-3">
        <div class="text-sm font-medium text-white">gpt-6.3-astra</div>
        <div id="pg-status" class="text-xs text-slate-500">Waiting for an access code</div>
      </div>
      <div id="pg-thread" class="min-h-[280px] max-h-[480px] overflow-y-auto px-4 py-4 space-y-3 text-sm">
        <p class="text-slate-500">Paid responses appear here. Token usage is shown after each successful call.</p>
      </div>
      <form id="pg-form" class="border-t border-white/5 p-4 space-y-3">
        <label class="block text-xs uppercase tracking-wider text-slate-500" for="pg-code">Access code</label>
        <input id="pg-code" class="input font-mono" name="code" autocomplete="off" placeholder="Paste the access code delivered after payment">
        <label class="block text-xs uppercase tracking-wider text-slate-500" for="pg-prompt">Prompt</label>
        <textarea id="pg-prompt" class="input min-h-[96px]" name="prompt" placeholder="Ask gpt-6.3-astra a question"></textarea>
        <div class="flex flex-wrap items-center gap-3">
          <button type="submit" id="pg-send" class="btn-primary text-sm">Send</button>
          <button type="button" id="pg-reset" class="btn-ghost text-sm">New chat</button>
        </div>
        <p id="pg-inline" class="hidden text-sm leading-relaxed" role="status"></p>
      </form>
    </div>
    <aside class="space-y-4">
      <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <div class="text-xs uppercase tracking-wider text-slate-500">This code</div>
        <dl class="mt-3 space-y-2 text-sm">
          <div class="flex justify-between gap-3"><dt class="text-slate-500">Used</dt><dd id="pg-used" class="text-white font-mono">—</dd></div>
          <div class="flex justify-between gap-3"><dt class="text-slate-500">Remaining</dt><dd id="pg-remain" class="text-emerald-300 font-mono">—</dd></div>
          <div class="flex justify-between gap-3"><dt class="text-slate-500">Cap</dt><dd id="pg-cap" class="text-white font-mono">—</dd></div>
        </dl>
      </div>
      <div class="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
        <div class="text-xs uppercase tracking-wider text-slate-500">Last call</div>
        <dl class="mt-3 space-y-2 text-sm">
          <div class="flex justify-between gap-3"><dt class="text-slate-500">prompt_tokens</dt><dd id="pg-prompt-tokens" class="text-white font-mono">—</dd></div>
          <div class="flex justify-between gap-3"><dt class="text-slate-500">completion_tokens</dt><dd id="pg-completion-tokens" class="text-white font-mono">—</dd></div>
        </dl>
      </div>
      <p class="text-xs text-slate-500 leading-relaxed">Fair use: model locked to gpt-6.3-astra, up to $8 upstream API cost per access code, 4,096 max output tokens, 16K input context. The playground is for evaluation, not production traffic.</p>
    </aside>
  </div>
</section>

<script>
(function () {
  var FALLBACK = ${JSON.stringify(CHECKOUT_FALLBACKS)};
  var messages = [];
  var busy = false;
  var banner = document.getElementById("pg-banner");
  var statusEl = document.getElementById("pg-status");
  var thread = document.getElementById("pg-thread");
  var form = document.getElementById("pg-form");
  var codeInput = document.getElementById("pg-code");
  var promptInput = document.getElementById("pg-prompt");
  var sendBtn = document.getElementById("pg-send");
  var inlineEl = document.getElementById("pg-inline");

  function money(n) {
    if (typeof n !== "number" || !isFinite(n)) return "—";
    return "$" + n.toFixed(4);
  }
  function showBanner(kind, text) {
    banner.classList.remove("hidden", "border-amber-400/30", "bg-amber-400/[0.08]", "text-amber-100", "border-rose-400/30", "bg-rose-400/[0.08]", "text-rose-100", "border-emerald-400/30", "bg-emerald-400/[0.08]", "text-emerald-100");
    if (kind === "ok") banner.classList.add("border-emerald-400/30", "bg-emerald-400/[0.08]", "text-emerald-100");
    else if (kind === "warn") banner.classList.add("border-amber-400/30", "bg-amber-400/[0.08]", "text-amber-100");
    else banner.classList.add("border-rose-400/30", "bg-rose-400/[0.08]", "text-rose-100");
    banner.textContent = text;
    inlineEl.classList.remove("hidden", "text-amber-200", "text-rose-200", "text-emerald-200");
    inlineEl.classList.add(kind === "ok" ? "text-emerald-200" : kind === "warn" ? "text-amber-200" : "text-rose-200");
    inlineEl.textContent = text;
  }
  function hideBanner() {
    banner.classList.add("hidden");
    banner.textContent = "";
    inlineEl.classList.add("hidden");
    inlineEl.textContent = "";
  }
  function revealResult() {
    thread.scrollTop = thread.scrollHeight;
    var card = document.getElementById("pg-card");
    (card || thread).scrollIntoView({ block: "start", behavior: "smooth" });
  }
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function renderThread() {
    if (!messages.length) {
      thread.innerHTML = '<p class="text-slate-500">Paid responses appear here. Token usage is shown after each successful call.</p>';
      return;
    }
    thread.innerHTML = messages.map(function (m) {
      var mine = m.role === "user";
      return '<div class="rounded-xl px-3 py-2 ' + (mine ? "bg-emerald-400/10 text-emerald-50 ml-8" : "bg-white/[0.04] text-slate-200 mr-8") + '"><div class="text-[10px] uppercase tracking-wider text-slate-500 mb-1">' + (mine ? "You" : "gpt-6.3-astra") + '</div><div class="whitespace-pre-wrap leading-relaxed">' + escapeHtml(m.content) + "</div></div>";
    }).join("");
    thread.scrollTop = thread.scrollHeight;
  }
  function setBudget(data) {
    document.getElementById("pg-used").textContent = money(data.usedCostUsd);
    document.getElementById("pg-remain").textContent = money(data.remainingBudgetUsd);
    document.getElementById("pg-cap").textContent = money(data.budgetCapUsd);
  }
  function setUsage(usage) {
    document.getElementById("pg-prompt-tokens").textContent = usage && usage.prompt_tokens != null ? String(usage.prompt_tokens) : "—";
    document.getElementById("pg-completion-tokens").textContent = usage && usage.completion_tokens != null ? String(usage.completion_tokens) : "—";
  }
  function applyCheckout(checkout) {
    var map = {
      "checkout-gpt63": checkout && checkout.gpt63Test,
      "checkout-sheet": checkout && checkout.priceSheet,
      "checkout-onboarding": checkout && checkout.onboarding
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var href = map[id] || FALLBACK[id === "checkout-gpt63" ? "gpt63Test" : id === "checkout-sheet" ? "priceSheet" : "onboarding"];
      if (href) el.setAttribute("href", href);
    });
  }

  fetch("/api/playground", { headers: { accept: "application/json" } })
    .then(function (r) { return r.json().then(function (data) { return { ok: r.ok, data: data }; }); })
    .then(function (res) {
      applyCheckout(res.data && res.data.checkout);
      if (!res.data || res.data.configured === false) {
        showBanner("warn", "The live playground backend is not configured yet. You can still buy a pack; chat will work after the server environment variables are set.");
        statusEl.textContent = "Backend unconfigured";
      } else {
        statusEl.textContent = "Ready for an access code";
      }
    })
    .catch(function () {
      applyCheckout(null);
      showBanner("warn", "The live playground backend is not reachable from this preview. Checkout email links still work.");
      statusEl.textContent = "Backend unconfigured";
    });

  codeInput.addEventListener("change", function () {
    var code = codeInput.value.trim();
    if (!code) return;
    fetch("/api/playground?code=" + encodeURIComponent(code), { headers: { accept: "application/json" } })
      .then(function (r) { return r.json().then(function (data) { return { status: r.status, data: data }; }); })
      .then(function (res) {
        if (res.status === 401) {
          showBanner("error", res.data.message || "That access code is not valid.");
          statusEl.textContent = "Invalid access code";
          revealResult();
          return;
        }
        if (res.status === 503) {
          showBanner("warn", res.data.message || "The playground backend is not configured yet.");
          statusEl.textContent = "Backend unconfigured";
          return;
        }
        if (res.data && res.data.remainingBudgetUsd != null) {
          setBudget(res.data);
          if (res.data.exhausted) {
            showBanner("error", "This access code has reached its test budget.");
            statusEl.textContent = "Budget exhausted";
          } else {
            hideBanner();
            statusEl.textContent = "Access code accepted";
          }
        }
      })
      .catch(function () {
        showBanner("warn", "Could not check this access code. The playground backend may be unconfigured.");
      });
  });

  document.getElementById("pg-reset").addEventListener("click", function () {
    messages = [];
    renderThread();
    setUsage(null);
    promptInput.value = "";
    hideBanner();
    statusEl.textContent = codeInput.value.trim() ? "Access code ready" : "Waiting for an access code";
    inlineEl.classList.remove("hidden", "text-amber-200", "text-rose-200");
    inlineEl.classList.add("text-emerald-200");
    inlineEl.textContent = "Chat cleared.";
    revealResult();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (busy) return;
    var code = codeInput.value.trim();
    var prompt = promptInput.value.trim();
    if (!code) {
      showBanner("error", "Enter the access code delivered after payment.");
      statusEl.textContent = "Missing access code";
      codeInput.focus();
      return;
    }
    if (!prompt) {
      showBanner("error", "Enter a prompt to send.");
      promptInput.focus();
      return;
    }
    busy = true;
    sendBtn.disabled = true;
    statusEl.textContent = "Sending…";
    messages.push({ role: "user", content: prompt });
    renderThread();
    promptInput.value = "";

    fetch("/api/playground", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ code: code, messages: messages, max_tokens: 4096, model: "should-be-ignored" })
    })
      .then(function (r) { return r.json().then(function (data) { return { status: r.status, data: data }; }); })
      .then(function (res) {
        var data = res.data || {};
        if (res.status === 401) {
          messages.pop();
          renderThread();
          promptInput.value = prompt;
          showBanner("error", data.message || (code ? "That access code is not valid." : "Enter the access code delivered after payment."));
          statusEl.textContent = data.error === "missing_access_code" ? "Missing access code" : "Invalid access code";
          revealResult();
          return;
        }
        if (res.status === 402 || res.status === 429) {
          messages.pop();
          renderThread();
          promptInput.value = prompt;
          setBudget(data);
          showBanner("error", data.message || "This access code has reached its test budget.");
          statusEl.textContent = "Budget exhausted";
          revealResult();
          return;
        }
        if (res.status === 503) {
          messages.pop();
          renderThread();
          promptInput.value = prompt;
          showBanner("warn", data.message || "The playground backend is not configured yet.");
          statusEl.textContent = "Backend unconfigured";
          revealResult();
          return;
        }
        if (res.status === 413) {
          messages.pop();
          renderThread();
          promptInput.value = prompt;
          showBanner("error", data.message || "This prompt is over the 16K input ceiling.");
          statusEl.textContent = "Input too large";
          revealResult();
          return;
        }
        if (!res.status || res.status >= 400) {
          messages.pop();
          renderThread();
          promptInput.value = prompt;
          showBanner("error", data.message || "The playground could not complete this request.");
          statusEl.textContent = "Request failed";
          revealResult();
          return;
        }
        messages.push({ role: "assistant", content: data.content || "" });
        renderThread();
        setUsage(data.usage || {});
        setBudget(data);
        if (data.exhausted) {
          showBanner("error", "This access code has reached its test budget.");
          statusEl.textContent = "Budget exhausted";
        } else {
          hideBanner();
          statusEl.textContent = "Last call succeeded";
          inlineEl.classList.remove("hidden", "text-amber-200", "text-rose-200");
          inlineEl.classList.add("text-emerald-200");
          inlineEl.textContent = "Last call succeeded. prompt_tokens " + ((data.usage && data.usage.prompt_tokens) || 0) + ", completion_tokens " + ((data.usage && data.usage.completion_tokens) || 0) + ".";
        }
        revealResult();
      })
      .catch(function () {
        messages.pop();
        renderThread();
        promptInput.value = prompt;
        showBanner("warn", "The playground backend is not reachable. Live tests need the serverless function and environment variables.");
        statusEl.textContent = "Backend unconfigured";
        revealResult();
      })
      .then(function () {
        busy = false;
        sendBtn.disabled = false;
      });
  });
})();
</script>
`;
}
