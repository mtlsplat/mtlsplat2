# SALON 21 — Blackjack After Dark

The MTLSPLAT 3D blackjack table, served at **https://mtlsplat.lol/blackjack/**.

## Play

- **Bet:** click the $5 / $25 / $100 / $500 / $1K chips, then **Deal** (or `Space`).
- **Act:** `H` Hit, `S` Stand, `D` Double, `P` Split. On a dealer ace, take or decline insurance from the prompt.
- **After a hand:** **Deal again** repeats the wager and deals immediately; **Change bet** returns to the chip rail.
- **Other:** `?` opens house rules, `M` toggles sound, `Esc` closes a dialog. Every control is also a real button.

Play credits only. Bankroll, the last wager, ledger stats and the sound preference are stored in `localStorage`.

## House rules

- Six-deck shoe, reshuffled when fewer than 78 cards remain.
- Blackjack pays 3:2; a win pays 1:1; a push returns the wager.
- Dealer peeks with an ace or ten showing, hits below 17 and stands on all 17s.
- Double on any first two cards, including after split.
- Split equal values up to four hands; split aces take one card each.
- Insurance is offered on a dealer ace and pays 2:1 on a dealer blackjack.
- Limits: $5–$5,000. A house credit of $1,000 is available when the balance drops below $5.

## Source map

| File | Responsibility |
| --- | --- |
| `index.html` | Semantic page, overlays, dialogs, SEO metadata |
| `src/main.js` | Game controller, async round flow, DOM UI, persistence, keyboard shortcuts, test hooks |
| `src/rules.js` | Pure blackjack rules and shoe/chip maths |
| `src/world.js` | Three.js renderer, table, cards, chips, camera, particles, post-processing |
| `src/environment.js` | Salon interior, Montréal skyline, croupier, shoe/discard tray, side tables |
| `src/art.js` | Procedural canvas art: 52 card faces, chip textures, baize, marquee, skyline |
| `src/audio.js` | Synthesised Web Audio ambience and card/chip/result cues |
| `src/styles.css` | Glass HUD, responsive layouts, motion preferences |
| `tests/rules.test.mjs` | `node --test` unit suite for the rules |

## Commands

From the repository root:

```bash
npm run test:blackjack   # rules unit tests (node:test)
npm run lint             # TypeScript check for the main site
npm run build            # emits dist/index.html and dist/blackjack/index.html
npm run preview          # serve the production build locally
```

The Vite config builds both the React homepage and the standalone blackjack page. Three.js and all art are bundled locally; the game makes no external network requests.

## Test hooks

`window.__salon21` exposes `getState()`, `sendAction()`, `waitForIdle()`, `runSelfTests()` and `debugSetShoe(codes)` for deterministic QA. Software-GL browsers (such as a desktop with hardware acceleration disabled) automatically receive a lighter no-post-processing renderer; `?fast=1` forces it and `?hq=1` forces the full production look when testing through software GL. These hooks never touch the real-money gambling ecosystem because there is none: all credits are fictional.

Reduced-motion preferences shorten 3D tweens and disable decorative CSS motion. The game also ships a WebGL failure panel with a retry button and a link back to MTLSPLAT.
