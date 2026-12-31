'use client';

import type { Exercise } from '@/lib/types';
import { ChoicePlayer } from './ChoicePlayer';
import { ClockPlayer } from './ClockPlayer';
import { HangmanPlayer } from './HangmanPlayer';
import { MelodyPlayer, MemoryPlayer, RhythmPlayer } from './MusicPlayers';
import { NumberPlayer } from './NumberPlayer';
import { OrderPlayer } from './OrderPlayer';
import { SortPlayer } from './SortPlayer';
import { TracePlayer } from './TracePlayer';

interface Props {
  exercise: Exercise;
  done: boolean;
  sound: boolean;
  onAnswer: (correct: boolean, final?: boolean) => void;
}

export function ExercisePlayer({ exercise, ...rest }: Props) {
  switch (exercise.kind) {
    case 'choice': return <ChoicePlayer exercise={exercise} {...rest} />;
    case 'number': return <NumberPlayer exercise={exercise} {...rest} />;
    case 'order': return <OrderPlayer exercise={exercise} {...rest} />;
    case 'hangman': return <HangmanPlayer exercise={exercise} {...rest} />;
    case 'sort': return <SortPlayer exercise={exercise} {...rest} />;
    case 'clock': return <ClockPlayer exercise={exercise} {...rest} />;
    case 'melody': return <MelodyPlayer exercise={exercise} {...rest} />;
    case 'rhythm': return <RhythmPlayer exercise={exercise} {...rest} />;
    case 'trace': return <TracePlayer exercise={exercise} {...rest} />;
    case 'memory': return <MemoryPlayer exercise={exercise} {...rest} />;
  }
}
