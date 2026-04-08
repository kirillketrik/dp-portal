#!/bin/sh
set -e
mkdir -p /app/data/media /app/data/static
uv run manage.py migrate --noinput
uv run manage.py ensure_admin
uv run manage.py collectstatic --noinput
exec uv run gunicorn portal.wsgi:application \
    --bind 0.0.0.0:8000 \
    --workers 2 \
    --timeout 120
