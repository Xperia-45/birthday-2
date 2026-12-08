# Testing report

All checks below were executed in a real Chromium browser (Playwright) against **both** the dev
server and the **production build** served by `vite preview`. Nothing here is a claim — these are
the recorded results.

## Automated suites

| Suite | Command | Result |
| --- | --- | --- |
| Routing, interactions, music, confetti, overflow | `node scripts/test.mjs` | **54 / 54 passed** |
| Responsive: iPhone SE (360px), iPhone 13, iPad Mini | `node scripts/mobile.mjs` | **45 / 45 passed** |
| Screenshot sweep of all 8 routes | `node scripts/shots.mjs` | 8 routes, **0 console errors, 0 failed requests** |
| Accessibility sweep (titles, h1, accessible names, fonts) | ad-hoc | **0 unnamed controls, 1 h1/page, 0 `img` without alt** |

**Console / page / network errors during every run: none.**

## What was verified

### Navigation & routing
- All 6 top-nav destinations (plus home) navigate to the correct route and render their own `<h1>`.
- **Every route loads directly from its URL and survives a hard refresh** (checked for all 7
  pages, plus a 404 route).
- Unknown URLs render the 404 page with a link home.
- Footer "next page" link and the six home experience cards navigate correctly.
- Mobile drawer: opens via the burger, navigates, and auto-closes on navigation.
- Per-page `document.title`. Browser back/forward works (history-based routing).

### Celebration page
- 12 balloons render; each click pops it, fires confetti at that point, spawns hearts and a burst ring.
- Counter goes 0 → 1 → … → 12; progress bar tracks it.
- When the last balloon pops, the finale panel appears with its CTAs.
- "Blow them back up" resets balloons, counter and hides the finale panel.

### Personal letter
- All letter text and emoji render verbatim (greeting, headline, 4 paragraphs, signature).
- Handwriting confirmed by eye at 2× DPI: rightward-slanted connected cursive, metallic silver
  gradient fill with graphite under-stroke, per-line jitter, ink-dry highlight, flourish under the
  signature. Fonts verified loaded (`document.fonts.check('400 20px "Great Vibes"') === true`).
- Emoji keep their true colours (they are split out of the text-clip).

### Secret envelope
- Tap opens: flap rotates, note slides out, hearts/sparkles animate, read-out card fades in.
- Tap again closes it (and the read-out disappears); a third tap reopens it.
- Sparkle burst is generated around the envelope on open.

### Make a wish
- Three candles are independent buttons; each click extinguishes its own flame, emits a smoke
  puff and a small confetti burst.
- Counter "n of 3 candles out" tracks state; dots dim as candles go out.
- All three out → celebration burst + **"Your wish is waiting! ♡"** reveal (`role="status"`).
- "Relight all candles" restores all three flames and hides the reveal.
- "Blow them all out" shortcut works; <kbd>B</kbd> blows out the next candle.
- Tap targets ≥ 40 × 40 px on mobile.

### Music
- Starts **paused** on load (`preload="none"`, nothing calls `play()`) — **no autoplay**.
- Play button starts the track (verified `audio.paused === false` and `currentTime > 0`,
  `readyState 4`), the disc spins and the label flips to "Pause music".
- Pause stops playback and restores the label. `aria-pressed` follows the real state.

### Finale / effects
- Confetti canvas actually paints (pixel-sampled), the "One more celebration" button fires a new
  burst, and the initial scene celebration fires on mount.
- Floating hearts, aurora glows, petals, sparkles and balloons all present.

### Responsiveness
- No horizontal overflow on any route at 360 × 740, 390 × 844 or 768 × 1024 (decorative sprays
  are clipped instead of widening the page).
- Nav collapses to the burger drawer; hero art, cake, envelope and cards reflow cleanly.
- Mobile interactions (candle tap, envelope tap, balloon tap) all work with touch emulation.

### Build & deploy
- `npm run build` = `tsc --noEmit` + `vite build` → **clean, 0 type errors, 0 warnings**.
- Production preview re-ran the full 54-check suite: all pass.
- `vercel.json` rewrites all paths to `index.html`, so nested routes work on Vercel after refresh.

## Manual visual review (in-browser screenshots)

Reviewed at 1440 × 950 and on phone/tablet viewports: home, celebration (with popped balloons and
finale panel), letter (2× DPI for the ink), envelope (closed + open), reasons, make-a-wish (with
candles lit, mid-blow and all-out reveal), wishes, finale, 404, and the mobile drawer.

Issues found during review and fixed (all re-tested):

1. Silver ink read as pale grey-blue — reworked the ink into a per-line shrink-wrapped gradient
   over a deeper champagne paper, with a graphite under-stroke and stronger shadows.
2. Cake tiers stacked upside-down (dome on the floor) — rebuilt the cake as a top-down flex
   column with the plate last.
3. The note slid out of the envelope on phones and overflowed the paper pocket, colliding with
   the signature — the note now auto-heights and tilts with a smaller lift on small screens.
4. 2–28 px horizontal overflow on `/letter` and `/surprise` from decorative sprays on narrow
   screens — fixed with `overflow-x: clip` on the page plus a compact flower layout.
5. Emoji glyphs in the home cards/nav could be missing on some systems — replaced the six
   experience-card glyphs with hand-drawn SVGs (`Glyphs.tsx`).
6. Candle "TAP" hints collided with the frosting on mobile — moved to a hover/focus tooltip.
7. Balloons clustered centrally and the celebration page felt sparse — respread the grid and
   added a bunting garland.
8. Music element was created imperatively without a DOM node, so it was unverifiable — replaced
   with a real `<audio>` element in the tree with explicit state.

## How to reproduce

```bash
npm run build
npm run preview            # terminal 1 → http://localhost:4173
npm run test:e2e           # terminal 2  (use BASE=... to point at another host)
npm run test:responsive
```
