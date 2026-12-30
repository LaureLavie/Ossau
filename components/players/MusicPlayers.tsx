'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NOTES, tone } from '@/lib/audio';
import type { PlayerProps } from './types';

const COLORS = ['#b8603c', '#cf7f3f', '#d99a2b', '#7f9a4c', '#4a7560', '#477f9c', '#5c6c9e', '#8a5f86'];

/** Minuteries annulées quand on quitte l'exercice. */
function useTimers() {
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clear = () => timers.current.forEach(clearTimeout);
  useEffect(() => clear, []);
  return { clear, later: (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms)) };
}

export function MelodyPlayer({ exercise, done, onAnswer, sound }: PlayerProps<'melody'>) {
  const [position, setPosition] = useState(0);
  const [lit, setLit] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const { clear, later } = useTimers();

  const listen = () => {
    clear();
    setPosition(0);
    setListening(true);
    exercise.notes.forEach((note, i) => {
      later(() => {
        setLit(note);
        if (sound) tone(NOTES[note].freq);
      }, i * 600);
      later(() => setLit(null), i * 600 + 420);
    });
    later(() => setListening(false), exercise.notes.length * 600);
  };

  const press = (note: number) => {
    if (sound) tone(NOTES[note].freq);
    if (done || listening) return;
    if (note !== exercise.notes[position]) {
      setPosition(0);
      onAnswer(false);
    } else if (position + 1 === exercise.notes.length) {
      setPosition(position + 1);
      onAnswer(true);
    } else setPosition(position + 1);
  };

  return (
    <div className="space-y-4 text-center">
      <button className="bouton-principal" onClick={listen} disabled={listening}>
        <Play /> Écouter la mélodie
      </button>
      {!sound && <p className="text-brume">Les sons sont coupés : suis les touches qui s’allument.</p>}
      <p aria-live="polite" className="text-2xl tracking-widest">
        {exercise.notes.map((_, i) => (i < position ? '●' : '○')).join(' ')}
      </p>
      <div className="flex items-end justify-center gap-1 sm:gap-2">
        {NOTES.map((n, i) => (
          <motion.button
            key={i}
            data-note={i}
            aria-label={`Note ${n.name}${i === 7 ? ' aigu' : ''}`}
            animate={{ scale: lit === i ? 1.12 : 1, filter: lit === i ? 'brightness(1.5)' : 'brightness(1)' }}
            whileTap={{ scale: 0.94 }}
            onClick={() => press(i)}
            className="w-10 cursor-pointer rounded-xl pb-2 font-bold text-white sm:w-14"
            style={{ background: COLORS[i], height: 200 - i * 12, alignContent: 'end' }}
          >
            {n.name}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export function RhythmPlayer({ exercise, done, onAnswer, sound }: PlayerProps<'rhythm'>) {
  const [taps, setTaps] = useState<('court' | 'long')[]>([]);
  const [playing, setPlaying] = useState<number | null>(null);
  const { clear, later } = useTimers();
  const play = (kind: 'court' | 'long') => sound && tone(330, kind === 'long' ? 0.75 : 0.18);

  const listen = () => {
    clear();
    setTaps([]);
    let at = 0;
    exercise.beats.forEach((beat, i) => {
      later(() => {
        setPlaying(i);
        play(beat);
      }, at);
      at += beat === 'long' ? 950 : 450;
    });
    later(() => setPlaying(null), at);
  };

  const tap = (kind: 'court' | 'long') => {
    play(kind);
    if (done || playing !== null) return;
    const next = [...taps, kind];
    if (kind !== exercise.beats[taps.length]) {
      setTaps([]);
      onAnswer(false);
      return;
    }
    setTaps(next);
    if (next.length === exercise.beats.length) onAnswer(true);
  };

  return (
    <div className="space-y-5 text-center">
      <button className="bouton-principal" onClick={listen} disabled={playing !== null}>
        <Play /> Écouter le rythme
      </button>
      {!sound && <p className="text-brume">Les sons sont coupés : regarde la taille des empreintes.</p>}
      <div className="flex min-h-8 items-center justify-center gap-3" aria-hidden>
        {exercise.beats.map((beat, i) => {
          const revealed = done || i < taps.length || (!sound && playing === i);
          return (
            <span
              key={i}
              className={`h-6 rounded-full ${playing === i ? 'bg-miel' : revealed ? 'bg-sapin' : 'bg-ardoise/15'}`}
              style={{ width: revealed && beat === 'long' ? 64 : 24 }}
            />
          );
        })}
      </div>
      <div className="flex justify-center gap-4">
        <button data-beat="court" className="bouton h-24 w-32" onClick={() => tap('court')}>
          • court
        </button>
        <button data-beat="long" className="bouton h-24 w-32" onClick={() => tap('long')}>
          ▬ long
        </button>
      </div>
    </div>
  );
}

export function MemoryPlayer({ exercise, done, onAnswer, sound }: PlayerProps<'memory'>) {
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const { later } = useTimers();

  const flip = (i: number) => {
    const note = exercise.notes[i];
    if (sound) tone(NOTES[note].freq, 0.6);
    if (done || open.length === 2 || open.includes(i) || found.includes(i)) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;
    if (exercise.notes[next[0]] === note) {
      const all = [...found, ...next];
      setFound(all);
      setOpen([]);
      if (all.length === exercise.notes.length) onAnswer(true);
    } else later(() => setOpen([]), 900);
  };

  return (
    <div className="space-y-3 text-center">
      {!sound && <p className="text-brume">Les sons sont coupés : les noms des notes s’affichent.</p>}
      <div className="mx-auto grid max-w-md grid-cols-3 gap-3 sm:grid-cols-4">
        {exercise.notes.map((note, i) => {
          const visible = open.includes(i) || found.includes(i);
          return (
            <motion.button
              key={i}
              data-card={i}
              data-value={note}
              aria-label={`Carte ${i + 1}${found.includes(i) ? ', trouvée' : ''}`}
              animate={{ rotateY: visible ? 360 : 0 }}
              onClick={() => flip(i)}
              className="bouton h-24 text-3xl"
              style={visible ? { background: COLORS[note], color: 'white' } : undefined}
            >
              {visible ? (sound ? '♪' : NOTES[note].name) : '?'}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
