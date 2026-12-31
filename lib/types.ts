export const GRADES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2'] as const;
export type Grade = (typeof GRADES)[number];
export type Difficulty = 1 | 2 | 3;
export type Category = 'francais' | 'maths' | 'sciences' | 'musique' | 'temps' | 'defis' | 'lsf';
export type MascotId = 'marmotte' | 'isard' | 'gypaete' | 'ours' | 'loup';

export type Visual =
  | { type: 'fraction'; parts: number; filled: number }
  | { type: 'shape'; sides: number }
  | { type: 'rect'; w: number; h: number }
  | { type: 'clock'; hour: number; minute: number }
  | { type: 'emoji'; value: string };

export interface Media {
  type: 'video' | 'image';
  url: string;
  author: string;
  license: string;
  /** Page d'origine, pour l'attribution. */
  page?: string;
}

interface Base {
  /** Identifie le contenu : sert à éviter les répétitions dans une partie. */
  id: string;
  prompt: string;
  /** Signe(s) LSF à observer ; plusieurs pour un mot épelé. */
  media?: Media[];
  hint: string;
  explanation: string;
  /** Texte lu à voix haute à la demande (écoute en anglais). */
  say?: { text: string; lang: 'fr-FR' | 'en-GB'; secret?: boolean };
}

export type Exercise =
  | (Base & { kind: 'choice'; choices: string[]; answer: string; passage?: string; visual?: Visual })
  | (Base & { kind: 'number'; answer: number; visual?: Visual })
  | (Base & { kind: 'order'; items: string[]; answer: string[]; vertical?: boolean; visual?: Visual })
  | (Base & { kind: 'hangman'; word: string })
  | (Base & { kind: 'sort'; bins: string[]; items: { label: string; bin: string }[] })
  | (Base & { kind: 'clock'; hour: number; minute: number; step: number })
  | (Base & { kind: 'melody'; notes: number[] })
  | (Base & { kind: 'rhythm'; beats: ('court' | 'long')[] })
  | (Base & { kind: 'memory'; notes: number[] })
  | (Base & { kind: 'trace'; letter: string; strokes: string[]; tolerance: number });

export interface GenContext {
  grade: Grade;
  difficulty: Difficulty;
  rng: () => number;
  /** Identifiants déjà vus pendant la partie. */
  seen: Set<string>;
}

export interface Activity {
  id: string;
  category: Category;
  title: string;
  description: string;
  mascot: MascotId;
  rounds: number;
  /** Classes concernées ; toutes si absent. */
  grades?: Grade[];
  generate: (ctx: GenContext) => Exercise;
}

export interface AdaptiveState {
  level: Difficulty;
  streak: number;
  errors: number;
}

export interface Tally {
  played: number;
  /** Réussites au premier essai. */
  firstTry: number;
}

export interface ProgressState {
  version: 1;
  profile: { name: string; grade: Grade; mascot: MascotId } | null;
  settings: {
    sound: boolean;
    autoRead: boolean;
    dyslexicFont: boolean;
    timer: boolean;
    lockedDifficulty: Difficulty | null;
  };
  adaptive: Record<Category, AdaptiveState>;
  /** Clé : `categorie:classe:difficulte`. */
  stats: Record<string, Tally>;
  paws: number;
}
