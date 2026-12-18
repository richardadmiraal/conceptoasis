// Kai-C: ChristmasPage ecards, saved with a short code (Dec 17, 2026).
// POST {d:"<card in #e= format>"}  -> {c:"K7Q2M"}
// GET  ?c=K7Q2M                    -> {d:"<card>"}
// The card is the same text the long #e= link carried. Cards are deleted after EXPIRES.
// Database: the Neon Postgres connected to this Vercel project (DATABASE_URL or POSTGRES_URL).
// No packages: talks to Neon over its HTTPS SQL endpoint.

const ORIGINS = ['https://www.admiraal.ca', 'https://admiraal.ca'];
const EXPIRES = '2027-01-15';
const MAX = 1500;
const ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // no 0, O, 1, I

function dbUrl() {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.NEON_DATABASE_URL || '';
}

async function sql(query, params = []) {
  const url = dbUrl();
  if (!url) throw new Error('no database');
  const host = new URL(url).hostname;
  const r = await fetch(`https://${host}/sql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Neon-Connection-String': url },
    body: JSON.stringify({ query, params }),
  });
  if (!r.ok) throw new Error('db ' + r.status);
  return (await r.json()).rows || [];
}

let ready = false;
async function setup() {
  if (ready) return;
  await sql(`CREATE TABLE IF NOT EXISTS xmas_cards (
    code text PRIMARY KEY,
    data text NOT NULL,
    created timestamptz NOT NULL DEFAULT now(),
    expires date NOT NULL
  )`);
  ready = true;
}

const { randomBytes } = require('crypto');
function code(n = 5) {
  const b = randomBytes(n);
  return Array.from(b, (x) => ABC[x % ABC.length]).join('');
}

function cors(req, res) {
  const o = req.headers.origin;
  if (ORIGINS.includes(o)) res.setHeader('Access-Control-Allow-Origin', o);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

module.exports = async function handler(req, res) {
  cors(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  try {
    await setup();
    if (req.method === 'GET') {
      const c = String(req.query.c || '').toUpperCase();
      if (!/^[2-9A-HJ-NP-Z]{5,8}$/.test(c)) return res.status(400).json({ error: 'bad code' });
      const rows = await sql('SELECT data FROM xmas_cards WHERE code = $1 AND expires >= CURRENT_DATE', [c]);
      if (!rows.length) return res.status(404).json({ error: 'not found' });
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.status(200).json({ d: rows[0].data });
    }
    if (req.method === 'POST') {
      if (!ORIGINS.includes(req.headers.origin)) return res.status(403).json({ error: 'origin' });
      let body = req.body;
      if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
      const d = String((body && body.d) || '');
      if (!d || d.length > MAX) return res.status(400).json({ error: 'size' });
      await sql('DELETE FROM xmas_cards WHERE expires < CURRENT_DATE');
      for (let i = 0; i < 5; i++) {
        const c = code(i < 3 ? 5 : 6);
        const rows = await sql(
          'INSERT INTO xmas_cards (code, data, expires) VALUES ($1, $2, $3) ON CONFLICT (code) DO NOTHING RETURNING code',
          [c, d, EXPIRES]
        );
        if (rows.length) return res.status(200).json({ c });
      }
      return res.status(500).json({ error: 'busy' });
    }
    return res.status(405).json({ error: 'method' });
  } catch (e) {
    return res.status(503).json({ error: 'unavailable' });
  }
};
