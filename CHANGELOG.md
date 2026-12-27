# Changelog

## 2.3.0 · 2026-12-27
- `backdrop.js`: the start photo answers the pointer and taps (depth, light, water, crowd, curtains, particles). A game
  imports it, describes its photo in `public/scene.js` and ships a `-map.webp` per photo (`scripts/backdrop-maps.py`).
  No WebGL, a slow device: the still photo stays. Reduced motion: no parallax, no flashes.
- New sound `drip`.

## 2.2.0 · 2026-12-27
- Pink buttons (`.btn`) use the pixel font in capitals, like the room code. Ghost buttons keep the UI font.
- A game that recolours `.btn` (not pink) sets its own font back in its `style.css`.

## 2.1.0 · 2026-12-19
- TV stage joins the kit: `stage.js` + `stage.css` (camera cuts, lights, live reactions, moments of the night), byte-identical
  to what every game carried. The phone reaction bar now uses glass + the UI font.
- Games import it from `/kit/stage.js` and link `/kit/stage.css`.

## 2.0.0 · 2026-12-19
- First kit, extracted from the copy every game carried. New v2 look: Inter Tight for UI text and buttons, pixel font only
  for codes/timers/points, dark frosted glass cards, pink gradient buttons with glow, light sweep and spring tap,
  photo drift + film grain, staggered entry motion, champion reveal with light ring, glass toast and HUD.
- Phones: glass radio pill (top right) instead of the boombox; the big screen keeps the boombox.
- `Fx.register({ sounds, patterns })` for game-specific sounds and vibration.
- `scripts/sync.mjs` copies the kit into a game and checks the copy.
