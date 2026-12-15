# BrightSmile Dental: landing page demo

A fast Next.js landing page for a demo dental clinic. Its booking form saves each lead to a Google Sheet and emails the owner instantly. It's built as an Upwork portfolio piece.

- **Stack:** Next.js (App Router), React, TypeScript, plain CSS, Google Apps Script.
- **Lead flow:** form → `/api/lead` (validation and spam honeypot) → Google Apps Script web app → Google Sheet row plus email alert.
- **Works without setup:** if `SHEET_WEBHOOK_URL` isn't set, leads are logged to the server console, so the page still runs.

## Phone setup (about 10 minutes)

### 1. Connect the Google Sheet

1. Open [sheets.new](https://sheets.new) and name the sheet `BrightSmile Leads`.
2. Open **Extensions → Apps Script**. On a phone, tap the three-dot menu and turn on **Desktop site** first.
3. Delete the starter code and paste everything from [`apps-script/Code.gs`](apps-script/Code.gs).
4. Change `NOTIFY_EMAIL` to your own email, then tap **Save**.
5. Tap **Deploy → New deployment**. Choose the type **Web app**, set *Execute as* to **Me** and *Who has access* to **Anyone**, then tap **Deploy**.
6. Approve the Google permission prompt. Google will warn that the app is unverified. Tap **Advanced → Go to project**, since this is your own script.
7. Copy the **Web app URL**, which ends in `/exec`.

### 2. Deploy on Vercel

1. Open [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import this repository. Leave all settings as they are.
3. Under **Environment Variables**, add `SHEET_WEBHOOK_URL` with the URL from step 1.7 as its value.
4. Tap **Deploy**. After about a minute you'll have a live link.

### 3. Test it

Open the live link, submit the form with a test name and number, and check that a new row appears in the sheet and that the email arrives.

If you add the variable after deploying, open **Project → Settings → Environment Variables**, add it, then **Deployments → Redeploy**.

## Run on a laptop

```bash
npm install
cp .env.example .env.local   # paste your web app URL into it
npm run dev                  # open http://localhost:3000
```
