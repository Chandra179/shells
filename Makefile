.PHONY: server-run dev migrate-up migrate-down api-run api-build mobile-install mobile-web run

# Override COMPOSE_FILE or DATABASE_URL on the make command line if needed.
COMPOSE_FILE ?= infra/compose.yaml
DATABASE_URL ?= postgres://postgres:postgres@localhost:5432/digital_bank?sslmode=disable

# Bring up Postgres + Traefik + the Go API for local development with Podman.
dev:
	podman compose -p solid-bank -f "$(COMPOSE_FILE)" up --build

# Run DB migrations with goose. Requires: go install github.com/pressly/goose/v3/cmd/goose@latest
migrate-up:
	cd apps/api && goose -dir migrations postgres "$(DATABASE_URL)" up

migrate-down:
	cd apps/api && goose -dir migrations postgres "$(DATABASE_URL)" down

# Run the Go API directly on the host (against the local Postgres container).
api-run:
	cd apps/api && DATABASE_URL="$(DATABASE_URL)" go run ./cmd/server

api-build:
	cd apps/api && go build -o bin/server ./cmd/server

mobile-install:
	cd apps/mobile && npm install

# Build and serve the mobile app in a browser (no Android/iOS toolchain needed).
mobile-web:
	cd apps/mobile && npm run web

server-run:
	cd server && APP_ENVIRONMENT=dev ENABLE_MOCK_API=true go run ./cmd/shells

# Run the demo server and the mobile app together. Ctrl-C stops both.
run:
	@trap 'kill 0' EXIT; \
	$(MAKE) server-run & \
	$(MAKE) mobile-web & \
	wait
