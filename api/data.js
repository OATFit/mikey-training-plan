// Serves the private season data. The password gate in middleware.js runs before this.
// The data ships encrypted (api/_season.js) and is decrypted here with the DATA_KEY environment variable.
import { createDecipheriv } from 'node:crypto';
import blob from './_season.js';

export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  const key = Buffer.from((process.env.DATA_KEY || '').trim(), 'hex');
  if (key.length === 32 && blob) {
    try {
      const [iv, tag, enc] = blob.split('.').map((x) => Buffer.from(x, 'base64'));
      const d = createDecipheriv('aes-256-gcm', key, iv);
      d.setAuthTag(tag);
      return res.status(200).send(Buffer.concat([d.update(enc), d.final()]).toString('utf8'));
    } catch (e) {
      return res.status(500).json({ error: 'Could not decrypt the season data. Check DATA_KEY.' });
    }
  }
  return res.status(503).json({ error: 'DATA_KEY is not set' });
}
