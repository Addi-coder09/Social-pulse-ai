// Tiny helpers shared by every API route: method check, rate limit, error handling.
class HttpError extends Error {
  constructor(status, message, details) { super(message); this.status = status; this.details = details; }
}

const hits = new Map(); // ip -> [timestamps]; best-effort limiter (resets on cold start)
function rateLimited(req, limit, windowMs = 60000) {
  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > limit;
}

function body(req) {
  if (req.body && typeof req.body === "object") return req.body;
  try { return JSON.parse(req.body || "{}"); } catch { throw new HttpError(400, "Invalid JSON body"); }
}

function route(methods, fn, opts = {}) {
  return async (req, res) => {
    try {
      if (!methods.includes(req.method)) {
        res.setHeader("Allow", methods.join(", "));
        throw new HttpError(405, "Method not allowed");
      }
      if (opts.limit && rateLimited(req, opts.limit)) {
        throw new HttpError(429, "Too many requests. Please wait a minute and try again.");
      }
      await fn(req, res);
    } catch (err) {
      if (err instanceof HttpError) return res.status(err.status).json({ error: err.message, details: err.details });
      console.error(err);
      res.status(500).json({ error: "Server error. Please try again." });
    }
  };
}

module.exports = { HttpError, route, body };
