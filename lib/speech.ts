/** Synthèse vocale du navigateur (Web Speech API), sans effet si absente. */
type Lang = 'fr-FR' | 'en-GB';

/** Lit les phrases à la suite ; interrompt ce qui était en cours. */
export function speak(text: string, lang: Lang = 'fr-FR', then?: { text: string; lang: Lang }) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  for (const part of [{ text, lang }, ...(then ? [then] : [])]) {
    const utterance = new SpeechSynthesisUtterance(part.text.replace(/___/g, 'quelque chose'));
    utterance.lang = part.lang;
    utterance.rate = 0.85;
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang.startsWith(part.lang.slice(0, 2)));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  }
}
