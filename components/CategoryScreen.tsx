'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '@/components/AppProvider';
import { CategoryIcon } from '@/components/CategoryIcon';
import { GameSession } from '@/components/GameSession';
import { DifficultyPicker, Header } from '@/components/Header';
import { ProfileForm } from '@/components/Home';
import { Mascot } from '@/components/Mascot';
import { SignBook } from '@/components/SignBook';
import { ACTIVITIES, CATEGORY_INFO } from '@/data/exercises';
import type { Activity, Category } from '@/lib/types';

export function CategoryScreen({ category }: { category: Category }) {
  const { state } = useApp();
  const [activity, setActivity] = useState<Activity | null>(null);
  const info = CATEGORY_INFO[category];

  return (
    <main className="mx-auto max-w-2xl px-4 pb-10">
      <Header />
      {!state.profile ? (
        <ProfileForm />
      ) : activity ? (
        <GameSession activity={activity} onExit={() => setActivity(null)} />
      ) : (
        <div className="space-y-4">
          <Link href="/" className="bouton min-h-11 text-base">← Accueil</Link>
          <div className="flex items-center gap-3">
            <CategoryIcon category={category} color={info.color} />
            <h1 className="text-3xl font-bold">{info.title}</h1>
          </div>
          <DifficultyPicker />
          {category === 'lsf' && <SignBook />}
          <ul className="space-y-3">
            {ACTIVITIES.filter((a) => a.category === category && (!a.grades || a.grades.includes(state.profile!.grade))).map((a) => (
              <li key={a.id}>
                <button data-activity={a.id} className="carte flex w-full cursor-pointer items-center gap-4 text-left" onClick={() => setActivity(a)}>
                  <Mascot id={a.mascot} size={80} />
                  <span>
                    <span className="block font-titre text-xl font-bold">{a.title}</span>
                    <span className="text-brume">{a.description}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  );
}
