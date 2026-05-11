# Cadenza.ai

Adaptive music theory tutor for every instrument.

© All rights reserved — zacharia.sajanth

---

## What's in this folder

```
cadenza-ai/
├── index.html                   ← the whole frontend (UI + audio + visuals)
├── edge-functions/
│   └── api/
│       └── chat.js              ← serverless proxy that holds your API key
└── README.md                    ← this file
```

## Deploy on EdgeOne Pages — step by step

### Step 1 — Upload to GitHub

1. Sign in to **github.com**
2. Click **+** (top right) → **New repository**
3. Name it `cadenza-ai`, set to **Public**, check "Add a README file"
4. Click **Create repository**
5. Click **Add file** → **Upload files**
6. Drag the **whole contents** of this folder in (index.html AND the edge-functions folder)
7. Scroll down → **Commit changes**

### Step 2 — Connect EdgeOne Pages to your repo

1. Go to **pages.edgeone.ai** and sign in
2. Click **New Project** → **Import from Git**
3. Authorize EdgeOne to read your GitHub
4. Select your `cadenza-ai` repository
5. **Build settings:**
   - Framework preset: **None / Static**
   - Build command: *(leave empty)*
   - Output directory: *(leave empty or `/`)*
6. Click **Deploy**

Your site will go live in about a minute at something like `https://cadenza-ai.edgeone.app`.

The chat won't work yet — keep going to step 3.

### Step 3 — Add your Gemini API key (most important step)

1. In the EdgeOne console, open your project
2. Go to **Settings → Environment Variables**
3. Click **Add Variable**
4. Fill in:
   - **Name:** `GEMINI_API_KEY` (exactly this, case-sensitive)
   - **Value:** the API key you got from aistudio.google.com (the `AIza...` string)
5. Save

### Step 4 — Redeploy

The function needs to restart to pick up the new variable.

1. Go to **Deployments** in the EdgeOne console
2. Click **Redeploy** on the most recent deployment

### Step 5 — Test it

1. Visit your EdgeOne URL
2. Go through onboarding (instrument, level)
3. Ask the tutor something like "what is a C major scale"
4. You should get a response with sheet music, keyboard diagram, and a play button

If you get an error message about a missing API key, double-check that step 3 used the exact name `GEMINI_API_KEY` and that you redeployed in step 4.

## Free tier limits

Google's free Gemini tier gives you about **1,500 messages per day** across all your visitors combined. Plenty for personal projects and early launches. If you ever hit the limit, the chat pauses until midnight Pacific, then resets.

If you ever need more, you can add billing to your Google AI Studio account — pricing is very cheap ($0.075 per million tokens, basically nothing for normal use).

## Custom domain (optional)

1. In EdgeOne Pages console → your project → **Custom Domains**
2. Add your domain (e.g., `cadenza.ai`)
3. Update DNS records at your registrar as EdgeOne instructs
4. SSL is provisioned automatically

## Updating later

Push changes to GitHub → EdgeOne auto-deploys.
