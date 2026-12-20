// POST /api/audits - Ahsan's "AI Campaign Audit" form.
const { route } = require("./_lib/http");
const v = require("./_lib/validate");
const { handleForm } = require("./_lib/submit");

module.exports = route(["POST"], (req, res) =>
  handleForm(req, res, { validator: v.audit, mode: "audit", collection: "audits" }), { limit: 10 });
