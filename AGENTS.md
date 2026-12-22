# Travelvrse Photo & Media Quality Standard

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
- **Upbeat sunlit or golden-hour warmth:** Use inviting natural daylight or warm dusk light. Reject gloomy grey overcast, winter mud, dark flat shadows, or dated/washed-out 2000s film snapshots.
- **Copy-to-Image fidelity:** Visually inspect every image directly against its card's `subLabel`, `label`, and `whisper` copy — e.g. a card promising a *"16th-century Tudor walled garden and plane-tree paths"* must show the garden and path, not a brick outbuilding wall.
- **Zero distractions & clean text zone:** No CCTV domes, bins, scaffolding, watermarks, gibberish signage, generic tourist bottlenecks (e.g. London Eye queue strips), or busy high-contrast clutter directly behind white/gold overlay typography.

## 3. Mandatory Verification Gate
Whenever any image is added, regenerated, or replaced:
1. Visually inspect the final asset directly (`read_file`) against the card copy and editorial bar above.
2. Run `npm run audit:media` — must exit `0` with `0` hard failures.
3. Run `npm run audit:contact-sheet` and review the rendered Vibe Match cards (`.review/vibe-match-contact-sheet.html`) with live overlay text and scrim before committing.
4. Keep `.review/` untracked (listed in `.gitignore`).
