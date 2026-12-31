'use client';

import { MotionConfig } from 'framer-motion';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { ChildPicker, NewChild } from '@/components/ChildPicker';
import { unlockSpeech } from '@/lib/speech';
import { initialState, remoteRepository, type Child } from '@/lib/storage';
import type { ProgressState } from '@/lib/types';

interface AppValue {
  /** Fiche de l'enfant qui joue (vierge pendant la création d'un nouvel enfant). */
  state: ProgressState;
  update: (fn: (s: ProgressState) => ProgressState) => void;
  /** Efface la progression de l'enfant actif, en gardant son profil. */
  reset: () => void;
  children: Child[];
  activeId: string | null;
  selectChild: (id: string | null) => void;
  addChild: () => void;
  removeChild: (id: string) => void;
}

const AppContext = createContext<AppValue | null>(null);

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp doit être utilisé dans AppProvider');
  return value;
}

/* L'enfant choisi est retenu par onglet ; l'identifiant est revérifié au chargement. */
const CHOICE = 'ossau:enfant';
const remember = (id: string | null) => {
  try {
    if (id) window.sessionStorage.setItem(CHOICE, id);
    else window.sessionStorage.removeItem(CHOICE);
  } catch {}
};
const recall = () => {
  try {
    return window.sessionStorage.getItem(CHOICE);
  } catch {
    return null;
  }
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [kids, setKids] = useState<Child[] | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState(initialState);
  const [problem, setProblem] = useState<'load' | 'save' | null>(null);

  /* Les écritures partent l'une après l'autre, dans l'ordre. */
  const queue = useRef(Promise.resolve());
  const saved = useRef(new Map<string, ProgressState>());
  const creating = useRef(false);

  const send = useCallback((task: () => Promise<unknown>) => {
    queue.current = queue.current.then(task).then(
      () => setProblem(null),
      () => setProblem('save'),
    );
  }, []);

  const selectChild = useCallback((id: string | null) => {
    setActiveId(id);
    setAdding(false);
    remember(id);
  }, []);

  const load = useCallback(() => {
    setProblem(null);
    remoteRepository.list().then(
      (list) => {
        list.forEach((c) => saved.current.set(c.id, c.state));
        const last = recall();
        setActiveId(list.length === 1 ? list[0].id : (list.find((c) => c.id === last)?.id ?? null));
        setKids(list);
      },
      () => setProblem('load'),
    );
  }, []);

  useEffect(() => {
    /* Ancienne progression locale : elle n'appartient à aucun compte, on l'efface. */
    try {
      window.localStorage.removeItem('ossau:v1');
    } catch {}
    load();
  }, [load]);

  useEffect(() => {
    window.addEventListener('pointerdown', unlockSpeech, { once: true });
    return () => window.removeEventListener('pointerdown', unlockSpeech);
  }, []);

  useEffect(() => {
    for (const child of kids ?? []) {
      if (saved.current.get(child.id) === child.state) continue;
      saved.current.set(child.id, child.state);
      send(() => remoteRepository.save(child.id, child.state));
    }
  }, [kids, send]);

  const active = kids?.find((c) => c.id === activeId);
  const state = active?.state ?? draft;

  useEffect(() => {
    document.documentElement.classList.toggle('dys', state.settings.dyslexicFont);
  }, [state.settings.dyslexicFont]);

  const update = useCallback(
    (fn: (s: ProgressState) => ProgressState) => {
      if (activeId) {
        setKids((list) => list && list.map((c) => (c.id === activeId ? { ...c, state: fn(c.state) } : c)));
        return;
      }
      /* Pas encore d'enfant : le premier profil enregistré le crée. */
      const next = fn(draft);
      setDraft(next);
      if (!next.profile || creating.current) return;
      creating.current = true;
      send(async () => {
        try {
          const id = await remoteRepository.create(next);
          saved.current.set(id, next);
          setKids((list) => [...(list ?? []), { id, state: next }]);
          setDraft(initialState());
          selectChild(id);
        } finally {
          creating.current = false;
        }
      });
    },
    [activeId, draft, send, selectChild],
  );

  const reset = useCallback(() => update((s) => ({ ...initialState(), profile: s.profile, settings: s.settings })), [update]);

  const addChild = useCallback(() => {
    selectChild(null);
    setDraft(initialState());
    setAdding(true);
  }, [selectChild]);

  const removeChild = useCallback(
    (id: string) => {
      setKids((list) => list && list.filter((c) => c.id !== id));
      saved.current.delete(id);
      if (id === activeId) selectChild(null);
      send(() => remoteRepository.remove(id));
    },
    [activeId, selectChild, send],
  );

  if (problem === 'load') {
    return (
      <div role="alert" className="p-10 text-center">
        <p className="mb-3">Impossible de charger les profils.</p>
        <button className="bouton" onClick={load}>Réessayer</button>
      </div>
    );
  }
  if (!kids) return <p className="p-10 text-center text-brume">La marmotte prépare le sentier…</p>;

  const choosing = !active && !adding && kids.length > 0;

  return (
    <AppContext.Provider value={{ state, update, reset, children: kids, activeId, selectChild, addChild, removeChild }}>
      {problem === 'save' && <p role="alert" className="bg-miel/20 p-2 text-center">La progression n’est pas enregistrée. Vérifiez la connexion Internet.</p>}
      <MotionConfig reducedMotion="user">
        {adding ? (
          <NewChild onCancel={() => selectChild(null)} />
        ) : choosing ? (
          <ChildPicker />
        ) : (
          <div key={activeId ?? 'nouveau'}>{children}</div>
        )}
      </MotionConfig>
    </AppContext.Provider>
  );
}
