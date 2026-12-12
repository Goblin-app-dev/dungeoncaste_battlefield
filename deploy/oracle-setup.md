# Hosting the shared world on Oracle Cloud Always Free (A1, arm64)

The end state: the game on an Always Free Ampere A1 VM, reached through a Cloudflare tunnel + Caddy
over HTTPS, backed up off-box daily. This runbook covers the Oracle side and the game install;
ingress artifacts (named tunnel, Caddyfile) are task T5 and land in `deploy/` separately.

> **Read this first — runtime dependencies.** `server/start.mjs` transpiles the server through Vite
> at runtime, so the devDependencies are **required at runtime**. Provision with `npm ci` —
> **never `npm ci --omit=dev`**. `install.sh` does this correctly. On arm64, `sharp` (a devDependency)
> installs from prebuilt binaries in the lockfile — no compiler needed; it is only used by the art
> script, which the server never runs.

## 0. What you need before starting (owner accounts)

- An **Oracle Cloud** account (free tier signup asks for a card; Always Free resources are not charged).
- A **Cloudflare** account and a domain on it (for the named tunnel; T5).
- A **Cloudflare R2** bucket (**private**) and an API token — the backup destination (T7).
- An **SSH key pair** for the VM (`ssh-keygen -t ed25519` on your own machine; keep the private key).
- Your **tenancy name** (Oracle console: profile menu → Tenancy). Some Always Free capacity
  workarounds ask for an IAM policy at the tenancy level; if Oracle's docs or support direct you to
  add one, it lives under Identity → Policies. Record the tenancy name now so you are not hunting later.

**Cost guardrails:** in Billing → Budgets, create a budget with an alert at a small amount (e.g. $1)
so any accidental paid resource surfaces immediately. Always Free limits that matter here:
4 OCPUs + 24 GB RAM of A1 **in total across the tenancy**, and 200 GB of block volume storage in total.
Stay inside them and the compute costs nothing.

## 1. Create the VM

1. Console → **Compute → Instances → Create instance**.
2. **Placement:** pick an availability domain. If creation fails with capacity errors, try another AD
   in the region (see §2).
3. **Image:** Ubuntu **24.04**, architecture **aarch64** (Canonical's image; the shape below is Arm).
4. **Shape:** Ampere → **VM.Standard.A1.Flex**, **4 OCPUs / 24 GB** — the whole Always Free allowance
   in one VM, which is what an 8-player MUD wants. (Smaller also works; you can resize later within
   the allowance.)
5. **Boot volume:** the default (~47 GB) is fine. Anything you attach must keep the tenancy total
   **≤ 200 GB**. Do not enable paid boot-volume performance tiers.
6. **Networking:** create a new VCN with a public subnet (the wizard does this). In the subnet's
   **security list**, ingress rules:
   - TCP **22** from *your* IP only (SSH),
   - TCP **80** and **443** from `0.0.0.0/0` (Caddy / tunnel traffic),
   - **never 12001** — the game port stays closed to the internet; only the tunnel reaches it locally.
7. **SSH keys:** paste your public key.
8. Create. Note the public IP once it boots.

## 2. "Out of host capacity"

Always Free A1 is popular; creation can fail with `Out of host capacity` or `InternalError`.
This is normal, not a mistake in your setup:

- Retry — capacity frees up at odd hours; early morning in the region's timezone is often better.
- Try a different availability domain (edit Placement).
- The tenancy's **home region** is fixed at signup; if it has chronic shortage, the practical options
  are patience or a Pay As You Go upgrade (see §8 — confirm the details with Oracle first).

## 3. First login and install

```bash
ssh ubuntu@<public-ip>
sudo apt-get update && sudo apt-get -y upgrade

sudo git clone https://github.com/Goblin-app-dev/dungeoncaste_battlefield.git /opt/dungeoncaste
cd /opt/dungeoncaste
sudo deploy/install.sh
```

`install.sh` is idempotent (safe to re-run). It installs Node 22 LTS from NodeSource (arm64), creates
a non-root `dungeoncaste` service user, runs `npm ci` + `npm run build`, installs the systemd unit,
creates `deploy/dungeoncaste.env` from the example, and starts the service.

Check it:

```bash
journalctl -u dungeoncaste -n 20          # expect "The realm is open …"
curl -fsS http://127.0.0.1:12001/ >/dev/null && echo page OK
```

The game is now running **privately** on the box. Nothing on the internet can reach it yet — that is
correct until ingress (§6) exists.

## 4. Configure

Edit `deploy/dungeoncaste.env` (root-owned copy at `/opt/dungeoncaste/deploy/dungeoncaste.env`):

- `WATCHTOWER_PORT=12001` — leave it.
- `WATCHTOWER_ORIGINS=` — set to your exact hostname once DNS exists (e.g. `mud.example.com`).
  Until then localhost and the server's own quick-tunnel pages still work.

After editing: `sudo systemctl restart dungeoncaste`.

## 5. Off-box backups — do this before inviting anyone

The realm file is all 8 players' progress. The built-in rotation copies it **locally only**; a
reclaimed VM loses everything without an off-box copy. Full procedure: `deploy/restore.md`.

1. Install rclone: `sudo apt-get install -y rclone` (Ubuntu 24.04 ships it).
2. Create `deploy/backup.env` (never committed; `*.env` is gitignored), owned by the service user,
   `chmod 600`. It needs `BACKUP_DEST` (e.g. `r2:dungeoncaste-backups`) and rclone's R2 credentials
   via its environment config (`RCLONE_CONFIG_R2_TYPE=s3`,
   `RCLONE_CONFIG_R2_PROVIDER=Cloudflare`, `RCLONE_CONFIG_R2_ACCESS_KEY_ID=…`,
   `RCLONE_CONFIG_R2_SECRET_ACCESS_KEY=…`, `RCLONE_CONFIG_R2_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com`,
   `RCLONE_CONFIG_R2_NO_CHECK_BUCKET=true`). The bucket must be **private** — the realm holds
   password hashes.
3. Run one backup by hand:
   `cd /opt/dungeoncaste && sudo -u dungeoncaste bash -c '. deploy/backup.env && ./deploy/backup.sh'`
4. Enable the daily timer: `sudo systemctl enable --now dungeoncaste-backup.timer`
   (`systemctl list-timers` shows it; `Persistent=true` catches up after downtime).
5. **Prove the restore** — follow `deploy/restore.md` on this VM with the real R2 copy: stop the
   service, move `server-data/` aside, restore, start, sign in, confirm characters and records.
   Until this passes, treat the backup as unproven. (The local Windows drill passed on 2026-12-11,
   but the rclone leg itself has not been exercised yet.)

## 6. Ingress (T5 — artifacts pending)

The shape: `cloudflared` named tunnel on the VM → `http://localhost:80` → Caddy → `127.0.0.1:12001`,
with DNS pointing at the tunnel and optional Cloudflare Access deciding who may play.
`deploy/cloudflared.config.yml.example` and `deploy/Caddyfile` arrive with T5; this section will link
them. Keep 12001 closed in the security list regardless.

**Rehearsal without any of that:** a Cloudflare *quick tunnel* gives a temporary
`https://….trycloudflare.com` address in one command, and the server already accepts its own tunnel's
origin:

```bash
# on the VM (or any machine running the game):
cloudflared tunnel --url http://localhost:12001
```

Good for a first play-test; the URL changes every run, so it is not the permanent home.

## 7. Verify

- `deploy/smoke.sh` (T6, pending) will assert the page, manifest, service worker, and the WebSocket
  origin rules. Until it exists: `curl -fsS https://<your-host>/ >/dev/null` once ingress is up, then
  open the page in two browsers, sign up, and check a command from one appears in the other.
- Sign-in persistence and service-worker offline mode are browser-only checks — do them by hand.

## 8. Idle reclamation (T8 will expand this)

Oracle reclaims Always Free compute it considers idle (over 7 days, 95th-percentile CPU, network and
memory all under 20%). A MUD played a few evenings a week fits that profile. **Do not fake load.**
The real mitigation is cheap recovery: this runbook + `install.sh` + the daily off-box backup bring
a fresh instance back in minutes. Upgrading the tenancy to Pay As You Go is widely reported to end
idle reclamation while Always Free resources stay free — **confirm that with Oracle before relying
on it**; their reclamation text does not spell out the exemption.