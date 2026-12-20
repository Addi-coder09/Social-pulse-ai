# Code explanation (requirement 5a/5b - for viva)

## How data flows
Browser form -> `fetch('/api/...')` (api.js) -> serverless function (`api/*.js`) -> validate (`validate.js`)
-> save to MongoDB (`db.js`) -> ask AI agent (`agent.js`) -> save AI reply -> JSON back -> shown in page (`SP.showResult`).

## Front end (`public/`)
- **index.js (A3)**: builds navbar/footer with DOM methods on every page; lazy-loads images that have `data-src` when they scroll into view.
- **api.js**: `SP.request/get/post` wrap `fetch` and JSON; `renderText` shows AI text with `textContent` (safe from HTML injection); `submitToAgent` disables the button, posts, shows the reply or error.
- **chat.js**: builds the chat bubble UI, keeps `history`, posts it to `/api/chat`, shows the reply.
- **home-ai.js**: home generator form -> `/api/generate`.
- **pages/js/packages.js (A3 + A4)**: packages array (fallback) replaced by data from `/api/packages`; `.filter()` search/category, `.sort()`, event delegation + `.find()` for "Add to Plan", `.reduce()` for total; booking form sends selected plan ids to `/api/bookings`.
- **pages/js/portfolio.js**: renders case studies from `/api/portfolio` (fallback list if offline).
- **formValidation/036_ahsan.js, 048_abdurRehman.js (A3 + A4)**: unchanged validation (RegEx, ranges, focus/blur/change/submit events); when valid, data goes to `/api/audits` or `/api/partnerships` instead of an alert.
- **pages/js/admin.js**: sends `x-admin-key` header to `/api/admin`, builds a table per collection.

## Back end (`api/`)
- **_lib/http.js**: `route()` wrapper = method check, simple rate limit per IP, uniform error JSON. `HttpError` carries a status code.
- **_lib/validate.js**: server-side copy of the validation rules (browser checks can be bypassed). Trims and length-limits every string.
- **_lib/db.js**: `getDb()` opens one MongoClient and caches it on `global` (serverless reuse). `getCatalog()` reads packages/portfolio and inserts the seed data on first run; falls back to `seed.js` if the DB is down. `saveRecord()`/`attachAiResult()` insert a document then add the AI reply to it.
- **_lib/agent.js**: `runAgent()` builds the prompt, calls Gemini or Claude over REST using `fetch`, returns `{text, source}`; any failure returns a rule-based fallback.
- **_lib/submit.js**: the shared "validate -> save -> agent -> update -> respond" flow used by bookings/audits/partnerships.
- **admin.js**: compares the header with `ADMIN_KEY` using `crypto.timingSafeEqual`.
- **health.js**: pings MongoDB and reports which AI provider is active.

## Security choices
Secrets only in Vercel env vars; server validation; length limits; `textContent` instead of `innerHTML`; prompt-injection delimiting (`<data>`); rate limiting; admin key; the AI is told to give estimates not guarantees.

## MongoDB collections
packages, portfolio (catalogue) | bookings, audits, partnerships (form submissions + AI reply) | chats, generations (AI usage log).
