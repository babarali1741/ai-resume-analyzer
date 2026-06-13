# Resume Radiance

AI-powered Resume Analyzer built with React + Vite + Tailwind CSS, using Google Gemini for ATS scoring.

## Setup

```bash
npm install
cp .env.example .env   # add your VITE_GEMINI_API_KEY
npm run dev
```

Get a free Gemini API key: https://aistudio.google.com/app/apikey

## Build

```bash
npm run build
npm run preview
```

## Features
- Glassmorphism gradient UI
- Drag-and-drop resume upload (.txt / .md)
- Animated scanning screen
- Split-screen dashboard: resume preview + ATS score, keywords, category breakdown
