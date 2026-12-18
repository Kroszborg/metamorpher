/**
 * Build-time switches (set in next.config.ts from the server environment), so
 * signed-out visitors never need a request to learn whether accounts exist.
 */
export const ACCOUNTS_ENABLED = process.env.NEXT_PUBLIC_ACCOUNTS === '1';
/** Email delivery is set up: verification and password reset are available. */
export const ACCOUNTS_MAIL = process.env.NEXT_PUBLIC_ACCOUNTS_MAIL === '1';
export const ANALYTICS_ENABLED = process.env.NEXT_PUBLIC_ANALYTICS === '1';
/** Vercel Web Analytics (page views counted by the hosting platform). */
export const VERCEL_ANALYTICS_ENABLED = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === '1';
/** Any kind of usage statistics is on, so the visitor's switch should be shown. */
export const STATS_ENABLED = ANALYTICS_ENABLED || VERCEL_ANALYTICS_ENABLED;
