# System Architecture

## Overview

Forage is organized as a polyglot monorepo with two deployable applications under `apps/`:

- **`apps/web` (`@forage/web`)**: Next.js 16 (App Router) client application handling fridge photo uploads, inventory display, recipe browsing, and shopping list management.
- **`apps/api` (`forage-api`)**: FastAPI service exposing vision-based ingredient extraction and agentic recipe generation powered by Google Gemini.

## Request Flow

```text
[Next.js Web (:3000)]
   │
   ├── POST /scan (multipart/form-data: file)
   │        └──► FastAPI ──► FridgeChefAgent.scan_fridge() ──► Gemini Flash Vision (JSON)
   │
   └── POST /generate-recipe (application/json: inventory, preferences)
            └──► FastAPI ──► FridgeChefAgent.generate_recipe() ──► OpenAI Agents SDK ──► Gemini OpenAI-compatible bridge
```

## API Contract

### `GET /health`
Returns service health status:
```json
{ "status": "healthy" }
```

### `POST /scan`
Accepts an uploaded image (`file`) or an `image_url` and returns structured inventory items:
```json
{
  "items": [
    {
      "name": "Spinach",
      "quantity": "1 bag",
      "category": "Vegetables",
      "expires_in_days": 2
    }
  ]
}
```

### `POST /generate-recipe`
Accepts current inventory and optional preferences:
```json
{
  "inventory": [
    {
      "name": "Spinach",
      "quantity": "1 bag",
      "category": "Vegetables",
      "expires_in_days": 2
    }
  ],
  "preferences": "Quick weeknight dinner"
}
```
Returns a structured recipe:
```json
{
  "title": "Garlicky Spinach Skillet",
  "ingredients_used": ["Spinach"],
  "instructions": ["Sauté garlic...", "Wilt spinach..."],
  "time_estimate": "15 mins",
  "difficulty": "Easy",
  "why_this_recipe": "Uses up spinach expiring in 2 days."
}
```

## Configuration

| Variable | App | Default | Description |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | `apps/api` | — | Google Gemini API key |
| `CORS_ORIGINS` | `apps/api` | `["*"]` | JSON list of allowed browser origins |
| `API_HOST` | `apps/api` | `0.0.0.0` | Uvicorn bind host |
| `API_PORT` | `apps/api` | `8000` | Uvicorn bind port |
| `NEXT_PUBLIC_API_URL` | `apps/web` | `http://localhost:8000` | Backend base URL for browser requests |
