import type { Bank, Quiz } from '@/data/exercises/helpers';
import { GRADES } from '@/lib/types';

/** Banques écrites en texte : une ligne par élément, champs séparés par « | ». */
export type Raw = Record<'CP' | 'CE1' | 'CE2' | 'CM1' | 'CM2', [string, string, string]>;

export const lines = (text: string) => text.split('\n').map((l) => l.trim()).filter(Boolean);

export function parse<T>(raw: Raw, make: (fields: string[]) => T): Bank<T> {
  return Object.fromEntries(GRADES.map((g) => [g, raw[g].map((cell) => lines(cell).map((l) => make(l.split('|'))))])) as Bank<T>;
}

/** question|bonne réponse|mauvaise|mauvaise|explication */
export const quizBank = (raw: Raw) => parse<Quiz>(raw, ([q, a, w1, w2, why]) => [q, a, [w1, w2], why]);

export function merge<T>(base: Bank<T>, extra: Bank<T>): Bank<T> {
  return Object.fromEntries(GRADES.map((g) => [g, base[g].map((cell, i) => [...cell, ...extra[g][i]])])) as Bank<T>;
}
