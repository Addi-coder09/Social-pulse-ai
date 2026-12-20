// POST /api/bookings - "Book a Strategy Call" form on the Packages page.
const { route } = require("./_lib/http");
const v = require("./_lib/validate");
const { handleForm } = require("./_lib/submit");

module.exports = route(["POST"], (req, res) => handleForm(req, res, {
  validator: v.booking, mode: "booking", collection: "bookings",
  // Give the agent the names of the packages the visitor already added to their plan.
  extra: (d, catalog) => ({ ...d, selectedPackages: catalog.filter((p) => d.planIds.includes(p.id)).map((p) => p.name) })
}), { limit: 10 });
