'use client';

import { motion } from 'framer-motion';
import { Lightbulb, PawPrint, Timer, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useApp } from '@/components/AppProvider';
import { Mascot, type Mood } from '@/components/Mascot';
import { SignMedia } from '@/components/SignMedia';
import { ExercisePlayer } from '@/components/players/ExercisePlayer';
import { fastLimit, type Shift } from '@/lib/adaptive';
import { chime } from '@/lib/audio';
import { record } from '@/lib/progress';
import { speak } from '@/lib/speech';
import type { Activity, Difficulty, Exercise, Grade } from '@/lib/types';
import { freshest, loadHistory, remember, saveHistory } from '@/lib/history';

interface Round {
  number: number;
  exercise: Exercise;
  grade: Grade;
  difficulty: Difficulty;
  startedAt: number;
}

interface Status {
  tries: number;
  helped: boolean;
  hint: boolean;
  done: boolean;
  solved: boolean;
  paws: number;
  shift: Shift;
}

const fresh = (hint: boolean): Status => ({ tries: 0, helped: hint, hint, done: false, solved: false, paws: 0, shift: null });

const CHEERS = ['Bravo !', 'Superbe !', 'Quelle belle grimpée !', 'Tu as trouvé !'];
const SHIFTS = {
  up: 'Tu montes vers un sentier plus haut !',
  down: 'Prenons un sentier plus doux, avec un indice.',
  hint: 'Je te donne un coup de pouce pour la suite.',
};

const STAGES = ['Sentier Facile', 'Crête Intermédiaire', 'Sommet Expert'];

export function GameSession({ activity, onExit }: { activity: Activity; onExit: () => void }) {
  const { state, update, activeId } = useApp();
  const { settings } = state;
  const mascot = state.profile!.mascot;
  const grade = state.profile!.grade;
  const difficulty = settings.lockedDifficulty ?? state.adaptive[activity.category].level;

  const seen = useRef(new Set<string>());
  const [round, setRound] = useState<Round | null>(null);
  const [status, setStatus] = useState<Status>(fresh(false));
  const [finished, setFinished] = useState<{ solved: number; paws: number } | null>(null);
  const totals = useRef({ solved: 0, paws: 0 });
  const [seconds, setSeconds] = useState(0);

  const next = (number: number, withHint: boolean) => {
    const childId = activeId ?? 'enfant';
    const history = loadHistory(childId);
    const exercise = freshest(() => activity.generate({ grade, difficulty, rng: Math.random, seen: seen.current }), history, seen.current);
    saveHistory(childId, remember(history, exercise.id));
    seen.current.add(seen.current.has(exercise.id) ? `${exercise.id}#${number}` : exercise.id);
    setStatus(fresh(withHint));
    setRound({ number, exercise, grade, difficulty, startedAt: Date.now() });
  };

  const restart = () => {
    seen.current = new Set();
    totals.current = { solved: 0, paws: 0 };
    setFinished(null);
    setSeconds(0);
    next(1, false);
  };

  /* Démarre, et recommence si la classe ou la difficulté est choisie à la main. */
  useEffect(restart, [activity.id, grade, settings.lockedDifficulty]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!round) return;
    const { exercise } = round;
    if (settings.autoRead) speak(exercise.prompt, 'fr-FR', { then: settings.sound ? exercise.say : undefined });
    else if (exercise.say && settings.sound) speak(exercise.say.text, exercise.say.lang);
  }, [round]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!settings.timer || finished) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [settings.timer, finished]);

  if (!round) return null;
  const { exercise, number } = round;

  const answer = (correct: boolean, final = false) => {
    if (status.done) return;
    if (settings.sound) chime(correct ? 'success' : 'retry');
    if (!correct && !final && status.tries === 0) {
      setStatus({ ...status, tries: 1, hint: true });
      return;
    }
    const result = record(state, {
      category: activity.category,
      grade: round.grade,
      difficulty: round.difficulty,
      solved: correct,
      firstTry: correct && status.tries === 0,
      helped: status.helped,
      fast: Date.now() - round.startedAt <= fastLimit(exercise.kind, round.grade),
    });
    update(() => result.state);
    totals.current = { solved: totals.current.solved + (correct ? 1 : 0), paws: totals.current.paws + result.paws };
    setStatus({ ...status, done: true, solved: correct, paws: result.paws, shift: result.shift });
  };

  if (finished) {
    return (
      <div className="carte flex flex-col items-center gap-4 text-center">
        <Mascot id={mascot} mood="joie" size={180} />
        <h2 className="text-2xl font-bold">Randonnée terminée !</h2>
        <p className="text-xl">
          {finished.solved} réussite{finished.solved > 1 ? 's' : ''} sur {activity.rounds} et <strong>{finished.paws} empreintes</strong> gagnées.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button className="bouton-principal" onClick={restart}>Rejouer</button>
          <button className="bouton" onClick={onExit}>Choisir un autre jeu</button>
        </div>
      </div>
    );
  }

  const mood: Mood = status.done ? (status.solved ? 'joie' : 'courage') : status.hint ? 'reflexion' : 'calme';
  const message = status.done
    ? status.solved
      ? CHEERS[number % CHEERS.length]
      : 'Ce n’est pas grave, on apprend en essayant.'
    : status.tries
      ? 'Presque ! Essaie encore.'
      : status.hint
        ? 'Voici un indice.'
        : 'Prends ton temps.';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <button className="bouton min-h-11 text-base" onClick={onExit}>← Les jeux</button>
        <span className="mr-auto font-bold">
          Étape {number}/{activity.rounds} · <span data-testid="niveau">{STAGES[round.difficulty - 1]}</span>
        </span>
        {activity.category === 'defis' && (
          <button
            className="bouton min-h-11 text-base"
            aria-pressed={settings.timer}
            onClick={() => update((s) => ({ ...s, settings: { ...s.settings, timer: !s.settings.timer } }))}
          >
            <Timer />
            {settings.timer ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : 'Chrono'}
          </button>
        )}
      </div>
      <div role="progressbar" aria-label="Avancée" aria-valuemin={0} aria-valuemax={activity.rounds} aria-valuenow={number - (status.done ? 0 : 1)} className="h-3 overflow-hidden rounded-full bg-parchemin">
        <div className="h-full bg-sapin transition-all" style={{ width: `${((number - (status.done ? 0 : 1)) / activity.rounds) * 100}%` }} />
      </div>

      <div className="flex items-center gap-3">
        <Mascot id={mascot} mood={mood} size={90} />
        <p aria-live="polite" className="rounded-2xl rounded-bl-none bg-parchemin px-4 py-2 text-lg font-bold">{message}</p>
      </div>

      <motion.section key={`${number}-${exercise.id}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="carte space-y-4">
        <div className="flex items-start gap-3">
          <h2 className="mr-auto text-xl font-bold">{exercise.prompt}</h2>
          <button
            className="bouton min-h-11 px-3"
            aria-label="Écouter la consigne"
            onClick={() => {
              if (exercise.say) speak(exercise.say.text, exercise.say.lang);
              else speak(exercise.prompt);
            }}
          >
            <Volume2 />
          </button>
        </div>
        {exercise.say && !settings.sound && exercise.say.lang === 'en-GB' && <p className="text-2xl font-bold text-glacier" lang="en">{exercise.say.text}</p>}
        {exercise.say?.secret && !settings.sound && <p className="text-brume">Pour ce jeu, touche le haut-parleur pour écouter.</p>}

        {exercise.media && <SignMedia key={exercise.id} media={exercise.media} />}

        <ExercisePlayer key={exercise.id} exercise={exercise} done={status.done} sound={settings.sound} onAnswer={answer} />

        {!status.done && !status.hint && (
          <button className="bouton min-h-11 border-miel text-base" onClick={() => setStatus({ ...status, hint: true, helped: true })}>
            <Lightbulb className="text-miel" /> Un indice
          </button>
        )}
        {!status.done && status.hint && <p data-testid="indice" className="rounded-2xl border-2 border-miel bg-miel/10 p-3">💡 {exercise.hint}</p>}

        {status.done && (
          <div role="status" data-testid="bilan" data-solved={status.solved} className="space-y-3 rounded-2xl bg-parchemin p-4">
            <p>{exercise.explanation}</p>
            {status.paws > 0 && (
              <p className="flex gap-1 text-miel" aria-label={`${status.paws} empreintes gagnées`}>
                {Array.from({ length: status.paws }, (_, i) => (
                  <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.2 }}>
                    <PawPrint size={32} />
                  </motion.span>
                ))}
              </p>
            )}
            {status.shift && <p className="font-bold text-sapin">{SHIFTS[status.shift]}</p>}
            <button
              className="bouton-principal w-full"
              onClick={() =>
                number >= activity.rounds ? setFinished(totals.current) : next(number + 1, status.shift === 'down' || status.shift === 'hint')
              }
            >
              {number >= activity.rounds ? 'Voir mon bilan' : 'Suivant →'}
            </button>
          </div>
        )}
      </motion.section>
    </div>
  );
}
