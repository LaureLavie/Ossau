/** Questions déjà vues par un enfant, d'une partie à l'autre (gardées sur l'appareil). */
const LIMIT = 4000;
const key = (childId: string) => `ossau:vus:${childId}`;

/** Empreinte courte d'un identifiant d'exercice. */
export function hash(id: string): string {
  let h = 5381;
  for (let i = 0; i < id.length; i++) h = (h * 33 + id.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

export function loadHistory(childId: string): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(key(childId)) ?? '[]');
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function remember(history: string[], id: string): string[] {
  const h = hash(id);
  return [...history.filter((x) => x !== h), h].slice(-LIMIT);
}

export function saveHistory(childId: string, history: string[]) {
  try {
    localStorage.setItem(key(childId), JSON.stringify(history));
  } catch {
    /* Stockage indisponible : on joue sans mémoire. */
  }
}

/** Essaie plusieurs tirages : garde un exercice jamais vu, sinon le moins récemment vu. */
export function freshest<T extends { id: string }>(make: () => T, history: string[], session: Set<string>, tries = 60): T {
  let best: T | undefined;
  let bestRank = Infinity;
  for (let i = 0; i < tries; i++) {
    const candidate = make();
    const rank = history.lastIndexOf(hash(candidate.id)) + (session.has(candidate.id) ? history.length + 1 : 0);
    if (rank < bestRank) [best, bestRank] = [candidate, rank];
    if (rank === -1) break;
  }
  return best!;
}
