'use client';

import { Analytics } from '@vercel/analytics/next';
import { VERCEL_ANALYTICS_ENABLED } from '@/lib/account/flags';
import { useStatsSwitch, visitorAllowsStats } from '@/lib/analytics/prefs';

/**
 * Vercel Web Analytics (cookieless page views), on Vercel deployments only.
 * It follows the same "Usage statistics" switch as our own statistics, and
 * Do Not Track / Global Privacy Control: when any of them says no, the script
 * is not loaded at all.
 */
export function VercelAnalytics() {
  const state = useStatsSwitch();
  if (!VERCEL_ANALYTICS_ENABLED || !state || !state.on || state.blocked) return null;
  // beforeSend covers a visitor who switches statistics off after the script loaded.
  return <Analytics beforeSend={(event) => (visitorAllowsStats() ? event : null)} />;
}
