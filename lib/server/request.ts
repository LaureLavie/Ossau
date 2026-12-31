import 'server-only';
import { sanitize } from '@/lib/storage';
import { auth } from './auth';

export const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/**
 * Contrôles communs aux routes de données. L'identifiant du parent vient toujours
 * de la session : le navigateur ne peut pas en désigner un autre.
 */
export async function parentId(request: Request): Promise<string | Response> {
  if (request.method !== 'GET' && request.headers.get('origin') !== new URL(process.env.BETTER_AUTH_URL!).origin) {
    return reply({ error: 'origine refusée' }, 403);
  }
  const session = await auth().api.getSession({ headers: request.headers });
  return session?.user.id ?? reply({ error: 'non connecté' }, 401);
}

/** Lit et nettoie la fiche d'un enfant envoyée par le navigateur. */
export async function childData(request: Request) {
  const text = await request.text();
  if (text.length > 100_000) return reply({ error: 'trop volumineux' }, 413);
  try {
    const data = sanitize(JSON.parse(text));
    return data.profile ? data : reply({ error: 'profil manquant' }, 400);
  } catch {
    return reply({ error: 'format invalide' }, 400);
  }
}
