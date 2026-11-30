import type { NextAuthConfig } from 'next-auth';

/**
 * Leader-only pages: creating a meeting and editing one.
 * Public pages (/meetings, /meetings/[id], /meetings/current) stay open.
 */
export function isLeaderRoute(pathname: string): boolean {
  return pathname === '/meetings/new' || /^\/meetings\/[^/]+\/edit\/?$/.test(pathname);
}

/**
 * Settings that are safe to run in proxy.ts (no database, no bcrypt).
 * auth.ts adds the Credentials provider on top of this.
 */
export const authConfig = {
  pages: {
    signIn: '/login', // use our own login page instead of the Auth.js default
  },
  session: {
    strategy: 'jwt',
    maxAge: 8 * 60 * 60, // 8 hours: leaders often use shared church computers
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);

      // Returning false sends the visitor to /login?callbackUrl=<this page>.
      if (isLeaderRoute(nextUrl.pathname)) return isLoggedIn;

      // A leader who is already signed in doesn't need the login page.
      if (nextUrl.pathname === '/login' && isLoggedIn) {
        return Response.redirect(new URL('/meetings', nextUrl));
      }

      return true;
    },
  },
  providers: [], // added in auth.ts
} satisfies NextAuthConfig;
