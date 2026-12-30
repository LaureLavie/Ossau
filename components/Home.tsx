'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '@/components/AppProvider';
import { CategoryIcon } from '@/components/CategoryIcon';
import { Header } from '@/components/Header';
import { DrawnMascot, Mascot, MASCOTS } from '@/components/Mascot';
import { CATEGORY_INFO } from '@/data/exercises';
import { CATEGORIES } from '@/lib/storage';
import { GRADES, type Grade, type MascotId } from '@/lib/types';

export function ProfileForm({ onDone }: { onDone?: () => void }) {
  const { state, update } = useApp();
  const [name, setName] = useState(state.profile?.name ?? '');
  const [grade, setGrade] = useState<Grade>(state.profile?.grade ?? 'CP');
  const [mascot, setMascot] = useState<MascotId>(state.profile?.mascot ?? 'marmotte');

  return (
    <form
      className="carte space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        update((s) => ({
          ...s,
          profile: { name: name.trim() || 'Explorateur', grade, mascot },
          /* Lecture des consignes activée par défaut pour les plus jeunes. */
          settings: s.profile ? s.settings : { ...s.settings, autoRead: grade === 'CP' || grade === 'CE1' },
        }));
        onDone?.();
      }}
    >
      <label className="block text-lg font-bold">
        Ton prénom
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={20}
          className="mt-1 block min-h-14 w-full rounded-2xl border-2 border-ardoise/30 bg-white px-4"
        />
      </label>
      <fieldset>
        <legend className="mb-2 text-lg font-bold">Ta classe</legend>
        <div className="flex flex-wrap gap-2">
          {GRADES.map((g) => (
            <button type="button" key={g} aria-pressed={g === grade} className={`bouton ${g === grade ? 'bouton-choisi' : ''}`} onClick={() => setGrade(g)}>
              {g}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-lg font-bold">Ta mascotte compagne</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {(Object.keys(MASCOTS) as MascotId[]).map((id) => (
            <button
              type="button"
              key={id}
              aria-pressed={id === mascot}
              onClick={() => setMascot(id)}
              className={`flex cursor-pointer flex-col items-center rounded-2xl border-4 bg-white p-2 ${id === mascot ? 'border-sapin' : 'border-transparent'}`}
            >
              <Mascot id={id} size={110} mood={id === mascot ? 'joie' : 'calme'} />
              <span className="font-bold">{MASCOTS[id].name}</span>
              <span className="text-sm text-brume">{MASCOTS[id].trait}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <button className="bouton-principal w-full">C’est parti !</button>
    </form>
  );
}

export function Home() {
  const { state } = useApp();
  const [editing, setEditing] = useState(false);
  const { profile } = state;

  return (
    <main className="mx-auto max-w-4xl px-4 pb-10">
      <Header />
      {!profile || editing ? (
        <>
          <h1 className="my-4 text-center text-3xl font-bold">Qui part en randonnée ?</h1>
          <ProfileForm onDone={() => setEditing(false)} />
        </>
      ) : (
        <>
          <section className="my-4 flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
            <DrawnMascot id={profile.mascot} size={200} />
            <div>
              <h1 className="text-3xl font-bold">Bonjour {profile.name} !</h1>
              <p className="my-2 text-lg">{MASCOTS[profile.mascot].hello} Où allons-nous aujourd’hui ?</p>
              <button className="cursor-pointer text-glacier underline" onClick={() => setEditing(true)}>
                Changer de mascotte
              </button>
            </div>
          </section>
          <nav aria-label="Catégories de jeux" className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {CATEGORIES.map((c) => (
              <motion.div key={c} whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}>
                <Link href={`/jeux/${c}`} className="carte flex h-full flex-col items-center text-center">
                  <CategoryIcon category={c} color={CATEGORY_INFO[c].color} size={84} />
                  <h2 className="text-lg font-bold">{CATEGORY_INFO[c].title}</h2>
                  <p className="text-sm text-brume">{CATEGORY_INFO[c].subtitle}</p>
                </Link>
              </motion.div>
            ))}
          </nav>
        </>
      )}
    </main>
  );
}
