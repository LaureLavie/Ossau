import { db } from '@/lib/server/db';
import { childData, parentId, reply } from '@/lib/server/request';

type Context = { params: Promise<{ id: string }> };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const notFound = () => reply({ error: 'introuvable' }, 404);

/* Chaque requête filtre sur user_id : l'enfant d'un autre compte est « introuvable ». */
export async function PUT(request: Request, { params }: Context) {
  const parent = await parentId(request);
  if (parent instanceof Response) return parent;
  const { id } = await params;
  if (!UUID.test(id)) return notFound();
  const data = await childData(request);
  if (data instanceof Response) return data;
  const { rowCount } = await db().query('UPDATE child SET data = $3, updated_at = now() WHERE id = $1 AND user_id = $2', [id, parent, JSON.stringify(data)]);
  return rowCount ? reply({ ok: true }) : notFound();
}

export async function DELETE(request: Request, { params }: Context) {
  const parent = await parentId(request);
  if (parent instanceof Response) return parent;
  const { id } = await params;
  if (!UUID.test(id)) return notFound();
  const { rowCount } = await db().query('DELETE FROM child WHERE id = $1 AND user_id = $2', [id, parent]);
  return rowCount ? reply({ ok: true }) : notFound();
}
