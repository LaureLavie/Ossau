import { GRADES, type Category, type ProgressState } from './types';

export const CATEGORIES: Category[] = ['francais', 'maths', 'sciences', 'musique', 'temps', 'defis', 'lsf'];

export function initialState(): ProgressState {
  return {
    version: 1,
    profile: null,
    settings: { sound: true, autoRead: false, dyslexicFont: false, timer: false, lockedDifficulty: null },
    adaptive: Object.fromEntries(
      CATEGORIES.map((c) => [c, { level: 1, streak: 0, errors: 0 }]),
    ) as ProgressState['adaptive'],
    stats: {},
    paws: 0,
  };
}

/** Accepte n'importe quelle donnée lue et renvoie un état toujours valide. */
export function sanitize(raw: unknown): ProgressState {
  const base = initialState();
  if (!raw || typeof raw !== 'object' || (raw as ProgressState).version !== 1) return base;
  const r = raw as Partial<ProgressState>;
  const adaptive = { ...base.adaptive };
  for (const c of CATEGORIES) {
    const a = r.adaptive?.[c];
    if (a && [1, 2, 3].includes(a.level)) adaptive[c] = { ...adaptive[c], ...a };
  }
  return {
    version: 1,
    profile:
      r.profile && GRADES.includes(r.profile.grade)
        ? { name: String(r.profile.name ?? '').slice(0, 20) || 'Explorateur', grade: r.profile.grade, mascot: r.profile.mascot }
        : null,
    settings: { ...base.settings, ...r.settings },
    adaptive,
    stats: r.stats ?? {},
    paws: Number.isFinite(r.paws) ? (r.paws as number) : 0,
  };
}

export const MAX_CHILDREN = 6;

export interface Child {
  id: string;
  state: ProgressState;
}

/** Où les enfants sont rangés : sur le serveur, dans le compte connecté. */
export interface ChildRepository {
  list(): Promise<Child[]>;
  create(state: ProgressState): Promise<string>;
  save(id: string, state: ProgressState): Promise<void>;
  remove(id: string): Promise<void>;
}

async function call(path: string, init?: RequestInit) {
  const response = await fetch(`/api/children${path}`, { cache: 'no-store', ...init });
  if (response.status === 401) window.location.assign('/connexion');
  if (!response.ok) throw new Error(`Erreur ${response.status}`);
  return response.json();
}

export const remoteRepository: ChildRepository = {
  async list() {
    const { children } = await call('');
    return (children as { id: string; data: unknown }[]).map((c) => ({ id: c.id, state: sanitize(c.data) }));
  },
  async create(state) {
    return (await call('', { method: 'POST', body: JSON.stringify(state) })).id;
  },
  async save(id, state) {
    await call(`/${id}`, { method: 'PUT', body: JSON.stringify(state), keepalive: true });
  },
  async remove(id) {
    await call(`/${id}`, { method: 'DELETE', keepalive: true });
  },
};
