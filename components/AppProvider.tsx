'use client';

import { MotionConfig } from 'framer-motion';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { unlockSpeech } from '@/lib/speech';
import { initialState, remoteRepository } from '@/lib/storage';
import type { ProgressState } from '@/lib/types';

interface AppValue {
  state: ProgressState;
  update: (fn: (s: ProgressState) => ProgressState) => void;
  reset: () => void;
}

const AppContext = createContext<AppValue | null>(null);

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp doit être utilisé dans AppProvider');
  return value;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState | null>(null);

  const [problem, setProblem] = useState<'load' | 'save' | null>(null);
  /* Les enregistrements partent l'un après l'autre, dans l'ordre. */
  const queue = useRef(Promise.resolve());
  const loaded = useRef<ProgressState | null>(null);

  const load = useCallback(() => {
    setProblem(null);
    remoteRepository.load().then(
      (s) => {
        loaded.current = s;
        setState(s);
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
    if (!state) return;
    if (state !== loaded.current) {
      queue.current = queue.current.then(() => remoteRepository.save(state)).then(
        () => setProblem(null),
        () => setProblem('save'),
      );
    }
    document.documentElement.classList.toggle('dys', state.settings.dyslexicFont);
  }, [state]);

  const update = useCallback((fn: (s: ProgressState) => ProgressState) => {
    setState((s) => (s ? fn(s) : s));
  }, []);
  const reset = useCallback(() => setState(initialState()), []);

  if (problem === 'load') {
    return (
      <div role="alert" className="p-10 text-center">
        <p className="mb-3">Impossible de charger la progression.</p>
        <button className="bouton" onClick={load}>Réessayer</button>
      </div>
    );
  }
  if (!state) return <p className="p-10 text-center text-brume">La marmotte prépare le sentier…</p>;

  return (
    <AppContext.Provider value={{ state, update, reset }}>
      {problem === 'save' && <p role="alert" className="bg-miel/20 p-2 text-center">La progression n’est pas enregistrée. Vérifiez la connexion Internet.</p>}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AppContext.Provider>
  );
}
