# Vibe Walk · Stylized 3D Page Integration Technical Specification

**Status:** Implemented across South Bank (`SE1`) · Reference Blueprint for Future Rollouts
**Owner Repositories:**
- **Parent Canonical App & SEO Layer (`travel-vrse`):** `C:\Users\Student\.gemini\antigravity\scratch\travel-vrse`
- **3D WebGL / Gaussian Splat Engine (`ted-lasso-vibe-challenge`):** `C:\Users\Student\.gemini\antigravity\scratch\ted-lasso-vibe-challenge`

**Core Proposition:**
> Travelvrse keeps fast prerendered canonical SEO/GEO pages (`Home`, `Neighbourhood Hub`, `Stay`, `Place`) as the primary acquisition and conversion surface, while embedding **Vibe Walk · Stylized 3D** on tap as a zero-friction, social-space and street-level proof layer synced with **My Backpack**.

---

## 1. Product Principles & Non-Negotiable Guardrails

1. **Expectation Setting (`Vibe Walk · Stylized 3D`):**
   - Every launcher badge, modal header pill, and embed HUD pill labels the experience `Vibe Walk · Stylized 3D` paired with the preview helper line: `Stylized 3D feel preview · Real 2D photos & pricing always visible above`.
   - `AtmosphericTermsModal` explicitly discloses that Gaussian Splats are AI-assisted artistic spatial reconstructions (not architectural CAD replicas or room guarantees) and includes a Partner `Claim & Upgrade Official Edition →` CTA linking to `https://www.travelvrse.com/partner`.
2. **Strict Zero-Bedroom Policy (Social Spaces, Lobbies, Spas & Public Streets Only):**
   - 3D embeds never surface hotel bedrooms (`experience/1` is excluded from all scene registries).
   - **Hard Code Guard:** `ExperiencePage.jsx` redirects `/play/sea-containers/experience/1?embed=1&mode=explore` directly to `/play/sea-containers/experience/2` (`Nautical Lobby`), and renders `showCanvas(null, canvasOptions)` for room `1`.
   - Only use verified social, public, and street scenes (e.g., `sea-containers-lobby`, `sea-containers-agua-spa`, `tate-modern`, `leake-street`).
3. **Never Gate Member Rates or Booking CTAs:**
   - Verified 2D photography, live Nuitee Member Rates, date/guest selectors, and `Continue to Book` CTAs remain immediately visible and usable above the fold on Stay and Hub pages regardless of whether the visitor launches 3D.
4. **Free Exploration Over Forced Quests:**
   - Embedded consumer explore mode (`?embed=1&mode=explore`) mounts `EmbedExploreHUD` instead of challenge gamification UI.
   - Zero joysticks, zero countdown timers, zero Vibe Coins / mission counters, and zero sequential `.spz` background preloading. Visitors explore freely and optionally tap 3 **Scout Pins**.
5. **Preserve Standalone Vibe Challenges:**
   - Full gamified `/play/ted-lasso`, `/play/25-hours`, and standalone `/play/sea-containers` experiences remain untouched when opened without `?embed=1&mode=explore`.

---

## 2. Two-Repo Architecture & File Map

### A. Parent App (`travel-vrse`)
| File | Responsibility |
| :--- | :--- |
| [southBankScoutPins.js](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/data/southBankScoutPins.js) | Pure ESM (zero browser globals) registry (`SOUTH_BANK_EXPLORE_SCENES`), `TACTICAL_STAY_FAQS`, `TACTICAL_PLACE_FAQS`, and context helpers (`getScout3DForStay`, `getScout3DForPlace`, `getScout3DForHub`). |
| [StepInside3DCard.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/StepInside3DCard.jsx) | In-page module (`id="step-inside-3d"`) displaying instant 2D scene preview, scene switcher tabs, `Step Inside 3D` launcher button, and 3 outside-the-splat Scout Pin chips (`See in 3D →` + `+ Backpack` / `In My Backpack`). |
| [StepInside3DModal.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/StepInside3DModal.jsx) | Full-screen viewport overlay (`role="dialog"`, `zIndex: 100020`), instant `<1s` 2D preview layer, on-tap dynamic `<iframe>` mount, `Escape` & fallback `Back to Guide` close controls, and `postMessage` bridge to `TripBackpackContext` + `trackStepInside3DEvent`. |
| [TripBackpackContext.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/context/TripBackpackContext.jsx) | Persistent trip basket (`localStorage` key `travelvrse_vibe_backpack_v1`), Web Audio synthesis (`uiSoundSynth.js`), haptic triggers, curved fly-to-backpack coordinates, and WhatsApp/Notes export formatter. |
| [TripBackpackDrawer.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/TripBackpackDrawer.jsx) | Slide-over drawer (`My Backpack`, `zIndex: 100040`) grouping Stays, 3D Scout Tips, and Local Gems & Day Moves with mute toggle (`travelvrse_sound_muted_v1`) and one-tap clipboard export. |
| [FlyToBackpackOverlay.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/FlyToBackpackOverlay.jsx) | Fixed GPU-composited arc animation layer (`zIndex: 100050`, `.tv-fly-overlay`) flying saved tokens toward `#travelvrse-backpack-btn`. |
| [vibeIntentTelemetry.js](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/services/vibeIntentTelemetry.js) | `trackStepInside3DEvent()` wrapper updating local intent log and sending funnel events via `@vercel/analytics`. |
| [prerender.mjs](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/scripts/prerender.mjs) & [buildDestinationJsonLd.js](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/data/buildDestinationJsonLd.js) | Mirrors all Scout Pins (`renderScoutFieldNotesHtml`) and Tactical FAQs into static prerendered HTML and Schema.org `PropertyValue` / `FAQPage` JSON-LD at build time. |

### B. Child 3D Engine (`ted-lasso-vibe-challenge`)
| File | Responsibility |
| :--- | :--- |
| [ExperiencePage.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/ted-lasso-vibe-challenge/src/pages/ExperiencePage.jsx) | Parses `?embed=1&mode=explore&context=...&pin=...`, enforces `/experience/1` -> `/experience/2` redirect guard, disables sequential splat preloading, checks `hasHardwareWebGL()`, and mounts `EmbedExploreHUD`. |
| [EmbedExploreHUD.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/ted-lasso-vibe-challenge/src/components/EmbedExploreHUD.jsx) | Slim embedded HUD: top venue/scene bar, `Vibe Walk · Stylized 3D` disclosure pill, optional scene switcher tabs, `Back to Guide` button, 2D fallback background layer (`opacity` fades on splat ready), selected Scout Pin sheet (with `2D Reality Photo` toggle, `Add to My Backpack`, and deep-link CTA), and 3-pill bottom teleport dock. |
| [southBankExplorePins.js](file:///C:/Users/Student/.gemini/antigravity/scratch/ted-lasso-vibe-challenge/src/data/southBankExplorePins.js) | Child mirror of `SOUTH_BANK_EXPLORE_SCENES` keyed by `expId` (`'2'`, `'3'`, `'4'`, `'5'`), adding 3D camera waypoints (`cameraPos`, `lookAt`, `fov: 60`), `spotType`, and UI accent colors. |
| [AtmosphericTermsModal.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/ted-lasso-vibe-challenge/src/components/AtmosphericTermsModal.jsx) | Spatial 3D artistic disclosure + diurnal estimate disclaimer + Member Rate booking terms (`pointerEvents: 'auto'`, `.no-camera-drag`). |
| [realitySnapshotResolver.js](file:///C:/Users/Student/.gemini/antigravity/scratch/ted-lasso-vibe-challenge/src/utils/realitySnapshotResolver.js) | Resolves verified 2D scene photos (`resolveRealitySnapshot`) with focal framing for the in-HUD `2D Reality Photo` toggle. |

---

## 3. Page Integration Blueprint (4 Surface Types)

| Surface | Component | Scene Scope | Primary Entry Points |
| :--- | :--- | :--- | :--- |
| **1. Homepage** | [Hero.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/Hero.jsx) & [ConsumerHomeSections.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/components/ConsumerHomeSections.jsx) | Hero opens `leake-street` (`context="place"`). Spotlight 4-stop card deck opens stops `01` Nautical Lobby, `02` Agua Spa, `03` Tate Modern, `04` Leake Street (`context="hub"`). | Clicking Hero `Step Inside 3D Preview` or any `.vibe-stop-card` opens `StepInside3DModal` **in-page on `/`** without navigating away to `/play/*`. |
| **2. Neighbourhood Hub** (`/destinations/london/:slug`) | [LondonNeighbourhoodPage.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/pages/LondonNeighbourhoodPage.jsx) | `getScout3DForHub(slug)` (`context="hub"`, 4 switchable scenes). | `#step-inside-3d` section below hotel compare table, plus confirmation card callback (`onOpen3DScene`) and `VibeChecklistCard` (`Open My Backpack`). |
| **3. Hotel / Stay Page** (`/destinations/london/:slug/stays/:stayId`) | [LondonStayPage.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/pages/LondonStayPage.jsx) | `getScout3DForStay(slug, stayId)` (`context="stay"`, Sea Containers Nautical Lobby + Agua Spa). | Hero secondary button `Step Inside 3D` triggers `#step-inside-3d` via `open3DTrigger`, placing Member Rates and `Continue to Book` cleanly above it. |
| **4. Attraction / Place Page** (`/destinations/london/:slug/places/:gemId`) | [LondonPlacePage.jsx](file:///C:/Users/Student/.gemini/antigravity/scratch/travel-vrse/src/pages/LondonPlacePage.jsx) | `getScout3DForPlace(slug, gemId)` (`context="place"`, Tate Modern or Leake Street). | `#step-inside-3d` immediately below Place hero & `QuickAnswerFitStrip`. |

---

## 4. URL Routing, Embed Query Params & Reverse Proxy

1. **Iframe Embed URL Pattern (constructed in `StepInside3DModal.jsx`):**
   ```text
   ${origin}${scene.embedPath}${sep}context=${encodeURIComponent(context)}${pin ? `&pin=${encodeURIComponent(pin)}` : ''}
   ```
   Example:
   `/play/sea-containers/experience/2?embed=1&mode=explore&context=stay&pin=floor-noise`
2. **Same-Origin Production Proxy vs. Local Dev Override:**
   - **Production (`travel-vrse/vercel.json`):** Rewrites `/play/:path*`, `/assets/:path*`, `/models/:path*`, `/audio/:path*`, `/textures/:path*`, `/images/:path*`, and `/config/:path*` to `https://ted-lasso-vibe-challenge.vercel.app/...`.
   - **Local Multi-Server QA:** Set `VITE_3D_EMBED_ORIGIN=http://127.0.0.1:5189` in `travel-vrse` when pointing `StepInside3DModal` at a local Vite preview server of `ted-lasso-vibe-challenge`.
3. **Scene Switching Inside the Modal:**
   - `EmbedExploreHUD` calls `onSwitchScene(nextExpId)`, stripping `pin` from query params and navigating inside the iframe (`routerNavigate(/play/sea-containers/experience/${nextExpId}?...)`) while preserving `embed=1&mode=explore&context=...`.

---

## 5. Dual-Repo Scout Pin Data Schema

Both `southBankScoutPins.js` (parent) and `southBankExplorePins.js` (child) must keep scene `expId`, pin `id`, and `backpackId` **1:1 synchronized**:

```js
{
  id: 'sea-containers-lobby',           // Parent scene slug
  expId: '2',                           // Child route /experience/2
  partnerId: 'sea-containers',
  name: 'Nautical Lobby',
  tabLabel: 'Nautical Lobby',
  venueName: 'Sea Containers London',
  editionLabel: 'Vibe Walk · Stylized 3D',
  scoutHandle: '@AlexCulture',
  previewImage: '/media/southbank/teleport/sea-containers_experience_2_preview.jpg', // Child: previewUrl -> /models/...
  embedPath: '/play/sea-containers/experience/2?embed=1&mode=explore',
  targetPage: '/destinations/london/south-bank/stays/sea-containers',
  ctaLabel: 'Check Dates & Member Rate',
  pins: [
    {
      id: 'floor-noise',
      backpackId: 'pin:sea-containers-lobby:floor-noise', // Shared key for parent <-> iframe sync
      category: 'Floor & Noise',
      shortLabel: 'Floors 7–10 Rule',
      title: 'Floors 7–10 Noise Rule',
      summary: 'Actionable micro-decision advice unavailable from photos alone...',
      emoji: '🛏️',
      // Child-only 3D teleport & styling metadata:
      cameraPos: [-1.5, 1.4, -3.0],
      spotType: 'authentic',            // 'authentic' | 'content' | 'sanctuary' | 'insider' | 'sniper'
      color: '#00e5ff'
    }
  ]
}
```

- **Outside-the-Splat Parity:** Every pin renders on the canonical page inside `#step-inside-3d` as a standalone `<article>` with `See in 3D →` (opens modal deep-linked to `&pin=${pin.id}`) and `+ Backpack` (packs without opening WebGL).
- **Tactical FAQs:** Paired `TACTICAL_STAY_FAQS` and `TACTICAL_PLACE_FAQS` mirror concrete questions answered by Scout Pins into visible page FAQ sections and `FAQPage` schema.

---

## 6. `postMessage` Bridge Contract & `My Backpack` Sync

`StepInside3DModal.jsx` and `EmbedExploreHUD.jsx` communicate via `window.postMessage` using the `travelvrse:3d:` prefix:

| Direction | `data.type` | Payload Fields | Behavior |
| :--- | :--- | :--- | :--- |
| Child → Parent | `travelvrse:3d:ready` | `expId`, `partnerId`, `hasWebGL` | Parent hides 2D loading veil (`setIsReady(true)`), logs `vibe_walk_ready`, and replies with `packed-sync`. |
| Parent → Child | `travelvrse:3d:packed-sync` | `packedIds` (`string[]` of Backpack `id`s) | Sent on `ready` and whenever `backpack.items` changes so HUD pills reflect `In My Backpack`. |
| Child → Parent | `travelvrse:3d:pin-click` | `expId`, `pinId`, `pinTitle` | Fires `scout_pin_click` telemetry; HUD dispatches `teleport-camera` custom event (`fov: 60`) if WebGL is active. |
| Child → Parent | `travelvrse:3d:pack-pin` | `expId`, `sceneName`, `venueName`, `targetPage`, `pin` | Calls `backpackRef.current.packItem(...)` (plays UI pop + chime, triggers haptic + arc pulse, persists in `localStorage`) and logs `backpack_pack`. |
| Child → Parent | `travelvrse:3d:close` | `expId`, `targetPage` (`string \| null`) | Logs `step_inside_close`, closes modal (`onCloseRef`), and if `targetPage !== location.pathname`, navigates cleanly inside SPA. |

**Critical Implementation Rules:**
- **Ref-Stabilized Effect Dependencies:** `StepInside3DModal.jsx` stores `onClose` and `backpack` in `useRef` (`onCloseRef`, `backpackRef`) rather than including inline callbacks or `backpack` objects in modal-open `useEffect` deps; otherwise packing a pin inside the iframe re-runs `setIsReady(false)` and flashes the loading curtain over the active canvas.
- **Z-Index Layering:**
  - `CookieConsentBanner`: `99990`
  - `StepInside3DModal` overlay: `100020`
  - `TripBackpack.css` backdrop/drawer (`.tv-backpack-backdrop`): `100040`
  - `FlyToBackpackOverlay` (`.tv-fly-overlay`): `100050`
- **Camera Drag Isolation:** Interactive UI chrome inside `EmbedExploreHUD.jsx` and `AtmosphericTermsModal.jsx` must set `pointerEvents: 'auto'` and `className="no-camera-drag"` because `.experience-container` uses `pointerEvents: 'none'`.

---

## 7. Core Web Vitals & Three-Tier Fallback Spec

1. **Zero Initial CWV Budget Impact:**
   - Initial render of Homepage, Hub, Stay, and Place pages produces **0 `<canvas>` elements**, **0 SparkJS/Three.js execution**, and **0 `.spz` network requests**.
   - The `<iframe>` and 3D assets only mount after an explicit click (`open3D` / `setHero3DModalOpen` / `setHome3DModal`).
2. **Instant `<1s` Overlay Layer:**
   - `StepInside3DModal` immediately paints `scene.previewImage` (`<img />`) and available `Back to Guide` / `My Backpack` controls while the child iframe mounts.
   - `EmbedExploreHUD` likewise renders `scene.previewUrl` underneath the HUD with `opacity: isSplatLoaded && hasWebGL ? 0 : 1` so there is never a blank frame.
3. **Hardware WebGL Detection (`hasHardwareWebGL()` in `EmbedExploreHUD.jsx`):**
   - Requests WebGL2/WebGL with `{ failIfMajorPerformanceCaveat: true }` and inspects `WEBGL_debug_renderer_info` (`UNMASKED_RENDERER_WEBGL`) for `/swiftshader|llvmpipe|software|microsoft basic render/i`.
   - When `hasWebGL === false`: `ExperiencePage.jsx` passes `showCanvas(null, canvasOptions)` (avoiding software CPU stalls on headless or low-end GPUs) and `EmbedExploreHUD` falls back cleanly to a verified 2D street/social preview where all 3 Scout Pins, `2D Reality Photo` snapshots, `Add to My Backpack`, and scene-switching remain 100% functional.
   - When closing the modal (`onClose`), unmounting `<iframe>` releases all iframe WebGL/Three/Spark contexts cleanly and `StepInside3DModal` restores `document.body.style.overflow`.

---

## 8. SEO / GEO / AEO Static HTML & Schema Mirroring

Search crawlers and AI answer engines do not interact with WebGL. `travel-vrse` guarantees full extractability in static HTML (`dist/**/index.html`):
1. **`renderScoutFieldNotesHtml()` in `scripts/prerender.mjs`:**
   - Reads `getScout3DForHub`, `getScout3DForStay`, and `getScout3DForPlace` at build time and outputs `<section aria-label="Field-Checked Scout Notes & Step Inside 3D">` containing every scene title (`Vibe Walk · Stylized 3D`) and every Scout Pin title, category, and full summary as semantic `<ul><li>` HTML.
2. **Structured Data in `src/data/buildDestinationJsonLd.js`:**
   - Injects each Scout Pin into `additionalProperty` (`@type: "PropertyValue"`, `name: "Scout Field Note — ..."`) on the `Hotel` or `Place`/`TouristAttraction` node.
   - Injects `TACTICAL_STAY_FAQS` and `TACTICAL_PLACE_FAQS` into `buildStayFaqsList()` and `buildPlaceFaqsList()`, guaranteeing 1:1 parity between visible DOM FAQ sections and `FAQPage` JSON-LD.
   - Preserves strict domain delineation: zero `@type: "Dataset"` on `travelvrse.com`, zero cross-brand `sameAs`, and clean `WebPage.isBasedOn` -> `https://atmosvibe.io/signatures/london/:slug`.
3. **Crawler Isolation of Embed Params:**
   - Canonical `<link rel="canonical">` and `sitemap.xml` reference only the 87/91 clean consumer routes (plus `llms.txt` pointing 3D Vibe Walk to `/destinations/london/south-bank#step-inside-3d`). Never emit `?embed=1&mode=explore` links as crawlable `<a href>` tags.

---

## 9. Telemetry Events & Operating KPIs

`trackStepInside3DEvent(eventName, payload)` records actions in `localStorage` (`travelvrse_vibe_intent_telemetry_v1`) and forwards to Vercel Analytics (respecting `isOwnerAnalyticsBlocked()`):

| Event Name | Fired From | Key Payload |
| :--- | :--- | :--- |
| `step_inside_open` | `Hero.jsx`, `ConsumerHomeSections.jsx`, `StepInside3DCard.jsx` | `hoodSlug`, `sceneId`, `context`, `pinId`, `source` (`hero_cta`, `card_cta`, `scout_chip`, `home_hero_phone`, `home_stop_card`) |
| `vibe_walk_ready` | `StepInside3DModal.jsx` (on `travelvrse:3d:ready`) | `hoodSlug`, `sceneId`, `expId` |
| `scout_pin_click` | `StepInside3DModal.jsx` (on `travelvrse:3d:pin-click`) | `hoodSlug`, `sceneId`, `expId`, `pinId`, `pinTitle` |
| `backpack_pack` | `StepInside3DCard.jsx`, `StepInside3DModal.jsx` | `hoodSlug`, `source` (`page_chip` \| `3d_pin`), `pinId`, `pinTitle` |
| `step_inside_close` | `StepInside3DModal.jsx` (`escape`, `fallback_close`, or `travelvrse:3d:close`) | `hoodSlug`, `sceneId`, `expId`, `method`, `targetPage` |
| `booking_cta_click` | `LondonStayPage.jsx` | `hoodSlug`, `stayId`, `rate` |

**Core Product KPIs:**
- **0 ms CWV regression** on initial page load (LCP `<= 2.5s`, INP `<= 200ms`, CLS `<= 0.1`).
- **3D CTA Tap-Through Rate** (target `15–25%`).
- **Successful 3D / Tier-C Load Rate** (target `>= 90%`).
- **Meaningful 3D Engagement Rate** (`scout_pin_click` / `backpack_pack`, target `>= 60%`).
- **Return-to-Decision Rate** (`booking_cta_click` or Hub/Stay navigation after closing 3D).

---

## 10. Checklist for Rolling Out a New Neighbourhood or Property

When expanding Vibe Walk to another London neighbourhood (e.g., Richmond, Soho, Shoreditch) or city (York, Phoenix, Miami):
1. **Confirm Scene Safety:** Verify every embedded `expId` is a lobby, rooftop/bar, spa courtyard, or public street — never a hotel bedroom (`expId === '1'` if bedroom). Add a redirect guard if needed in `ted-lasso-vibe-challenge/src/pages/ExperiencePage.jsx`.
2. **Author 1:1 Pin Registries:** Add pure-ESM scene & Scout Pin entries (plus `TACTICAL_*_FAQS`) in `travel-vrse/src/data/*ScoutPins.js` and matching camera coords in `ted-lasso-vibe-challenge/src/data/*ExplorePins.js`.
3. **Wire Parent Page(s):** Pass `scout3D` from `getScout3DForHub` / `getScout3DForStay` / `getScout3DForPlace` into `<StepInside3DCard>` (and `<StepInside3DModal>` for any custom Hero/Spotlight launcher).
4. **Update SEO Manifest & Prerender:** Add gallery/FAQ/scout linkages if new routes are introduced, then run:
   ```bash
   # In ted-lasso-vibe-challenge:
   npm run build

   # In travel-vrse:
   node scripts/sync-seo-manifest.mjs
   npm run build
   ```
5. **Run Full Verification Before Commit/Deploy:**
   - Raw-HTTP SEO/GEO/AEO verification (`scripts/verify-seo-html.mjs` across all static HTML routes).
   - Desktop (`1440×900`) & Mobile (`390×844`) Playwright E2E suite verifying: `0` `<canvas>` and `0` `.spz` fetches on initial load, `hasHardwareWebGL()` fallback, no joystick/coins/timers in Explore HUD, `My Backpack` pack/persistence/mute/export, zero broken images, and zero horizontal overflow.
