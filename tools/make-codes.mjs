// Makes redeem codes for the Shop's supporter packs.
// Usage: node tools/make-codes.mjs <pouch|chest|patron> [how many]
//        node tools/make-codes.mjs setup     (only makes the key, no codes)
//
// The first run creates a signing key in tools/keys/private.pem and writes the matching
// public key into lumen-abyss.html. After that first run, rebuild and publish the game once
// (node build.mjs, then republish), or the codes won't be accepted yet.
//
// tools/keys/ is kept out of Git. Back up private.pem somewhere safe: without it you can't
// make new codes that the published game accepts, and anyone who has it can make free codes.

import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { generateKeyPairSync, createPrivateKey, createPublicKey, sign, verify } from 'node:crypto';

const PACKS = ['pouch', 'chest', 'patron'];
const MAX_SERIAL = 99999;
const usage = () => { console.log('Usage: node tools/make-codes.mjs <pouch|chest|patron> [how many]\n       node tools/make-codes.mjs setup'); process.exit(1); };

const [packArg, countArg = '1'] = process.argv.slice(2);
const pack = String(packArg || '').toLowerCase();
const count = Number(countArg);
const setupOnly = pack === 'setup';
if (!setupOnly && (!PACKS.includes(pack) || !Number.isInteger(count) || count < 1 || count > 1000)) usage();

const KEYS = new URL('./keys/', import.meta.url);
const GAME = new URL('../lumen-abyss.html', import.meta.url);
const PRIV = new URL('./private.pem', KEYS);
const ISSUED = new URL('./issued.json', KEYS);
mkdirSync(KEYS, { recursive: true });

// 1. The signing key: made once, then reused.
let privateKey;
if (existsSync(PRIV)) {
  privateKey = createPrivateKey(readFileSync(PRIV));
} else {
  ({ privateKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' }));
  writeFileSync(PRIV, privateKey.export({ type: 'pkcs8', format: 'pem' }), { mode: 0o600 });
  console.log('Made a new signing key in tools/keys/private.pem. Back it up somewhere safe, and never share it.');
}
const publicKey = createPublicKey(privateKey);

// 2. The game must carry the matching public key, or it rejects every code.
const jwk = publicKey.export({ format: 'jwk' });
const keyCode = `const SUPPORT_KEY = ${JSON.stringify({ kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y })};`;
const html = readFileSync(GAME, 'utf8');
const keyRe = /const SUPPORT_KEY = [^;\n]*;/;
if (!keyRe.test(html)) throw new Error('Could not find "const SUPPORT_KEY = ...;" in lumen-abyss.html');
if (!html.includes(keyCode)) {
  writeFileSync(GAME, html.replace(keyRe, keyCode));
  console.log('Put the public key into lumen-abyss.html. Run "node build.mjs" and publish the game again before handing out codes.');
}
if (setupOnly) { console.log('The signing key is ready. No codes were made.'); process.exit(0); }

// 3. Serial numbers never repeat, so every code is different.
const issued = existsSync(ISSUED) ? JSON.parse(readFileSync(ISSUED, 'utf8')) : {};
const first = (issued[pack] || 0) + 1, last = first + count - 1;
if (last > MAX_SERIAL) throw new Error(`Only ${MAX_SERIAL} codes per pack are possible, and ${first - 1} ${pack} codes exist already.`);

const codes = [];
for (let n = first; n <= last; n++) {
  const serial = String(n).padStart(5, '0');
  const message = Buffer.from(`lumen-abyss|${pack}|${serial}`);
  const signature = sign('sha256', message, { key: privateKey, dsaEncoding: 'ieee-p1363' });
  if (!verify('sha256', message, { key: publicKey, dsaEncoding: 'ieee-p1363' }, signature)) throw new Error('A code failed its own check. Nothing was saved.');
  codes.push(`${pack.toUpperCase()}.${serial}.${signature.toString('base64url')}`);
}

issued[pack] = last;
writeFileSync(ISSUED, JSON.stringify(issued, null, 2) + '\n');
const file = new URL(`./codes-${pack}.txt`, KEYS);
appendFileSync(file, `# ${new Date().toISOString().slice(0, 10)} · ${count} × ${pack}\n${codes.join('\n')}\n`);

console.log(`\n${count} ${pack} code${count > 1 ? 's' : ''} (also saved in tools/keys/codes-${pack}.txt):\n`);
console.log(codes.join('\n'));
console.log('\nEach code works once per game save. Send one code to each buyer.');
