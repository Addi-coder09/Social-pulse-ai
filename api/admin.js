// GET /api/admin - lists what is stored in MongoDB. Protected by the ADMIN_KEY env variable
// (sent in the "x-admin-key" header). Used by pages/html/admin.html to prove the database works.
const crypto = require("crypto");
const { route, HttpError } = require("./_lib/http");
const { getDb } = require("./_lib/db");

function sameKey(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

module.exports = route(["GET"], async (req, res) => {
  const key = process.env.ADMIN_KEY;
  if (!key) throw new HttpError(503, "ADMIN_KEY is not set on the server.");
  if (!sameKey(req.headers["x-admin-key"] || "", key)) throw new HttpError(401, "Wrong admin key.");
  const db = await getDb();
  const out = {};
  for (const name of ["bookings", "audits", "partnerships", "chats", "generations"]) {
    const col = db.collection(name);
    out[name] = { total: await col.countDocuments(), latest: await col.find().sort({ createdAt: -1 }).limit(10).toArray() };
  }
  res.status(200).json(out);
}, { limit: 20 });
