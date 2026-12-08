# A Little Something For You — Abantika's 18th ♡

A complete, multi-page interactive birthday website for **Abantika's 18th birthday (21 December)**,
presented by **Subhadip**.

It is not a landing page: eight real routes, three working interactive experiences, an original
music track, and a hand-lettered silver-ink letter — all built from scratch with React + Vite +
TypeScript, no backend, no external APIs, no stock images.

---

## Screenshots

| | |
| --- | --- |
| ![Home](screenshots/01-home.png) | ![Celebration](screenshots/02-celebration.png) |
| **Home** — hero, balloons, live countdown | **Celebration** — poppable balloons, bunting |
| ![Letter](screenshots/03-letter-silver-ink.png) | ![Envelope](screenshots/04-envelope-open.png) |
| **Letter** — silver fountain-pen cursive on stationery | **Secret envelope** — opened, note slid out |
| ![Reasons](screenshots/05-reasons.png) | ![Wish](screenshots/06-wish-cake.png) |
| **Reasons** — six illustrated cards | **Make a wish** — three-tier cake, 3 candles |
| ![Ten wishes](screenshots/08-ten-wishes.png) | ![Finale](screenshots/09-finale.png) |
| **Ten wishes** — staggered note cards | **Finale** — the last celebration |
| ![Mobile](screenshots/10-mobile-home.png) | ![Drawer](screenshots/11-mobile-drawer.png) |
| **Mobile home** | **Mobile drawer nav** |

## 1. The experience

| Route              | Page                  | What happens                                                                 |
| ------------------ | --------------------- | ---------------------------------------------------------------------------- |
| `/`                | Home                  | Hero with floating balloons, petals, floral sprays, live birthday countdown, six navigation cards |
| `/celebration`     | Birthday Celebration  | Twelve clickable balloons that pop into confetti + hearts, bunting, counter, progress bar, big finish panel |
| `/letter`          | The Personal Letter   | Ivory-pink stationery, wax-sealed feel, the letter written in **slanted silver cursive** |
| `/surprise`        | Secret Envelope       | Sealed envelope: tap → flap opens, note slides out, hearts & sparkles; tap again to tuck it away |
| `/reasons`         | Reasons You're Special| Six illustrated cards, each with its own hand-drawn art and palette            |
| `/make-a-wish`     | Make a Wish           | Three-tier cake with three independent candles: tap to blow out, smoke puffs, counter, celebration reveal, relight |
| `/wishes`          | Ten Wishes            | Ten decorative note cards in a staggered, rotated layout                       |
| `/finale`          | Final Celebration     | Final scene: floral crest, aurora gradients, hearts, confetti, signature and credit |
| any unknown path   | 404                   | A lovely little "this page wandered off" page with a way home                  |

Global touches: play/pause birthday music (never autoplays), a shared confetti engine, drifting
petals & hearts, a pointer sparkle trail, page-to-page transitions, a sticky glass nav with a
mobile drawer, a "next page" footer link and a `Subhadip` credit on every page.

---

## 2. Stack

- **React 19** + **TypeScript** (strict) + **Vite 8**
- **react-router-dom 7** (`BrowserRouter`, real URLs, deep-linkable)
- **framer-motion** for page transitions, card reveals and the small particles
- Plain modern CSS with **design tokens** (`src/styles/tokens.css`) — no UI framework
- **@fontsource** self-hosted fonts (Playfair Display, Cormorant Garamond, Great Vibes,
  Allura, Jost) — zero network calls, no layout shift, works offline
- All artwork is **inline SVG drawn in this repo** (`src/components/deco/Art.tsx`,
  `Glyphs.tsx`) — no external images to break
- Music: an original ~42 s waltz **synthesised from scratch** by `scripts/make_music.py`
  (numpy music-box + pad + synthetic hall reverb → MP3). Regenerate with `npm run make-music`.

No backend, no database, no analytics, no external API.

---

## 3. Local development

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # type-check (tsc --noEmit) + production build into dist/
npm run preview    # serve the production build on http://localhost:4173
npm run typecheck  # types only
npm run make-music # regenerate public/audio/birthday-theme.mp3 (needs python3 + numpy + lameenc)
```

---

## 4. The letter: how the silver handwriting works

`src/pages/Letter.tsx` + `src/styles/letter.css`

- **Great Vibes** (a genuinely connecting, right-slanted cursive) is the letter body — chosen over
  Allura because Allura's x-height is too small to stay readable at paragraph length.
- Every line gets an extra **4.6°–6° rightward lean** plus per-line jitter (rotation + a small
  horizontal offset) so nothing looks typeset; the block itself is rotated a hair.
- Silver is a **multi-stop metallic gradient clipped to the glyphs** (mid/dark stops interleaved
  with highlights) layered over a graphite under-stroke and a soft graphite shadow, so the metal
  always stays legible on pale paper.
- A hairline **"wet ink" highlight** (a second gradient clipped to the same text) mimics light
  catching a stroke; it drifts slowly, like ink still drying.
- Paper is a warm champagne-blush stationery with SVG grain/fibre texture, a gold double rule,
  washi tape, corner sprays and an edge shadow.
- Lines unveil left-to-right, one after another — as if they were being written.
- Emoji are split out of the gradient (`InkText`) so they keep their true colours.
- A `@supports` fallback drops to a solid graphite ink if `background-clip: text` is unavailable,
  and `prefers-reduced-motion` disables the writing animation.

Every word and emoji of the letter is reproduced verbatim from the brief.

---

## 5. Accessibility & UX notes

- One `<h1>` per page, semantic landmarks (`header`/`nav`/`main`/`footer`), skip link.
- Every control is a real `<button>` / `<a>` with an accessible name; zero unnamed controls
  (checked automatically across all routes).
- Music is a real `<audio>` element driven by a visible play/pause button with
  `aria-pressed` + changing label. It **never autoplays** (`preload="none"`).
- The envelope is a button with `aria-expanded`; candles are buttons with `aria-pressed` and
  announce state through a visible counter; the wish reveal is a `role="status"` region.
- Keyboard: full tab order, visible focus rings, `Esc` closes the mobile drawer,
  <kbd>B</kbd> blows out the next candle.
- `prefers-reduced-motion` calms every animation; confetti is skipped entirely for those users.
- Responsive from 360 px up; verified on iPhone SE/13 and iPad Mini in a real browser.

---

## 6. Deployment (Vercel)

The repo already contains everything Vercel needs (`vercel.json` handles the SPA rewrite so
deep links survive a refresh):

```bash
npm i -g vercel
vercel               # first deploy → link the project
vercel --prod        # production deploy
```

Or, from the dashboard: **Add New → Project → import the repository** and accept the detected
Vite preset (build `npm run build`, output `dist`). No environment variables are required.

`vercel.json` contents:

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Any other static host works the same way — serve `dist/` and rewrite all unknown paths to
`/index.html` (Netlify: `/* /index.html 200`; GitHub Pages needs a `404.html` copy of
`index.html`).

---

## 7. Testing

Everything in this repo was run in a real Chromium browser, against both the dev server and the
production build (`vite preview`). See `TESTING.md` for the full checklist and results, and
`scripts/` for the harnesses:

```bash
npm run build && npm run preview          # terminal 1 → http://localhost:4173
npm i -D playwright && npx playwright install chromium   # one-off test dependency
npm run test:e2e        # routing, interactions, music, confetti (54 checks)
npm run test:responsive # iPhone SE / 13 + iPad Mini: fit, drawer, tap targets (45 checks)
npm run shots           # screenshots of every route
```

---

## 8. Project structure

```
├─ index.html
├─ vercel.json                 # SPA rewrite for Vercel
├─ public/
│  ├─ audio/birthday-theme.mp3 # original, synthesised loop
│  └─ favicon.svg
├─ scripts/
│  ├─ make_music.py            # generates the music (numpy + lameenc)
│  ├─ test.mjs                 # functional/interaction suite
│  ├─ mobile.mjs               # responsive suite
│  └─ shots.mjs                # screenshot sweep
└─ src/
   ├─ main.tsx                 # fonts, global CSS, BrowserRouter
   ├─ App.tsx                  # routes, transitions, per-page titles, scroll reset
   ├─ components/
   │  ├─ layout/               # NavBar (+ drawer), MusicProvider/player, Footer
   │  ├─ fx/Atmosphere.tsx     # confetti host, petals, sparkles, balloons, trail
   │  └─ deco/                 # hand-drawn SVG art + card glyphs
   ├─ lib/
   │  ├─ confetti.ts           # tiny dependency-free confetti engine
   │  └─ useCountdown.ts       # birthday countdown (handles "today" & after)
   ├─ pages/                   # Home, Celebration, Letter, Surprise, Reasons,
   │                           # MakeAWish, TenWishes, Finale, NotFound
   └─ styles/                  # tokens, base, layout, fx, pages, letter, envelope, wish
```

---

Presented by **Subhadip** · for Abantika's 18th, 21 December · made with love, petals and a
little bit of HTML ♡


## 9. Quick reference for changes

Want to tweak wording? Every string lives in the page it belongs to:

- Letter text → `src/pages/Letter.tsx` (`GREETING`, `HEADLINE`, `BODY`, `SIGN_OFF`, `SIGN_NAME`)
- Envelope message → `src/pages/Surprise.tsx` (`MESSAGE_1`, `MESSAGE_2`)
- Reasons / Wishes → `src/pages/Reasons.tsx`, `src/pages/TenWishes.tsx` arrays
- Finale message → `src/pages/Finale.tsx` (`MESSAGE`, `MESSAGE_2`)
- Colours & type scale → `src/styles/tokens.css`
