# Lumen Abyss

A mobile clicker game about a glowing jellyfish in the deep sea. Tap to make light, grow a food web of real bioluminescent animals, raise a pet, open chests and sink from the sunlit shallows to the Challenger Deep.

**Play it now:** https://claude.ai/artifact/WrLXytZGJDprFyZyNnZGbz (private until you share it from the page's Share menu)

## Files

| File | What it is |
| --- | --- |
| `lumen-abyss.html` | The whole game: one file with its own HTML, CSS and JavaScript. Edit this one. |
| `build.mjs` | Turns the game into an installable phone app (a PWA) in `app/`. |
| `serve.mjs` | Runs `app/` on your computer at http://localhost:8080 to try it. |
| `app/` | The installable app. Generated, so don't edit it by hand. This is the folder that goes online. |
| `tools/balance-sim.mjs` | Plays the game with simple rules and prints how long each depth takes. |
| `.github/workflows/pages.yml` | Publishes `app/` to GitHub Pages whenever `main` changes. |
| `netlify.toml` | The same for Netlify, if you host there instead. |

You need [Node.js](https://nodejs.org) (any recent version). Nothing else needs to be installed.

## Update the app after changing the game

```powershell
node build.mjs
```

Run it every time `lumen-abyss.html` changes. The offline cache updates itself, because each build gets its own version name.

## Try the app on your computer

```powershell
node serve.mjs
```

Then open http://localhost:8080 in Chrome or Edge.

## Put it online (needs a free account)

The app has to be online at an `https://` address before a phone can install it.

**GitHub Pages (recommended: updates itself).**

1. Create an empty repository on GitHub.
2. Push this folder to it.
3. On GitHub, open Settings → Pages and set **Source** to **GitHub Actions**.

Every push to `main` then rebuilds and publishes the game. GitHub shows the address under Settings → Pages.

**Netlify.** Either drag the `app` folder onto https://app.netlify.com/drop, or connect the repository; `netlify.toml` already holds the settings.

## Install it on a phone

Open the online address, then:

- **Android (Chrome):** menu ⋮ → **Install app** (or **Add to Home screen**).
- **iPhone (Safari):** Share button → **Add to Home Screen**.

It opens full screen with its own icon and works offline after the first visit.

Saves live on each device and each web address separately. Cloud sync between devices only works on the claude.ai link.

## Game balance

```powershell
node tools/balance-sim.mjs
```

The simulator reads the real numbers from `lumen-abyss.html`. Its latest results, without milestones, pets, pearls and the other extras (real players are faster):

| Goal | Keen player | Casual player |
| --- | --- | --- |
| Twilight Zone (1K light) | about 1 min | about 3 min |
| First pearl (1M) | about 40 min | about 50 min |
| Abyssal Zone (1B) | about 4 h | about 6 h |
| Hadal Zone (1T) | about 2 days | about 3 days |
| Challenger Deep (1Qi) | needs a few new generations (Spawn) | same |

## Getting into the app stores (and taking donations)

- **Google Play:** [PWABuilder](https://www.pwabuilder.com) can package the online app as an Android app. A Google Play developer account costs a one-time $25. Paid items inside a Play app have to go through Google Play Billing.
- **Apple App Store:** PWABuilder can also make an iOS project, but you need a Mac, the Apple Developer Program ($99 per year), and Apple reviews web-based apps more strictly.
- **Where payments plug in:** the Shop's "Support Lumen Abyss" packs call `grantPack(id)` in `lumen-abyss.html` once a store confirms a purchase. Nothing takes payment yet.
- **Keep chests earn-only.** Selling random chests for real money counts as a loot box, which some countries regulate or ban. Sell Moonstones, specific pets or colors, or the Patron pack instead.

## Test status

Checked:

- **Every game system** in a phone-sized browser.
- **Screen sizes:** 320×568, 375×667, 375×812, 430×932, a 768×1024 tablet, and a phone held sideways (the game moves left and the shop right).
- **Music:** the audio engine starts after the first tap and keeps playing the hum and chimes. Nobody has listened to it yet.
- **Offline:** in real Microsoft Edge, the app opens with its fonts and keeps playing with no connection, even after a single online visit.
- **Cloud sync** against a simulated Claude storage: a newer cloud save is loaded, and a newer device save is uploaded when you leave the app.
- **Speed:** a frame takes about 2 ms to draw on a computer. On a simulated budget phone (6× slower), the automatic battery saver switches on and frames take about 11 ms.

Still needs a person:

- Listening to the music.
- Playing on a real phone.
- Syncing between two real devices through the claude.ai link.
