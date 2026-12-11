/** Visible build version, sourced automatically from public/sw.js and git HEAD at build time. */
export const APP_VERSION: string = typeof __APP_VERSION__ === 'string' ? __APP_VERSION__ : 'dev';
export const APP_COMMIT: string = typeof __APP_COMMIT__ === 'string' ? __APP_COMMIT__ : '';
export const APP_BUILD_LABEL: string = APP_COMMIT ? `${APP_VERSION} · ${APP_COMMIT}` : APP_VERSION;
