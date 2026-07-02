FROM python:3.12-slim AS builder

WORKDIR /app

# Install uv
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv

# Copy dependency files
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --project pyproject.toml

# Copy application code
COPY app/ ./app/

# Runtime stage
FROM python:3.12-slim

WORKDIR /app

# Copy virtual env from builder
COPY --from=builder /app/.venv /app/.venv

# Copy application code
COPY --from=builder /app/app /app/app

# Copy pyproject.toml for litestar autodetection
COPY pyproject.toml ./

ENV PATH="/app/.venv/bin:$PATH"

EXPOSE 8000

CMD ["litestar", "run", "--app", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
