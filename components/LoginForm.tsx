'use client';

import { useActionState } from 'react';
import { authenticate } from '@/lib/actions';

const inputClass =
  'block w-full rounded-md border border-line bg-white px-3 py-2 text-ink shadow-sm aria-invalid:border-red-700';

/** The page to open after signing in (already checked by the login page). */
export default function LoginForm({ redirectTo }: { redirectTo: string }) {
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  return (
    <form action={formAction} className="flex flex-col gap-4" aria-describedby="login-error">
      <input type="hidden" name="redirectTo" value={redirectTo} />

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-semibold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby="login-error"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-semibold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          minLength={8}
          required
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby="login-error"
          className={inputClass}
        />
      </div>

      {/* Always in the DOM so screen readers announce new messages. */}
      <div id="login-error" aria-live="polite" aria-atomic="true">
        {errorMessage && (
          <p className="rounded-md border border-red-700 bg-red-50 p-3 text-sm text-red-800">
            {errorMessage}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-brand px-5 py-2 font-semibold text-white hover:bg-brand-dark disabled:cursor-wait disabled:opacity-70"
      >
        {isPending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
