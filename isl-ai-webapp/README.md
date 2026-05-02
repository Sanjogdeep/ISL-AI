# ISL AI Webapp 🤟

An AI-powered **Indian Sign Language (ISL)** learning and translation web application built with React, Node.js, and Google Gemini AI. Developed at **Lovely Professional University** as part of the RLDM (Regional Language Dialect Mapper) project.

---

## Features

- **Learn Signs** — Browse ISL vocabulary with descriptions and regional translations (Hindi, Punjabi, Tamil)
- **AI Tutor Chat** — Ask anything about ISL; powered by Google Gemini 2.0 Flash
- **Translate** — Convert text ↔ ISL in multiple Indian languages
- **Quiz** — Test your ISL knowledge
- **Camera** — Webcam-based sign recognition (client-side)
- **About** — Project and RLDM system info

---

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | React 19, Vite, Tailwind CSS      |
| Backend  | Node.js, Express 5, TypeScript    |
| AI       | Google Gemini 2.0 Flash (free)    |

---

## Prerequisites

Before you begin, make sure you have installed:

- **Node.js** v18 or higher — [nodejs.org](https://nodejs.org)
- **npm** v9 or higher (comes with Node.js)
- A **Google Gemini API Key** (free) — see below

---

## Step 1 — Get a Free Gemini API Key

1. Open [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with a **personal Gmail account** (not a school/work account)
3. Click **"Create API Key"** → **"Create API key in new project"**
4. Copy the key shown on screen

> **Free tier:** 1,500 requests/day, 15 requests/minute — more than enough for personal use.

---

## Step 2 — Set Up the Project

```bash
# 1. Clone the repository (or download the ZIP)
git clone https://github.com/YOUR_USERNAME/isl-ai-webapp.git
cd isl-ai-webapp

# 2. Copy the example environment file
cp .env.example .env

# 3. Open .env and paste your API key
#    Replace: your_gemini_api_key_here
#    With:    AIzaSy...your actual key...
```

Edit `.env`:
```
GOOGLE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
PORT=3001
```

---

## Step 3 — Install Dependencies

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server && npm install && cd ..

# Install client dependencies
cd client && npm install && cd ..
```

---

## Step 4 — Run Offline (Development Mode)

```bash
npm run dev
```

This starts both the backend and frontend simultaneously:

| Service  | URL                       |
|----------|---------------------------|
| Frontend | http://localhost:5173     |
| Backend  | http://localhost:3001     |

Open **http://localhost:5173** in your browser.

---

## Running in Production Mode (Single Server)

```bash
# Build the React frontend
npm run build

# Start the Express server (serves both API + frontend)
npm start
```

Open **http://localhost:3001** in your browser.

---

## Project Structure

```
isl-ai-webapp/
├── .env.example          ← Copy to .env and add your API key
├── .gitignore
├── package.json          ← Root: runs both server + client together
│
├── server/               ← Express API backend (Node.js + TypeScript)
│   ├── src/
│   │   ├── index.ts      ← Entry point
│   │   ├── app.ts        ← Express app setup
│   │   ├── logger.ts     ← Pino logger
│   │   └── routes/
│   │       └── ai.ts     ← Gemini AI routes (/api/ai/chat, /api/ai/translate)
│   ├── package.json
│   └── tsconfig.json
│
└── client/               ← React frontend (Vite + Tailwind)
    ├── src/
    │   ├── App.tsx        ← Main app with tab navigation
    │   ├── main.tsx       ← React entry point
    │   ├── index.css      ← Global styles
    │   ├── pages/         ← All pages (Chat, Learn, Quiz, Translate, Camera, About)
    │   └── data/          ← ISL vocabulary data
    ├── index.html
    ├── vite.config.ts
    └── package.json
```

---

## Uploading to GitHub

```bash
# Inside the isl-ai-webapp folder:
git init
git add .
git commit -m "Initial commit: ISL AI Webapp"

# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/isl-ai-webapp.git
git branch -M main
git push -u origin main
```

> **Important:** Never commit your `.env` file. The `.gitignore` already excludes it.
> Only commit `.env.example` — others can copy it and add their own API key.

---

## API Endpoints

| Method | Endpoint            | Description                    |
|--------|---------------------|--------------------------------|
| GET    | /api/healthz        | Health check                   |
| POST   | /api/ai/chat        | AI tutor chat (Gemini)         |
| POST   | /api/ai/translate   | ISL ↔ language translation     |

### Chat Request Format
```json
POST /api/ai/chat
{
  "messages": [
    { "role": "user", "content": "How do I sign Hello in ISL?" }
  ]
}
```

### Translate Request Format
```json
POST /api/ai/translate
{
  "text": "I need water",
  "lang": "Hindi",
  "direction": "text2isl"
}
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `GOOGLE_API_KEY` not set | Check your `.env` file exists and has the key |
| Gemini 429 error | Use a personal Gmail for the API key, not a school account |
| Port already in use | Change `PORT=3001` in `.env` to another port |
| `npm run dev` not working | Make sure you ran `npm install` in root, server, and client |

---

## License

MIT — free to use, modify, and distribute.
