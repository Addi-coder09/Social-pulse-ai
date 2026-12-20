// POST /api/chat - floating chatbot. Receives the conversation, returns the agent's reply.
const { route, body } = require("./_lib/http");
const v = require("./_lib/validate");
const { runAgent } = require("./_lib/agent");
const { getCatalog, saveRecord } = require("./_lib/db");

module.exports = route(["POST"], async (req, res) => {
  const { messages, sessionId } = v.chat(body(req));
  const { items: catalog } = await getCatalog("packages");
  const ai = await runAgent({ mode: "chat", messages, catalog });
  await saveRecord("chats", {
    sessionId, user: messages[messages.length - 1].content, reply: ai.text, aiSource: ai.source, createdAt: new Date()
  });
  res.status(200).json({ reply: ai.text, source: ai.source });
}, { limit: 20 });
