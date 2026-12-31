'use client';

import { Lock, Mountain, PawPrint, Users, Volume2, VolumeX } from 'lucide-react';
import Link from 'next/link';
import { useApp } from '@/components/AppProvider';
import { GRADES, type Grade } from '@/lib/types';

export function Header() {
  const { state, update, children, selectChild } = useApp();
  const { profile, settings } = state;
  return (
    <header className="flex flex-wrap items-center gap-2 py-3">
      <Link href="/" className="mr-auto flex items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascottes/logo.webp" alt="" width={52} height={52} />
        <span className="font-titre text-xl font-bold">Ossau &amp; Savoirs</span>
      </Link>
      {profile && (
        <>
          <span className="flex items-center gap-1 rounded-full bg-parchemin px-3 py-2 font-bold" title="Empreintes gagnées">
            <PawPrint className="text-miel" aria-hidden /> {state.paws}
            <span className="sr-only">empreintes</span>
          </span>
          {children.length > 0 && (
            <button className="bouton min-h-11 px-3 text-base" onClick={() => selectChild(null)} aria-label={`Changer d’enfant (${profile.name} joue)`}>
              <Users size={18} /> {profile.name}
            </button>
          )}
          <select
            aria-label="Classe"
            className="bouton min-h-11 px-2"
            value={profile.grade}
            onChange={(e) => update((s) => ({ ...s, profile: { ...profile, grade: e.target.value as Grade } }))}
          >
            {GRADES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          <button
            className="bouton min-h-11 px-3"
            aria-label={settings.sound ? 'Couper les sons' : 'Activer les sons'}
            aria-pressed={settings.sound}
            onClick={() => update((s) => ({ ...s, settings: { ...s.settings, sound: !s.settings.sound } }))}
          >
            {settings.sound ? <Volume2 /> : <VolumeX />}
          </button>
          <Link href="/sommets" className="bouton min-h-11 px-3" aria-label="Mes sommets">
            <Mountain />
          </Link>
          <Link href="/parents" className="bouton min-h-11 border-ardoise/30 px-3" aria-label="Espace parent">
            <Lock size={18} />
          </Link>
        </>
      )}
    </header>
  );
}

export function DifficultyPicker() {
  const { state, update } = useApp();
  const current = state.settings.lockedDifficulty;
  const options = [
    [null, 'Automatique'],
    [1, 'Sentier Facile'],
    [2, 'Crête'],
    [3, 'Sommet Expert'],
  ] as const;
  return (
    <div role="group" aria-label="Difficulté" className="flex flex-wrap gap-2">
      {options.map(([value, label]) => (
        <button
          key={label}
          aria-pressed={current === value}
          className={`bouton min-h-11 text-base ${current === value ? 'bouton-choisi' : ''}`}
          onClick={() => update((s) => ({ ...s, settings: { ...s.settings, lockedDifficulty: value } }))}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
