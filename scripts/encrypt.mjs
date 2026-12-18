// Encrypts data/season.json into api/_season.js with AES-256-GCM.
// Usage: DATA_KEY=<64 hex chars> node scripts/encrypt.mjs
import { createCipheriv, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
const key = Buffer.from((process.env.DATA_KEY || '').trim(), 'hex');
if (key.length !== 32) { console.error('DATA_KEY must be 64 hex characters'); process.exit(1); }
const plain = JSON.stringify(JSON.parse(readFileSync('data/season.json', 'utf8')));
const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', key, iv);
const enc = Buffer.concat([c.update(plain, 'utf8'), c.final()]);
const blob = [iv, c.getAuthTag(), enc].map((b) => b.toString('base64')).join('.');
writeFileSync('api/_season.js', '// Encrypted season data. Unreadable without DATA_KEY.\nexport default "' + blob + '";\n');
console.log('wrote api/_season.js', blob.length, 'chars');
