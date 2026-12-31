'use client';

import { MotionConfig } from 'framer-motion';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { unlockSpeech } from '@/lib/speech';
import { initialState, localRepository } from '@/lib/storage';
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

  useEffect(() => {
    void localRepository.load().then(setState);
  }, []);

  useEffect(() => {
    window.addEventListener('pointerdown', unlockSpeech, { once: true });
    return () => window.removeEventListener('pointerdown', unlockSpeech);
  }, []);

  useEffect(() => {
    if (!state) return;
    void localRepository.save(state);
    document.documentElement.classList.toggle('dys', state.settings.dyslexicFont);
  }, [state]);

  const update = useCallback((fn: (s: ProgressState) => ProgressState) => {
    setState((s) => (s ? fn(s) : s));
  }, []);
  const reset = useCallback(() => setState(initialState()), []);

  if (!state) return <p className="p-10 text-center text-brume">La marmotte prépare le sentier…</p>;

  return (
    <AppContext.Provider value={{ state, update, reset }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AppContext.Provider>
  );
}
