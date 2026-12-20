// GET /api/portfolio - case studies stored in MongoDB.
const { route } = require("./_lib/http");
const { getCatalog } = require("./_lib/db");

module.exports = route(["GET"], async (req, res) => {
  const { items, source } = await getCatalog("portfolio");
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
  res.status(200).json({ portfolio: items, source });
});
