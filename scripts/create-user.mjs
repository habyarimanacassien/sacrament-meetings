/**
 * Creates (or updates) a bishopric leader account that can sign in.
 *
 * Usage (from the project root):
 *   node --env-file=.env.local scripts/create-user.mjs "Bishop Smith" bishop@example.com "a-strong-password"
 *
 * - Creates the `users` table the first time it runs.
 * - Stores only a bcrypt hash of the password, never the password itself.
 * - Running it again with the same email updates the name and password.
 */
import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';

const [name, email, password] = process.argv.slice(2);

if (!name || !email || !password) {
  console.error('Usage: node --env-file=.env.local scripts/create-user.mjs "<name>" <email> "<password>"');
  process.exit(1);
}
if (password.length < 8) {
  console.error('Choose a password with at least 8 characters.');
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is missing. Run this command from the project root with --env-file=.env.local');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

await sql`
  CREATE TABLE IF NOT EXISTS users (
    id            SERIAL        PRIMARY KEY,
    name          VARCHAR(255)  NOT NULL,
    email         VARCHAR(255)  NOT NULL UNIQUE,
    password_hash TEXT          NOT NULL,
    created_at    TIMESTAMPTZ   NOT NULL DEFAULT now()
  )
`;

const passwordHash = await bcrypt.hash(password, 12);

const rows = await sql`
  INSERT INTO users (name, email, password_hash)
  VALUES (${name}, ${email.trim().toLowerCase()}, ${passwordHash})
  ON CONFLICT (email)
  DO UPDATE SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash
  RETURNING id, name, email
`;

console.log('Leader account saved:', rows[0]);
