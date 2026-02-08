# AI Analytics Dashboard

> Upload any dataset and get instant AI-powered charts, insights, and natural language queries.

## Live Demo

[View Demo](https://ai-analytics-dashboard.vercel.app)

## Features

- **Upload Any Dataset** -- CSV, Excel (.xlsx), JSON with drag-and-drop
- **AI-Powered Analysis** -- Gemini 2.5 Flash generates summary stats and chart recommendations
- **Auto-Generated Charts** -- Bar, line, pie, and area charts rendered automatically
- **Natural Language Queries** -- Ask questions like "What were the top products by revenue?"
- **Export** -- Download filtered data as CSV
- **Dark Mode** -- System-aware theme switching

## Tech Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4.1 + shadcn/ui
- Google Gemini 2.5 Flash (@google/genai SDK)
- Recharts + shadcn chart components
- Zod for schema validation
- Deployed on Vercel

## AI Integration

All AI features use Google Gemini 2.5 Flash via structured JSON output:

- **POST /api/analyze** -- Sends column metadata + sample rows, returns summary stats + chart configs
- **POST /api/query** -- Sends user question + dataset context, returns text answer + optional chart

## Getting Started

1. Clone the repo
2. Copy `.env.example` to `.env`
3. Add your Gemini API key
4. `npm install && npm run dev`

## Note

This is a demo application. Data is processed in-memory and not stored. Uploads are discarded when you leave.
