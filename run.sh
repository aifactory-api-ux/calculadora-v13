#!/bin/bash

set -e

echo "Building and starting Calculator frontend..."

docker compose build

docker compose up -d

echo "Waiting for service to be healthy..."
sleep 5

for i in {1..30}; do
  if curl -f http://localhost:3000 > /dev/null 2>&1; then
    echo ""
    echo "=========================================="
    echo "Calculator is running at: http://localhost:3000"
    echo "=========================================="
    exit 0
  fi
  echo "Waiting for service..."
  sleep 2
done

echo "Service failed to start. Check logs with: docker compose logs"
exit 1
