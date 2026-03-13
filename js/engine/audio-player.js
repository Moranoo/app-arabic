/**
 * Play Arabic text using Web Speech API
 */
export function playArabicSound(text, audioFile = null) {
  if (audioFile) {
    const audio = new Audio(audioFile);
    return audio.play().catch(() => fallbackTTS(text));
  }
  return fallbackTTS(text);
}

function fallbackTTS(text) {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  }
}
