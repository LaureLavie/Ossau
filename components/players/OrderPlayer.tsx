'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Figure } from './Figure';
import type { PlayerProps } from './types';

export function OrderPlayer({ exercise, done, onAnswer }: PlayerProps<'order'>) {
  /* On manipule des positions pour gérer les mots en double. */
  const [picked, setPicked] = useState<number[]>([]);
  const layout = exercise.vertical ? 'flex-col items-stretch' : 'flex-row flex-wrap items-center';
  const shown = done ? exercise.answer : picked.map((i) => exercise.items[i]);

  return (
    <div className="space-y-4">
      {exercise.visual && <Figure visual={exercise.visual} />}
      <div aria-label="Ta réponse" className={`flex min-h-20 gap-2 rounded-2xl border-4 border-dashed border-glacier/60 bg-white p-3 ${layout}`}>
        {shown.map((item, pos) => (
          <motion.button layout key={`${item}-${pos}`} className="bouton" disabled={done} onClick={() => setPicked((p) => p.filter((_, i) => i !== pos))}>
            {exercise.vertical && <span className="text-brume">{pos + 1}.</span>} {item}
          </motion.button>
        ))}
        {!shown.length && <span className="m-auto text-brume">Touche les étiquettes dans le bon ordre</span>}
      </div>
      {!done && (
        <div className={`flex gap-2 ${layout}`}>
          {exercise.items.map((item, i) =>
            picked.includes(i) ? null : (
              <button key={i} data-item={item} className="bouton bg-parchemin" onClick={() => setPicked((p) => [...p, i])}>
                {item}
              </button>
            ),
          )}
        </div>
      )}
      {!done && (
        <button
          className="bouton-principal w-full"
          disabled={picked.length !== exercise.items.length}
          onClick={() => onAnswer(shown.join('|') === exercise.answer.join('|'))}
        >
          Valider
        </button>
      )}
    </div>
  );
}
