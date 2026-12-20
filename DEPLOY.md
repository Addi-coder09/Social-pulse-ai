# Deploy in ~10 minutes

## 1. MongoDB Atlas (free)
1. https://cloud.mongodb.com -> create a free **M0** cluster.
2. **Database Access** -> Add user (username + password). Save the password.
3. **Network Access** -> Add IP Address -> **Allow access from anywhere (0.0.0.0/0)**. (Required for Vercel.)
4. **Connect -> Drivers** -> copy the connection string. Replace `<password>` with your password.
   Example: `mongodb+srv://user:PASS@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
   (If the password has special characters like @ or #, URL-encode them.)

## 2. AI key (free)
Get a Gemini key at https://aistudio.google.com/apikey (or use an Anthropic key). Without a key the site still works, using offline fallback answers, but the AI will not be real.

## 3. Push to GitHub
Unzip this project, then in the folder:
```
git init
git add .
git commit -m "Assignment 4"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## 4. Vercel
1. https://vercel.com -> **Add New -> Project** -> import the repo.
2. Framework Preset: **Other**. Leave build settings empty (`vercel.json` already sets them).
3. **Environment Variables** (add before deploying):
   - `MONGODB_URI` = your Atlas connection string
   - `GEMINI_API_KEY` = your key (or `ANTHROPIC_API_KEY`)
   - `ADMIN_KEY` = any long password you choose
4. Click **Deploy**.
   (Alternative without GitHub: install the CLI `npm i -g vercel`, then run `vercel --prod` in the folder.)

## 5. Verify
- Open `https://YOUR-APP.vercel.app/api/health` -> should show `"database":"connected"` and `"ai":"gemini"`.
- Use the home-page generator, the chat bubble, the booking form, and both validation forms.
- Open `/pages/html/admin.html`, enter `ADMIN_KEY` -> your submissions appear (proof of MongoDB).
- Put the live URL in README.md.

## Troubleshooting
| Symptom | Fix |
|---|---|
| health says `database: error` | Atlas Network Access must allow 0.0.0.0/0; check password/URL-encoding in `MONGODB_URI` |
| Replies say "Offline fallback" | Missing/invalid `GEMINI_API_KEY`; add it and **redeploy** (env changes need a redeploy) |
| Forms say "database is not connected yet" | Same as the first row |
| 404 on `/api/...` | Project root must be the folder containing `api/` and `public/` |
