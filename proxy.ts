import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

/**
 * Next.js 16 renamed middleware.ts to proxy.ts. It runs before the page
 * renders and calls the `authorized` callback in auth.config.ts.
 */
export default NextAuth(authConfig).auth;

export const config = {
  // Only run on the leader pages and the login page. Public pages,
  // API routes, images, and Next.js files skip this check entirely.
  matcher: ['/meetings/new', '/meetings/:id/edit', '/login'],
};
