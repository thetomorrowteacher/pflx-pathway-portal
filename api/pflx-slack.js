/**
 * Retired. PFLX now posts broadcasts through its own server function, which
 * checks that the sender is a signed-in host. Nothing is sent from here.
 */
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  return res.status(410).json({ ok: false, error: 'moved' });
}
