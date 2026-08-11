/**
 * Speech synthesis wrapper.
 *
 * English and Spanish voices ship with every desktop and mobile OS, so this
 * takes the happy path: pick the best available voice and speak. The only
 * defensive part is the fallback — if the API is missing or no matching voice
 * exists, every call resolves silently instead of throwing, so an exercise
 * never blocks on audio.
 */

import { LANGS } from '../profile.js';
import { readRaw, writeRaw } from '../storage.js';

const synth = typeof speechSynthesis !== 'undefined' ? speechSynthesis : null;

let voices = [];
const listeners = new Set();
// Chrome garbage-collects utterances that are still speaking, which silently
// truncates audio. Holding the current one alive prevents that.
let held = null;

function refresh() {
  if (!synth) return;
  voices = synth.getVoices() || [];
  listeners.forEach((fn) => fn());
}

if (synth) {
  refresh();
  // Firefox and Chrome populate the list asynchronously after first call.
  synth.addEventListener?.('voiceschanged', refresh);
}

function score(voice, prefixes) {
  const tag = (voice.lang || '').replace('_', '-');
  const index = prefixes.findIndex((prefix) =>
    tag.toLowerCase().startsWith(prefix.toLowerCase())
  );
  if (index === -1) return -1;
  // Lower is better: exact region match first, then local voices over remote
  // ones (remote voices need the network and this app must work offline).
  return index * 10 + (voice.localService ? 0 : 3) + (voice.default ? -1 : 0);
}

/** Best voice for a language id ('es' | 'en'), or null if none installed. */
export function pickVoice(langId) {
  const info = LANGS[langId];
  if (!info || !voices.length) return null;
  let best = null;
  let bestScore = Infinity;
  for (const voice of voices) {
    const s = score(voice, info.voicePrefixes);
    if (s >= 0 && s < bestScore) {
      best = voice;
      bestScore = s;
    }
  }
  return best;
}

export function hasVoice(langId) {
  return Boolean(synth) && Boolean(pickVoice(langId));
}

export function onVoicesChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Rate preference is global: learners who need it slow, need it slow everywhere. */
export function getRate() {
  const value = Number(readRaw('rate', '0.9'));
  return Number.isFinite(value) && value >= 0.4 && value <= 1.2 ? value : 0.9;
}

export function setRate(value) {
  writeRaw('rate', String(value));
}

export function stopSpeaking() {
  if (synth) synth.cancel();
  held = null;
}

/**
 * @param {string} text
 * @param {string} langId  'es' | 'en'
 * @param {{slow?: boolean, onStart?: Function, onEnd?: Function}} [opts]
 * @returns {Promise<boolean>} false when nothing was spoken.
 */
export function speak(text, langId, opts = {}) {
  return new Promise((resolve) => {
    const voice = pickVoice(langId);
    if (!synth || !voice || !text) {
      opts.onEnd?.();
      resolve(false);
      return;
    }

    // Overlapping utterances queue up and read stale prompts over the new
    // screen; a new request always replaces the old one.
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(String(text));
    utterance.voice = voice;
    utterance.lang = voice.lang || LANGS[langId].tag;
    utterance.rate = opts.slow ? Math.min(getRate(), 0.6) : getRate();
    utterance.pitch = 1;

    const finish = (value) => {
      held = null;
      opts.onEnd?.();
      resolve(value);
    };
    utterance.onstart = () => opts.onStart?.();
    utterance.onend = () => finish(true);
    utterance.onerror = () => finish(false);

    held = utterance;
    synth.speak(utterance);
  });
}
