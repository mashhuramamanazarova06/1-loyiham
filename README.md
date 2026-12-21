# PolyglotMashhura — Interactive Language Learning Platform

Static HTML/CSS/JS English learning platform with 5-language UI (`uz`, `en`, `kk`, `tg`, `prs` with Dari RTL), CEFR A1–C1 lessons, pronunciation practice, and an AI Conversation tutor powered by a Vercel serverless function (`/api/chat`).

## Testing Locally

1. Install the Vercel CLI if you haven't already:
   ```bash
   npm i -g vercel
   ```
2. Copy `.env.example` to `.env.local` and set your `AI_API_KEY`:
   ```bash
   cp .env.example .env.local
   ```
3. Start the local dev server (which serves both static files and `/api/chat`):
   ```bash
   vercel dev
   ```
4. Open `http://localhost:3000/conversation.html` in Chrome or Edge to test text + voice input/output.

> Note: Opening `conversation.html` via `file://` will load the UI, but `/api/chat` requires `vercel dev` or a Vercel deployment.

## Deploying on Vercel

1. Push your repository to GitHub and import it in **Vercel**.
2. Go to **Project Settings → Environment Variables** and add:
   - `AI_API_KEY` — your AI provider API key
   - `DAILY_REQUEST_CAP` — e.g. `500` (optional, defaults to `500`)
   - `AI_MODEL` — e.g. `gpt-4o-mini` (optional, defaults to `gpt-4o-mini`)
3. Redeploy from the **Deployments** tab (**Redeploy**) so the serverless function receives the new environment variables.
