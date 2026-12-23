# Forage

AI-powered zero-waste kitchen studio that scans fridge photos with Gemini Vision and generates tailored recipes via an agentic backend.

## Repository Structure

```text
.
├── apps/
│   ├── api/                      # FastAPI + Gemini Vision + OpenAI Agents SDK
│   │   ├── src/
│   │   │   └── fridge_chef/
│   │   │       ├── __init__.py
│   │   │       ├── main.py       # FastAPI app & HTTP routes
│   │   │       ├── config.py     # Pydantic Settings configuration
│   │   │       ├── schemas.py    # Request/response Pydantic models
│   │   │       └── agent.py      # FridgeChefAgent (Vision + Chef Pappy)
│   │   ├── tests/
│   │   │   └── test_health.py    # API smoke tests
│   │   ├── .env.example
│   │   ├── .python-version
│   │   ├── pyproject.toml
│   │   └── uv.lock
│   └── web/                      # Next.js 16 + React 19 + Tailwind CSS v4
│       ├── public/
│       ├── src/app/
│       │   ├── page.tsx          # Landing page
│       │   ├── auth/page.tsx     # Auth flow
│       │   └── dashboard/page.tsx# Fridge scanner, inventory, cookbook, market
│       ├── .env.example
│       ├── next.config.ts
│       ├── package.json
│       └── tsconfig.json
├── docs/
│   └── architecture.md           # System architecture & API contract
├── .editorconfig
├── .env.example
├── .gitignore
├── Makefile                      # Unified dev/build/test workflow
└── package.json                  # Root workspace scripts
```

## Prerequisites

- **Node.js** `>= 20` and **npm**
- **Python** `>= 3.13` and **[uv](https://docs.astral.sh/uv/)**
- A **Google Gemini API key**

## Quick Start

1. **Configure environment variables**:
   ```bash
   cp apps/api/.env.example apps/api/.env
   # Edit apps/api/.env and set GEMINI_API_KEY
   ```

2. **Install dependencies**:
   ```bash
   make install
   ```

3. **Run both services locally**:
   ```bash
   make dev
   ```
   - Web UI: `http://localhost:3000`
   - API + OpenAPI docs: `http://localhost:8000` / `http://localhost:8000/docs`

## Common Commands

| Command | Description |
| --- | --- |
| `make dev` | Run FastAPI (`:8000`) and Next.js (`:3000`) concurrently |
| `make dev-api` | Run only the FastAPI backend with hot reload |
| `make dev-web` | Run only the Next.js frontend |
| `make build` | Production build for `apps/web` |
| `make lint` | Run ESLint on `apps/web` |
| `make test` | Run backend unit tests |
| `make clean` | Clean build and cache directories |

## Documentation

See [docs/architecture.md](docs/architecture.md) for system architecture and API contract details.
