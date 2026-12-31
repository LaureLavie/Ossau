'use client';

import { motion, type TargetAndTransition } from 'framer-motion';
import { useEffect, useState } from 'react';
import { asset } from '@/lib/asset';
import type { MascotId } from '@/lib/types';

export const MASCOTS: Record<MascotId, { name: string; trait: string; hello: string }> = {
  marmotte: { name: 'La marmotte', trait: 'curieuse et malicieuse', hello: 'Je siffle quand j’ai une bonne idée !' },
  isard: { name: 'L’isard', trait: 'agile et rapide', hello: 'Bondissons de rocher en rocher !' },
  gypaete: { name: 'Le gypaète', trait: 'sage et observateur', hello: 'De là-haut, on comprend mieux.' },
  ours: { name: 'L’ours', trait: 'bienveillant et solide', hello: 'Se tromper, ça aide à grandir.' },
  loup: { name: 'Le loup', trait: 'attentif et stratège', hello: 'Réfléchissons avant de sauter.' },
};

export type Mood = 'calme' | 'joie' | 'reflexion' | 'courage';

const MOODS: Record<Mood, TargetAndTransition> = {
  calme: { y: [0, -4, 0], transition: { duration: 3.5, repeat: Infinity } },
  joie: { y: [0, -18, 0, -10, 0], rotate: [0, -6, 6, -3, 0], transition: { duration: 0.9 } },
  reflexion: { rotate: [0, -8, -8, 0], transition: { duration: 2.4, repeat: Infinity } },
  courage: { scale: [1, 1.08, 1], transition: { duration: 0.8, repeat: 2 } },
};

export function Mascot({ id, mood = 'calme', size = 140 }: { id: MascotId; mood?: Mood; size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <motion.img
      key={mood}
      src={asset(`/mascottes/${id}.webp`)}
      alt={MASCOTS[id].name}
      width={size}
      height={size}
      animate={MOODS[mood]}
      className="shrink-0 select-none"
      draggable={false}
    />
  );
}

interface Lines {
  viewBox: string;
  transform: string;
  paths: string[];
}

/** La mascotte se dessine au trait (SVG du dépôt), puis l'aquarelle apparaît. */
export function DrawnMascot({ id, size = 220 }: { id: MascotId; size?: number }) {
  const [lines, setLines] = useState<{ id: MascotId; data: Lines } | null>(null);
  const [colored, setColored] = useState(false);

  useEffect(() => {
    let alive = true;
    setColored(false);
    void import(`@/data/mascot-lines/${id}.json`).then((m) => alive && setLines({ id, data: m.default }));
    const timer = setTimeout(() => setColored(true), 2600);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [id]);

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      {!colored && lines?.id === id && (
        <svg viewBox={lines.data.viewBox} className="trace absolute inset-0 h-full w-full" aria-hidden>
          <g transform={lines.data.transform} fill="none" stroke="var(--color-ardoise)">
            {lines.data.paths.map((d, i) => (
              <path key={i} d={d} pathLength={1} strokeWidth={30} />
            ))}
          </g>
        </svg>
      )}
      {colored && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0">
          <Mascot id={id} size={size} />
        </motion.div>
      )}
    </div>
  );
}
