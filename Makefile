.PHONY: help install install-web install-api dev dev-api dev-web build lint test test-api clean

API_DIR := apps/api
WEB_DIR := apps/web

help: ## Show available monorepo commands
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-14s\033[0m %s\n", $$1, $$2}'

install: install-web install-api ## Install dependencies for both web and api

install-web: ## Install frontend dependencies
	npm --prefix $(WEB_DIR) install

install-api: ## Sync Python backend dependencies via uv
	cd $(API_DIR) && uv sync

dev: ## Run API and Web dev servers concurrently
	@trap 'kill 0' INT TERM EXIT; \
	$(MAKE) dev-api & \
	$(MAKE) dev-web & \
	wait

dev-api: ## Start FastAPI development server on :8000
	cd $(API_DIR) && uv run uvicorn --app-dir src fridge_chef.main:app --reload --host 0.0.0.0 --port 8000

dev-web: ## Start Next.js development server on :3000
	npm --prefix $(WEB_DIR) run dev

build: ## Build production frontend bundle
	npm --prefix $(WEB_DIR) run build

lint: ## Lint frontend codebase
	npm --prefix $(WEB_DIR) run lint

test: test-api ## Run test suites

test-api: ## Run backend unit tests
	cd $(API_DIR) && PYTHONPATH=src .venv/bin/python -m unittest discover -s tests -v

clean: ## Remove build artifacts and caches
	rm -rf $(WEB_DIR)/.next $(API_DIR)/src/fridge_chef/__pycache__ $(API_DIR)/tests/__pycache__ $(API_DIR)/.pytest_cache
