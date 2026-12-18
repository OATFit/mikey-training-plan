// Serves the private season data from the SEASON_DATA environment variable.
// The password gate in middleware.js runs before this, so the data never ships in the public repo.
export default function handler(req, res) {
  const raw = process.env.SEASON_DATA;
  if (!raw) return res.status(503).json({ error: 'SEASON_DATA is not set' });
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  res.status(200).send(raw);
}
