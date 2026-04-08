# Портал «Допризывная подготовка»

Django 6 + Next.js 16 · учебный портал Лицея МВД Республики Беларусь.

---

## Структура проекта

```
portal/
├── backend/                    # Django REST API
├── frontend/                   # Next.js приложение
├── nginx/nginx.conf            # конфиг nginx для прода
├── docker-compose.yml          # prod
├── docker-compose.dev.yml      # dev
├── .env.example                # шаблон переменных для dev
├── .env.prod.example           # шаблон переменных для prod
├── Makefile
└── justfile
```

---

## Требования

- Docker ≥ 24
- Docker Compose V2 (`docker compose`, не `docker-compose`)

---

## Dev

Горячая перезагрузка кода без пересборки образов.

```bash
# 1. Создать .env
cp .env.example .env
# Задать DJANGO_SECRET_KEY, ADMIN_USERNAME, ADMIN_PASSWORD

# 2. Запустить
make dev
# или
just dev
```

| Адрес                       | Описание            |
|-----------------------------|---------------------|
| http://localhost:3000       | Сайт                |
| http://localhost:3000/admin | Админ-панель        |
| http://localhost:8000       | Django API (прямой) |

### Полезные команды (dev)

```bash
make dev-logs                  # логи всех сервисов
make dev-logs s=backend        # логи одного сервиса
make dev-migrate               # применить миграции
make dev-makemigrations app=catalog  # создать миграцию
make dev-admin                 # пересоздать администратора
make dev-shell-backend         # sh в контейнере backend
make dev-down                  # остановить
```

```bash
just dev-logs backend          # то же через just
just dev-shell                 # Django shell
just dev-makemigrations catalog
```

---

## Prod

nginx (порт 80) → Next.js + gunicorn. Данные — в томе `backend_data`.

```bash
# 1. Создать .env.prod
cp .env.prod.example .env.prod
# Обязательно задать все переменные (см. ниже)

# 2. Запустить
make up
# или
just up
```

Сайт доступен на **http://your-domain**.

### Обновление

```bash
git pull && make up
```

### Полезные команды (prod)

```bash
make logs                      # логи всех сервисов
make logs s=backend            # логи одного сервиса
make restart                   # перезапустить сервисы
make shell-backend             # sh в контейнере backend
make backup                    # резервная копия данных
make down                      # остановить (данные сохраняются)
```

### Резервная копия

SQLite и медиафайлы хранятся в томе `backend_data`:

```bash
make backup
# или
just backup
# Файл backup-YYYYMMDD-HHMMSS.tar.gz создаётся в корне проекта
```

---

## Переменные окружения

| Переменная                | Где нужна | Описание |
|---------------------------|-----------|----------|
| `DJANGO_SECRET_KEY`       | dev, prod | Секретный ключ Django |
| `ADMIN_USERNAME`          | dev, prod | Логин администратора |
| `ADMIN_PASSWORD`          | dev, prod | Пароль администратора |
| `POSTGRES_DB`             | dev, prod | Имя базы данных (по умолчанию: `portal`) |
| `POSTGRES_USER`           | dev, prod | Пользователь PostgreSQL (по умолчанию: `portal`) |
| `POSTGRES_PASSWORD`       | dev, prod | Пароль PostgreSQL |
| `ALLOWED_HOSTS`           | prod      | Домены через запятую: `example.com` |
| `CORS_ALLOWED_ORIGINS`    | prod      | Полные URL через запятую: `https://example.com` |
| `NEXT_PUBLIC_BACKEND_URL` | prod      | Публичный адрес сайта: `http://example.com` |

> `NEXT_PUBLIC_BACKEND_URL` передаётся как build-arg при сборке фронтенда и вшивается в бандл. Должен совпадать с адресом, на котором работает nginx.

---

## Архитектура (prod)

```
Browser
  │
  ▼
nginx :80
  ├─ /api/*          → backend:8000  (gunicorn)
  ├─ /django-admin/* → backend:8000
  ├─ /static/*       → /data/static/ (Django collectstatic)
  ├─ /media/*        → /data/media/  (загруженные файлы)
  └─ /*              → frontend:3000 (Next.js)
```
