import Link from 'next/link';
import { signOutAction } from '@/lib/actions';
import { getCurrentLeader } from '@/lib/session';

/**
 * Shows "Leader sign in", or the leader's name and a Sign out button.
 * It reads the session cookie, so Header renders it inside <Suspense>.
 */
export default async function UserMenu() {
  const leader = await getCurrentLeader();

  if (!leader) {
    return (
      <Link
        href="/login"
        className="rounded-md px-3 py-2 text-sm font-medium text-white hover:bg-white/15"
      >
        Leader sign in
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-white/90">
        Signed in as <span className="font-semibold text-white">{leader.name}</span>
      </span>
      <form action={signOutAction}>
        <button
          type="submit"
          className="rounded-md border border-white/70 px-3 py-1.5 font-medium text-white hover:bg-white/15"
        >
          Sign out
        </button>
      </form>
    </div>
  );
}
