'use client';

import { Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { speak, voicesFor, type Lang } from '@/lib/speech';

const TESTS: [Lang, string, string][] = [
  ['fr-FR', 'Français', 'Bonjour ! La marmotte lit la consigne.'],
  ['en-GB', 'Anglais', 'Hello! This is the English voice.'],
];

/** Vérifie que l'appareil sait parler, et explique quoi faire sinon. */
export function VoiceCheck() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [message, setMessage] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const read = () => setCounts(Object.fromEntries(TESTS.map(([lang]) => [lang, voicesFor(lang).length])));
    read();
    /* Les voix arrivent parfois après le chargement de la page. */
    window.speechSynthesis?.addEventListener('voiceschanged', read);
    return () => {
      window.speechSynthesis?.removeEventListener('voiceschanged', read);
      clearTimeout(timer.current);
    };
  }, []);

  const test = (lang: Lang, text: string) => {
    clearTimeout(timer.current);
    setMessage('Essai en cours…');
    const fail = (reason: string) => {
      clearTimeout(timer.current);
      setMessage(`La voix ne démarre pas (${reason}). Installez une voix sur l’appareil, puis redémarrez le navigateur.`);
    };
    timer.current = setTimeout(() => fail('aucune réponse'), 4000);
    speak(text, lang, {
      onStart: () => {
        clearTimeout(timer.current);
        setMessage('La voix a démarré. Si vous n’entendez rien, montez le volume et désactivez le mode silencieux.');
      },
      onError: fail,
    });
  };

  return (
    <section className="carte space-y-3">
      <h2 className="text-lg font-bold">Voix de lecture</h2>
      <div className="flex flex-wrap gap-3">
        {TESTS.map(([lang, label, text]) => (
          <button key={lang} className="bouton" onClick={() => test(lang, text)}>
            <Volume2 /> {label} ({counts[lang] ?? 0} voix)
          </button>
        ))}
      </div>
      <p aria-live="polite">{message}</p>
    </section>
  );
}
