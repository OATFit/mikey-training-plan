// Serves the private season data from the SEASON_DATA environment variable (plain JSON or base64 JSON).
// The password gate in middleware.js runs before this, so the data never ships in the public repo.
export default function handler(req, res) {
  let raw = (process.env.SEASON_DATA || '').trim();
  if (!raw) return res.status(503).json({ error: 'SEASON_DATA is not set' });
  if (!raw.startsWith('{')) raw = Buffer.from(raw, 'base64').toString('utf8');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  res.status(200).send(raw);
}
