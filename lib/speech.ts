/** Synthèse vocale du navigateur (Web Speech API), sans effet si absente. */
export function speak(text: string, lang: 'fr-FR' | 'en-GB' = 'fr-FR') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text.replace(/___/g, 'quelque chose'));
  utterance.lang = lang;
  utterance.rate = 0.85;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.startsWith(lang.slice(0, 2)));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}
