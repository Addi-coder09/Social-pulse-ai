// POST /api/partnerships - Abdur Rehman's "Creator & Brand Partnership" form.
const { route } = require("./_lib/http");
const v = require("./_lib/validate");
const { handleForm } = require("./_lib/submit");

module.exports = route(["POST"], (req, res) =>
  handleForm(req, res, { validator: v.partnership, mode: "partnership", collection: "partnerships" }), { limit: 10 });
