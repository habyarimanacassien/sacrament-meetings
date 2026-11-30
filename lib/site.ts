/**
 * The public address of the site. Vercel sets VERCEL_PROJECT_PRODUCTION_URL
 * (for example "sacrament-meetings.vercel.app") on every deployment;
 * on your computer the app runs at http://localhost:3000.
 */
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

/** App-wide settings. Change the ward name here and it updates everywhere. */
export const site = {
  wardName: 'Maple Grove Ward',
  appName: 'Sacrament Meeting Planner',
  description:
    'Plan, review, and print sacrament meeting programs for the Maple Grove Ward.',
  url: siteUrl,
} as const;
