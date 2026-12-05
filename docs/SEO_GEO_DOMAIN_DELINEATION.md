# SEO & GEO Domain Delineation: `travelvrse.com` vs. `atmosvibe.io`

**Purpose:** Prevent search and AI cannibalisation between **Travelvrse** and **Atmosvibe**, while maximising mutual entity authority across Google Search, Bing, Google AI Overviews, Gemini, ChatGPT Search, Perplexity and Claude.

---

## 1. Clear Entity & Keyword Ownership

| Dimension | `https://www.travelvrse.com` (Consumer & White-Label Product) | `https://atmosvibe.io` (Sensory Intelligence & Verification Layer) |
| :--- | :--- | :--- |
| **Core Role** | The Vibe-First Travel Guide & White-Label Mobile Platform | Canonical Vibe Signatures, Methodology & Hospitality/DMO Intelligence |
| **Primary Audience** | Travellers planning trips + Hotels/Cruise/Tour/DMO product buyers | Hospitality analysts, AI search crawlers, researchers, DMOs & enterprise data partners |
| **Owned Schema.org Types** | `Organization` (`#organization`), `WebSite`, `TouristDestination`, `Hotel`, `ItemList`, `FAQPage`, `WebApplication` (Vibe Match / Vibe Walk), `SoftwareApplication` (`/partner`), `Person` (Verified Scouts) | `Organization` (`https://atmosvibe.io/#organization`), `Dataset` (`https://atmosvibe.io/#dataset` & `/signatures/...`), `DefinedTermSet` (Vibe Taxonomy), `TechArticle` (`/methodology`), `Report` (Vibe Insights & Benchmarks) |
| **Target Search & LLM Queries** | *"What's vibing in Richmond / South Bank / Soho"*, *"Sea Containers vs Bankside Hotel"*, *"London neighbourhood finder"*, *"white-label mobile hotel conversion tool"*, *"DMO visitor dispersion platform"* | *"Atmosvibe Verified Vibe Signature"*, *"neighbourhood sensory index methodology"*, *"local-to-tourist ratio hospitality benchmark"*, *"hotel atmosphere scoring framework"* |
| **Canonical URL Rule** | Never claim `@type: "Dataset"` ownership for Atmosvibe URLs; always reference Atmosvibe via `citation` or `isBasedOn` URL. Never put `https://atmosvibe.io` inside Travelvrse's `sameAs` array. | Never duplicate Travelvrse's consumer booking pages or hotel rate tables; always link out to `travelvrse.com/destinations/...` as the live consumer showcase and `travelvrse.com/partner` as the white-label licensing platform. |

---

## 2. Canonical Cross-Domain `@id` Contract

- **Travelvrse Organization `@id`:** `https://www.travelvrse.com/#organization`
- **Atmosvibe Organization `@id`:** `https://atmosvibe.io/#organization`
- **Atmosvibe Global Dataset `@id`:** `https://atmosvibe.io/#dataset` *(declared and owned on `atmosvibe.io`)*
- **Neighbourhood Signature URL Pattern on Atmosvibe:** `https://atmosvibe.io/signatures/london/{slug}`
- **Neighbourhood Guide URL Pattern on Travelvrse:** `https://www.travelvrse.com/destinations/london/{slug}`

### Linking Rules (Mutual Corroboration Without Merging Identities)
1. **Do NOT use `sameAs` between `travelvrse.com` and `atmosvibe.io`.** (`sameAs` tells Google/LLMs they are the same brand, collapsing two distinct domain authorities into one.)
2. **From `travelvrse.com` → `atmosvibe.io`:** Use `citation` and `isBasedOn` pointing to `https://atmosvibe.io/signatures/london/{slug}` and `https://atmosvibe.io/methodology`, plus visible *"Powered by Atmosvibe"* links.
3. **From `atmosvibe.io` → `travelvrse.com`:** Use `subjectOf` / `mainEntityOfPage` / visible case-study links pointing to `https://www.travelvrse.com/destinations/london/{slug}` and `https://www.travelvrse.com/partner`.

---

## 3. Verification Levels (Shared Across Both Domains)

- **Level 1 — Online & Editorial Signal Verified:** Aggregated public reviews, local publications, cultural calendars and social/LLM trend signals.
- **Level 2 — Creator / Local Scout Field Verified:** Named local scout, audit date, measured walking distances and first-hand neighbourhood notes.
- **Level 3 — User Intent Verified:** Backed by live Vibe Match, Vibe Walk and confirmation board Like/Swap telemetry.
