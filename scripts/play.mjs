/** Runs a play script with the game's own imports: node scripts/play.mjs tests/group.play.ts */
import { createServer } from 'vite';
const s = await createServer({ root: process.cwd(), server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
await s.ssrLoadModule('/' + process.argv[2]).catch((error) => console.log(error.stack));
process.exit(0);
