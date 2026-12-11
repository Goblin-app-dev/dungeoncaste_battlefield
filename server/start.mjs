/** Runs the game server: npm run server. Vite loads the TypeScript, as it does for the browser. */
import { createServer } from 'vite';
import { serverOptions } from './options.mjs';

const vite = await createServer(serverOptions);
const { start } = await vite.ssrLoadModule('/server/main.ts');
await start(process.argv.slice(2));
