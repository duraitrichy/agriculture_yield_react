# Agriculture Yield Prediction — React + Node.js

> AI-powered crop yield prediction for Tamil Nadu farmers.  
> Converted from Flask + XAMPP to React (Vite) + Node.js serverless for Vercel deployment.

---

## Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Frontend   | React 18, React Router v6, Vite                 |
| Backend    | Vercel Serverless Functions (Node.js)           |
| AI Chat    | Google Gemini API (`gemini-2.5-flash`)          |
| ML Model   | JavaScript formula (ported from scikit-learn RF)|
| History    | `localStorage` (no database needed)            |

---

## Project Structure

```
agriculture_yield_react/
├── api/                  # Vercel serverless functions
│   ├── districts.js      # GET  /api/districts
│   ├── crops.js          # GET  /api/crops
│   ├── predict.js        # POST /api/predict
│   ├── chat.js           # POST /api/chat  (Gemini AI)
│   └── history.js        # stub (client uses localStorage)
├── public/               # Static assets (images, gif)
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ChatBot.jsx
│   │   └── LoadingOverlay.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── PredictionResult.jsx
│   │   └── History.jsx
│   ├── styles/style.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── server.js             # Express wrapper for local dev only
├── vercel.json
└── package.json
```

---

## Local Development

### 1. Clone / navigate to the project
```bash
cd C:\xampp\htdocs\agriculture_yield_react
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
copy .env.example .env
```
Edit `.env` and add your Gemini API key:
```
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 4. Start development server
```bash
npm run dev
```
This starts:
- Vite dev server on http://localhost:5173
- Express API server on http://localhost:3001
- Vite proxies `/api/*` requests to Express automatically

---

## Deploy to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option B — GitHub + Vercel Dashboard
1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Vercel auto-detects Vite; no build configuration needed
4. Add environment variable in dashboard:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** your Gemini API key
5. Click **Deploy**

---

## Environment Variables

| Variable        | Required | Description                          |
|-----------------|----------|--------------------------------------|
| `GEMINI_API_KEY`| Optional | Google Gemini AI key for chatbot     |

> The chatbot works without the API key — it uses built-in fallback responses.

---

## Prediction Formula

The yield is calculated using the same formula used to train the original Random Forest model:

```
yield (kg/ha) = base_yield
  + (rainfall    - 900)  × 0.1
  + (temperature - 28)   × 10
  + (soil_ph     - 6.5)  × 100
  + (nitrogen    - 250)  × 0.5
  + (phosphorus  - 50)   × 1.0
  + (potassium   - 200)  × 0.3
```

**Base yields per hectare:**

| Crop        | Base Yield (kg/ha) |
|-------------|-------------------|
| Rice        | 2,500             |
| Sugar Cane  | 28,329            |
| Banana      | 14,164.5          |
| Ground Nut  | 1,500             |
| Cotton      | 500               |
| Sun Flower  | 800               |

---

## Features

- Yield prediction for 6 Tamil Nadu crops across 32 districts
- 6-second animated green neon progress bar during prediction
- AI chatbot (Gemini) for agriculture queries in Tamil Nadu context
- Prediction history saved in browser localStorage
- Fully responsive design
- Neon UI effects, 3D buttons, floating chatbot widget
- Zero database — runs entirely serverless on Vercel

---

## Credits

Developed by **GAYATHRI S** — M.E (CSE - Specialization in Networks)
