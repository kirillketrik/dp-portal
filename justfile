backend  := "backend"
frontend := "frontend"

# Показать список команд
default:
    @just --list

# ── Локальная разработка ─────────────────────────────────────────────────────

# Установить зависимости backend и frontend
install:
    cd {{backend}} && uv sync
    cd {{frontend}} && pnpm install

# Применить миграции
migrate:
    cd {{backend}} && uv run manage.py migrate

# Создать/обновить администратора из .env
ensure-admin:
    cd {{backend}} && uv run manage.py ensure_admin

# Первоначальная настройка (install + migrate + ensure-admin)
setup: install migrate ensure-admin
    @echo "Готово. Запустите 'just dev-backend' и 'just dev-frontend' в двух терминалах."

# Запустить Django dev-сервер
dev-backend:
    cd {{backend}} && uv run manage.py runserver

# Запустить Next.js dev-сервер
dev-frontend:
    cd {{frontend}} && pnpm dev

# Запустить оба сервера параллельно
dev: install
    just dev-backend & just dev-frontend

# Создать новую миграцию
makemigrations app="":
    cd {{backend}} && uv run manage.py makemigrations {{app}}

# Открыть Django shell
shell:
    cd {{backend}} && uv run manage.py shell

# Lint фронтенда
lint:
    cd {{frontend}} && pnpm lint

# ── Docker dev ───────────────────────────────────────────────────────────────

# Поднять dev-окружение с hot-reload
up-dev:
    docker compose -f docker-compose.dev.yml up --build

# Остановить dev-окружение
down-dev:
    docker compose -f docker-compose.dev.yml down

# Логи dev-окружения
logs-dev service="":
    docker compose -f docker-compose.dev.yml logs -f {{service}}

# ── Docker prod ──────────────────────────────────────────────────────────────

# Собрать и запустить prod
up:
    docker compose up --build -d

# Остановить prod
down:
    docker compose down

# Логи prod
logs service="":
    docker compose logs -f {{service}}

# Войти в контейнер backend
shell-backend:
    docker compose exec backend sh

# Войти в контейнер frontend
shell-frontend:
    docker compose exec frontend sh

# Создать резервную копию данных (SQLite + media)
backup:
    #!/usr/bin/env sh
    set -e
    filename="backup-$(date +%Y%m%d-%H%M%S).tar.gz"
    docker run --rm \
        -v portal_backend_data:/data \
        -v "$(pwd)":/backup \
        alpine tar czf /backup/$filename -C /data .
    echo "Бэкап сохранён: $filename"
