'use client';

import { useState } from 'react';
import type { PlayerProps } from './types';

const LIVES = 7;

export function HangmanPlayer({ exercise, done, onAnswer }: PlayerProps<'hangman'>) {
  const [letters, setLetters] = useState<string[]>([]);
  const word = [...exercise.word];
  const misses = letters.filter((l) => !word.includes(l)).length;

  const play = (letter: string) => {
    if (done || letters.includes(letter)) return;
    const next = [...letters, letter];
    setLetters(next);
    if (word.every((l) => next.includes(l))) onAnswer(true);
    else if (next.filter((l) => !word.includes(l)).length >= LIVES) onAnswer(false, true);
  };

  return (
    <div className="space-y-4 text-center">
      <p aria-label={`Il reste ${LIVES - misses} flocons`} className="text-3xl">
        {Array.from({ length: LIVES }, (_, i) => (
          <span key={i} className={i < LIVES - misses ? 'text-glacier' : 'text-ardoise/15'}>
            ❄
          </span>
        ))}
      </p>
      <p aria-label="Mot à trouver" className="flex flex-wrap justify-center gap-2 text-3xl font-bold">
        {word.map((letter, i) => (
          <span key={i} className="inline-block min-w-8 border-b-4 border-ardoise">
            {done || letters.includes(letter) ? letter : '\u00a0'}
          </span>
        ))}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((l) => (
          <button
            key={l}
            className={`bouton min-h-12 w-12 px-0 ${letters.includes(l) ? (word.includes(l) ? 'border-sapin bg-sapin text-white' : '') : ''}`}
            disabled={done || letters.includes(l)}
            onClick={() => play(l)}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}
