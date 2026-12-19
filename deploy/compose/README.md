# Shells web preview

The web build and Go API run under the deployment user's rootless Podman service.
The shared Caddy listener on `127.0.0.1:8080` forwards `/api/v1/*` with the full
path to port 8300 and serves the web app through port 3300. Both ports bind to
loopback. The API uses `APP_ENVIRONMENT=prd` and `ENABLE_MOCK_API=true`.
The named volume holds the server's SQLite and Badger files. Mock data still
resets on reload. Use fictional details for onboarding.

## Install on the existing VPS

Run from the deployment account with both updated checkouts in `~/work`.
The installer builds both images before switching the user service and
checks the web app, favicon, readiness and all eight API routes.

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

After the executable installer is on Shells main, refresh the shared runner
with `sh ~/work/infra/scripts/install-deploy-cron.sh`. It checks clean main
checkouts and deploys each new commit.

## Cloudflare

For a private preview, protect the entire hostname with an Access allow policy
for the owner's email before publishing. Add `shells.chan179.com` to the existing
`infra` tunnel with service `http://127.0.0.1:8080` and no Host override.
Keep the other routes and final 404 fallback. Check the login prompt in a
private window, then verify the authenticated home screen and API.

To withdraw the preview, remove only the Shells hostname and its DNS record,
then run `systemctl --user disable --now shells.service`. Leave the shared
tunnel running for Nadir and Paradis.
