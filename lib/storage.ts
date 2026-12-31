import { GRADES, type Category, type ProgressState } from './types';

export const CATEGORIES: Category[] = ['francais', 'maths', 'sciences', 'musique', 'temps', 'defis', 'lsf'];
export const STORAGE_KEY = 'ossau:v1';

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
    profile: r.profile && GRADES.includes(r.profile.grade) ? r.profile : null,
    settings: { ...base.settings, ...r.settings },
    adaptive,
    stats: r.stats ?? {},
    paws: Number.isFinite(r.paws) ? (r.paws as number) : 0,
  };
}

/** Interface asynchrone : une implémentation Supabase/PostgreSQL pourra la remplacer. */
export interface ProgressRepository {
  load(): Promise<ProgressState>;
  save(state: ProgressState): Promise<void>;
}

export const localRepository: ProgressRepository = {
  async load() {
    try {
      return sanitize(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null'));
    } catch {
      return initialState();
    }
  },
  async save(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* navigation privée ou quota plein : la partie continue en mémoire */
    }
  },
};
