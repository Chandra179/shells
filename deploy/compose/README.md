# Shells web preview

The web build and Go API run under the deployment user's rootless Podman service.
The shared Caddy listener on `127.0.0.1:8080` forwards `/api/v1/*` with the full
path to port 8400 and serves the web app through port 3300. Jobs owns 8300. Both Shells ports bind to
loopback. The API uses `APP_ENVIRONMENT=prd` and `ENABLE_MOCK_API=true`.
The named volume holds the server's SQLite and Badger files. Mock data still
resets on reload. Use fictional details for onboarding.

## Install on the existing VPS

Run from the deployment account with both updated checkouts in `~/work`.
GitHub Actions builds the API and web images on main, checks both together
and publishes them to GHCR tagged with the Git commit. The installer only
pulls missing images and verifies both revision labels before switching.
If the same pair is running, retries only repeat the health checks.

For private packages, grant the deployment account read access to both
packages and authenticate once with a read-only package token using
`podman login --authfile "$HOME/.config/containers/auth.json" ghcr.io`.
Keep the auth file private. A missing image or failed login leaves the
running service alone. Cron retries with backoff while it manages Shells.

```sh
cd ~/work/shells
deploy/compose/install-service
cd ~/work/infra
sh tests/deploy-projects.sh
caddy validate --config caddy/Caddyfile
sudo install -m 0644 caddy/sites/shells.caddy /etc/caddy/sites/shells.caddy
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
curl -fsS -H 'Host: shells.chan179.com' http://127.0.0.1:8080/api/v1/me
curl -fsS -H 'Host: shells.chan179.com' http://127.0.0.1:8080/favicon.svg
```

## GitHub Actions deployment

The Shells images workflow publishes both images, then joins Tailscale with
GitHub OIDC in the production environment. The restricted SSH command accepts
only the current main SHA. After checking the containers, the installer checks
the web and API paths through Caddy. Configure the route before deployment.
A failed route check leaves healthy containers running.

For a manual retry, run Shells images on main with the redeploy input enabled.
This reuses the published images. Compare container IDs and start times before
and after the retry. Keep the shared cron installed during the pilot. The
Shells exclusion marker in ~/.local/state/infra-deploy/shells.actions prevents
cron from competing with Actions. Preserve the marker-aware runner.

## Cloudflare

For a private preview, protect the entire hostname with an Access allow policy
for the owner's email before publishing. Add `shells.chan179.com` to the existing
`infra` tunnel with service `http://127.0.0.1:8080` and no Host override.
Keep the other routes and final 404 fallback. Check the login prompt in a
private window, then verify the authenticated home screen and API.

To withdraw the preview, remove only the Shells hostname and its DNS record,
then run `systemctl --user disable --now shells.service`. Leave the shared
tunnel running for Nadir and Paradis.
