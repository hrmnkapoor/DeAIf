# =========================================================================
# DeAIf Backend — Dockerfile
# =========================================================================

FROM python:3.11-slim

WORKDIR /app

# Install dependencies first (separate layer so Docker can cache this
# step and skip re-installing packages every time source code changes)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the backend source code
COPY . .

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
