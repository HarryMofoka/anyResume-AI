#!/usr/bin/env bash
set -euo pipefail

# Provide AUTH_SECRET via environment variable (never hardcode secrets in scripts)
: "${AUTH_SECRET:?Set AUTH_SECRET before running (e.g. export AUTH_SECRET=$(openssl rand -base64 32))}"

docker rm -f anyresume-ai 2>/dev/null || true
docker build -t anyresume-ai:local .
docker run -d \
  --name anyresume-ai \
  -p 3003:3000 \
  -e AUTH_SECRET="${AUTH_SECRET}" \
  -v ./anyresume-data:/app/data \
  anyresume-ai:local
