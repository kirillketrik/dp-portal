dev  := "docker compose -f docker-compose.dev.yml"
prod := "docker compose"

# Показать список команд
default:
    @just --list

# ── Dev ──────────────────────────────────────────────────────────────────────

# Поднять dev-окружение (с пересборкой)
dev:
    {{dev}} up --build

# Пересобрать dev-образы без запуска
dev-build:
    {{dev}} build

# Остановить dev-окружение
dev-down:
    {{dev}} down

# Логи dev (опционально: just dev-logs backend)
dev-logs service="":
    {{dev}} logs -f {{service}}

# Статус dev-контейнеров
dev-ps:
    {{dev}} ps

# sh в dev-backend
dev-shell-backend:
    {{dev}} exec backend sh

# sh в dev-frontend
dev-shell-frontend:
    {{dev}} exec frontend sh

# psql в dev-базе
dev-db:
    {{dev}} exec db psql -U portal portal

# Применить миграции
dev-migrate:
    {{dev}} exec backend uv run manage.py migrate

# Создать миграцию (опционально: just dev-makemigrations catalog)
dev-makemigrations app="":
    {{dev}} exec backend uv run manage.py makemigrations {{app}}

# Создать/обновить администратора
dev-admin:
    {{dev}} exec backend uv run manage.py ensure_admin

# Django shell
dev-shell:
    {{dev}} exec backend uv run manage.py shell

# ── Prod ─────────────────────────────────────────────────────────────────────

# Собрать и поднять prod
up:
    {{prod}} up --build -d

# Пересобрать prod-образы без запуска
build:
    {{prod}} build

# Остановить prod
down:
    {{prod}} down

# Логи prod (опционально: just logs backend)
logs service="":
    {{prod}} logs -f {{service}}

# Статус prod-контейнеров
ps:
    {{prod}} ps

# Перезапустить все сервисы
restart:
    {{prod}} restart

# sh в prod-backend
shell-backend:
    {{prod}} exec backend sh

# sh в prod-frontend
shell-frontend:
    {{prod}} exec frontend sh

# psql в prod-базе
db:
    {{prod}} exec db psql -U portal portal

# Резервная копия БД (SQL-дамп)
backup:
    #!/usr/bin/env sh
    set -e
    filename="backup-$(date +%Y%m%d-%H%M%S).sql"
    docker compose exec -T db \
        pg_dump -U portal portal > "$filename"
    echo "Бэкап сохранён: $filename"
