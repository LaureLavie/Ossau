import { auth } from '@/lib/server/auth';
import { db } from '@/lib/server/db';
import { sanitize } from '@/lib/storage';

const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/* L'identifiant vient toujours de la session : le navigateur ne peut pas en désigner un autre. */
async function userId(request: Request) {
  return (await auth().api.getSession({ headers: request.headers }))?.user.id;
}

export async function GET(request: Request) {
  const id = await userId(request);
  if (!id) return reply({ error: 'non connecté' }, 401);
  const { rows } = await db().query('SELECT data FROM progress WHERE user_id = $1', [id]);
  return reply({ data: rows[0]?.data ?? null });
}

export async function PUT(request: Request) {
  if (request.headers.get('origin') !== new URL(process.env.BETTER_AUTH_URL!).origin) return reply({ error: 'origine refusée' }, 403);
  const id = await userId(request);
  if (!id) return reply({ error: 'non connecté' }, 401);
  const text = await request.text();
  if (text.length > 100_000) return reply({ error: 'trop volumineux' }, 413);
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return reply({ error: 'format invalide' }, 400);
  }
  await db().query(
    'INSERT INTO progress (user_id, data) VALUES ($1, $2) ON CONFLICT (user_id) DO UPDATE SET data = $2, updated_at = now()',
    [id, JSON.stringify(sanitize(data))],
  );
  return reply({ ok: true });
}
