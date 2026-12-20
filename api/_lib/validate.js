// Server-side validation (never trust the browser). Mirrors the client-side rules.
const { HttpError } = require("./http");

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PK_PHONE = /^03[0-9]{9}$/;
const POSTAL = /^[0-9]{5}$/;

const clean = (v, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function fail(errors) {
  if (errors.length) throw new HttpError(400, "Validation failed", errors);
}

function booking(b) {
  const out = {
    name: clean(b.name, 100), email: clean(b.email, 150), category: clean(b.category, 30),
    notes: clean(b.notes, 1000),
    planIds: Array.isArray(b.planIds) ? [...new Set(b.planIds.map(Number).filter(Number.isInteger))].slice(0, 10) : []
  };
  const e = [];
  if (out.name.length < 2) e.push("Name must be at least 2 characters.");
  if (!EMAIL.test(out.email)) e.push("Enter a valid email.");
  if (!["ecommerce", "restaurant", "realestate", "other"].includes(out.category)) e.push("Pick a business category.");
  fail(e);
  return out;
}

function audit(b) {
  const out = {
    name: clean(b.name, 100), email: clean(b.email, 150), phone: clean(b.phone, 20),
    budget: Number(b.budget), platform: clean(b.platform, 20), goal: clean(b.goal, 20)
  };
  const e = [];
  if (out.name.length < 3) e.push("Name must be at least 3 characters.");
  if (!EMAIL.test(out.email)) e.push("Enter a valid email.");
  if (!PK_PHONE.test(out.phone)) e.push("Phone must be 11 digits starting with 03.");
  if (!(out.budget >= 100 && out.budget <= 50000)) e.push("Budget must be between $100 and $50,000.");
  if (!["meta", "tiktok", "google"].includes(out.platform)) e.push("Pick a platform.");
  if (!["sales", "leads", "awareness"].includes(out.goal)) e.push("Pick a goal.");
  fail(e);
  return out;
}

function partnership(b) {
  const addons = Array.isArray(b.addons) ? b.addons.map((a) => clean(a, 20)) : [];
  const out = {
    brand: clean(b.brand, 100), email: clean(b.email, 150), postalCode: clean(b.postalCode, 10),
    posts: Number(b.posts), niche: clean(b.niche, 20), addons
  };
  const e = [];
  if (out.brand.length < 2) e.push("Brand name must be at least 2 characters.");
  if (!EMAIL.test(out.email)) e.push("Enter a valid email.");
  if (!POSTAL.test(out.postalCode)) e.push("Postal code must be 5 digits.");
  if (!(out.posts >= 4 && out.posts <= 100)) e.push("Posts per month must be between 4 and 100.");
  if (!["fashion", "tech", "food"].includes(out.niche)) e.push("Pick a niche.");
  if (!addons.length || !addons.every((a) => ["reels", "voiceover", "analytics"].includes(a))) e.push("Pick at least one add-on.");
  fail(e);
  return out;
}

function generate(b) {
  const out = { niche: clean(b.niche, 80), businessName: clean(b.businessName, 80), details: clean(b.details, 300) };
  if (out.niche.length < 2) throw new HttpError(400, "Please choose a niche.");
  return out;
}

function chat(b) {
  const history = Array.isArray(b.messages) ? b.messages : [];
  const messages = history
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 800) }))
    .filter((m) => m.content)
    .slice(-10);
  while (messages.length && messages[0].role !== "user") messages.shift(); // providers need a user turn first
  if (!messages.length || messages[messages.length - 1].role !== "user") throw new HttpError(400, "Send a message first.");
  return { messages, sessionId: clean(b.sessionId, 60) };
}

module.exports = { booking, audit, partnership, generate, chat };
