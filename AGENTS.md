# Travelvrse Photo & Media Quality Standard

**Strict Policy — 100% Real Photography Only:**
- **Zero AI photo generation** and **zero AI relighting / sky replacement**.
- Only standard web resize / aspect center-crop is permitted on downloaded or supplied images.
- Approved real-photo sources: Owned/Scout photography, Wikimedia Commons (`CC0` / `PDM` / `CC BY` / `CC BY-SA` with attribution logged), Openverse commercial-licensed photography (Flickr/Wikimedia), Unsplash/Pexels (when API keys are configured in `.env`), and Partner/Nuitée hotel feeds.
- Record every curated real photo's source URL, photographer credit, licence, licence URL, and modification note in **both** `src/data/mediaCredits.json` (powers the live `/credits` page linked in the footer) and `data/media-provenance.json`.

Every photo added or swapped on Travelvrse (heroes, Vibe Match cards, stays, local gems, trend tiles, Scout 3D previews) must meet **both** the technical gate and the editorial bar below before committing.

## 1. Technical Floor (Enforced by `npm run audit:media`)
- **Host locally** under `public/media/` or `public/assets/` for editorial slots. Avoid unverified third-party hotlinks where possible; `audit:media` tracks all external domains.
- **Vibe Match & Hero images (primary tier):**
  - Width `>= 1200px` target (`1080px` hard minimum), height `>= 640px`.
  - File size `85–900 KB` target (`80–1500 KB` hard bounds).
  - Aspect ratio within `[0.55, 2.4]` hard bounds (`4:3` / `16:10` landscape preferred; portrait `< 0.75` triggers an advisory crop warning).
- **Stay / Gem / Trend / Pin images (secondary tier):**
  - Width `>= 800px` hard minimum (`>= 1080px` target), file size `45–1500 KB`.
- **Cache-busting:** Whenever overwriting an existing file under `public/media/` or `public/assets/`, bump its `?v=N` query param across all referencing data files.

## 2. Editorial & Composition Bar ("The Travelvrse Eye")
- **Entry into somewhere:** Frame an inviting pathway, archway, open riverbank, terrace, or courtyard drawing the viewer forward. Reject flat dead-end walls, back alleys, and shut service doors.
- **Upbeat sunlit or golden-hour warmth:** Choose genuine real photos with inviting natural daylight or warm dusk light. Reject gloomy grey overcast, winter mud, dark flat shadows, or dated/washed-out 2000s film snapshots.
- **Copy-to-Image fidelity:** Visually inspect every image directly against its card's `subLabel`, `label`, and `whisper` copy before committing.
- **Zero distractions & clean text zone:** Avoid CCTV domes, bins, scaffolding, watermarks, generic tourist bottlenecks (e.g. London Eye queue strips), or busy high-contrast clutter directly behind white/gold overlay typography.

## 3. Mandatory Verification Gate
Whenever any image is added or replaced:
1. Run `npm run curate:photo` to source and rank genuine real photographs via the Option 2 Vision rubric, then visually inspect the final asset directly (`read_file`) against the card copy and editorial bar above.
2. Run `npm run audit:media` — must exit `0` with `0` hard failures.
3. Run `npm run audit:contact-sheet` and review the rendered Vibe Match cards (`.review/vibe-match-contact-sheet.html`) with live overlay text and scrim before committing.
4. Keep `.review/` untracked (listed in `.gitignore`).

## 4. AI Vision Light & Desirability Gate (`npm run audit:vibe`)
- Score all Vibe Match cards (and heroes via `--include-heroes`) with `npm run audit:vibe` (`scripts/audit-media-vibe.mjs`, SHA-256 cached in `.review/media-vibe-cache.json`).
- **Light-Matches-Vibe rule:**
  - Daytime outdoor cards → genuine crisp sunlit sky, dappled greenery, or warm golden hour. Avoid flat grey overcast UK daylight.
  - Evening, rooftop, cocktail, or nightlife cards → genuine warm amber glow, sunset, or rich blue-hour dusk.
  - Indoor hotel rooms (`sleep`) → genuine bright airy daylight or warm boutique architectural lighting.
- **Pass bar:** `overall >= 8.0`, `lightAndSky >= 7`, and zero severe red flags (`grey_overcast_sky`, `flat_dead_end_wall`, `copy_mismatch`, `clutter_cctv_bins_scaffolding`). Use `--strict` to enforce in CI or pre-release checks.
