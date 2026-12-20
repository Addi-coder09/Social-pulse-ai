// GET /api/packages - service packages stored in MongoDB.
const { route } = require("./_lib/http");
const { getCatalog } = require("./_lib/db");

module.exports = route(["GET"], async (req, res) => {
  const { items, source } = await getCatalog("packages");
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
  res.status(200).json({ packages: items, source });
});
