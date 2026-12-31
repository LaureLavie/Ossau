/** Synthèse vocale du navigateur (Web Speech API) : elle utilise les voix installées sur l'appareil. */
export type Lang = 'fr-FR' | 'en-GB';

const synth = () => (typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null);

/** Voix installées pour une langue ; les voix locales d'abord (elles marchent sans Internet). */
export function voicesFor(lang: Lang): SpeechSynthesisVoice[] {
  const list = synth()?.getVoices() ?? [];
  const short = lang.slice(0, 2);
  const score = (v: SpeechSynthesisVoice) => (v.lang.replace('_', '-') === lang ? 2 : 0) + (v.localService ? 1 : 0);
  return list.filter((v) => v.lang.toLowerCase().startsWith(short)).sort((a, b) => score(b) - score(a));
}

/** iPhone et iPad n'autorisent la voix qu'après un premier toucher : à appeler pendant ce geste. */
export function unlockSpeech() {
  synth()?.speak(new SpeechSynthesisUtterance(''));
}

interface Options {
  then?: { text: string; lang: Lang };
  onStart?: () => void;
  onError?: (reason: string) => void;
}

/** Lit les phrases à la suite ; interrompt ce qui était en cours. */
export function speak(text: string, lang: Lang = 'fr-FR', { then, onStart, onError }: Options = {}) {
  const engine = synth();
  if (!engine) return onError?.('non-disponible');
  /* Annuler sans raison fait taire la phrase suivante sur certains navigateurs. */
  if (engine.speaking || engine.pending) engine.cancel();
  engine.resume();
  for (const part of [{ text, lang }, ...(then ? [then] : [])]) {
    const utterance = new SpeechSynthesisUtterance(part.text.replace(/___/g, 'quelque chose'));
    utterance.lang = part.lang;
    utterance.rate = 0.85;
    const voice = voicesFor(part.lang)[0];
    if (voice) utterance.voice = voice;
    utterance.onstart = () => onStart?.();
    utterance.onerror = (e) => e.error !== 'interrupted' && e.error !== 'canceled' && onError?.(e.error);
    engine.speak(utterance);
  }
}
