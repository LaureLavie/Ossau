'use client';

import { useState } from 'react';
import { SignMedia } from '@/components/SignMedia';
import { SIGNS, type Sign } from '@/data/exercises/lsf';

const THEMES: [string, Sign[]][] = [
  ['Expressions', SIGNS.expressions],
  ['Couleurs', SIGNS.couleurs],
  ['Alphabet', SIGNS.alphabet],
  ['Nombres', SIGNS.nombres],
];

/** Le carnet : on observe et on imite les signes avant de jouer. */
export function SignBook() {
  const [theme, setTheme] = useState<string | null>(null);
  const [chosen, setChosen] = useState<Sign | null>(null);
  const list = THEMES.find(([name]) => name === theme)?.[1];

  return (
    <section className="carte space-y-3">
      <h2 className="text-xl font-bold">Mon carnet de signes</h2>
      <div className="flex flex-wrap gap-2">
        {THEMES.map(([name]) => (
          <button
            key={name}
            aria-pressed={theme === name}
            className={`bouton min-h-11 text-base ${theme === name ? 'bouton-choisi' : ''}`}
            onClick={() => {
              setTheme(theme === name ? null : name);
              setChosen(null);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      {list && !list.length && <p>Les nombres arrivent bientôt : il faut encore filmer les signes.</p>}
      {list && (
        <div className="flex flex-wrap gap-2">
          {list.map((sign) => (
            <button key={sign.label} className={`bouton min-h-11 text-base ${chosen === sign ? 'border-sapin bg-parchemin' : ''}`} onClick={() => setChosen(sign)}>
              {sign.label}
            </button>
          ))}
        </div>
      )}
      {chosen && <SignMedia key={chosen.label} media={[chosen.media]} reveal={chosen.label} />}
    </section>
  );
}
