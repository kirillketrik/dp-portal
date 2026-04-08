BACKEND  := backend
FRONTEND := frontend

.PHONY: install setup migrate ensure-admin \
        dev dev-backend dev-frontend \
        build lint \
        up up-dev down down-dev logs logs-dev \
        shell-backend shell-frontend \
        backup

# ── Local ────────────────────────────────────────────────────────────────────

install:
	cd $(BACKEND) && uv sync
	cd $(FRONTEND) && pnpm install

setup: install migrate ensure-admin
	@echo "Ready. Run 'make dev-backend' and 'make dev-frontend' in separate terminals."

migrate:
	cd $(BACKEND) && uv run manage.py migrate

ensure-admin:
	cd $(BACKEND) && uv run manage.py ensure_admin

dev-backend:
	cd $(BACKEND) && uv run manage.py runserver

dev-frontend:
	cd $(FRONTEND) && pnpm dev

dev: install
	$(MAKE) dev-backend & $(MAKE) dev-frontend

lint:
	cd $(FRONTEND) && pnpm lint

# ── Docker dev ───────────────────────────────────────────────────────────────

up-dev:
	docker compose -f docker-compose.dev.yml up --build

down-dev:
	docker compose -f docker-compose.dev.yml down

logs-dev:
	docker compose -f docker-compose.dev.yml logs -f

# ── Docker prod ──────────────────────────────────────────────────────────────

up:
	docker compose up --build -d

down:
	docker compose down

logs:
	docker compose logs -f

shell-backend:
	docker compose exec backend sh

shell-frontend:
	docker compose exec frontend sh

backup:
	docker run --rm \
		-v portal_backend_data:/data \
		-v $(CURDIR):/backup \
		alpine tar czf /backup/backup-$$(date +%Y%m%d-%H%M%S).tar.gz -C /data .
	@echo "Backup saved to $(CURDIR)/backup-*.tar.gz"
