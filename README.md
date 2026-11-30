# ME Review Hub

White-UI review site: sign in → pick MESL / PIPE / MDSP (each is a hub of quizzes, terms,
elements, problem solving and PDFs) → or practice **Formulas** with saved progress.

Open `index.html` right now to try it. Until you finish step 1–2 below it runs in
**preview mode** (accounts and progress are saved in that browser only).

## 1. Connect Google Sheets (≈10 minutes, once)
1. Go to sheets.google.com → create a **new blank Sheet** (name it e.g. "Review Hub Data"). Keep it private.
2. In the Sheet: **Extensions → Apps Script**. Delete the sample code and paste all of `apps-script/Code.gs`. Save.
3. Click **Deploy → New deployment → ⚙ Select type → Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy → approve the permissions (Google will warn "unverified app" — it's your own script: Advanced → Go to project).
4. Copy the **Web app URL** (ends in `/exec`).
5. Open `js/config.js` and paste it: `API_URL: 'https://script.google.com/macros/s/…/exec'`

The script creates three tabs by itself: **Users**, **Sessions**, **Progress**.
If you edit Code.gs later: Deploy → Manage deployments → ✏ → Version: *New version* → Deploy.

## 2. Put it online
Upload the whole folder to any static host: GitHub Pages, Netlify (drag-and-drop), or Cloudflare Pages. All free.

## 3. Add your content
- **Quizzes / PDFs / Word files:** drop them in `quizzes/` or `files/`, then add a line in `data/hub-data.js`.
- **Formulas:** replace the 8 sample entries in `data/formulas-data.js` (formulas are written in LaTeX; the file explains the format). Don't change an `id` after people have studied it — their progress is saved against it.
- **Site name:** `SITE_NAME` in `js/config.js`.

## How accounts & progress work
- Sign-up = username + password. Passwords are never stored — only a random salt and a 1,000-round SHA-256 hash.
- 5 wrong passwords lock that username for 10 minutes. Sessions last 30 days.
- Progress (formula status only) is saved to the **Progress** tab and merges across devices (newest answer wins).
- **No email, so no self-service password reset.** To reset someone: delete their row in the *Users* tab; they sign up again with the same username (their progress row stays linked to that username).

## Honest limits
- Login protects *accounts and progress*, not the files. Quizzes, PDFs and Word files on a static host can be opened by anyone who has the direct link.
- Google Apps Script is free but slow (1–2 s per sign-in) and has daily quotas — fine for a class or group, not for thousands of users.
- Don't share the Google Sheet with students: it holds usernames and password hashes.
