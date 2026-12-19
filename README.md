# Digital Bank (side project)

![solid bank](solid-bank.png)

# Solid Bank

A React Native app backed by a Go modular monolith, integrating with a
licensed BaaS partner (Brankas/Ayoconnect) rather than holding its own
banking license. See `docs/` for the architecture decisions behind this
setup.

## Run the mobile demo

The mobile app uses the Go server in `server/`. With Go 1.27 and Node 22.13+ installed, run these commands from the repository root.

```sh
make mobile-install
make run
```

Vite proxies `/api` to port 8080. For native builds, run `make server-run` and set
`API_BASE_URL` in `apps/mobile/.env` to the server origin. Use
`http://10.0.2.2:8080` on the Android emulator or `http://localhost:8080` on the iOS simulator.

The [VPS preview](deploy/compose/README.md) and `make server-run` explicitly set
`ENABLE_MOCK_API=true`. With any other value or no flag the mock routes are disabled.
The mobile app loads eight GET endpoints under `/api/v1` in parallel
at startup. Each returns HTTP 200 with [fixed JSON](server/internal/demo/).
`/me` and `/account` return objects. `/transactions`, `/pockets`, `/beneficiaries`,
`/funding-sources`, `/cards` and `/notifications` return arrays. Fixture timestamps
are millisecond offsets from app startup.

All writes stay in memory on the device. Reloading resets the demo.
PIN checks, OTP and identity verification remain local simulations. The demo handlers
use no storage, though the server still opens its normal SQLite and Badger stores.

## Original apps/api stack

- **Backend**: Go (gin, sqlx, zap, goose migrations), modular monolith under `apps/api/internal/*`
- **Frontend**: React Native + TypeScript + NativeWind (Tailwind)
- **DB**: Postgres
- **Reverse proxy**: Traefik
- **Auth**: OAuth2 + OIDC — this service is a relying party only (Auth0 today, Keycloak optionally later)
- **Observability**: OpenTelemetry-instrumented, Sentry as the current sink
- **Money integrity**: append-only `audit_log` table + a separate reconciliation service comparing the shadow ledger against the BaaS partner's records

## Repo layout

```
server/      Go server for the mobile demo
apps/
  api/       Go modular monolith (cmd/server, internal/<module>)
  mobile/    React Native + TypeScript + NativeWind app
infra/       Podman Compose stack (Postgres + Traefik + api), deployment configs
docs/        architecture notes
```

## Local development for the separate apps/api backend

Prerequisites: Podman 4.9+ with a Compose provider, Go 1.22+, Node 18+,
`goose` CLI (`go install github.com/pressly/goose/v3/cmd/goose@latest`).

```bash
# 1. Start Postgres + Traefik + the API
make dev

# 2. In another terminal, run migrations
make migrate-up

# 3. Confirm the API is up through Traefik
curl http://localhost:8088/health
```

The API runs without auth-protected routes until `OIDC_ISSUER_URL` and
`OIDC_CLIENT_ID` are set (see `infra/compose.yaml`) — wire these up
once you have an Auth0 application (or self-hosted Keycloak) configured.

The `internal/baas` package currently uses `MockClient`, an in-memory stand-in
for the real BaaS provider. Swap it for a real client behind the same
`baas.Client` interface once a BaaS contract/integration is in place — no
other package should need to change.

## What's intentionally NOT here yet

Per the architecture decisions in `docs/`: no microservices, no TigerBeetle,
no card-issuing/fulfillment service, no dedicated API gateway product, no
Kubernetes, no pnpm workspace/Turborepo (single JS package doesn't need it
yet). Add these only when a real scale/feature need forces the question —
see `docs/architecture-decisions.md`.
