import 'server-only';
import { Pool } from 'pg';

const globalDb = globalThis as unknown as { ossauPool?: Pool };

/** DATABASE_URL reste côté serveur : elle n'est jamais envoyée au navigateur. */
export function db(): Pool {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL manque (voir .env.example).');
  return (globalDb.ossauPool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 5 }));
}
