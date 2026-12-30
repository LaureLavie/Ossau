import type { Exercise } from '@/lib/types';

export interface PlayerProps<K extends Exercise['kind']> {
  exercise: Extract<Exercise, { kind: K }>;
  done: boolean;
  /** `final` : plus de nouvel essai possible. */
  onAnswer: (correct: boolean, final?: boolean) => void;
  sound: boolean;
}
