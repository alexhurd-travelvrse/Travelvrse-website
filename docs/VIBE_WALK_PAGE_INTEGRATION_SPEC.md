# Vibe Walk · Stylized 3D Page Integration Technical Specification

**Status:** Implemented natively inside `travel-vrse` across South Bank (`SE1`) · Reference Blueprint for Future Rollouts
**Owner Repository:**
- **Canonical SEO, UI & Native 3D Engine (`travel-vrse`):** `C:\Users\Student\.gemini\antigravity\scratch\travel-vrse`
- **Standalone Gamified Vibe Challenges (`ted-lasso-vibe-challenge`):** Completely separate journey (`/play/*`) — untouched by `travelvrse.com` destination/hotel/attraction page embeds.

**Core Proposition:**
> Travelvrse keeps fast prerendered canonical SEO/GEO pages (`Home`, `Neighbourhood Hub`, `Stay`, `Place`) as the primary acquisition and conversion surface, while lazy-loading **Vibe Walk · Stylized 3D** on tap directly inside the same React app using `three` + `@sparkjsdev/spark` streamed from Cloudflare R2 and synced natively with **My Backpack**.

---

## 1. Product Principles & Non-Negotiable Guardrails

1. **Expectation Setting (`Vibe Walk · Stylized 3D`):**
   - Every launcher badge, modal header pill, and Explore HUD pill labels the experience `Vibe Walk · Stylized 3D` paired with the preview helper line: `Stylized 3D feel preview · Real 2D photos & pricing always visible above`.
   - `VibeWalkTermsModal` explicitly discloses that Gaussian Splats are AI-assisted stylized spatial reconstructions (not architectural floor plans, CAD measurements, or exact physical replicas) and includes a Partner `Claim & Upgrade Official Edition →` CTA linking to `/partner`.
2. **Strict Zero-Bedroom Policy (Social Spaces, Lobbies, Spas & Public Streets Only):**
   - Native 3D scenes never surface hotel bedrooms (`experience/1` / hotel suites are excluded from `SOUTH_BANK_EXPLORE_SCENES`).
   - Only verified social, wellness, and public street scenes (`sea-containers-lobby`, `sea-containers-agua-spa`, `tate-modern`, `leake-street`) are registered.
3. **Never Gate Member Rates or Booking CTAs:**
   - Verified 2D photography, live Nuitee Member Rates, date/guest selectors, and `Continue to Book` CTAs remain immediately visible and usable above the fold on Stay and Hub pages regardless of whether the visitor launches 3D.
4. **Pure Exploration Over Forced Quests:**
   - Opening **Vibe Walk · Stylized 3D** mounts a clean Explore HUD directly inside `StepInside3DModal.jsx`.
   - Zero joysticks, zero countdown timers, zero Vibe Coins / collectibles, zero Diurnal / Time-of-Day dials, zero auto-playing Spotify challenge audio, and zero cross-app `<iframe>` / `postMessage` coupling.
5. **Preserve Standalone Vibe Challenges:**
   - Full gamified `/play/ted-lasso`, `/play/25-hours`, and standalone `/play/sea-containers` challenges in `ted-lasso-vibe-challenge` remain a completely separate user journey.

---

## 2. Single-Repo Native Architecture & File Map (`travel-vrse`)

| File | Responsibility |
| :--- | :--- |
| [southBankScoutPins.js](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/data/southBankScoutPins.js) | Pure ESM (zero browser globals) registry (`SOUTH_BANK_EXPLORE_SCENES`) with Cloudflare R2 `.spz` URLs, verified `startPos` / `startRotDeg` camera origins, per-pin `cameraPos` / `focalPosition` / `color`, `TACTICAL_STAY_FAQS`, `TACTICAL_PLACE_FAQS`, and context helpers (`getExploreScenesForContext`, `getScout3DForStay`, `getScout3DForPlace`, `getScout3DForHub`). |
| [VibeWalk3DCanvas.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/VibeWalk3DCanvas.jsx) | The **only** module importing `three` and `@sparkjsdev/spark`, code-split by Vite via `React.lazy` so zero 3D JS executes on initial load. Handles Cache Storage (`travelvrse-vibe-walk-spz-v1`), abortable R2 `.spz` streaming with progress, `SparkRenderer` + `SplatMesh`, pointer drag-to-look, wheel FOV zoom, safe-core Scout Pin glides (`MAX_SAFE_STEP_M = 0.2m` around `startPos`), `Reset View`, and complete WebGL disposal on close/switch. |
| [StepInside3DModal.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/StepInside3DModal.jsx) | Self-contained full-screen overlay (`role="dialog"`, `zIndex: 100020`) with `hasHardwareWebGL()` detection, instant `<1s` 2D preview / Tier-C fallback layer, slim Explore HUD (venue badge, clickable `Vibe Walk · Stylized 3D` terms pill, context-aware scene switcher, `Reset View`, `My Backpack (n)`, `Back to Guide`), 3-pill Scout Teleport Dock, collapsible `2D Reality Photo` snapshot toggle, direct `TripBackpackContext` packing, and deep-link CTA. |
| [VibeWalkTermsModal.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/VibeWalkTermsModal.jsx) | Native disclosure modal (`zIndex: 100035`) detailing stylized Gaussian Splat scope, `2D Reality Photo` checks, zero-bedroom policy, Nuitee checkout terms, and `/partner` `Claim & Upgrade Official Edition →` CTA. |
| [StepInside3DCard.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/StepInside3DCard.jsx) | In-page module (`id="step-inside-3d"`) displaying instant 2D scene preview, scene switcher tabs, `Step Inside 3D` launcher button, and 3 outside-the-splat Scout Pin chips (`See in 3D →` + `+ Backpack` / `In My Backpack`). |
| [ConsumerHomeSections.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/ConsumerHomeSections.jsx) | Bright editorial `South Bank Vibe Walk · Stylized 3D` spotlight shell paired with `southbank-hero-sunlit.jpg` and 4 crisp white photo-top stop cards opening `StepInside3DModal` in-page. |
| [TripBackpackContext.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/context/TripBackpackContext.jsx) | Persistent trip basket (`localStorage` key `travelvrse_vibe_backpack_v1`), Web Audio synthesis (`uiSoundSynth.js`), haptic triggers, curved fly-to-backpack coordinates (`zIndex: 100050`), drawer (`zIndex: 100040`), and WhatsApp/Notes export formatter. |
| [vibeIntentTelemetry.js](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/services/vibeIntentTelemetry.js) | `trackStepInside3DEvent()` wrapper updating local intent log and sending funnel events via `@vercel/analytics`. |
| [prerender.mjs](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/scripts/prerender.mjs) & [buildDestinationJsonLd.js](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/data/buildDestinationJsonLd.js) | Mirrors all Scout Pins (`renderScoutFieldNotesHtml`) and Tactical FAQs into static prerendered HTML and Schema.org `PropertyValue` / `FAQPage` JSON-LD at build time. |

---

## 3. Page Integration Blueprint (4 Surface Types)

| Surface | Component | Scene Scope | Primary Entry Points |
| :--- | :--- | :--- | :--- |
| **1. Homepage** | [Hero.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/Hero.jsx) & [ConsumerHomeSections.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/ConsumerHomeSections.jsx) | Hero opens `leake-street` (`context="place"`). Spotlight 4-stop card deck opens `01` Nautical Lobby, `02` Agua Spa, `03` Tate Modern, `04` Leake Street (`context="hub"`). | Clicking Hero `Step Inside 3D Preview` or any `.vibe-stop-card` opens `StepInside3DModal` directly on `/` with zero navigation away to `/play/*`. |
| **2. Neighbourhood Hub** (`/destinations/london/:slug`) | [LondonNeighbourhoodPage.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/pages/LondonNeighbourhoodPage.jsx) | `getScout3DForHub(slug)` (`context="hub"`, 4 switchable scenes). | `#step-inside-3d` section below hotel compare table, plus confirmation card callback (`onOpen3DScene`) and `VibeChecklistCard` (`Open My Backpack`). |
| **3. Hotel / Stay Page** (`/destinations/london/:slug/stays/:stayId`) | [LondonStayPage.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/pages/LondonStayPage.jsx) | `getScout3DForStay(slug, stayId)` (`context="stay"`, Sea Containers Nautical Lobby + Agua Spa). | Hero secondary button `Step Inside 3D` triggers `#step-inside-3d` via `open3DTrigger`, placing Member Rates and `Continue to Book` cleanly above it. |
| **4. Attraction / Place Page** (`/destinations/london/:slug/places/:gemId`) | [LondonPlacePage.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/pages/LondonPlacePage.jsx) | `getScout3DForPlace(slug, gemId)` (`context="place"`, Tate Modern or Leake Street). | `#step-inside-3d` immediately below Place hero & `QuickAnswerFitStrip`. |

---

## 4. Cloudflare R2 `.spz` Delivery, Caching & Scene Data Schema

1. **Direct Cloudflare R2 Delivery (`Access-Control-Allow-Origin: *`, `Cache-Control: public, max-age=31536000, immutable`):**
   - `sea-containers-lobby`: `https://pub-f19beae111f64b1cbb56703962ddb18e.r2.dev/models/Nautical-themed%20Hotel%20Lobby%20(1).spz`
   - `tate-modern`: `https://pub-f19beae111f64b1cbb56703962ddb18e.r2.dev/models/Tate%20Modern%20Vintage%20Car%20Exhibit.spz`
   - `sea-containers-agua-spa`: `https://pub-f19beae111f64b1cbb56703962ddb18e.r2.dev/models/world.spz`
   - `leake-street`: `https://pub-f19beae111f64b1cbb56703962ddb18e.r2.dev/models/Vibrant%20Graffiti%20Art%20Tunnel.spz`
2. **Cache Storage + Abortable Fetch:**
   - `VibeWalk3DCanvas.jsx` checks `window.caches.open('travelvrse-vibe-walk-spz-v1')` before hitting R2; streams download progress via `ReadableStream.getReader()`; writes into Cache Storage only after full un-aborted completion; aborts cleanly on modal close or scene switch.
3. **Unified Pure-ESM Scene Schema (`southBankScoutPins.js`):**

```js
{
  id: 'sea-containers-agua-spa',
  expId: '4',
  partnerId: 'sea-containers',
  name: 'Agua Spa Sanctuary',
  tabLabel: 'Agua Spa',
  venueName: 'Sea Containers London',
  editionLabel: 'Vibe Walk · Stylized 3D',
  scoutHandle: '@AlexCulture',
  previewImage: '/media/southbank/teleport/sea-containers_experience_4_preview.jpg',
  splatUrl: 'https://pub-f19beae111f64b1cbb56703962ddb18e.r2.dev/models/world.spz',
  splatFileName: 'world.spz',
  startPos: [0.5267512682534629, 0.2910365332255327, -0.5019750648851548],
  startRotDeg: [-31.742346432194264, 0, 0],
  targetPage: '/destinations/london/south-bank/stays/sea-containers',
  ctaLabel: 'Check Dates & Member Rate',
  pins: [
    {
      id: 'calm-window',
      backpackId: 'pin:sea-containers-agua-spa:calm-window',
      category: 'Quiet Window',
      shortLabel: 'Weekday Mornings',
      title: 'Calmest Sanctuary Window',
      summary: 'Subterranean below the lobby buzz...',
      emoji: '🫧',
      cameraPos: [-1.0, 0.4, -2.6],
      spotType: 'authentic',
      color: '#00e5ff',
      focalPosition: '22% 45%'
    }
  ]
}
```

---

## 5. Direct React Sync & Z-Index Layering

- **Direct `TripBackpackContext` Integration:** No `postMessage` serialization required. Clicking `Add to My Backpack` inside `StepInside3DModal` directly invokes `backpackRef.current.packItem(..., extractCoordsFromEvent(e))` (playing Web Audio pop + chime, launching the GPU arc to `#travelvrse-backpack-btn`, and writing to `travelvrse_vibe_backpack_v1`) and updates `In My Backpack` state synchronously.
- **Z-Index Stack:**
  - `CookieConsentBanner`: `99990`
  - `StepInside3DModal` overlay: `100020`
  - `VibeWalkTermsModal` disclosure dialog: `100035`
  - `TripBackpack.css` backdrop/drawer (`.tv-backpack-backdrop`): `100040`
  - `FlyToBackpackOverlay` (`.tv-fly-overlay`): `100050`
- **Camera Drag Isolation:** All HUD overlays inside `StepInside3DModal` and `VibeWalkTermsModal` carry `className="no-camera-drag"` so pointer drags inside UI cards never rotate the underlying 3D camera.

---

## 6. Core Web Vitals & Three-Tier Fallback Spec

1. **Zero Initial CWV Budget Impact:**
   - Initial render of Homepage, Hub, Stay, and Place pages produces **0 `<canvas>` elements**, **0 `VibeWalk3DCanvas` / `three` / `@sparkjsdev/spark` chunk downloads**, and **0 `.spz` network requests**.
   - Three.js + SparkJS and R2 `.spz` downloads start strictly on user tap via `React.lazy(() => import('./VibeWalk3DCanvas'))`.
2. **Instant `<1s` Overlay Layer:**
   - `StepInside3DModal` immediately renders `activeScene.previewImage` under the Explore HUD (`opacity: canRender3D && isSplatLoaded ? 0 : 1`) so there is never a blank viewport.
3. **Hardware WebGL Detection (`hasHardwareWebGL()` in `StepInside3DModal.jsx`):**
   - Requests WebGL2/WebGL with `{ failIfMajorPerformanceCaveat: true }` and inspects `WEBGL_debug_renderer_info` (`UNMASKED_RENDERER_WEBGL`) for `/swiftshader|llvmpipe|software|microsoft basic render/i`.
   - When `hasWebGL === false` (or `webglcontextlost` / load failure occurs): skips/unmounts `VibeWalk3DCanvas` and serves the verified 2D street/social preview with full Scout Pin switching, `2D Reality Photo`, scene switching, and `Add to My Backpack`.
   - Closing the modal unmounts `VibeWalk3DCanvas`, aborts any in-flight R2 `.spz` stream, disposes `SplatMesh` / `SparkRenderer` / `WebGLRenderer`, invokes `WEBGL_lose_context`, and restores `document.body.style.overflow`.

---

## 7. SEO / GEO / AEO Static HTML & Schema Mirroring

Search crawlers and AI answer engines do not execute WebGL. `travel-vrse` guarantees full extractability in static HTML (`dist/**/index.html`):
1. **`renderScoutFieldNotesHtml()` in `scripts/prerender.mjs`:** Outputs `<section aria-label="Field-Checked Scout Notes & Step Inside 3D">` with every scene title (`Vibe Walk · Stylized 3D`) and every Scout Pin title, category, and full summary as semantic HTML.
2. **Structured Data in `src/data/buildDestinationJsonLd.js`:** Injects Scout Pins into `additionalProperty` (`@type: "PropertyValue"`, `name: "Scout Field Note — ..."`) on `Hotel` / `Place` / `TouristAttraction`, and pairs `TACTICAL_STAY_FAQS` + `TACTICAL_PLACE_FAQS` into `FAQPage` JSON-LD.
3. **Zero Cross-App Embed URL Leaks:** Canonical tags and `sitemap.xml` never reference `?embed=1&mode=explore` query URLs; `llms.txt` points `/destinations/london/south-bank#step-inside-3d` as the South Bank 3D anchor.

---

## 8. Telemetry Events & Operating KPIs

`trackStepInside3DEvent(eventName, payload)` records actions in `localStorage` (`travelvrse_vibe_intent_telemetry_v1`) and forwards to Vercel Analytics (respecting `isOwnerAnalyticsBlocked()`):

| Event Name | Fired From | Key Payload |
| :--- | :--- | :--- |
| `step_inside_open` | `Hero.jsx`, `ConsumerHomeSections.jsx`, `StepInside3DCard.jsx` | `hoodSlug`, `sceneId`, `context`, `pinId`, `source` |
| `vibe_walk_ready` | `StepInside3DModal.jsx` | `hoodSlug`, `sceneId`, `expId`, `mode` (`webgl_splat` \| `tier_c_2d`) |
| `scout_pin_click` | `StepInside3DModal.jsx` | `hoodSlug`, `sceneId`, `expId`, `pinId`, `pinTitle` |
| `backpack_pack` | `StepInside3DCard.jsx`, `StepInside3DModal.jsx` | `hoodSlug`, `source` (`page_chip` \| `3d_pin`), `sceneId`, `pinId`, `pinTitle` |
| `step_inside_close` | `StepInside3DModal.jsx` | `hoodSlug`, `sceneId`, `expId`, `method`, `targetPage` |
| `booking_cta_click` | `LondonStayPage.jsx` | `hoodSlug`, `stayId`, `rate` |

---

## 9. Checklist for Rolling Out a New Neighbourhood or Property

1. **Confirm Scene Safety:** Only lobbies, bars/rooftops, spas, gardens, and public streets — never hotel bedrooms.
2. **Author Pure-ESM Scene & Scout Pin Registry:** Add scene metadata (`splatUrl`, `startPos`, `startRotDeg`, verified high-res `previewImage`, 3 `pins`, and `TACTICAL_*_FAQS`) in `travel-vrse/src/data/*ScoutPins.js`.
3. **Wire Consumer Pages:** Pass `scout3D` from `getScout3DForHub` / `getScout3DForStay` / `getScout3DForPlace` into `<StepInside3DCard>` (or `<StepInside3DModal>` for Hero/Spotlight openers).
4. **Update SEO Manifest & Build:**
   ```bash
   node scripts/sync-seo-manifest.mjs && npm run build
   ```
5. **Run Full Verification Before Commit:**
   - Static SEO HTML verification (`run-seo-check.mjs`) across all generated static routes.
   - Desktop (`1440×900`) & Mobile (`390×844`) Playwright E2E suite verifying: `0` `<canvas>`, `0` `<iframe>`, `0` Three/Spark chunks, and `0` `.spz` fetches on initial load; native 3D Explore HUD with 3 Scout Pins, `2D Reality Photo`, direct `My Backpack` persistence, zero joystick/coins/timers/diurnal dial/auto audio, zero broken images, and zero horizontal overflow.
