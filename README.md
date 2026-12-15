# BrightSmile Dental: landing page demo

A fast Next.js landing page for a demo dental clinic. Its booking form saves each lead to a Google Sheet and emails the owner instantly. It's built as an Upwork portfolio piece.

- **Stack:** Next.js (App Router), React, TypeScript, plain CSS, Google Apps Script.
- **Lead flow:** form → Netlify Forms (stores every lead, spam filtering, email alerts). Optionally also → `/api/lead` → Google Apps Script → Google Sheet row plus email.
- **Hosting:** Netlify. The Google Sheet step is optional: without `SHEET_WEBHOOK_URL`, leads still go to Netlify Forms.

## Optional: copy leads to a Google Sheet

1. Open [sheets.new](https://sheets.new), then **Extensions → Apps Script**. On a phone, turn on **Desktop site** first.
2. Paste everything from [`apps-script/Code.gs`](apps-script/Code.gs), set `NOTIFY_EMAIL` to your email, and save.
3. **Deploy → New deployment → Web app**. Set *Execute as* to **Me** and *Who has access* to **Anyone**. Approve Google's prompt, tapping **Advanced → Go to project**.
4. Copy the Web app URL (it ends in `/exec`). In Netlify go to **Project configuration → Environment variables** and add `SHEET_WEBHOOK_URL` with that URL as its value. Then redeploy.

## Email alerts for new leads

In Netlify go to **Forms → Form notifications → Add notification → Email notification**, then choose the `appointment` form.

## Run on a laptop

```bash
npm install
cp .env.example .env.local   # paste your web app URL into it
npm run dev                  # open http://localhost:3000
```
