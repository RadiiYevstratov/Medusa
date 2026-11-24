# Lumen Abyss

A mobile clicker game about a glowing jellyfish in the deep sea. Tap to make light, grow a food web of real bioluminescent animals, raise a pet, open chests and sink from the sunlit shallows to the Challenger Deep.

**Play it now:** https://claude.ai/artifact/WrLXytZGJDprFyZyNnZGbz (private until you share it from the page's Share menu)

## Files

| File | What it is |
| --- | --- |
| `lumen-abyss.html` | The whole game: one file with its own HTML, CSS and JavaScript. Edit this one. |
| `build.mjs` | Turns the game into an installable phone app (a PWA) in `app/`. |
| `serve.mjs` | Runs `app/` on your computer at http://localhost:8080 to try it. |
| `app/` | The installable app. Generated, so don't edit it by hand. Upload this folder to host the game. |

You need [Node.js](https://nodejs.org) (any recent version) for the build. Nothing else needs to be installed.

## Update the app after changing the game

```powershell
node build.mjs
```

Run it every time `lumen-abyss.html` changes. The app's offline cache updates itself, because the build gives each version its own name.

## Try the app on your computer

```powershell
node serve.mjs
```

Then open http://localhost:8080 in Chrome or Edge.

## Put it on your phone

The app has to be online at an `https://` address before a phone can install it. Two free ways:

1. **Netlify Drop.** Open https://app.netlify.com/drop and drag the `app` folder onto the page. You get a web address. A free Netlify account keeps the site online.
2. **GitHub Pages.** Put the contents of `app` in a GitHub repository, then turn on Pages in the repository's Settings.

Then open that address on your phone:

- **Android (Chrome):** menu ⋮ → **Install app** (or **Add to Home screen**).
- **iPhone (Safari):** Share button → **Add to Home Screen**.

It opens full screen with its own icon and works offline after the first visit.

Saves live on each device and each web address separately. Cloud sync between devices only works on the claude.ai link.

## Getting into the app stores (and taking donations)

- **Google Play:** [PWABuilder](https://www.pwabuilder.com) can package the hosted app as an Android app. A Google Play developer account costs a one-time $25. Paid items inside a Play app have to go through Google Play Billing.
- **Apple App Store:** PWABuilder can also make an iOS project, but you need a Mac, the Apple Developer Program ($99 per year), and Apple reviews web-based apps more strictly.
- **Where payments plug in:** the Shop's "Support Lumen Abyss" packs call `grantPack(id)` in `lumen-abyss.html` once a store confirms a purchase. Nothing takes payment yet.
- **Keep chests earn-only.** Selling random chests for real money counts as a loot box, which some countries regulate or ban. Sell Moonstones, specific pets or colors, or the Patron pack instead.

## Test status

Checked in a phone-sized browser:

- All game systems.
- Pet skills: sparkle catching, fish herding and chest finding.
- Every chest tier, the Second Submarine perk, and both moon events.
- The app build: manifest, icons and the page itself.

Not checked yet:

- The music.
- Offline mode. The test browser blocks the offline script; real phone browsers allow it.
- Cloud sync between devices.
- A real phone.
