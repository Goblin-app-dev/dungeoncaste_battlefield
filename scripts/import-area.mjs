/** Turns an area file into src/data/<area>.ts: npm run import-area -- <area.json> <hub room id>. Vite loads the TypeScript. */
import { createServer } from 'vite';

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: 'custom',
  logLevel: 'error',
});
try {
  const { importArea } = await vite.ssrLoadModule('/scripts/importer/main.ts');
  console.log(importArea(process.argv.slice(2)));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await vite.close();
}
