// GET /api/health - quick check that the database and AI key are configured.
const { route } = require("./_lib/http");
const { getDb } = require("./_lib/db");

module.exports = route(["GET"], async (req, res) => {
  let database = "not configured";
  if (process.env.MONGODB_URI) {
    try { await (await getDb()).command({ ping: 1 }); database = "connected"; }
    catch (e) { database = "error: " + e.message.slice(0, 80); }
  }
  const ai = process.env.GEMINI_API_KEY ? "gemini" : process.env.ANTHROPIC_API_KEY ? "claude" : "fallback (no key)";
  res.status(200).json({ ok: true, database, ai });
});
