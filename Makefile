COMPOSE_DEV  := docker compose -f docker-compose.dev.yml
COMPOSE_PROD := docker compose

.PHONY: help \
        dev dev-build dev-down dev-logs dev-ps \
        dev-shell-backend dev-shell-frontend dev-db \
        dev-migrate dev-admin dev-makemigrations dev-shell \
        up build down logs ps restart \
        shell-backend shell-frontend db \
        backup

help:
	@echo ""
	@echo "  DEV"
	@echo "    make dev                     – поднять dev (с пересборкой)"
	@echo "    make dev-build               – пересобрать образы"
	@echo "    make dev-down                – остановить"
	@echo "    make dev-logs [s=service]    – логи (всех или одного сервиса)"
	@echo "    make dev-ps                  – статус контейнеров"
	@echo "    make dev-shell-backend       – sh в backend"
	@echo "    make dev-shell-frontend      – sh в frontend"
	@echo "    make dev-db                  – psql в dev-базе"
	@echo "    make dev-migrate             – применить миграции"
	@echo "    make dev-makemigrations      – создать миграцию (app=<name>)"
	@echo "    make dev-admin               – создать/обновить администратора"
	@echo "    make dev-shell               – Django shell"
	@echo ""
	@echo "  PROD"
	@echo "    make up                      – поднять prod (с пересборкой)"
	@echo "    make build                   – пересобрать образы"
	@echo "    make down                    – остановить"
	@echo "    make logs [s=service]        – логи (всех или одного сервиса)"
	@echo "    make ps                      – статус контейнеров"
	@echo "    make restart                 – перезапустить все сервисы"
	@echo "    make shell-backend           – sh в backend"
	@echo "    make shell-frontend          – sh в frontend"
	@echo "    make db                      – psql в prod-базе"
	@echo "    make backup                  – резервная копия БД"
	@echo ""

# ── Dev ──────────────────────────────────────────────────────────────────────

dev:
	$(COMPOSE_DEV) up --build

dev-build:
	$(COMPOSE_DEV) build

dev-down:
	$(COMPOSE_DEV) down

dev-logs:
	$(COMPOSE_DEV) logs -f $(s)

dev-ps:
	$(COMPOSE_DEV) ps

dev-shell-backend:
	$(COMPOSE_DEV) exec backend sh

dev-shell-frontend:
	$(COMPOSE_DEV) exec frontend sh

dev-db:
	$(COMPOSE_DEV) exec db psql -U $${POSTGRES_USER:-portal} $${POSTGRES_DB:-portal}

dev-migrate:
	$(COMPOSE_DEV) exec backend uv run manage.py migrate

dev-makemigrations:
	$(COMPOSE_DEV) exec backend uv run manage.py makemigrations $(app)

dev-admin:
	$(COMPOSE_DEV) exec backend uv run manage.py ensure_admin

dev-shell:
	$(COMPOSE_DEV) exec backend uv run manage.py shell

# ── Prod ─────────────────────────────────────────────────────────────────────

up:
	$(COMPOSE_PROD) up --build -d

build:
	$(COMPOSE_PROD) build

down:
	$(COMPOSE_PROD) down

logs:
	$(COMPOSE_PROD) logs -f $(s)

ps:
	$(COMPOSE_PROD) ps

restart:
	$(COMPOSE_PROD) restart

shell-backend:
	$(COMPOSE_PROD) exec backend sh

shell-frontend:
	$(COMPOSE_PROD) exec frontend sh

db:
	$(COMPOSE_PROD) exec db psql -U $${POSTGRES_USER:-portal} $${POSTGRES_DB:-portal}

backup:
	@docker run --rm \
		-v portal_postgres_data:/pgdata \
		-v $(CURDIR):/backup \
		postgres:16-alpine sh -c \
		"pg_dump -h db -U $${POSTGRES_USER:-portal} $${POSTGRES_DB:-portal} \
		 > /backup/backup-$$(date +%Y%m%d-%H%M%S).sql" 2>/dev/null || \
	docker exec $$($(COMPOSE_PROD) ps -q db) \
		pg_dump -U $${POSTGRES_USER:-portal} $${POSTGRES_DB:-portal} \
		> $(CURDIR)/backup-$$(date +%Y%m%d-%H%M%S).sql
	@echo "Backup saved."
