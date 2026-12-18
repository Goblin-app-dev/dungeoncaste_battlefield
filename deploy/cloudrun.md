# Cloud Run

The game is published at `https://dungeoncaste-mud.cloud.run/` as the Cloud Run service
`dungeoncaste-mud`.

## Why the server needs three settings a plain Cloud Run deploy does not give it

`server/main.ts` and `server/listen.ts` are written for a box behind a tunnel, so their
defaults are wrong for a container:

| Setting | Default | Needed on Cloud Run | Why |
|---|---|---|---|
| `WATCHTOWER_PORT` | 12001 | `8080` | Cloud Run routes to `$PORT`; 12001 is never reached |
| `WATCHTOWER_HOST` | `127.0.0.1,::1` | `0.0.0.0` | the platform forwards to the pod's address, not its loopback |
| `WATCHTOWER_ORIGINS` | empty | `dungeoncaste-mud.cloud.run` | `allowedOrigin` destroys any socket whose origin is not listed |
| `WATCHTOWER_FIRESTORE_DB` | unset | `dungeoncaste-db` | without it the realm lives only on the container's disk and dies with it |

A deploy missing `WATCHTOWER_HOST` still serves the page — the HTTP handler answers — but
every WebSocket upgrade fails, so the game loads and never connects. Check it by hand:

```bash
curl -s -o /dev/null -w '%{http_code}\n' \
  -H 'Connection: Upgrade' -H 'Upgrade: websocket' \
  -H 'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==' -H 'Sec-WebSocket-Version: 13' \
  -H 'Origin: https://dungeoncaste-mud.cloud.run' \
  https://dungeoncaste-mud.cloud.run/
```

`101` is a working socket. `200` means the upgrade fell through to the page and play is
broken. `curl` will hang after `101`; that is the open socket, not a failure.

## Deploy

Build the image (the `Dockerfile` installs dev dependencies on purpose: `server/start.mjs`
imports Vite at run time, so an image that prunes them cannot boot), then deploy it:

```bash
gcloud run deploy dungeoncaste-mud \
  --source . \
  --region <region> \
  --allow-unauthenticated \
  --max-instances=1 --min-instances=1 --session-affinity \
  --set-env-vars WATCHTOWER_PORT=8080,WATCHTOWER_HOST=0.0.0.0,WATCHTOWER_ORIGINS=dungeoncaste-mud.cloud.run,WATCHTOWER_FIRESTORE_DB=dungeoncaste-db
```

`--max-instances=1` and `--session-affinity` are not tuning: the realm is held in process
memory, so a second instance is a second, divergent world and a socket that hops instances
is dropped.

## The realm is kept in Firestore

`server-data/` is excluded from the image by `.gcloudignore`, so the container starts with no
realm file. Set `WATCHTOWER_FIRESTORE_DB` and `server/firestore-store.ts` restores the realm
from a named Firestore database (default project; override with
`WATCHTOWER_FIRESTORE_PROJECT`). The server also writes `server-data/realm.json` inside the
container, but that copy is only a cache: it is lost on every cold start.

Create the database once, in the same project as the service:

```bash
gcloud firestore databases create \
  --database=dungeoncaste-db \
  --location=<region> \
  --type=firestore-native
```

`firestore.rules` denies all client access; only the service's own credentials read and
write it. The store splits the realm JSON into chunks under `realm_chunks/` and keeps the
manifest in `realm_state/current`.

On `SIGTERM` the server writes the realm once more and waits up to 9 seconds (Cloud Run's
stop window is 10) for the Firestore commit. If the final commit does not land the process
exits non-zero, so the failed revision is visible in the service's logs rather than looking
like a clean stop. Without `WATCHTOWER_FIRESTORE_DB` the realm is on an ephemeral disk and
every deploy, crash and cold start resets every character.

## After deploying

- `curl -s https://dungeoncaste-mud.cloud.run/sw.js | grep VERSION` shows the version that is live.
- The WebSocket probe above returns `101`.
- `server-data/server-errors.log` is empty.
