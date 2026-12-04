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

The script creates three tabs by itself: **Users**, **Sessions**, **Docs**, **Shared**.
If you edit Code.gs later: Deploy → Manage deployments → ✏ → Version: *New version* → Deploy.

## 2. Put it online
Upload the whole folder to any static host: GitHub Pages, Netlify (drag-and-drop), or Cloudflare Pages. All free.

## 3. Add your content
- **Quizzes / PDFs / Word files:** drop them in `quizzes/` or `files/`, then add a line in `data/hub-data.js`.
- **Formulas:** they come from your original tracker (1,564 formulas, images in `data/fimg-*.js`). Don't rename those files.
- **Site name:** `SITE_NAME` in `js/config.js`.

## How accounts & progress work
- Sign-up = username + password. Passwords are never stored — only a random salt and a 1,000-round SHA-256 hash.
- 5 wrong passwords lock that username for 10 minutes. Sessions last 30 days.
- Formula progress is saved to the **Docs** tab and merges across devices (newest change wins).
- **Forgotten password:** open Apps Script, find `resetPassword`, type the username and a new password at the top of it, pick `resetPassword` in the function dropdown and press Run. Progress is kept. (Or delete their row in the *Users* tab and let them sign up again.)
- **Updating an existing site:** replace all files, keep your `js/config.js` and `data/hub-data.js`, paste the new `Code.gs`, run `setup`, then Deploy → Manage deployments → Edit → New version. You can delete the old **Progress** tab.

## Honest limits
- Login protects *accounts and progress*, not the files. Quizzes, PDFs and Word files on a static host can be opened by anyone who has the direct link.
- Google Apps Script is free but slow (1–2 s per sign-in) and has daily quotas — fine for a class or group, not for thousands of users.
- Don't share the Google Sheet with students: it holds usernames and password hashes.

## Adding formulas for everyone
- Open Formulas → **Add**. Formulas you add are saved in the **Shared** tab of your Sheet and show up for every user (Library + daily review), in the order you add them, after the built-in ones.
- Only the owner can add/edit/delete. By default the owner is the **first account in the Users tab**. To choose someone else, edit `var ADMINS = ['your_username'];` at the top of `Code.gs`, save, and redeploy (Deploy → Manage deployments → Edit → New version).
- Write the formula in LaTeX, e.g. `q=-kA\frac{dT}{dx}`; a live preview shows under the box.
