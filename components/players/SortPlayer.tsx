'use client';

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import type { PlayerProps } from './types';

/** Tri par glisser-déposer, ou en touchant une carte puis une boîte. */
export function SortPlayer({ exercise, done, onAnswer }: PlayerProps<'sort'>) {
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const dragging = useRef(false);

  const place = (label: string, bin: string | null) => {
    setPlaced((p) => {
      const next = { ...p };
      if (bin) next[label] = bin;
      else delete next[label];
      return next;
    });
    setSelected(null);
  };

  const card = (label: string) => (
    <motion.button
      layoutId={label}
      key={label}
      data-item={label}
      drag={!done}
      dragSnapToOrigin
      whileDrag={{ scale: 1.1, zIndex: 20 }}
      onDragStart={() => (dragging.current = true)}
      onDragEnd={(_, info) => {
        const target = document
          .elementsFromPoint(info.point.x - window.scrollX, info.point.y - window.scrollY)
          .find((el) => el instanceof HTMLElement && el.dataset.bin !== undefined) as HTMLElement | undefined;
        if (target) place(label, target.dataset.bin || null);
        setTimeout(() => (dragging.current = false), 0);
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (done || dragging.current) return;
        if (placed[label]) place(label, null);
        else setSelected(label === selected ? null : label);
      }}
      className={`bouton relative min-h-12 touch-none ${selected === label ? 'bouton-choisi' : ''}`}
    >
      {label}
    </motion.button>
  );

  return (
    <div className="space-y-4">
      <div data-bin="" className="flex min-h-16 flex-wrap justify-center gap-2">
        {!done && exercise.items.filter((i) => !placed[i.label]).map((i) => card(i.label))}
      </div>
      <div className="grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
        {exercise.bins.map((bin) => (
          <div
            key={bin}
            data-bin={bin}
            onClick={() => selected && place(selected, bin)}
            className="flex min-h-36 flex-col items-center gap-2 rounded-2xl border-4 border-dashed border-sapin/50 bg-white p-2"
          >
            <button type="button" className="min-h-11 w-full cursor-pointer text-lg font-bold">
              {bin}
            </button>
            {exercise.items.filter((i) => (done ? i.bin : placed[i.label]) === bin).map((i) => card(i.label))}
          </div>
        ))}
      </div>
      {!done && (
        <button
          className="bouton-principal w-full"
          disabled={Object.keys(placed).length !== exercise.items.length}
          onClick={() => onAnswer(exercise.items.every((i) => placed[i.label] === i.bin))}
        >
          Valider
        </button>
      )}
    </div>
  );
}
