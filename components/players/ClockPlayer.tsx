'use client';

import { Minus, Plus } from 'lucide-react';
import { useRef, useState } from 'react';
import { ClockFace, Hands } from './Figure';
import type { PlayerProps } from './types';

export function ClockPlayer({ exercise, done, onAnswer }: PlayerProps<'clock'>) {
  const [time, setTime] = useState({ hour: exercise.hour === 12 ? 6 : 12, minute: 0 });
  const dragging = useRef<'hour' | 'minute' | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const shown = done ? exercise : time;

  const addHour = (d: number) => setTime((t) => ({ ...t, hour: ((t.hour - 1 + d + 12) % 12) + 1 }));
  const addMinute = (d: number) => setTime((t) => ({ ...t, minute: (t.minute + d * exercise.step + 60) % 60 }));

  const follow = (e: React.PointerEvent) => {
    if (!dragging.current || !svg.current) return;
    const box = svg.current.getBoundingClientRect();
    const angle = (Math.atan2(e.clientX - box.left - box.width / 2, box.top + box.height / 2 - e.clientY) * 180) / Math.PI;
    const deg = (angle + 360) % 360;
    if (dragging.current === 'hour') {
      setTime((t) => ({ ...t, hour: Math.round((deg - t.minute / 2) / 30 + 12) % 12 || 12 }));
    } else {
      const minute = (Math.round(deg / 6 / exercise.step) * exercise.step) % 60;
      setTime((t) => ({ ...t, minute }));
    }
  };

  const handle = (kind: 'hour' | 'minute', length: number, rotation: number, color: string) => (
    <circle
      data-hand={kind}
      cx={100 + length * Math.sin((rotation * Math.PI) / 180)}
      cy={100 - length * Math.cos((rotation * Math.PI) / 180)}
      r="13"
      fill={color}
      fillOpacity="0.35"
      stroke={color}
      strokeWidth="2"
      className="cursor-grab"
      onPointerDown={(e) => {
        dragging.current = kind;
        svg.current?.setPointerCapture(e.pointerId);
      }}
    />
  );

  return (
    <div className="space-y-4">
      <svg
        ref={svg}
        viewBox="0 0 200 200"
        className="mx-auto h-72 w-72 max-w-full touch-none"
        role="img"
        aria-label={`Horloge : ${shown.hour} heures ${shown.minute}`}
        onPointerMove={follow}
        onPointerUp={() => (dragging.current = null)}
      >
        <ClockFace />
        <Hands hour={shown.hour} minute={shown.minute} />
        {!done && handle('hour', 42, (shown.hour % 12) * 30 + shown.minute / 2, 'var(--color-terracotta)')}
        {!done && exercise.step < 60 && handle('minute', 62, shown.minute * 6, 'var(--color-glacier)')}
      </svg>
      {!done && (
        <>
          <div className="flex flex-wrap justify-center gap-4">
            {(
              [
                ['Petite aiguille', 'text-terracotta', addHour],
                ['Grande aiguille', 'text-glacier', addMinute],
              ] as const
            ).map(([label, color, add]) => (
              <div key={label} className="flex items-center gap-2">
                <button className="bouton w-14 px-0" aria-label={`${label} : reculer`} onClick={() => add(-1)}>
                  <Minus />
                </button>
                <span className={`font-bold ${color}`}>{label}</span>
                <button className="bouton w-14 px-0" aria-label={`${label} : avancer`} onClick={() => add(1)}>
                  <Plus />
                </button>
              </div>
            ))}
          </div>
          <button className="bouton-principal w-full" onClick={() => onAnswer(time.hour === exercise.hour && time.minute === exercise.minute)}>
            Valider
          </button>
        </>
      )}
    </div>
  );
}
