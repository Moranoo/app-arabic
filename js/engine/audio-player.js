/**
 * Play Arabic text using a real audio file when provided, falling back to
 * the browser's speech synthesis otherwise.
 */

let cachedArabicVoice = null;
let triedPickingVoice = false;

function pickArabicVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = speechSynthesis.getVoices();
  if (!voices.length) return null;

  // Prefer a well-known regional Arabic voice, then any voice tagged "ar-*"
  return (
    voices.find(v => v.lang === 'ar-SA') ||
    voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ar')) ||
    null
  );
}

if ('speechSynthesis' in window) {
  // Voices often load asynchronously — refresh the cached pick once they're ready
  speechSynthesis.addEventListener('voiceschanged', () => {
    cachedArabicVoice = pickArabicVoice();
    triedPickingVoice = true;
  });
}

export function playArabicSound(text, audioFile = null) {
  if (audioFile) {
    const audio = new Audio(audioFile);
    return audio.play().catch(() => fallbackTTS(text));
  }
  return fallbackTTS(text);
}

/**
 * True once we know whether a native Arabic voice is available — lets a
 * caller warn the user instead of playing silent/mispronounced TTS.
 */
export function hasArabicVoice() {
  if (!triedPickingVoice) {
    cachedArabicVoice = pickArabicVoice();
  }
  return !!cachedArabicVoice;
}

function fallbackTTS(text) {
  if (!('speechSynthesis' in window)) return;

  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);

  const voice = triedPickingVoice ? cachedArabicVoice : pickArabicVoice();
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    // No Arabic voice installed yet (or ever) — still ask for Arabic so the
    // browser has the best chance of picking a sane default.
    utterance.lang = 'ar-SA';
  }
  utterance.rate = 0.8;
  speechSynthesis.speak(utterance);
}
