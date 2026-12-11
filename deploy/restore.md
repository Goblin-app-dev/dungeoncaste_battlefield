# Restoring the realm from an off-box backup

`realm.json` **is** the realm: accounts, password hashes, characters, records, guilds, and everything
dropped on a floor. The server's own rotation (`server/store.ts`) keeps copies *on the same machine* —
they do not survive a lost or reclaimed VM. `deploy/backup.sh` is the off-box copy; this is how to use it.

**Provisioning reminder:** the game needs its devDependencies at runtime (`server/start.mjs` transpiles
through Vite). On a fresh machine always `npm ci` — **never `npm ci --omit=dev`** — then `npm run build`.
See README §"Run it".

## What a backup contains

Each run of `backup.sh` writes two objects to `BACKUP_DEST`:

- `realm-<UTC timestamp>.json` — the dated copy (prune with `BACKUP_KEEP_DAYS` on rclone destinations)
- `realm-latest.json` — the newest copy, the one to restore from

The file holds password hashes. Keep the bucket **private**, keep local copies `chmod 600`, and never
commit it (`server-data/` and `*.env` are gitignored).

## Restore procedure (systemd host)

1. **Stop the game.**
   ```bash
   sudo systemctl stop dungeoncaste
   ```
   The server saves on SIGTERM before exiting; stopping cleanly means the last save is already in the
   file you are about to replace — that is fine, the backup is what you want.

2. **Move the old data aside — do not delete it.**
   ```bash
   cd /opt/dungeoncaste
   mv server-data server-data.broken-$(date -u +%Y%m%dT%H%M%S)
   mkdir server-data
   ```

3. **Put the backup back.**
   ```bash
   # rclone destination:
   rclone copyto r2:dungeoncaste-backups/realm-latest.json server-data/realm.json
   # or scp destination:
   scp user@otherbox:/backups/dungeoncaste/realm-latest.json server-data/realm.json
   chmod 600 server-data/realm.json
   chown dungeoncaste:dungeoncaste server-data/realm.json
   ```

4. **Start and confirm.**
   ```bash
   sudo systemctl start dungeoncaste
   journalctl -u dungeoncaste -n 20        # expect "The realm is open …"
   ```
   Then sign in from a browser with an existing account's password and check:
   - the character list shows the characters (names, levels, places),
   - entering a character shows its inventory and the room it was in,
   - `records` (Inspector > Records) shows the realm's firsts and largest kill.

5. Only once that is confirmed, delete `server-data.broken-*`.

If the restore fails, stop, move the restored directory aside, move the original back, and start —
you are no worse off than before step 2.

## Cron alternative to the timer

The systemd pair (`dungeoncaste-backup.service` + `.timer`, daily with `Persistent=true`) is the default.
Without systemd, a cron line does the same:

```cron
15 3 * * * cd /opt/dungeoncaste && . deploy/backup.env && ./deploy/backup.sh >> /var/log/dungeoncaste-backup.log 2>&1
```

`deploy/backup.env` holds `WATCHTOWER_REALM`, `BACKUP_DEST` and the rclone/scp credentials; it is never
committed. Schedule it daily so nothing is ever more than a day old.

## The restore has actually been tried

Drill run on 2026-12-11 on the owner's Windows machine (Git Bash), against a **private** server on port
12078 with a throwaway realm (`.agent_tmp/restore-test/`), never the live game:

1. `npm start` with `WATCHTOWER_PORT=12078` and `WATCHTOWER_REALM` pointing at the throwaway file.
2. Signed up account `RestoreTest` over WebSocket, created character `Cedar`, entered, `look`, `quit`
   (quit saves immediately).
3. Stopped the server. Ran `backup.sh` with `BACKUP_DEST` set to a local directory standing in for the
   off-box copy: it wrote `realm-2026-12-11T20-26-19.json` and `realm-latest.json`, and `cmp` confirmed
   the copy byte-identical to the realm.
4. Moved `server-data/` aside to `server-data.lost/`, recreated `server-data/`, copied
   `realm-latest.json` back as `realm.json`.
5. Started the server again and signed in **with the original password**: the welcome listed `Cedar`
   (level 1, Calibration Cell 01), entering showed the same seed, turn count and inventory, and the
   records book round-tripped.

Result: **pass** — accounts, characters and records survive the loss of the whole data directory.

Not covered by this drill: the rclone and scp legs (no credentials or second box on the drill machine).
The script verifies the copy arrived (`rclone lsf` / remote `test -s` / local `cmp`) and fails loudly if
not. Run one real off-box backup and one restore from it on the VM after provisioning — the same five
steps above — and treat the backup as unproven until that passes.