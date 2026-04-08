# Портал «Допризывная подготовка»

Django 6 + Next.js 16 · уч. портал Лицея МВД Республики Беларусь.

---

## Структура проекта

```
portal/
├── backend/          # Django REST API
├── frontend/         # Next.js приложение
├── nginx/            # nginx.conf для прода
├── docker-compose.yml          # prod
├── docker-compose.dev.yml      # dev
├── .env.example                # шаблон env для dev
└── .env.prod.example           # шаблон env для prod
```

---

## Локальная разработка (без Docker)

### Требования
- Python ≥ 3.12, [uv](https://github.com/astral-sh/uv)
- Node.js ≥ 20, pnpm ≥ 10

### Запуск

```bash
# 1. Зависимости
make install

# 2. Миграции + создание администратора
#    Нужен файл backend/.env с DJANGO_SECRET_KEY, ADMIN_USERNAME, ADMIN_PASSWORD
cp .env.example backend/.env

make setup

# 3. Запуск (два терминала)
make dev-backend    # http://localhost:8000
make dev-frontend   # http://localhost:3000
```

Формат `backend/.env`:
```env
DJANGO_SECRET_KEY=any-dev-secret
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin
```

---

## Docker — разработка (`docker-compose.dev.yml`)

Горячая перезагрузка кода без пересборки образов.

### Требования
- Docker ≥ 24, Docker Compose V2

### Запуск

```bash
# 1. Создать .env из шаблона
cp .env.example .env
# Отредактировать .env: задать DJANGO_SECRET_KEY, ADMIN_USERNAME, ADMIN_PASSWORD

# 2. Поднять сервисы
docker compose -f docker-compose.dev.yml up --build
```

| Адрес                    | Описание           |
|--------------------------|--------------------|
| http://localhost:3000    | Сайт               |
| http://localhost:3000/admin | Админка         |
| http://localhost:8000    | Django API (прямой)|

### Остановка
```bash
docker compose -f docker-compose.dev.yml down
```

---

## Docker — продакшн (`docker-compose.yml`)

nginx (порт 80) → Next.js + gunicorn. Данные хранятся в именованном томе `backend_data`.

### Требования
- Docker ≥ 24, Docker Compose V2
- Открытый порт 80 на сервере

### Запуск

```bash
# 1. Создать .env.prod из шаблона
cp .env.prod.example .env.prod
# Обязательно задать:
#   DJANGO_SECRET_KEY  — длинная случайная строка
#   ALLOWED_HOSTS      — домен(ы) через запятую, напр. example.com
#   CORS_ALLOWED_ORIGINS — полный URL(ы) через запятую, напр. https://example.com
#   ADMIN_USERNAME / ADMIN_PASSWORD
#   NEXT_PUBLIC_BACKEND_URL — публичный адрес сайта, напр. http://example.com

# 2. Собрать и запустить
docker compose up --build -d

# 3. Проверить логи
docker compose logs -f
```

Сайт будет доступен на **http://your-domain** (порт 80).

### Обновление приложения

```bash
git pull
docker compose up --build -d
```

### Резервная копия данных

SQLite и медиафайлы хранятся в томе `backend_data`:
```bash
# Найти путь к тому
docker volume inspect portal_backend_data

# Простой бэкап
docker run --rm \
  -v portal_backend_data:/data \
  -v $(pwd):/backup \
  alpine tar czf /backup/backup-$(date +%Y%m%d).tar.gz -C /data .
```

### Остановка
```bash
docker compose down          # сохранить данные
docker compose down -v       # удалить данные (осторожно!)
```

---

## Переменные окружения

| Переменная               | Обязательна | Описание |
|--------------------------|-------------|----------|
| `DJANGO_SECRET_KEY`      | да          | Секретный ключ Django |
| `ALLOWED_HOSTS`          | prod        | Допустимые хосты через запятую |
| `CORS_ALLOWED_ORIGINS`   | prod        | Разрешённые origin'ы через запятую |
| `ADMIN_USERNAME`         | да          | Логин администратора |
| `ADMIN_PASSWORD`         | да          | Пароль администратора |
| `NEXT_PUBLIC_BACKEND_URL`| да          | URL бэкенда (доступный браузеру) |

> **prod**: `NEXT_PUBLIC_BACKEND_URL` задаётся в `.env.prod` и передаётся как `--build-arg` при сборке образа фронтенда. Значение должно быть публичным адресом сайта — им пользуется как браузер, так и Next.js SSR через внутренний proxy nginx.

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
