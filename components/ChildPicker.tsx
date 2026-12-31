'use client';

import { Plus } from 'lucide-react';
import { useApp } from '@/components/AppProvider';
import { ProfileForm } from '@/components/Home';
import { Mascot } from '@/components/Mascot';
import { MAX_CHILDREN } from '@/lib/storage';

export function ChildPicker() {
  const { children, selectChild, addChild } = useApp();
  return (
    <main className="mx-auto max-w-2xl px-4 py-10 text-center">
      <h1 className="mb-6 text-3xl font-bold">Qui joue aujourd’hui ?</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {children.map(({ id, state }) => (
          <button key={id} data-child={state.profile!.name} className="carte flex cursor-pointer flex-col items-center" onClick={() => selectChild(id)}>
            <Mascot id={state.profile!.mascot} size={120} />
            <span className="text-xl font-bold">{state.profile!.name}</span>
            <span className="text-brume">{state.profile!.grade}</span>
          </button>
        ))}
        {children.length < MAX_CHILDREN && (
          <button className="carte flex min-h-44 cursor-pointer flex-col items-center justify-center gap-2 border-dashed font-bold" onClick={addChild}>
            <Plus size={40} />
            Ajouter un enfant
          </button>
        )}
      </div>
    </main>
  );
}

export function NewChild({ onCancel }: { onCancel: () => void }) {
  return (
    <main className="mx-auto max-w-4xl space-y-4 px-4 py-6">
      <button className="bouton min-h-11 text-base" onClick={onCancel}>← Annuler</button>
      <h1 className="text-center text-3xl font-bold">Nouvel enfant</h1>
      <ProfileForm />
    </main>
  );
}
