#!/bin/sh
set -e

echo "Waiting for PostgreSQL at ${POSTGRES_HOST}:${POSTGRES_PORT}..."
until pg_isready -h "${POSTGRES_HOST:-db}" -p "${POSTGRES_PORT:-5432}" -U "${POSTGRES_USER:-portal}" -q; do
    sleep 1
done
echo "PostgreSQL is ready."

uv run manage.py migrate --noinput
uv run manage.py ensure_admin
uv run manage.py collectstatic --noinput
exec uv run gunicorn portal.wsgi:application \
    --bind 0.0.0.0:8000 \
    --workers 2 \
    --timeout 120
