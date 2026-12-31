'use client';

import { motion } from 'framer-motion';
import type { Category } from '@/lib/types';

/* Chaque icône est un seul trait continu (OneLine Art). */
const LINES: Record<Category, string> = {
  francais: 'M10 70 C25 60 40 62 50 72 C60 62 75 60 90 70 L90 30 C75 22 60 24 50 34 L50 72 L50 34 C40 24 25 22 10 30 L10 70 C22 66 34 68 44 74',
  maths: 'M6 80 L34 30 C38 22 42 40 48 46 L62 20 C64 16 68 20 70 24 L94 80 C70 76 30 84 30 68 C30 56 46 58 44 68 C42 78 62 66 66 60 C70 52 80 68 70 70',
  sciences: 'M38 12 L62 12 C54 12 58 30 58 40 L82 78 C88 90 70 88 50 88 C30 88 12 90 18 78 L42 40 C42 30 46 12 38 12 M28 66 C40 56 52 78 70 64 C78 58 66 50 62 58',
  musique: 'M8 62 C20 40 26 84 34 74 C44 62 36 60 30 66 C24 76 44 84 44 68 L44 20 C60 16 70 14 82 10 L82 60 C82 76 62 76 66 66 C70 56 84 56 82 64 C84 80 90 56 94 50',
  temps: 'M50 10 C104 8 104 92 50 90 C-4 92 -4 8 50 10 C52 10 50 20 50 24 L50 50 L68 62 C76 68 60 72 56 64',
  lsf: 'M30 92 C28 76 14 66 12 54 C10 44 22 46 30 60 L28 22 C28 12 40 12 40 22 L42 48 L44 12 C44 2 56 2 56 12 L56 48 L60 18 C62 8 74 10 72 20 L68 52 L76 32 C80 24 90 28 86 38 C78 60 80 76 64 92',
  defis: 'M8 86 C20 84 28 70 36 56 L48 36 C52 28 56 42 62 48 L72 34 L94 82 M48 36 L48 10 C58 6 66 20 78 12 C74 24 66 26 48 24',
};

export function CategoryIcon({ category, color, size = 72 }: { category: Category; color: string; size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
      <motion.path
        d={LINES[category]}
        fill="none"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
      />
    </svg>
  );
}
