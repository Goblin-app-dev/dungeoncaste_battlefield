#!/usr/bin/env bash
# Provision the shared world on a fresh Ubuntu 24.04 arm64 (Oracle A1) box. Idempotent: safe to re-run.
# Run as root from a checkout of this repo:  sudo deploy/install.sh
#
# What it does: system packages, Node 22 LTS (NodeSource, arm64), a non-root service user,
# npm ci + build, the systemd unit, and a starter env file. It does NOT configure backups or
# ingress — see deploy/oracle-setup.md for those steps.
set -euo pipefail

APP_DIR=/opt/dungeoncaste
SERVICE_USER=dungeoncaste

[ "$(id -u)" = 0 ] || { echo "install: run as root (sudo deploy/install.sh)" >&2; exit 1; }

here="$(cd "$(dirname "$0")/.." && pwd)"
if [ "$here" != "$APP_DIR" ]; then
  if [ -e "$APP_DIR" ]; then
    echo "install: $APP_DIR already exists; re-run from there (cd $APP_DIR && sudo deploy/install.sh)" >&2
    exit 1
  fi
  cp -a "$here" "$APP_DIR"
fi
cd "$APP_DIR"

export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y ca-certificates curl git

# Node 22 LTS. NodeSource ships arm64; sharp's prebuilt binaries come from npm, no compiler needed.
if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" != 22 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

id -u "$SERVICE_USER" >/dev/null 2>&1 || \
  useradd --system --home-dir "$APP_DIR" --shell /usr/sbin/nologin "$SERVICE_USER"

# devDependencies are REQUIRED at runtime: server/start.mjs transpiles through Vite.
# Never use --omit=dev here.
npm ci
npm run build

# The only paths the hardened service may write: the realm data and Vite's caches.
mkdir -p server-data node_modules/.vite node_modules/.vite-temp
chown -R "$SERVICE_USER:$SERVICE_USER" "$APP_DIR"

if [ ! -f deploy/dungeoncaste.env ]; then
  cp deploy/dungeoncaste.env.example deploy/dungeoncaste.env
  chmod 600 deploy/dungeoncaste.env
  chown "$SERVICE_USER:$SERVICE_USER" deploy/dungeoncaste.env
  echo "install: created deploy/dungeoncaste.env from the example — edit it before going public"
fi

install -m 644 deploy/dungeoncaste.service /etc/systemd/system/dungeoncaste.service
install -m 644 deploy/dungeoncaste-backup.service /etc/systemd/system/dungeoncaste-backup.service
install -m 644 deploy/dungeoncaste-backup.timer /etc/systemd/system/dungeoncaste-backup.timer
systemctl daemon-reload
systemctl enable --now dungeoncaste.service
# The backup timer stays disabled until deploy/backup.env holds real credentials.

echo
echo "install: the realm is up. Check it:"
echo "  journalctl -u dungeoncaste -n 20"
echo "  curl -fsS http://127.0.0.1:12001/ >/dev/null && echo page OK"
echo "Next: backups and ingress — deploy/oracle-setup.md"