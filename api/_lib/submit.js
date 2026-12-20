// Shared flow for every form: validate -> save to MongoDB -> ask the AI agent -> save reply -> return reply.
const { body } = require("./http");
const { runAgent } = require("./agent");
const { getCatalog, saveRecord, attachAiResult } = require("./db");

async function handleForm(req, res, { validator, mode, collection, extra }) {
  const data = validator(body(req));
  const { items: catalog } = await getCatalog("packages");
  const input = extra ? extra(data, catalog) : data;
  const saved = await saveRecord(collection, { ...data, createdAt: new Date() });
  const ai = await runAgent({ mode, input, catalog });
  await attachAiResult(saved, collection, ai);
  res.status(200).json({ ok: true, saved: Boolean(saved), reply: ai.text, source: ai.source });
}

module.exports = { handleForm };
