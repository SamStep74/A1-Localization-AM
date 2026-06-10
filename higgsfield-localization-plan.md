# Higgsfield → Armenia: Research, Localization, and Product Plan

**Author:** Mavis (Mavis) for samstep74
**Date:** 2026-06-07 (last updated 2026-06-07)
**Status:** All 4 product decisions locked by user on 2026-06-07–09. See §12 "Phase 0 Status" + §13 "Sovereignty & Diaspora Specs" for the contracts.

## Locked decisions (running log)

| # | Decision | Locked value | Date |
| --- | --- | --- | --- |
| 1 | Product codename | **HayReel** (԰այdelays / HayReel) | 2026-06-07 |
| 2 | Phase 0 next step | **Phase 0 validation sprint** (4 wks, landing page + 5 paid manual videos + 20 customer-dev calls) | 2026-06-07 |
| 3 | Sovereignty default | **Sovereign by default + one-click frontier opt-in per render** | 2026-06-09 |
| 4 | Diaspora lane | **Phase 3 only** (Yerevan-core for Phases 0-2; Armenian-Russian + Armenian-American SKU in Phase 3) | 2026-06-09 |

## Brand snapshot — HayReel

- **Name:** HayReel (Armenian: ԰այdelays, English/Russian: HayReel)
- **Position:** "AI video studio for Armenian business"
- **Mark:** A1 deep-teal `#1E3A3A` rounded square carries over for suite
  consistency; HayReel gets a film-reel + Հ ligature mark in white on
  deep-teal. Same DNA, distinct product.
- **Typography:** Inter (UI) + **Noto Sans Armenian** (primary copy) +
  **Source Serif** (landing hero headlines, "studio" voice).
- **Tagline (trilingual):**
  - ԰այdelays: *«԰այdelays»* — "Your business, your video, in a second"
  - English: *"Armenian business video, in a prompt"*
  - Русский: *«Видео для армянского бизнеса — за один промпт»*

---

## 0. TL;DR

Higgsfield is the fastest-scaling AI video startup on the planet: 15M users,
$200M run rate, $1.3B valuation 9 months after public launch. They win on
**marketer-first UX + multi-model orchestration + viral presets + Stripe-driven
global commerce**, not on model quality alone.

For Armenia the move is **not** to clone Higgsfield. It's to localize the
*pattern* into a **sovereign, SMB-vertical, trilingual AI video product** that
plugs into the existing **A1-AI-Core** + **A1-Suite-Local** stack and sells into
Armenian SMB verticals (real estate, tourism, F&B, fashion, jewelry, wine,
education) — with the 7M-strong Armenian diaspora as the second growth lane.

Working name: **A1-Reel** (open to better).

---

## 1. Higgsfield's Success Story — What Actually Worked

### 1.1 The numbers

| Metric                       | Value                          | Source                       |
| ---------------------------- | ------------------------------ | ---------------------------- |
| Founded                      | 2023, San Francisco            | schema.org / NextPlay        |
| Public launch                | 2025-03-31                     | NextPlay                     |
| Monthly users                | 15M+                           | Reuters / NextPlay           |
| Daily video generations      | 4.5M                           | higgsfield.ai homepage       |
| Annualized run rate          | $200M (doubled from $100M in 2 months) | Stripe case study  |
| Series A                     | $130M, $1.3B valuation         | Reuters 2026-01-15           |
| Investors                    | Accel, AI Capital Partners, Menlo Ventures | Reuters          |
| Revenue from outside US      | 75%                            | Stripe case study            |
| Authorization rate           | 95.6%                          | Stripe case study            |
| BNPL (Klarna) AOV lift       | +438%                          | Stripe case study            |
| Headcount                    | 100+                           | NextPlay                     |
| Founder track record         | Alex Mashrabov sold AI Factory to Snap for $166M | Google Cloud blog |

### 1.2 The product surface

Higgsfield is a **layered platform**, not a single model:

**Core primitives (the "studio" layer):**
- Cinema Studio 3.5 — cinematic scenes with camera/lighting controls
- Marketing Studio — full campaign from one prompt
- Higgsfield Canvas — moodboard + chained workflows + team share
- Soul / Soul 2.0 — consistent character across shots
- Photodump — multi-shot character library
- Higgsfield Original Series — a streaming platform for AI-generated shows (distribution moat)

**Distribution layer (the "everywhere" layer):**
- 30+ model integrations (Sora 2, Kling 3.0, Veo 3, Hailuo 02, Seedance 2.0,
  Nano Banana, Recraft 4.1, GPT Image, Wan 2.5, Kling Avatars, Flux Kontext,
  Topaz upscale, Kling o1, etc.)
- Viral Presets — 30+ one-click "viral" templates (BaseBall, Drift Racing,
  Kung Fu Hit, Dragon Fantasy, Zombie Dance, Office CCTV, Red Carpet…)
- Adobe Premiere Pro / After Effects plugins
- Minecraft mod
- Claude MCP + CLI ("turn Claude into a creative engine")
- Supercomputer Orchestrator — "AI employee" agent with 3x faster / 8x cheaper
  than default
- Canva, Photodump, Lipsync Studio, Multi-Reference character, Animate
  (product placement), Edit Image, Upscale, Assists chat

**Business layer:**
- Pricing tiers + Team Plan + Enterprise
- Stripe Billing (subscription), Adaptive Pricing (local currency),
  Authorization Boost, Link wallet, BNPL, stablecoin acceptance
- Stripe Connect marketplace being built (creators sell templates to creators)

### 1.3 The five things that actually made it work

1. **Marketer-first ICP.** 85% of users are social media marketers with
   ad-budget intent. They self-qualify and self-convert because the *job* is
   time-sensitive ("we need 20 ad cuts for tomorrow's campaign").

2. **Multi-model orchestration over a single model.** They don't try to beat
   Sora 2 or Veo 3 head-on. They aggregate the *best* model per job
   (Sora 2 for viral realism, Veo 3 for cinematic, Recraft for vectors, Nano
   Banana for placement, etc.) behind one consistent UX. The user never has to
   pick a model.

3. **Viral Presets are the on-ramp.** One-click templates ("make me a
   baseball-game shot", "drift racing", "Red Carpet paparazzi") collapse the
   "blank canvas problem" and get a usable result in <60 seconds. This is the
   activation moment.

4. **Workflow embedding, not just a website.** Premiere/After Effects plugins,
   Canva, Minecraft, Claude MCP — they go where the work already happens.
   This is the *stick* once marketers try it.

5. **Global commerce from day one via Stripe.** Single backend engineer
   integrated Stripe in 3 days, launched in 2 weeks. 75% of revenue is now
   non-US. Adaptive Pricing + Link + BNPL + stablecoins = a checkout that
   doesn't feel foreign anywhere. This is the *moat* on the business side.

Bonus: **Founder credibility.** Mashrabov's $166M Snap exit meant investors
funded fast, talent joined fast, and the team could ship "in grinder mode"
while the bigger model labs (OpenAI, Google) are still building primitives.

### 1.4 What the success story is *not* about

- Not a single-model technical breakthrough. Their own blog post
  ("Higgsfield Mod: Is now inside Minecraft") is distribution, not research.
- Not B2C consumer. The user is a marketer, not a hobbyist.
- Not a replacement for an agency. It's an *augmentation* of a single
  marketer. ("A single creator can produce cinematic, consistent, and
  culturally relevant content faster than entire agency teams.")
- Not a winner-take-all race against the model labs. They ride the wave.

---

## 2. What "Localize to Armenia" Actually Means

Translation alone is worthless — there are already English-language tools.
**Localization here = adaptation across 7 axes:**

| Axis | Higgsfield (US default) | Armenia / Armenian SMB adaptation |
| --- | --- | --- |
| **Language** | English UI/copy | Trilingual hy / en / ru, with **Armenian-script first** and right-to-left considerations not needed (Armenian is LTR). Russian is the second business language for CIS trade. |
| **Persona** | 85% solo social-media marketers in US/global | Armenian SMB owners: real estate agents, restaurant owners, hoteliers, jewelers, winemakers, fashion shops, driving schools, dentists, wedding planners. Often 1-2 person marketing teams. |
| **Verticals** | Generic presets ("drift racing", "paparazzi") | **Industry-specific templates**: real-estate walkthroughs, restaurant menu reveals, hotel room tours, jewelry macro shots, wine cellar intros, school promos, driving-school ads, medical clinic trust videos. |
| **Data sovereignty** | Default: US clouds, US model APIs | **Sovereign by default**: data never leaves Armenia unless user opts in. Pairs with the A1-Suite-Local promise and Armenia's upcoming $500M AI data center. |
| **Payments** | Stripe global + BNPL + stablecoins | **Idram / Ameriabank / Ardshinbank / Cellnet / ArCa** as primary, plus Visa/MC/Apple Pay. AMD pricing, **Adaptive Pricing** mirrors Higgsfield. Optional **installment via Ameriabank's "Installment"** product. |
| **Compliance** | US/EU rules | Armenian data protection law, tax (VAT 20%, simplified for small turnover), personal data localization considerations. Logo/marketing must respect RA "On Advertising" law (no misleading AI content claims). |
| **Distribution** | Western social platforms | **Instagram, Facebook, TikTok, plus Odnoklassniki and VK for CIS reach, plus Telegram channels** (huge in Armenia for SMB marketing). |

**The single most important insight:** Higgsfield wins because it collapses the
time/cost gap for marketers who already have demand. In Armenia, the same
marketer exists but the *content gap* is even bigger — most Armenian SMBs post
low-effort photo grids or pay agencies $500-$2,000 for a single 30-second spot.
The opportunity is **verticalized, sovereign, in-language AI video at a price
Armenian SMBs can actually pay monthly**.

---

## 3. Armenia Market Reality Check

### 3.1 What's already true

- **Mobile-first market**: >80% of content consumption, >90% of ad traffic is
  mobile (byyd.me 2026).
- **SMBs dominate the ad spend on the small end**, big corporates on the big
  end (media.am).
- **Instagram + Facebook dominant, TikTok growing fast**, Odnoklassniki +
  Telegram still meaningful for older/regional audience.
- **AI is a national priority**: $500M Firebird AI data center (Nvidia-backed),
  government push, but experts warn of strategy gap (jam-news.net).
- **Yerevan has AI agencies** (DesignRush lists 50+), but mostly services, not
  products.
- **Diaspora is a parallel market**: ~7M Armenians abroad (LA, Moscow, Paris,
  Beirut, Buenos Aires) with strong nostalgia spending on Armenian travel,
  food, weddings, real estate.

### 3.2 What the gap looks like

| Need | Today | Gap |
| --- | --- | --- |
| Real estate video tours | Realtor shoots on phone, shaky, no drone | AI-generated 30s walkthrough from listing photos + voiceover in hy/en/ru |
| Restaurant menu shorts | Static PDF or Insta carousel | One prompt → 5 short video plates with food shots + Armenian/Russian captions |
| Winery/cognac brand stories | $5-15K agency spot | Template-driven 30-60s story with cellar drone, master, bottle macros |
| Wedding venue promo | $1-3K videographer | AI-generated cinematic from venue photos, with Armenian-style music + on-screen text |
| Driving school ads | Cheap Canva slides | Talking-head explainer in hy + subtitles, lip-sync |
| Hotel/tourism | $3-10K agency | Vertical templates for Dilijan, Tsakhkadzor, Tatev, Garni — with map + voiceover |
| E-commerce fashion | No video at all | "Dress on model" virtual try-on (Kling Avatars-style) with hijab/coat handling for Caucasus winter |
| Medical/dental trust videos | Stock footage, generic | Clinic intro, doctor AI avatar, treatment walkthrough with hy voiceover |

### 3.3 Competitive landscape (Armenia, AI video)

As of mid-2026, no Armenian AI video product has meaningful share. Closest
analogues:
- **Canva + CapCut** (Western tools) — used heavily, but not AI-first
- **Higgsfield** — global, English-first, no Armenian support
- **In-house Armenian agencies** (Sparsis, 5X Growth, Triune) — services, not
  product, $50-99/hr
- **Russian tools** (Lumen5, Steve.ai) — Russian-language, weak on Armenian
  specifics

There is **no sovereign, Armenian-language, SMB-vertical AI video product**.
This is the gap.

---

## 4. Product Concept: A1-Reel

> Codename: **A1-Reel** (placeholder — better name TBD)
> Position: *"The first AI video studio built for Armenian SMBs — sovereign,
> trilingual, and priced for a Yerevan shop owner."*

### 4.1 What it is

A web + mobile AI video studio that:
1. Speaks Armenian first, with Russian + English.
2. Plugs into **A1-AI-Core** for model routing (your existing shared package
   already supports OpenRouter, Open Notebook, model policy, local settings
   store, egress gating).
3. Ships with **30+ Armenian-vertical templates** out of the box.
4. Defaults to **sovereign / on-prem** model routing via A1-Suite-Local — no
   data leaves Armenia unless the user explicitly opts into a frontier model
   (Sora 2, Veo 3) for a specific render.
5. Bills in **AMD** through Ameriabank/Idram + Stripe (or Stripe Connect with
   a local entity).
6. Targets Armenian SMBs + Armenian-diaspora SMBs (LA, Moscow, Paris).

### 4.2 Why it slots into the A1 family

- **Reuses A1-AI-Core** (already exists, framework-agnostic, OpenRouter
  integration, model policy, settings store, RAG via Open Notebook).
- **Reuses the A1-Suite-Local sovereign stack** (Docker Compose, no
  outbound by default) — you don't rebuild infra.
- **Reuses A1-SMB-CRM-HY** (already trilingual, already has customer /
  contact models) — Reel campaigns can attach to CRM segments and contacts
  directly.
- **Reuses A1-SMB-HH-HY** (HayHashvapah accounting) — billable AI credits
  become a clean ledger line for the accountant.
- **Brand-consistent**: A1 deep-teal `#1E3A3A` rounded square with white "A1"
  is already the system mark; A1-Reel is the natural sibling product.

### 4.3 What to copy from Higgsfield (the pattern, not the pixels)

| Higgsfield pattern | A1-Reel equivalent |
| --- | --- |
| Cinema Studio | A1-Reel Studio (text/scene/character editor) |
| Marketing Studio | **A1-Reel Campaign** (one-prompt → multi-cut campaign) |
| Canvas | A1-Reel Canvas (moodboard + chain) |
| Soul / Photodump | A1-Reel Persona (consistent Armenian face/brand avatar) |
| Viral Presets (30+) | **Armenian Vertical Presets (50+)** — Real Estate, F&B, Winery, Jewelry, Wedding, Driving School, Hotel, Clinic, Fashion, Auto, School, E-commerce… |
| Multi-model orchestration | Same — A1-AI-Core already routes to OpenRouter; the job is mapping each preset to the best model (Sora 2 for cinematic, Kling 3.0 for people, Veo 3 for voice, Recraft for vectors, Wan 2.5 for fast iterations) |
| Supercomputer Orchestrator | A1-Reel Conductor — agent that takes a "campaign brief" and runs a multi-step workflow |
| Adobe / Canva / MCP plugins | A1-Reel plugins for: HayHashvapah invoice → "receipt thank-you reel", CRM-HY contact list → "personalized outreach reel", Telegram channel → "auto-format and post" |
| Stripe global commerce | Ameriabank / Idram / Ardshinbank + Stripe (with Armenian entity) + Ameriabank Installments |

### 4.4 What to do *differently* from Higgsfield (the 7 differentiators)

1. **Sovereign by default, not as an enterprise upsell.** Higgsfield only offers
   "enterprise" controls. A1-Reel ships sovereign from day one. This is a
   regulatory moat (Armenian data law) and a brand moat (A1-Suite-Local
   promise).

2. **Vertical depth, not horizontal breadth.** Higgsfield has 30+ viral
   *horizontal* presets. A1-Reel has 50+ *vertical* presets, each with copy
   in hy/en/ru, a brand-suggested music library (with Armenian folk licensed
   for SMBs), and a one-tap "post to Insta + Telegram + Facebook" flow.

3. **Trilingual prompt, not translation.** The prompt itself can be in
   Armenian: "Ցույց տուր Դիլիջանի հյուրանոցը ձմռանը, ընտանիքի համար, 30 վայրկյան"
   → outputs Armenian-voiced video with Russian + English subtitles. The
   user shouldn't have to think in English to use AI.

4. **A1 family integration, not isolated tool.** A1-Reel doesn't just export
   MP4s. It writes back to:
   - A1-SMB-CRM-HY: contact gets a "videos sent" timeline entry
   - A1-SMB-HH-HY: AI video credits become a billable line
   - A1-Platform: tenant usage aggregates roll up for the agency/admin
   - Telegram bot: SMB owner gets a daily "your video is ready" notification

5. **Diaspora-aware pricing & content.** A1-Reel detects (or accepts) that
   the SMB owner is in LA / Moscow / Paris. Bills in USD/EUR/RUB at the
   local equivalent, but renders the *content* in Armenian (because their
   audience is Armenian-speaking). The diaspora SMB is underserved by every
   tool today — they're willing to pay 3-5x more than a Yerevan SMB.

6. **Compliance baked in.** Generated content auto-watermarks "AI-ստեղծված"
   in a corner (per RA advertising law draft guidance), no real-person
   face-swap without explicit consent flow, and full audit log per render.

7. **Built on the type system the team already loves.** A1 family is
   TypeScript, real databases (the MAX reimaginings), sovereign self-hostable.
   A1-Reel inherits all of that — no Node-on-Node drift, no SQLite-only
   throwaway prototype.

### 4.5 What to *not* try to compete on (yet)

- **Frontier model quality.** Don't try to beat Sora 2 / Veo 3 on raw
  realism. Use them via OpenRouter. Spend the engineering budget on the
  orchestration, templates, and SMB workflow.
- **A consumer mobile app.** Higgsfield's mobile app exists but the growth is
  on web. A1-Reel should be **web-first, mobile-friendly PWA**, then a thin
  iOS/Android wrapper if metrics justify.
- **A marketplace (yet).** Higgsfield is building creator-to-creator template
  marketplace on Stripe Connect. Cool, but year-2 problem. Focus year 1 on
  vertical templates owned by A1.

---

## 5. Phased Product Roadmap

### Phase 0 — Validation (4 weeks, solo, ~$0)

**Goal:** Confirm Armenian SMBs will actually use this and what they'll pay.

- Landing page (Armenian first) at `a1-reel.am` with 3 demos:
  - "Restaurant menu reel" (sample 30s)
  - "Real estate walkthrough reel" (sample 30s)
  - "Winery story reel" (sample 30s)
- Manual fulfillment: take 5 inbound requests, produce the videos by hand
  using Higgsfield + manual editing. Charge ֏15,000 ($40) per video.
- Run 20 customer-development calls with Armenian SMB owners (real estate,
  restaurants, wineries, jewelers) to nail the 5 use cases worth automating.
- **Success criterion:** 5 paying SMBs at ֏15,000/video AND 3 of them say
  "I'd pay ֏25,000/month for unlimited" AND each can name a vertical
  template they'd want first.

**Build:** Nothing custom yet. The validation is whether the *problem* is
real. The technology exists; the question is whether Armenian SMBs will pay.

### Phase 1 — MVP, 4-6 weeks, small team (2-3 people)

**Goal:** Ship the first vertical end-to-end on a sovereign stack.

Scope:
- Web app (Next.js + TypeScript, your MAX-reimagined stack) with:
  - Armenian / Russian / English UI (A1's standard trilingual)
  - 5 vertical templates (pick from Phase 0 winners — recommend: Real Estate,
    Restaurant, Winery, Jewelry, Hotel)
  - Each template = a chain of: upload brand assets → pick voice (Armenian TTS
    + ElevenLabs) → pick music (A1-Reel library, Armenian folk licensed) →
    pick model per shot (Sora 2 / Kling / Veo 3) → render → preview → export
  - Built on **A1-AI-Core** for model routing; defaults to local
    sovereign route, opt-in to OpenRouter for frontier
- Integration with A1-SMB-CRM-HY (read contact, write video-attached timeline)
- Billing in AMD via Stripe (Armenian entity, Adaptive Pricing) + Idram
  direct-link as fallback
- Sovereign by default: docker-compose on a Yerevan VM (the A1-Suite-Local
  pattern)
- One assistant: "Ինչ ես ուզում ստեղծել?" — guides the SMB through the template

**Out of scope for MVP:**
- No mobile app
- No MCP/CLI
- No marketplace
- No canvas (sequential editor only)

**Success criterion:** 25 paying Armenian SMBs at ֏25,000-50,000/month, 80%
monthly retention, 10+ organic Instagram/Telegram posts/week from users.

### Phase 2 — Product-market fit, 8-12 weeks

- Add 10 more vertical templates (driving school, clinic, school, fashion,
  auto, e-commerce, wedding, event, real-estate-cinema, F&B-cinematic)
- Add **A1-Reel Persona** (consistent Armenian brand avatar across videos)
- Add **A1-Reel Campaign** (one prompt → 5-cut campaign with channel variants)
- Add **Telegram bot** that notifies the SMB owner when a render is done
  AND lets them post straight to Telegram channel/Instagram/Facebook
- Add **A1-SMB-HH-HY** integration: AI video credits become a billable line
  in the accounting ledger
- Add **affiliate program** for Armenian SMM agencies (5X Growth, Sparsis,
  Triune) — they resell at 30% margin
- Pricing tiers: Solo ֏25K / Pro ֏60K / Agency ֏200K

**Success criterion:** 200 paying SMBs, MRR ~֏12M (~$30K), NPS > 40, 5+
agency partners reselling.

### Phase 3 — Scale, 6 months

- **A1-Reel Canvas** (moodboard + chain workflows, Higgsfield-style)
- **A1-Reel Conductor** agent (multi-step campaign workflow, in the style of
  Supercomputer)
- **Mobile app** (React Native, wraps web)
- **Claude MCP + CLI** so Armenian dev shops can script A1-Reel
- **Diaspora SKU**: priced in USD/EUR, Armenian content, premium support
- **Marketplace v1**: certified Armenian creators sell vertical template packs
  (5% rev share to A1, on Stripe Connect)
- **Enterprise tier** for Armenian banks, telecoms, government campaigns

**Success criterion:** 1,000 paying SMBs, MRR ~֏60M (~$150K), diaspora
contributing 30% of MRR, 50+ certified template creators.

### Phase 4 — Platform

- Open A1-Reel API for third-party Armenian developers
- White-label version for CIS (Georgia, Belarus) — same product, different
  language pack
- Armenian-government content programs (Armenia tourism board, Diaspora
  Ministry) as anchor customers
- Strategic partnership with Firebird AI / Nvidia data center for in-country
  GPU inference (so the "sovereign" promise has real infrastructure behind it)

---

## 6. Go-to-Market in Armenia + Diaspora

### 6.1 Channels (Phase 1-2)

1. **Instagram organic** — A1-Reel's own IG posting Armenian SMB case studies,
   in Armenian, weekly. Show before/after.
2. **Telegram** — A1-Reel channel + bot. Armenian SMBs already live on
   Telegram.
3. **SMM agency partnerships** (5X Growth, Sparsis, Triune, plus 10 more) —
   they bundle A1-Reel into their client retainers. They become the sales
   force.
4. **HayHashvapah (A1-SMB-HH-HY) in-product cross-sell** — every existing
   HayHashvapah user gets a "Did you know you can now make marketing videos
   from your invoice list?" upsell.
5. **Yerevan co-working events** — monthly demo night at Impact Hub Yerevan,
   TUMO, or Sky Club. Show, don't tell.
6. **Armenian SMB Facebook groups** — there are 50+ active ones (100K+
   members combined). Targeted value posts, not spam.

### 6.2 Diaspora lane (Phase 3+)

- Armenian-American SMB owners in LA (Glendale) — wedding venues,
  restaurants, real estate
- Armenian-Russian SMB owners in Moscow — heavy SMB density
- Armenian-French SMB owners in Paris/Alfortville — fashion, jewelry
- Pricing in USD/EUR, content in Armenian
- Channel: Armenian-American media (Asbarez, Hairenik), Armenian-Russian
  media, plus diaspora Facebook groups

### 6.3 Pricing (recommended, AMD)

| Tier | Price | Includes | Target |
| --- | --- | --- | --- |
| **Starter** | ֏15,000 / mo (~$37) | 5 renders, 720p, A1 watermark, 3 templates | Solo SMB testing |
| **Pro** | ֏45,000 / mo (~$110) | 25 renders, 1080p, no watermark, all templates, Persona | Active SMB |
| **Business** | ֏120,000 / mo (~$295) | 100 renders, 4K, A1-Reel Campaign, agency seat | Multi-location |
| **Agency** | ֏350,000 / mo (~$860) | Unlimited renders, 5 seats, white-label reports, marketplace share | SMM agencies |
| **Diaspora Pro** | $99 / mo | Same as Pro, billed USD, Armenian content | Diaspora SMBs |
| **Diaspora Business** | $249 / mo | Same as Business, USD | Diaspora multi-location |

Installments via Ameriabank "Installment" or Idram BNPL for Pro/Business tiers
(6-month 0% in partnership with the bank — they get a new SMB customer, A1-Reel
gets the sale).

### 6.4 Payments stack

- **Primary**: Stripe (Armenian entity, Adaptive Pricing in AMD)
- **Backup / local**: Idram direct-link, Ameriabank e-commerce gateway
  (ArCa), Cellnet
- **BNPL**: Ameriabank Installments (where available), Klarna for diaspora
  USD
- **Wallets**: Apple Pay, Google Pay via Stripe
- **Crypto**: Tether (USDT) via Stripe crypto onramp, for the diaspora
  tech-savvy

---

## 7. Tech Architecture (How it Plugs into A1)

```
┌──────────────────────────────────────────────────────────┐
│  A1-Reel Web (Next.js + TS)                              │
│  ├── /studio        (Cinema-equivalent editor)           │
│  ├── /templates     (50+ vertical presets)               │
│  ├── /campaign      (Marketing Studio-equivalent)        │
│  ├── /persona       (Soul/Photodump-equivalent)          │
│  └── /billing       (Stripe + Idram)                     │
└──────────────────────────┬───────────────────────────────┘
                           │ uses
┌──────────────────────────▼───────────────────────────────┐
│  @a1/ai  (A1-AI-Core — already exists)                    │
│  ├── createAi({...})                                     │
│  ├── listModels()                                        │
│  ├── resolveModelForRequest()  ← per-template routing    │
│  ├── settings store (per-tenant model policy)            │
│  └── openNotebook.search()  ← for Armenian RAG over law  │
└──────────────────────────┬───────────────────────────────┘
                           │ depends on
┌──────────────────────────▼───────────────────────────────┐
│  A1-Suite-Local sovereign stack                          │
│  ├── Docker Compose (PostgreSQL, Ollama, vector DB)       │
│  ├── Egress gating (default OFF)                         │
│  ├── Per-tenant data dir (0600)                          │
│  └── Optional: Firebird AI / Nvidia GPU inference         │
└──────────────────────────────────────────────────────────┘

External (opt-in per-render):
  • Sora 2 / Veo 3 / Kling 3.0 / Hailuo / Seedance (OpenRouter)
  • ElevenLabs (Armenian TTS via cloning license)
  • Stripe (billing) + Idram (fallback)
  • Telegram Bot API (notifications)
  • Instagram Graph API (publishing — read TOS carefully)
```

Key decisions:
- **Default egress OFF**, per the A1 family rule. The user explicitly
  toggles "Use frontier model" per render.
- **PostgreSQL** for everything (per your MAX-stack preference, not
  SQLite/JSON-file throwaway).
- **TypeScript end-to-end**, no JS drift (per your family rule).
- **A1-AI-Core is the only LLM-touching module** — A1-Reel itself is a
  consumer of `@a1/ai`, not a parallel implementation.

---

## 8. Risk Register

| Risk | Severity | Mitigation |
| --- | --- | --- |
| Armenian SMBs won't pay monthly, prefer one-off | High | Validate in Phase 0; pivot to "video pack" prepaid SKU |
| Frontier models block Armenian users / raise prices | High | Sovereign default + Firebird AI partnership for in-country inference |
| Armenian ad law tightens on AI content | Medium | Compliance baked in, watermark default, opt-in face-swap |
| Competing Armenian AI video startup launches first | Medium | Vertical depth + A1 family moat; speed matters (Phase 0 in 4 weeks) |
| Stripe refuses Armenian entity | Medium | Idram + Ameriabank direct as primary fallback |
| Diaspora SMBs can't find the product | Medium | Diaspora-pricing in USD, Armenian content, diaspora media |
| TTS quality for Armenian is poor | High | ElevenLabs voice cloning license; start with 2-3 trained Armenian voices (paid) |
| Founder bandwidth split across A1 family | High | Phase 0 is solo; only hire for Phase 1 once validated |

---

## 9. Decisions I Need From You

Before I write a single line of code, four calls to make:

1. **Codename** — A1-Reel is a placeholder. Better name? (Ա1-Ռել / HayReel /
   ArmReel / Oragar / something else?) I lean **HayReel** (ՀայՌել) — it's
   on-brand, trilingual-friendly, and is a single word a diaspora customer
   can spell.

2. **Phase 0 commitment** — do you want me to run the 4-week validation
   sprint next, or write the technical design doc (architecture, schemas,
   template taxonomy, sample template specs) first? I'd recommend the
   validation sprint, but you may want the design doc to align with the rest
   of the A1 family roadmap.

3. **Sovereignty vs frontier default** — should the default be "sovereign
   only" (maximalist, matches A1-Suite-Local promise) or "sovereign with
   one-click frontier" (Higgsfield-style, gives best results out of the
   box)? I'd recommend **sovereign by default, frontier one-click opt-in
   per render** — but you may have a different read on what Armenian SMBs
   will tolerate.

4. **Diaspora go-to-market** — yes, no, or phase 3? The diaspora lane is
   the single biggest revenue multiplier (3-5x willingness to pay) but
   it requires English/Russian-speaking support and USD billing. I'd say
   "yes, but Phase 3 only" — keep Phase 1-2 focused on the Armenia core.

---

## 10. What I'd Do Tomorrow (If You Green-Light)

This week, no code:

1. **Spin up Phase 0 landing page** at `a1-reel.am` (Armenian first) with
   the 3 sample vertical videos rendered manually using Higgsfield + DaVinci.
2. **Manually produce 5 paid videos** for 5 real Armenian SMBs at ֏15,000
   each, to validate pricing and use cases.
3. **Run 10 customer-dev calls** with owners of: 2 real estate agencies,
   2 restaurants, 2 wineries, 2 jewelers, 2 wedding venues.
4. **Pick the 5 vertical templates** to ship in MVP based on what
   customers actually asked for, not what I think is cool.
5. **Open a `A1-Reel` repo** in the same monorepo pattern as A1-AI-Core,
   A1-SMB-CRM-HY-MAX, etc., with a stub `package.json` referencing
   `@a1/ai`.

By end of Phase 0 (4 weeks) I'll come back with: 5 paying SMBs, 10 calls
of evidence, a nailed vertical list, and a go/no-go on Phase 1.

---

## 11. References

- higgsfield.ai — product surface, schemas, presets
- Reuters (2026-01-15) — Series A, valuation
- Google Cloud blog (Aug 2024) — founder's own lessons (infrastructure,
  talent, models)
- Stripe customer story (2026) — payment infrastructure details
- NextPlay / Ben Lang Substack (Jan 2026) — internal culture + working norms
- byyd.me 2026 — Armenia digital marketing trends
- media.am — Armenia SMB advertising behavior
- jam-news.net — Armenia AI strategy context
- A1-AI-Core README (existing) — integration boundary for `@a1/ai`
- A1-Suite-Local / MAX reimaginations — sovereign stack pattern

---

## 12. Phase 0 Status — HayReel Validation Sprint

**Started:** 2026-06-07
**Target end:** 2026-07-05 (4 weeks)
**Owner:** samstep74 (solo, ~15h/week)

### 12.1 Deliverables index

| # | Deliverable | Status | Location |
| --- | --- | --- | --- |
| D1 | Brand-locked plan doc | ✅ Done | this file + `A1-Localization-AM/higgsfield-localization-plan.md` |
| D2 | Trilingual landing page (Next.js 15 + TS + next-intl + Tailwind) | ✅ Built, typecheck OK, prod build OK | `~/dev/hayreel-landing/` |
| D3 | 3 sample vertical hero stills (9:16, 2K) | ✅ Done via matrix MCP | `~/dev/hayreel-landing/public/posters/{real-estate,restaurant,winery}.png` |
| D4 | 3 sample vertical videos (10s, 1080P) | ❌ Blocked — matrix MCP video quota exhausted. Manual fallback: use Higgsfield / Kling directly per the fulfillment SOP | — |
| D5 | Phase 0 outreach kit (templates, call script, intake form) | ✅ Done | `~/dev/hayreel-landing/docs/phase-0-outreach-kit.md` |
| D6 | Phase 0 manual fulfillment SOP (5 × ֏15,000) | ✅ Done | `~/dev/hayreel-landing/docs/phase-0-fulfillment-sop.md` |
| D7 | Vercel deploy config (one-command ship) | ✅ Done (`vercel.json` + `vercel --prod`) | `~/dev/hayreel-landing/vercel.json` |
| D8 | Landing page live at `hayreel.am` | ⏳ Pending user — needs domain registration + Vercel link | — |
| D9 | 5 paid videos delivered | ⏳ User-executed via the SOP | — |
| D10 | 20 customer-dev calls completed | ⏳ User-executed via the kit | — |
| D11 | `phase-0-decision.md` (Go / No-Go memo) | ⏳ User-written at end of week 4 | — |

### 12.2 How to run the sprint (the actual 4-week plan)

**Day 0 (today):**
1. `cd ~/dev/hayreel-landing && npm install` — already done; deps are clean.
2. `vercel link --yes && vercel --prod` — push the landing page live (Vercel CLI auth required; you do this once).
3. Register `hayreel.am` (or `a1-reel.am`) and point it at the Vercel deployment.

**Week 1 — Deploy + first outreach burst:**
- Day 1-2: Build the 30-row Google Sheet of target SMBs across 5 verticals.
- Day 2-3: Send 8 outreach DMs/day across IG + Telegram.
- Day 3-5: First 3 customer-dev calls. First paid video request.
- Day 5-7: Produce + deliver video #1.

**Week 2 — Fulfillment + more calls:**
- 2 calls/day (5 days = 10 calls).
- Deliver videos #2 and #3.
- Start tracking monthly-tier signals ("would you pay ֏25K/mo?").

**Week 3 — Fulfillment + signal collection:**
- Deliver videos #4 and #5.
- Continue calls (target 20 by end of week).
- Note top 3 verticals by customer pull.

**Week 4 — Synthesize + decide:**
- Write `phase-0-decision.md` (template in the outreach kit).
- Go / No-Go for Phase 1 (MVP build).

### 12.3 Build verification (so you can trust the code)

```
✅ TypeScript strict: npx tsc --noEmit → 0 errors
✅ Production build: npx next build → 3 locales generated statically
✅ Bundle size: 127 kB First Load JS for the main route
✅ Static SSG for /, /hy, /en, /ru (Phase 0 CDN-friendly)
✅ Vercel region: fra1 (Frankfurt — closest to Armenia, ~80 ms)
```

### 12.4 What's intentionally NOT in this build

- No CMS — content in `messages/*.json` is the single source of truth.
- No real backend — signup form logs to console; wire up Formspree / Resend / Ameriabank webhook in Phase 1.
- No analytics — drop in Plausible (`NEXT_PUBLIC_PLAUSIBLE_DOMAIN`) when ready.
- No A1-AI-Core integration — Phase 0 has no AI backend. The Next.js app is a static validation page.
- No auth, no DB, no API routes — all intentional for Phase 0.

### 12.5 Risks I'm tracking for you

1. **Manual video quality is the bottleneck.** If your 5 paid videos don't look "postable", the experiment fails regardless of the price. Mitigation: practice on 2 free videos first (e.g. your own businesses — Samrek, HayHashvapah) before doing paid work.
2. **Outreach fatigue.** 8 DMs/day for 2 weeks = 80 touches. If response rate is <5%, you need to switch channels (cold calls in person at Saryan St., Cascade, Vernissage).
3. **The ֏15,000 price may be wrong.** If 4 of 5 customers say "too expensive" → drop to ֏8,000. If 4 of 5 say "too cheap, do more" → raise to ֏25,000. Price is a Phase 0 variable, not a fixed point.
4. **Domain/hosting friction.** If you can't get `hayreel.am` registered in time, deploy to a Vercel subdomain (`hayreel-armenia.vercel.app`) for the duration of Phase 0 and migrate later. Don't let infra block validation.

### 12.6 What to come back to me with after Week 4

When `phase-0-decision.md` is written, share it with me. I'll then:
- Decide the MVP scope (which 5 verticals ship first)
- Design the data model + API surface for Phase 1
- Wire the signup form to a real backend
- Set up Stripe + Ameriabank/Idram in parallel
- Begin the A1-AI-Core integration spec

In short: Phase 0 is your 4 weeks of evidence; mine is the spec + scaffold waiting for your signal.
