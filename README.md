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
| `tools/make-codes.mjs` | Makes redeem codes for the Shop's supporter packs. |
| `tools/keys/` | Your secret signing key and the codes you've made. Kept out of Git on purpose. |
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

**Measured in the real game (with every extra).** A test played a brand-new game nonstop, tapping 3 times a second, buying the best creature or upgrade every 5 seconds, and opening every chest and goal at once:

| Light | Before the slow-down | Now |
| --- | --- | --- |
| 1 million | 0.7 min | 8.6 min |
| 1 billion | 1.3 min | 20 min |
| 1 trillion | 1.8 min | not reached in 20 min |

### Why it used to be so fast, and the dials

Rewards were measured in "minutes of your income", and they fed each other: a chest bought creatures, which made the next chest bigger, and Glow Levels and depth records kept handing out more chests. Tap boosts multiplied each other too: Sparkle Rush × Tap Frenzy × Bloom × Flash reached about 10,000× on a single tap. The fixes, each a constant in `lumen-abyss.html`:

- `BURST_CAP` (0.05): a chest, goal, guardian, dragonfish, pulse or lucky sparkle adds at most 5% of the light earned this generation.
- `CHESTS`: chest light is now 1, 4, 15 and 60 minutes of income (was 10 min, 30 min, 2 h and 8 h), with less Glow XP.
- `FRENZY_X` and `RUSH_X` (4): Tap Frenzy and Sparkle Rush were ×10 and ×7. Bloom is ×3 (×4 with Blinding Bloom), was ×5 (×8), and its meter needs about 80 taps instead of 40.
- Taps that add a share of lm/s give 1%, 2% and 3% (was 2%, 4% and 6%), and that share ignores Rush and other creature boosts.
- `xpNeed`: Glow Levels need more XP, so features still open one by one (Goals about 1 min in, the Deep tab about 3–4 min in).

## Goals

The Goals tab holds three long tasks, such as 800 taps, a ×150 combo or 30 shoal fish. Each pays ◆10, ◆14 or ◆18 depending on its size, about 10 minutes of light, and a Coral Chest (a Pearl Chest every fifth goal).

- **8-hour wait:** after a goal is claimed, its slot rests for 8 hours before a new goal appears there. A player can finish at most 3 goals every 8 hours.
- **Swap:** a player can swap out one goal they don't like once an hour.
- **To change the numbers:** in `lumen-abyss.html`, search for `const GOAL_WAIT` (the wait), `SWAP_WAIT`, `GOAL_MS` (the Moonstone rewards) and `GOAL_SIZES` (the targets).

## Supporter packs (taking payments)

The Shop sells three packs:

| Pack | Price | What the player gets |
| --- | --- | --- |
| Handful of Moonstones | €0.99 | ◆120 |
| Explorer Chest | €3.99 | ◆700 and the Aurora color (◆100 more if they already have it) |
| Abyss Patron | €4.99 | All light ×2 forever, a gold star next to their level, a thank-you in the credits, and ◆50 |

The game can't take money by itself, so a sale goes like this:

1. **The player taps Buy.** Your shop page opens in a new tab.
2. **They pay there.** Any shop that sells digital items works, for example Ko-fi, Gumroad, Lemon Squeezy or a Stripe Payment Link.
3. **You send them a code.** Many shops can send a code automatically after payment. Otherwise, email it yourself.
4. **They paste the code** under Shop → **I have a code**. The pack opens like a chest, one reward at a time.

### Set it up once

1. **Signing key.** It's already made: `tools/keys/private.pem`. Back it up somewhere safe, such as a password manager or a USB stick. Never put it in Git or send it to anyone, because whoever has it can make free codes.
2. **Shop link and prices.** In `lumen-abyss.html`, search for `const SHOP =`. Paste your shop page address into `url`, and change `prices` if you like. Until `url` is filled in, the button says "Shop opens soon".
3. **Publish.** Run `node build.mjs`, then push to GitHub (or upload `app/`), and republish the claude.ai version.

### Make codes

```powershell
node tools/make-codes.mjs chest 10
```

That makes 10 Explorer Chest codes. Use `pouch`, `chest` or `patron`, then how many you want. Every code is printed and also saved in `tools/keys/codes-<pack>.txt`. Serial numbers never repeat.

### Good to know

- **Codes can't be faked.** The game checks each code's signature, and only your private key can make one.
- **Each code works once per game save.** The game has no server, so it can't see whether another player already used the same code. A buyer could share theirs. That's fine for support packs. For strict one-per-person sales, use the app store billing below.
- **Prices in the game are just text.** Your shop page decides what's actually charged, so keep the two the same.
- **If you lose `private.pem`,** run `node tools/make-codes.mjs setup` to make a new key, then publish again. Unused old codes stop working.
- **Keep chests earn-only.** Selling random chests for real money counts as a loot box, which some countries regulate or ban. The Explorer Chest pack is fine because its contents are fixed and shown before buying.

## Weekly race (claude.ai link only)

Goals → Weekly race lets everyone the game is shared with race on light gathered since Monday 00:00 UTC. Players type their own nickname; the board keeps one entry per player (`race/<player id>` in the artifact's storage) and shows the top 10 live. When a new week starts, last week's top 3 get an Abyssal, Pearl or Coral Chest and everyone else who joined a Barnacle Chest.

- **Who can join:** people you share the link with at **Contributor** or higher. Viewers can watch but not join.
- **Moderation:** only you (the owner) can change or delete someone else's entry, for example a rude nickname.
- **The installed app** (GitHub Pages / Netlify) has no shared storage, so the card there just explains where the race runs.

## Getting into the app stores

- **Google Play:** [PWABuilder](https://www.pwabuilder.com) can package the online app as an Android app. A Google Play developer account costs a one-time $25.
- **Apple App Store:** PWABuilder can also make an iOS project, but you need a Mac, the Apple Developer Program ($99 per year), and Apple reviews web-based apps more strictly.
- **Payments in store apps:** Google and Apple generally require their own billing for digital items sold inside an app, so a Buy button that links to an outside shop can get an app rejected. For a store version, either leave `SHOP.url` empty or connect the store's billing. When the store confirms a purchase, call `grantPack(id)` in `lumen-abyss.html`. It gives the pack and returns the rewards for `openPackScene(id, rewards)` to show.

## Test status

Checked:

- **Every game system** in a phone-sized browser.
- **Screen sizes:** 320×568, 375×667, 375×812, 430×932, a 768×1024 tablet, and a phone held sideways (the game moves left and the shop right).
- **Music:** the audio engine starts after the first tap and keeps playing the hum and chimes. Nobody has listened to it yet.
- **Offline:** in real Microsoft Edge, the app opens with its fonts and keeps playing with no connection, even after a single online visit.
- **Cloud sync** against a simulated Claude storage: a newer cloud save is loaded, and a newer device save is uploaded when you leave the app.
- **A new player's start:**
  - The game opens with just the jellyfish, the Creatures tab and a "Next" line.
  - Other tabs show a lock until they open, and tapping one says when it will.
  - Things appear in this order: Bloom meter, Upgrades, Moonstones, first chest, Glow Level, then Dive and the moon at the Twilight Zone, Goals, the pet egg, Shop, and Deep.
  - At a normal tapping pace, everything is open after about 3–4 minutes.
  - Saves from before this change keep everything unlocked.
  - The Next line was followed from the first creature to the Challenger Deep, at 320×568, 375×812 and sideways.
- **The review list** (all at phone size, 320×568 and 375×812):
  - Bigger text, with every zone name still fitting the top bar.
  - Spawn advice, save codes (copy and load), and the "?" guide.
  - Depth records and the zone guardians:
    - the depth gate holds;
    - the Humboldt Squid was beaten by tapping, and depth then caught up;
    - a timed-out guardian comes back after a minute.
  - Bestiary golden pages, and jellyfish styles (bought and worn).
  - The light-signal game (rounds, a wrong light, rewards, the 15-minute wait).
  - The share picture.
  - The Challenger Deep finale and Vent Levels.
  - The Great Migration and Aurora Tide, with a faked December date.
  - The weekly race, against a stand-in for claude.ai storage:
    - rivals show;
    - old weeks are hidden;
    - joining works;
    - nicknames with HTML show as plain text.
  - A brand-new game played from the first tap through the first guardian.
- **Not checked:** the real claude.ai storage for the race (it needs the republished link), sharing to another phone, and real dusk times in your area.
- **Supporter packs** at phone size, with codes from a throwaway test key:
  - Real codes are accepted, even with stray spaces, line breaks or lowercase.
  - Made-up, edited and already-used codes are refused, and so is a second Patron code.
  - The pack reveal, the Patron ×2 light, star and credits all work and survive a reload. Spawn doesn't reset them.
  - Buy opens the shop link in a new tab.
- **Speed:** a frame takes about 2 ms to draw on a computer. On a simulated budget phone (6× slower), the automatic battery saver switches on and frames take about 11 ms.

Still needs a person:

- Listening to the music.
- Playing on a real phone.
- Syncing between two real devices through the claude.ai link.
