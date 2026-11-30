import type { Metadata } from 'next';
import { Suspense } from 'react';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Leader Sign In',
  description: 'Sign in for bishopric members to plan and edit sacrament meetings.',
  robots: { index: false, follow: false },
};

/**
 * proxy.ts sends visitors here as /login?callbackUrl=<page they wanted>.
 * Only a path on this site is kept, so the link can't send a leader to
 * another website after signing in.
 */
function toSafeRedirect(callbackUrl: string | string[] | undefined): string {
  if (typeof callbackUrl !== 'string') return '/meetings';
  try {
    const url = new URL(callbackUrl, 'http://localhost');
    const path = `${url.pathname}${url.search}`;
    return path.startsWith('/') && !path.startsWith('//') ? path : '/meetings';
  } catch {
    return '/meetings';
  }
}

/** Reading the URL waits for the request, so it sits inside <Suspense>. */
async function LoginFormWithRedirect({
  searchParams,
}: {
  searchParams: PageProps<'/login'>['searchParams'];
}) {
  const { callbackUrl } = await searchParams;
  return <LoginForm redirectTo={toSafeRedirect(callbackUrl)} />;
}

export default function LoginPage({ searchParams }: PageProps<'/login'>) {
  return (
    <section className="mx-auto w-full max-w-md rounded-lg border border-line bg-card p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-semibold text-brand-dark">Leader sign in</h1>
      <p className="mt-1 mb-6 text-muted">
        For bishopric members who plan and edit sacrament meetings.
      </p>
      <Suspense fallback={<p className="text-muted">Loading sign-in form…</p>}>
        <LoginFormWithRedirect searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
