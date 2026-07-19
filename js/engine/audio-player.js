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

  const voice = triedPickingVoice ? cachedArabicVoice : pickArabicVoice();
  if (!voice) warnNoVoiceOnce();

  speechSynthesis.cancel();
  // Chrome has a long-standing bug where speak() called right after cancel()
  // can silently no-op (nothing plays, no error). A tiny delay avoids it.
  setTimeout(() => {
    const utterance = new SpeechSynthesisUtterance(text);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    }
    // If no Arabic voice is installed, deliberately leave utterance.lang
    // unset instead of forcing 'ar-SA': on Windows, asking for a language
    // with zero installed voices can make the OS silently try to fetch a
    // language pack before speaking, which is what caused playback to
    // arrive minutes after the click. Leaving it unset just uses whatever
    // default voice is active — instant, if mispronounced.
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  }, 50);
}

let warnedNoVoice = false;

function warnNoVoiceOnce() {
  if (warnedNoVoice) return;
  warnedNoVoice = true;

  // Mobile OSes ship working Arabic TTS out of the box (confirmed working
  // in the field) and have no "install a language pack" flow like Windows
  // does, so the warning — and its Windows-specific help link — would just
  // be noise there.
  const isMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  if (isMobile) return;

  const toast = document.createElement('div');
  toast.className = 'update-banner';
  toast.innerHTML = `
    <span class="update-banner__text">Aucune voix arabe n'est installée sur cet appareil : la prononciation risque d'être silencieuse.
      <a href="https://support.microsoft.com/en-us/windows/download-language-pack-for-speech-24d06ef3-ca09-ddcc-70a0-63606fd16394" target="_blank" rel="noopener noreferrer" style="color:var(--color-primary);text-decoration:underline;">Voir comment installer une voix arabe (aide Microsoft)</a>
    </span>
  `;
  const closeBtn = document.createElement('button');
  closeBtn.className = 'update-banner__dismiss';
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Fermer');
  closeBtn.textContent = '✕';
  closeBtn.addEventListener('click', () => toast.remove());
  toast.appendChild(closeBtn);

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 20000);
}
