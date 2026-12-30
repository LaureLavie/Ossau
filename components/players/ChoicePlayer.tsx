'use client';

import { useState } from 'react';
import { Figure } from './Figure';
import type { PlayerProps } from './types';

export function ChoicePlayer({ exercise, done, onAnswer }: PlayerProps<'choice'>) {
  const [tried, setTried] = useState<string[]>([]);
  return (
    <div className="space-y-4">
      {exercise.passage && <p className={`rounded-2xl bg-parchemin p-4 leading-relaxed ${exercise.passage.length < 15 ? 'text-center text-5xl font-bold' : 'text-xl'}`}>{exercise.passage}</p>}
      {exercise.visual && <Figure visual={exercise.visual} />}
      <div className="grid gap-3 sm:grid-cols-2">
        {exercise.choices.map((choice) => {
          const good = done && choice === exercise.answer;
          return (
            <button
              key={choice}
              data-choice={choice}
              disabled={done ? !good : tried.includes(choice)}
              className={`bouton ${/\p{Extended_Pictographic}/u.test(choice) ? 'min-h-24 text-5xl' : ''} ${good ? 'border-sapin bg-sapin text-white disabled:opacity-100' : ''}`}
              onClick={() => {
                if (done) return;
                setTried((t) => [...t, choice]);
                onAnswer(choice === exercise.answer);
              }}
            >
              {choice}
            </button>
          );
        })}
      </div>
    </div>
  );
}
