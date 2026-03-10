/**
 * /api/history  —  GET / POST
 * On Vercel, serverless functions are stateless so history is stored
 * client-side in localStorage. This endpoint is kept for completeness
 * and can be wired to a real DB (e.g. PlanetScale / Supabase) via env vars.
 */
module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  // Return empty — client manages history via localStorage
  res.json([]);
};
