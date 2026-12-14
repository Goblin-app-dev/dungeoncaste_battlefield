# DungeonCaste

A browser text-adventure (litRPG) built with React 19, TypeScript and Vite. You type or tap
commands in a MUD-style log; every room has a black-and-white ink plate with mob portraits laid
over it. Progress saves in the browser, and the app installs as a PWA.

This is v1, a test. Start with `HANDOFF.md` (the codebase). The plan is in `docs/design-plan.md`, and every document
is listed in `docs/README.md`.

## Screenshots of every screen

**For UI work, start here: [docs/ui-screens/README.md](docs/ui-screens/README.md).** It has a picture of each screen in
`docs/ui-screens/`, what is on it, and the layout problems noticed.

## Run it

```bash
npm install
npm run dev          # http://localhost:12000
```

Other commands:

```bash
npm test             # vitest
npm run build        # tsc --noEmit && vite build
npm run preview      # serve the built app, to play alone
npm run server       # serve the built app and the shared world: http://localhost:12001
npm start            # production: the shared world, for whoever hosts it (same server, after npm run build)
```

> **Hosting it? Provision with `npm ci` — never `npm ci --omit=dev`.**
> `server/start.mjs` transpiles the server's TypeScript through Vite at runtime, so the
> devDependencies (`vite`, `typescript`) are **required at runtime**, not just for building.
> A production install that omits them will not start.
>
> Serving the page from your own hostname? Set `WATCHTOWER_ORIGINS` to a comma-separated list of
> exact hosts (e.g. `mud.example.com`, port included when non-standard) — only those pages, localhost,
> and this server's own quick-tunnel pages may open a socket.
>
> On ARM64 (e.g. Oracle Always Free A1): `sharp` is a devDependency with native binaries, but
> prebuilt ones (`@img/sharp-linux-arm64`) are in the lockfile, so `npm ci` downloads them —
> no compiler needed. `sharp` is only used by the art script (`scripts/generate-art.mjs`),
> which a game server never runs.

Developed on Node 26. No environment variables are needed to play; the room art
is already committed under `public/images/`. Regenerating art needs a Cloudflare Workers AI
token and is documented in `HANDOFF.md` §6.

## Shape of the code

```
src/models   types and pure model helpers
src/data     all content: rooms, objects, items, mobs, action definitions
src/engine   interpreter, checks, effects, combat, world validation (no React, no DOM)
src/app      React shell: useGame hook, App layout, combat loop
src/components  art plate, logs, command input, exit bar, character panel, minimap, inspector
src/net      what the browser and the game server say to each other
server       the shared world: accounts, groups, guilds (docs/multiplayer.md)
deploy       hosting artifacts: off-box backup (backup.sh), restore runbook (restore.md)
src/storage  IndexedDB adapter with localStorage and memory fallbacks; save versioning
tests        vitest, including an audit that fails advertised-but-dead verbs
```

The engine is pure: `playTurn(game, input)` mutates `state` and returns a `TurnResult`.
Content is data-only, so a new room or item should never need engine code.
