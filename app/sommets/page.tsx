'use client';

import { motion } from 'framer-motion';
import { useApp } from '@/components/AppProvider';
import { Header } from '@/components/Header';
import { badges } from '@/lib/badges';

export default function Page() {
  const { state } = useApp();
  return (
    <main className="mx-auto max-w-3xl px-4 pb-10">
      <Header />
      <h1 className="my-3 text-3xl font-bold">Mes sommets</h1>
      <p className="mb-4 text-lg">Tu as {state.paws} empreintes. Chaque sommet gravi reste à toi !</p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {badges(state).map((b) => (
          <li key={b.id} className={`carte text-center ${b.earned ? 'border-miel bg-miel/10' : ''}`}>
            <svg viewBox="0 0 100 60" className="mx-auto h-14" aria-hidden>
              <motion.path
                d="M5 55 C20 50 30 30 42 12 C46 6 50 24 56 28 L66 18 C74 30 84 50 95 55 C70 50 40 60 20 52"
                fill="none"
                stroke={b.earned ? 'var(--color-miel)' : 'rgb(39 51 63 / 0.25)'}
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5 }}
              />
            </svg>
            <h2 className="font-bold">{b.name}</h2>
            <p className="text-sm text-brume">{b.detail}</p>
            <p className="font-bold">{b.earned ? 'Gravi ⭐' : 'À gravir'}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
