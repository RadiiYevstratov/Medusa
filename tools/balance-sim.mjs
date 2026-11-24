// Balance simulator: plays Lumen Abyss with simple rules and reports how long each depth takes.
// Usage: node tools/balance-sim.mjs
//
// It reads the creature and upgrade numbers straight from lumen-abyss.html, so it always
// matches the game. Extras that are hard to model (milestones, Glow Level, pets, specimens,
// moon, sparkles, shoals, chests) are left out, so real players get there somewhat faster.

import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../lumen-abyss.html', import.meta.url), 'utf8');
const start = html.indexOf('const CREATURES = [');
const end = html.indexOf('\nconst SKINS = [');
if (start < 0 || end < 0) throw new Error('Could not find the game data in lumen-abyss.html');
const { CREATURES, UPGRADES, GROWTH } = new Function(html.slice(start, end) + '\nreturn { CREATURES, UPGRADES, GROWTH };')();

const GOALS = [['Twilight Zone (1K lm)', 1e3], ['First pearl (1M lm)', 1e6], ['Abyssal Zone (1B lm)', 1e9], ['Hadal Zone (1T lm)', 1e12], ['1Qa lm', 1e15], ['Challenger Deep (1Qi lm)', 1e18]];
const fmtTime = (s) => s < 120 ? `${Math.round(s)} s` : s < 7200 ? `${Math.round(s / 60)} min` : s < 172800 ? `${(s / 3600).toFixed(1)} h` : `${(s / 86400).toFixed(1)} days`;

// tapsPerSec: how fast the player taps while playing. extras: average boost from combos, Flash and Bloom.
function simulate({ label, tapsPerSec, extras, activeHoursPerDay }) {
  const owned = CREATURES.map(() => 0), ups = new Set();
  let lm = 0, run = 0, t = 0;
  const reached = {};
  const mults = () => {
    const cm = CREATURES.map(() => 1); let gm = 1, tm = 1, tp = 0;
    for (const u of UPGRADES) {
      if (!ups.has(u.id)) continue;
      if (u.kind === 'creature') cm[u.target] *= u.mult;
      else if (u.kind === 'global') gm *= u.mult;
      else if (u.kind === 'tap') { if (u.mult) tm *= u.mult; if (u.pct) tp += u.pct; }
    }
    const lps = CREATURES.reduce((a, c, i) => a + c.rate * cm[i] * gm * owned[i], 0);
    return { lps, tap: tm + lps * tp, each: CREATURES.map((c, i) => c.rate * cm[i] * gm) };
  };
  const visible = (u) => {
    if (ups.has(u.id) || (u.pre && !ups.has(u.pre))) return false;
    if (u.kind === 'creature') return owned[u.target] >= u.need;
    if (u.kind === 'tap' || u.kind === 'global') return run >= u.cost * 0.25 || lm >= u.cost;
    return false; // flash, bloom, shoal and sparkle upgrades are not modelled
  };
  const LIMIT = 60 * 86400;
  let m = mults();
  while (t < LIMIT && Object.keys(reached).length < GOALS.length) {
    const hoursIntoDay = (t % 86400) / 3600;
    const active = hoursIntoDay < activeHoursPerDay;
    // Away: half strength, and only the first 8 hours after a session count (as in the game).
    const awayCounts = !active && hoursIntoDay < activeHoursPerDay + 8;
    const step = active ? 1 : 60;
    const earned = active ? (m.lps + m.tap * tapsPerSec * extras) * step : awayCounts ? m.lps * step * 0.5 : 0;
    lm += earned; run += earned; t += step;
    for (const [name, goal] of GOALS) if (!(name in reached) && run >= goal) reached[name] = t;
    // Buy: any upgrade that pays for itself within 10 minutes of income, else the best creature.
    for (let guard = 0; guard < 400; guard++) {
      const income = Math.max(1, m.lps + m.tap * tapsPerSec * extras);
      const up = UPGRADES.filter(visible).filter((u) => u.cost <= lm).sort((a, b) => a.cost - b.cost)[0];
      if (up && up.cost <= income * 600) { lm -= up.cost; ups.add(up.id); m = mults(); continue; }
      let best = -1, bestScore = 0;
      CREATURES.forEach((c, i) => {
        if (i > 0 && owned[i] === 0 && run < c.cost * 0.35) return;
        const cost = c.cost * Math.pow(GROWTH, owned[i]);
        if (cost > lm) return;
        const score = m.each[i] / cost;
        if (score > bestScore) { bestScore = score; best = i; }
      });
      if (best < 0) break;
      lm -= CREATURES[best].cost * Math.pow(GROWTH, owned[best]); owned[best]++; m = mults();
    }
  }
  return { label, reached, finalRate: m.lps };
}

const players = [
  { label: 'Keen player (taps 5/s, plays 3 h a day)', tapsPerSec: 5, extras: 2.2, activeHoursPerDay: 3 },
  { label: 'Casual player (taps 3/s, plays 1 h a day)', tapsPerSec: 3, extras: 1.6, activeHoursPerDay: 1 },
];
for (const p of players) {
  const r = simulate(p);
  console.log(`\n${r.label}`);
  for (const [name] of GOALS) console.log(`  ${name.padEnd(30)} ${name in r.reached ? fmtTime(r.reached[name]) : 'not within 60 days without Spawn'}`);
  console.log(`  Light per second at the end:   ${r.finalRate.toExponential(2)}`);
}
