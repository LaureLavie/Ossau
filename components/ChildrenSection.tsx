'use client';

import { useState } from 'react';
import { useApp } from '@/components/AppProvider';
import { MAX_CHILDREN } from '@/lib/storage';

/** Gestion des enfants du compte, dans l'espace parent. */
export function ChildrenSection() {
  const { children, activeId, selectChild, addChild, removeChild } = useApp();
  const [confirming, setConfirming] = useState<string | null>(null);

  return (
    <section className="carte space-y-3">
      <h2 className="text-lg font-bold">Mes enfants</h2>
      <ul className="space-y-2">
        {children.map(({ id, state }) => (
          <li key={id} data-row={state.profile!.name} className="flex flex-wrap items-center gap-2">
            <span className="mr-auto font-bold">{state.profile!.name} · {state.profile!.grade}</span>
            {confirming === id ? (
              <>
                <span>Effacer ce profil et sa progression ?</span>
                <button className="bouton min-h-11 border-terracotta bg-terracotta text-white" onClick={() => removeChild(id)}>Oui, supprimer</button>
                <button className="bouton min-h-11" onClick={() => setConfirming(null)}>Annuler</button>
              </>
            ) : (
              <>
                {id === activeId ? <span className="text-brume">Suivi affiché</span> : <button className="bouton min-h-11" onClick={() => selectChild(id)}>Voir son suivi</button>}
                <button className="bouton min-h-11 border-terracotta text-terracotta" onClick={() => setConfirming(id)}>Supprimer</button>
              </>
            )}
          </li>
        ))}
      </ul>
      {children.length < MAX_CHILDREN && <button className="bouton" onClick={addChild}>Ajouter un enfant</button>}
    </section>
  );
}
