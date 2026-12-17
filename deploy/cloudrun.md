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
  --set-env-vars WATCHTOWER_PORT=8080,WATCHTOWER_HOST=0.0.0.0,WATCHTOWER_ORIGINS=dungeoncaste-mud.cloud.run
```

`--max-instances=1` and `--session-affinity` are not tuning: the realm is held in process
memory, so a second instance is a second, divergent world and a socket that hops instances
is dropped.

## The realm is on an ephemeral disk

`server/main.ts` saves to `server-data/realm.json` unless `WATCHTOWER_REALM` says otherwise.
On Cloud Run that filesystem dies with the container, so **every deploy, crash and cold
start resets every character.** Until the realm is mounted from somewhere durable, treat
each deploy as wiping the world.

To keep it, mount a bucket and point the realm at it:

```bash
gcloud run deploy dungeoncaste-mud \
  ... \
  --add-volume name=realm,type=cloud-storage,bucket=<bucket> \
  --add-volume-mount volume=realm,mount-path=/app/server-data \
  --set-env-vars WATCHTOWER_REALM=/app/server-data/realm.json,...
```

## After deploying

- `curl -s https://dungeoncaste-mud.cloud.run/sw.js | grep VERSION` shows the version that is live.
- The WebSocket probe above returns `101`.
- `server-data/server-errors.log` is empty.
