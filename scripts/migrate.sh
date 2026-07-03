#!/bin/sh
# Apply alembic migrations before starting the app.
set -e

echo "Running database migrations..."
alembic upgrade head
echo "Migrations complete."