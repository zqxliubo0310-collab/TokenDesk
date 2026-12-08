# Blog distribution drafts (do not auto-post)

X (@yamada573147) and Hacker News–ready notes for the five Dec 2026 SEO posts.
**Do not post to Reddit** (account banned). Tone: helpful first, link second.
Canonical host today: https://tokendesk.vercel.app

---

## p11 — Claude Code / coding-agent cost

**URL:** https://tokendesk.vercel.app/blog/claude-code-api-cost-coding-agent

### X
```
Claude Code burning $50–$200/day?

We broke down a 50-turn agent loop on Opus 5 (~$25/session at list without caching), then stacked:

• cache_control (5m vs 1h writes)
• Opus planner / Sonnet executor
• lean tool schemas
• Bedrock relay 65–70% vs ccmax 30% vs Anthropic 100%

Full math + ANTHROPIC_BASE_URL example:
https://tokendesk.vercel.app/blog/claude-code-api-cost-coding-agent
```

### Hacker News (comment / Show HN note)
```
We keep seeing coding agents blow budgets on repeated prefixes, not on “one smart completion.”

Wrote up a transparent 50-turn Opus bill (~4M in + 200K out ≈ $25 at Anthropic list), when 5-minute vs 1-hour cache writes pay off, planner/executor routing, and a channel table (direct 100% / Bedrock relays 65–70% / ccmax 30% of list). Independent supplier — not an Anthropic partner.

https://tokendesk.vercel.app/blog/claude-code-api-cost-coding-agent
```

---

## p12 — DeepSeek V4 / Kimi K3 outside China

**URL:** https://tokendesk.vercel.app/blog/deepseek-v4-kimi-k3-api-outside-china

### X
```
Want DeepSeek V4 / Kimi K3 from outside China?

Usual blockers: CN phone KYC, enterprise licence, CNY settlement, cross-Pacific TTFT.

We compared Volcano vs Alibaba relays vs overseas self-hosted vs agent-plan pools (as % of list, tax in — no invented USD list) + OpenAI SDK snippets.

https://tokendesk.vercel.app/blog/deepseek-v4-kimi-k3-api-outside-china
```

### Hacker News
```
If you’ve tried to productionise DeepSeek V4 or Kimi K3 from overseas, the hard part is usually KYB/payment/latency — not the model card.

Notes on Volcano Engine vs Alibaba Cloud relays vs self-hosted vs agent-plan pools (percent-of-list channels), plus OpenAI-compatible Python/TS examples:

https://tokendesk.vercel.app/blog/deepseek-v4-kimi-k3-api-outside-china
```

---

## p13 — GPT-6.2 vs Opus 5 vs Kimi cost/task

**URL:** https://tokendesk.vercel.app/blog/gpt-6-2-vs-claude-opus-5-vs-kimi-k3-coding-cost

### X
```
Cost per resolved coding-agent issue (120K in + 8K out):

• Opus 5 list ≈ $0.80 → Bedrock 65% ≈ $0.52
• gpt-6.2-sol list ≈ $0.32 → Azure 40% ≈ $0.128
• gemini-4-carbon list ≈ $0.64 → GCP 45% ≈ $0.288
• DeepSeek/Kimi: % of list only (no fake USD list)

Table + when to pick each:
https://tokendesk.vercel.app/blog/gpt-6-2-vs-claude-opus-5-vs-kimi-k3-coding-cost
```

### Hacker News
```
Leaderboards don’t price tool loops. We published a fixed recipe (120K input + 8K output) across gpt-6.2-astra/sol, Claude Opus/Sonnet 5, gemini-4-carbon at list and labelled channel %, with DeepSeek/Kimi as % of list only.

https://tokendesk.vercel.app/blog/gpt-6-2-vs-claude-opus-5-vs-kimi-k3-coding-cost
```

---

## p14 — Azure T3–T6 vs OpenAI tiers

**URL:** https://tokendesk.vercel.app/blog/azure-openai-quota-tiers-t3-t6-vs-openai

### X
```
Launch 429s aren’t always “too much QPS.”

TPM reservation (max_tokens + long context) fills the bucket first.

Azure OpenAI T3–T6 reference defaults (gpt-5.5 Global Standard): 4M–15M TPM.
Different ladder from OpenAI Build/Launch/Grow.

Architecture + contracted capacity notes:
https://tokendesk.vercel.app/blog/azure-openai-quota-tiers-t3-t6-vs-openai
```

### Hacker News
```
Companion to the OpenAI usage-tier writeup: this one leads with Azure OpenAI T3–T6 (4M–15M TPM reference table), why 429s are often reservations, and dual-channel failover — not “just raise the tier in the portal.”

https://tokendesk.vercel.app/blog/azure-openai-quota-tiers-t3-t6-vs-openai
```

---

## p15 — Reseller / multi-tenant unit economics

**URL:** https://tokendesk.vercel.app/blog/resell-llm-api-multi-tenant-unit-economics

### X
```
AI wrappers/resellers: five margin traps

1. Ignoring thinking/tool tokens
2. Mixing official key / relay / pool in one SKU
3. One master key for every tenant
4. Soft “spend caps”
5. Card retail vs prepaid wholesale float

Architecture that survives + reseller CTA:
https://tokendesk.vercel.app/blog/resell-llm-api-multi-tenant-unit-economics
```

### Hacker News
```
If you resell LLM API access, the failure mode is usually metering and supply-type honesty — not model choice.

Five unit-economics traps (thinking tokens, mixed pool/official SKUs, shared keys, missing hard caps, payment float) and a prepaid per-tenant key design:

https://tokendesk.vercel.app/blog/resell-llm-api-multi-tenant-unit-economics
```
