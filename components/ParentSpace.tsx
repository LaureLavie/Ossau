'use client';

import { useEffect, useState } from 'react';
import { AccountSection } from '@/components/AccountSection';
import { ChildrenSection } from '@/components/ChildrenSection';
import { useApp } from '@/components/AppProvider';
import { DifficultyPicker, Header } from '@/components/Header';
import { VoiceCheck } from '@/components/VoiceCheck';
import { CATEGORY_INFO } from '@/data/exercises';
import { CATEGORIES } from '@/lib/storage';
import { GRADES, type ProgressState } from '@/lib/types';

const question = () => [6 + Math.floor(Math.random() * 4), 6 + Math.floor(Math.random() * 4)] as const;

/** Barrière douce : un calcul, pas une vraie sécurité. */
function Gate({ onOpen }: { onOpen: () => void }) {
  const [[a, b], setQuestion] = useState(question);
  const [value, setValue] = useState('');
  return (
    <form
      className="carte mx-auto mt-6 max-w-sm space-y-3 text-center"
      onSubmit={(e) => {
        e.preventDefault();
        if (Number(value) === a * b) onOpen();
        else {
          setQuestion(question());
          setValue('');
        }
      }}
    >
      <h1 className="text-2xl font-bold">Espace parent</h1>
      <label className="block text-lg">
        Combien font {a} × {b} ?
        <input inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value)} className="mt-2 block min-h-14 w-full rounded-2xl border-2 border-ardoise/30 bg-white text-center text-2xl" />
      </label>
      <button className="bouton-principal w-full">Entrer</button>
    </form>
  );
}

/* Reste ouvert quand on change d'enfant ; se referme au rechargement ou en quittant la page. */
let unlocked = false;

export function ParentSpace() {
  const { state, update, reset } = useApp();
  const [open, setOpen] = useState(() => unlocked);
  const [confirming, setConfirming] = useState(false);
  useEffect(() => () => void setTimeout(() => { if (!window.location.pathname.startsWith('/parents')) unlocked = false; }), []);

  const toggles: [keyof ProgressState['settings'], string][] = [
    ['sound', 'Sons'],
    ['autoRead', 'Lire les consignes à voix haute'],
    ['dyslexicFont', 'Police OpenDyslexic'],
    ['timer', 'Chronomètre dans les défis'],
  ];

  return (
    <main className="mx-auto max-w-3xl px-4 pb-10">
      <Header />
      {!open ? (
        <Gate onOpen={() => { unlocked = true; setOpen(true); }} />
      ) : (
        <div className="space-y-4">
          <h1 className="text-2xl font-bold">Suivi et réglages{state.profile ? ` de ${state.profile.name}` : ''}</h1>

          <ChildrenSection />

          <section className="carte overflow-x-auto">
            <h2 className="mb-2 text-lg font-bold">Réussites au premier essai</h2>
            <table className="w-full text-left">
              <thead>
                <tr>
                  <th scope="col" className="py-1">Catégorie</th>
                  <th scope="col">Niveau 1</th>
                  <th scope="col">Niveau 2</th>
                  <th scope="col">Niveau 3</th>
                </tr>
              </thead>
              <tbody>
                {CATEGORIES.map((c) => (
                  <tr key={c} className="border-t border-ardoise/15">
                    <th scope="row" className="py-2 font-medium">{CATEGORY_INFO[c].title}</th>
                    {[1, 2, 3].map((d) => {
                      /* Toutes classes confondues ; le détail par classe est au survol. */
                      const cells = GRADES.map((g) => [g, state.stats[`${c}:${g}:${d}`]] as const).filter(([, t]) => t);
                      const played = cells.reduce((n, [, t]) => n + t!.played, 0);
                      const won = cells.reduce((n, [, t]) => n + t!.firstTry, 0);
                      return (
                        <td key={d}>
                          {played ? `${won}/${played}` : '—'}
                          <span className="block text-xs text-brume">{cells.map(([g, t]) => `${g} ${t!.firstTry}/${t!.played}`).join(' · ')}</span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {state.profile && (
            <section className="carte space-y-3">
              <h2 className="text-lg font-bold">Classe de {state.profile.name}</h2>
              <div className="flex flex-wrap gap-2">
                {GRADES.map((g) => (
                  <button
                    key={g}
                    aria-pressed={state.profile?.grade === g}
                    className={`bouton min-h-11 ${state.profile?.grade === g ? 'bouton-choisi' : ''}`}
                    onClick={() => update((s) => ({ ...s, profile: s.profile && { ...s.profile, grade: g } }))}
                  >
                    {g}
                  </button>
                ))}
              </div>
              <h2 className="text-lg font-bold">Difficulté</h2>
              <DifficultyPicker />
              {toggles.map(([key, label]) => (
                <label key={key} className="flex min-h-11 items-center gap-3">
                  <input
                    type="checkbox"
                    className="h-6 w-6 accent-sapin"
                    checked={Boolean(state.settings[key])}
                    onChange={(e) => update((s) => ({ ...s, settings: { ...s.settings, [key]: e.target.checked } }))}
                  />
                  {label}
                </label>
              ))}
            </section>
          )}

          <VoiceCheck />

          <AccountSection />

          <section className="carte space-y-3">
            <h2 className="text-lg font-bold">Réinitialisation</h2>
            {confirming ? (
              <div className="flex flex-wrap items-center gap-3">
                <p>Effacer les empreintes et les statistiques de {state.profile?.name} ?</p>
                <button className="bouton border-terracotta text-terracotta" onClick={() => { reset(); setConfirming(false); }}>Oui, effacer</button>
                <button className="bouton" onClick={() => setConfirming(false)}>Annuler</button>
              </div>
            ) : (
              <button className="bouton" onClick={() => setConfirming(true)}>Effacer sa progression</button>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
