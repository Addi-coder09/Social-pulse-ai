# SocialPulse.ai - AI Social Media Marketing Agency (Assignment 4)

Group: Ahsan Sharif (036) & Abdur Rehman (048)
Live URL:  https://social-pulse-ai-eight.vercel.app/formValidation/048_abdurRehman.html

Full-scale version of our A1-A3 website: HTML/CSS/JavaScript front end + serverless back end
with an **AI agent**, **MongoDB Atlas** database, deployed on **Vercel**.

## Requirement checklist

| # | Requirement | Where it is |
|---|-------------|-------------|
| 1 | Fully functional website (HTML, CSS, JS) | `public/` (Home, Packages, Portfolio, 2 validated forms, Admin) |
| 2 | AI agent: data is passed to the agent, response displayed | `api/_lib/agent.js`; used by home generator, chat widget, booking form, audit form, partnership form |
| 3 | MongoDB Atlas integration | `api/_lib/db.js`; packages, portfolio, bookings, audits, partnerships, chats, generations |
| 4 | Deployment on Vercel | `vercel.json` + `DEPLOY.md` |
| 5a/5b | Understand + explain all code | `docs/CODE_EXPLANATION.md` |
| 5c | All prompts used | `docs/PROMPTS.md` |

## Project structure

```
public/            static website (what visitors see)
  index.html, index.css, index.js     shared navbar/footer, lazy loading (from A3)
  api.js             helper: fetch + show AI replies safely
  chat.js            floating AI chat assistant (all pages)
  home-ai.js         home-page AI strategy generator
  pages/html|js/     Packages, Portfolio, Admin pages and scripts
  formValidation/    Ahsan's audit form, Abdur's partnership form
api/               Vercel serverless functions (Node.js)
  _lib/              agent.js, db.js, validate.js, http.js, seed.js, submit.js
  packages, portfolio, generate, chat, bookings, audits, partnerships, admin, health
scripts/selftest.js  offline test of every API route
```

## Run the self-test
`node scripts/selftest.js` (no database or key needed)

## Deploy
See **DEPLOY.md** (about 10 minutes).
