# Sin Alma Game Kit

The shared look and feel of all Sin Alma party games (sinlash, Never Have I Ever Sinned, SIN & TONIC, Sinner's Cup,
Kink Rank, SIN & SPEED, PARADICE). One set of building blocks, seven looks: every game only sets its skin.

## What is in the kit (`kit/`)

| File | What |
| --- | --- |
| `kit.css` | Brand tokens, fonts, glass cards, buttons, inputs, HUD, lobby (code + QR, players, steps, character select), player picker, results, champion + awards, toast, motion. |
| `kit.js` | ES module helpers: `h`, `toast`, `confetti`, `qrSvg`, `keepAwake`, `toggleFullscreen`. |
| `backdrop.js` | Living start photo: depth, light at the pointer, water, people, curtains, sparks. Each game describes its photo in `public/scene.js`; the maps come from `scripts/backdrop-maps.py`. |
| `fx.js`, `fx.css` | Sin Radio, sound effects, haptics, scratch + swipe gestures. Games add their own sounds with `Fx.register({ sounds, patterns })`. Phones show a glass radio pill, the big screen keeps the boombox. |
| `stage.js`, `stage.css` | TV as a stage (Presentation Mode): camera cuts, lights, live emoji reactions, moments of the night; phone reaction bar. |
| `qrcode.js` | qrcode-generator (MIT). |
| `fonts/` | Press Start 2P (pixel), Audiowide (display), Inter Tight (UI). All SIL Open Font License. |

## What each game keeps (its skin)

Set in the game's own `style.css`:

```css
:root {
  --a2: #e4e1ee;                         /* second accent: award titles, host tag, avatar rings */
  --head: "KR Serif", serif;             /* headline font for the big moments */
  --head-case: uppercase; --head-track: 0.18em; --head-scale: 1;
  --glass: 30, 12, 22;                   /* rgb tint of the frosted cards */
}
```

Plus its photo backgrounds and their animation, the logo, all texts and award names, and its own game screens
(cards, dice, cars, the test). Buttons stay brand pink with the pixel font in every game (ghost buttons use the UI font).

## How a game gets the kit

Each game has an exact copy in `public/kit/` with `public/kit/KIT.json` (version + commit + file hashes).
Deploys never depend on this repo, and a game only changes when we sync a new version into it on purpose.

```sh
node scripts/sync.mjs ../kinkrank          # copy the kit into a game
node scripts/sync.mjs ../kinkrank --check  # fail if someone edited the copy by hand
```

The game loads it like this:

```html
<link rel="stylesheet" href="/kit/kit.css?v=BUILD">
<link rel="stylesheet" href="/kit/fx.css?v=BUILD">
<link rel="stylesheet" href="/kit/stage.css?v=BUILD">
<link rel="stylesheet" href="/style.css?v=BUILD">   <!-- skin + the game's own screens, after the kit -->
<script src="/kit/qrcode.js?v=BUILD"></script>
<script src="/app.js?v=BUILD" type="module"></script> <!-- import * as Fx from "/kit/fx.js?v=BUILD" -->
```

## Rollout

1. Kink Rank (pilot)
2. Never Have I Ever Sinned, sinlash, SIN & TONIC
3. Sinner's Cup, SIN & SPEED, PARADICE

Change the kit here, bump `VERSION`, note it in `CHANGELOG.md`, then sync into each game in its own PR.
