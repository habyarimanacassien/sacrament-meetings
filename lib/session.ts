import { connection } from 'next/server';
import { auth } from '@/auth';

/**
 * The signed-in leader ({ name, email }), or null when nobody is signed in.
 * Use this in Server Components instead of calling auth() directly.
 *
 * Why `await connection()`? Auth.js uses random values while it checks the
 * session cookie. With Cache Components, Next.js only allows random values
 * once a component says it renders for a live request, which is what
 * connection() does. Without it, every page logs a
 * "crypto.getRandomValues() while prerendering" error.
 */
export async function getCurrentLeader() {
  await connection();
  const session = await auth();
  return session?.user ?? null;
}
