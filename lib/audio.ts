/** Sons générés par la Web Audio API : aucun fichier à charger. */
let ctx: AudioContext | null = null;

function context(): AudioContext | null {
  if (typeof window === 'undefined' || !window.AudioContext) return null;
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/** Gamme de do majeur, du do 4 au do 5. */
export const NOTES = [
  { name: 'Do', freq: 261.63 },
  { name: 'Ré', freq: 293.66 },
  { name: 'Mi', freq: 329.63 },
  { name: 'Fa', freq: 349.23 },
  { name: 'Sol', freq: 392.0 },
  { name: 'La', freq: 440.0 },
  { name: 'Si', freq: 493.88 },
  { name: 'Do', freq: 523.25 },
];

export function tone(freq: number, duration = 0.35, delay = 0, volume = 0.18) {
  const audio = context();
  if (!audio) return;
  const start = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = 'triangle';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

export function chime(kind: 'success' | 'retry') {
  const freqs = kind === 'success' ? [523.25, 659.25, 783.99] : [329.63, 293.66];
  freqs.forEach((f, i) => tone(f, 0.25, i * 0.11, 0.12));
}
