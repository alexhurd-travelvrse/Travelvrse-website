# SEO & GEO Domain Delineation: `travelvrse.com` vs. `atmosvibe.io`

**Core Strategic Principle:**
- **Travelvrse (`https://www.travelvrse.com`) owns travel decisions** — where to stay, neighbourhood discovery, hotel comparisons, interactive Vibe Match & Vibe Walk journeys, bookings and white-label partner products.
- **Atmosvibe (`https://atmosvibe.io`) owns the evidence & intelligence** — how places actually feel, canonical sensory datasets, verification methodology, dispersion benchmarks and independent research (usable independently by third-party platforms beyond Travelvrse).

---

## 1. Content & Search Intent Division (Zero Cannibalisation)

| Dimension | `travelvrse.com` (Consumer & White-Label Product) | `atmosvibe.io` (Evidence & Intelligence Layer) |
| :--- | :--- | :--- |
| **Primary Purpose** | Help me choose where to go and book | Explain what the destination actually feels like |
| **Search Intent** | Discovery, comparison, interactive matching & booking | Research, sensory evidence & verification |
| **Main Subject** | Neighbourhood experience & stays | Canonical sensory signature |
| **Content Focus** | Hotels, local gems, attractions, tours, itineraries, white-label partner tools | Sound, light, atmosphere, walkability, crowd/diurnal patterns & methodology |
| **Owned Schema.org Types** | `Organization`, `WebSite`, `WebPage`, `TouristDestination`, `Hotel`, `ItemList`, `FAQPage`, `WebApplication` (Vibe Match / Vibe Walk), `SoftwareApplication` (`/partner`), `Person` (Verified Scouts) | `Organization`, `Dataset` (`https://atmosvibe.io/signatures/london/{slug}`), `DefinedTermSet` (taxonomy & verification terms), `TechArticle` (`/methodology`), `Report` (benchmarks) |
| **Hard Boundary** | Never redefine or publish Atmosvibe's full `@type: "Dataset"` block; reference it cleanly via `WebPage.isBasedOn`. | Never become a second consumer travel guide listing hotel rates or booking buttons. |

---

## 2. Schema.org Provenance Contract (Spec-Compliant)

1. **Keep `Organization` identities separate — never use `sameAs` between `travelvrse.com` and `atmosvibe.io`**, and avoid generic `subjectOf` or artificial `parentOrganization` links.
2. **Put `isBasedOn` on `WebPage` (a `CreativeWork`), NOT on `TouristDestination` or `Hotel`:**
   - On every Travelvrse neighbourhood page (`https://www.travelvrse.com/destinations/london/{slug}`):
     ```json
     {
       "@type": "WebPage",
       "@id": "https://www.travelvrse.com/destinations/london/{slug}#webpage",
       "url": "https://www.travelvrse.com/destinations/london/{slug}",
       "about": { "@id": "https://www.travelvrse.com/destinations/london/{slug}#destination" },
       "publisher": { "@id": "https://www.travelvrse.com/#organization" },
       "isBasedOn": { "@id": "https://atmosvibe.io/signatures/london/{slug}" }
     }
     ```
   - On `atmosvibe.io/signatures/london/{slug}`, Atmosvibe defines the canonical `@type: "Dataset"` with full provenance metadata (`creator`, `publisher`, `maintainer`, `datePublished`, `dateModified`, `version`, `measurementTechnique`, `variableMeasured`, `spatialCoverage`, `temporalCoverage`, `license`).
3. **Use `citation`** when a page merely acknowledges Atmosvibe rather than deriving its content from a specific dataset.

---

## 3. Monthly GSC Measurement Framework

| Measurement | Target Outcome |
| :--- | :--- |
| Consumer destination & hotel comparison queries | `travelvrse.com` wins |
| Sensory methodology, verification & exact signature queries | `atmosvibe.io` wins |
| Third-party citations of Atmosvibe methodology | Increasing |
| Duplicate query impressions between domains | Declining (healthy overlap allowed where Atmosvibe gives evidence and Travelvrse enables action) |
| Organic traffic converting to bookings or `/partner` enquiries | Increasing |

*(Note: L1 / L2 / L3 Verification Badges & `DefinedTermSet` markup are intentionally held for a dedicated future release once exact verification criteria are finalised.)*
