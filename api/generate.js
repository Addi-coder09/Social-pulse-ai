// POST /api/generate - home-page "AI Strategy & Caption Generator".
const { route, body } = require("./_lib/http");
const v = require("./_lib/validate");
const { runAgent } = require("./_lib/agent");
const { getCatalog, saveRecord, attachAiResult } = require("./_lib/db");

module.exports = route(["POST"], async (req, res) => {
  const input = v.generate(body(req));
  const { items: catalog } = await getCatalog("packages");
  const ai = await runAgent({ mode: "generate", input, catalog });
  const saved = await saveRecord("generations", { ...input, createdAt: new Date() });
  await attachAiResult(saved, "generations", ai);
  res.status(200).json({ reply: ai.text, source: ai.source });
}, { limit: 15 });
