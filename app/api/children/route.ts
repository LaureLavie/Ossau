import { db } from '@/lib/server/db';
import { childData, parentId, reply } from '@/lib/server/request';
import { MAX_CHILDREN } from '@/lib/storage';

export async function GET(request: Request) {
  const parent = await parentId(request);
  if (parent instanceof Response) return parent;
  const { rows } = await db().query('SELECT id, data FROM child WHERE user_id = $1 ORDER BY created_at, id', [parent]);
  return reply({ children: rows });
}

export async function POST(request: Request) {
  const parent = await parentId(request);
  if (parent instanceof Response) return parent;
  const data = await childData(request);
  if (data instanceof Response) return data;
  const { rows } = await db().query(
    'INSERT INTO child (user_id, data) SELECT $1, $2 WHERE (SELECT count(*) FROM child WHERE user_id = $1) < $3 RETURNING id',
    [parent, JSON.stringify(data), MAX_CHILDREN],
  );
  return rows[0] ? reply({ id: rows[0].id }, 201) : reply({ error: 'nombre maximum atteint' }, 409);
}
