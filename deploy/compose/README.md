# Local Shells preview

[Full](https://github.com/Chandra179/full/blob/main/deploy/vps/deployments.md)
retired the shared VPS demo. Actions builds and checks both images on the
runner. It has no publication or production step. Preserve old host data
and backups. Verify the installed service is stopped before updating
a former VPS checkout, since its unit can reference the old launcher.

For the mock demo use `make run` at the repository root. To reproduce the
image check locally with Docker, run these commands from that same root.

```sh
docker build -t localhost/shells_api:latest -f infra/Dockerfile.server server
docker build -t localhost/shells_web:latest -f apps/mobile/Containerfile apps/mobile
docker compose -p shells-local -f deploy/compose/compose.yaml up -d --no-build --pull never
sh deploy/compose/check-service
docker compose -p shells-local -f deploy/compose/compose.yaml down
```

The web page binds to loopback port 3300 and the mock API to 8400.
Use fictional data. Reloading resets the demo. Compose preserves its
SQLite and Badger volume when stopped.
