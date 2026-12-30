'use client';

import { Delete } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Figure } from './Figure';
import type { PlayerProps } from './types';

export function NumberPlayer({ exercise, done, onAnswer }: PlayerProps<'number'>) {
  const [value, setValue] = useState('');

  const press = (key: string) => {
    if (done) return;
    setValue((v) => {
      if (key === '⌫') return v.slice(0, -1);
      if (key === ',') return v.includes(',') ? v : `${v || '0'},`;
      return v.length < 9 ? v + key : v;
    });
  };
  const submit = () => {
    if (done || !value) return;
    const ok = Math.abs(Number(value.replace(',', '.')) - exercise.answer) < 1e-9;
    if (!ok) setValue('');
    onAnswer(ok);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') press('⌫');
      else if (e.key === ',' || e.key === '.') press(',');
      else if (e.key === 'Enter') {
        e.preventDefault();
        submit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="space-y-4">
      {exercise.visual && <Figure visual={exercise.visual} />}
      <output aria-label="Ta réponse" className="mx-auto block min-h-16 w-52 rounded-2xl border-4 border-dashed border-glacier bg-white text-center text-4xl font-bold leading-[3.5rem]">
        {done ? String(exercise.answer).replace('.', ',') : value}
      </output>
      <div className="mx-auto grid max-w-xs grid-cols-3 gap-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', '⌫'].map((k) => (
          <button key={k} className="bouton text-2xl" disabled={done} onClick={() => press(k)} aria-label={k === '⌫' ? 'Effacer' : k}>
            {k === '⌫' ? <Delete /> : k}
          </button>
        ))}
      </div>
      <button className="bouton-principal mx-auto flex w-full max-w-xs" disabled={done || !value} onClick={submit}>
        Valider
      </button>
    </div>
  );
}
