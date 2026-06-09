'use client';

/**
 * Text-to-Speech utility for SARA OS
 * Uses browser's built-in SpeechSynthesis API (reliable, no network needed)
 * Falls back gracefully if not available
 */

let currentUtterance: SpeechSynthesisUtterance | null = null;

/**
 * Check if speech synthesis is available
 */
export function isSpeechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/**
 * Get available voices, preferring English female voices
 */
function getBestVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechAvailable()) return null;

  const voices = window.speechSynthesis.getVoices();

  // Prefer Google English female voices
  const googleFemale = voices.find(v =>
    v.name.includes('Google') && v.lang.startsWith('en') && v.name.toLowerCase().includes('female')
  );
  if (googleFemale) return googleFemale;

  // Prefer any Google English voice
  const googleEn = voices.find(v =>
    v.name.includes('Google') && v.lang.startsWith('en-US')
  );
  if (googleEn) return googleEn;

  // Prefer any English female voice
  const enFemale = voices.find(v =>
    v.lang.startsWith('en') && v.name.toLowerCase().includes('female')
  );
  if (enFemale) return enFemale;

  // Prefer any English voice
  const enVoice = voices.find(v =>
    v.lang.startsWith('en')
  );
  if (enVoice) return enVoice;

  // Fallback to first available voice
  return voices[0] || null;
}

/**
 * Speak text using browser SpeechSynthesis
 * Returns a promise that resolves when speech ends
 */
export function speak(
  text: string,
  rate: number = 0.9,
  pitch: number = 1.0,
  volume: number = 0.8
): Promise<void> {
  return new Promise((resolve) => {
    if (!isSpeechAvailable()) {
      console.warn('Speech synthesis not available');
      resolve();
      return;
    }

    // Stop any current speech
    stopSpeaking();

    const utterance = new SpeechSynthesisUtterance(text);
    currentUtterance = utterance;

    // Configure voice
    const voice = getBestVoice();
    if (voice) {
      utterance.voice = voice;
    }

    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;
    utterance.lang = 'en-US';

    utterance.onend = () => {
      currentUtterance = null;
      resolve();
    };

    utterance.onerror = (event) => {
      console.warn('Speech error:', event.error);
      currentUtterance = null;
      resolve();
    };

    // Chrome bug: speechSynthesis can pause if tab is in background
    // Resume periodically
    const keepAlive = setInterval(() => {
      if (!currentUtterance) {
        clearInterval(keepAlive);
        return;
      }
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }, 5000);

    utterance.onend = () => {
      clearInterval(keepAlive);
      currentUtterance = null;
      resolve();
    };

    utterance.onerror = (event) => {
      clearInterval(keepAlive);
      console.warn('Speech error:', event.error);
      currentUtterance = null;
      resolve();
    };

    window.speechSynthesis.speak(utterance);
  });
}

/**
 * Speak text and wait for completion, with a minimum display time
 * Ensures content is visible for at least minDisplayMs even if speech finishes faster
 */
export async function speakWithMinDisplay(
  text: string,
  minDisplayMs: number = 3000,
  rate: number = 0.85
): Promise<void> {
  const startTime = Date.now();

  await speak(text, rate);

  const elapsed = Date.now() - startTime;
  const remaining = minDisplayMs - elapsed;

  if (remaining > 0) {
    await new Promise(r => setTimeout(r, remaining));
  }
}

/**
 * Stop any currently playing speech
 */
export function stopSpeaking(): void {
  if (isSpeechAvailable()) {
    window.speechSynthesis.cancel();
  }
  currentUtterance = null;
}

/**
 * Preload voices (some browsers load them asynchronously)
 */
export function preloadVoices(): Promise<void> {
  return new Promise((resolve) => {
    if (!isSpeechAvailable()) {
      resolve();
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve();
      return;
    }

    // Wait for voices to load
    window.speechSynthesis.onvoiceschanged = () => {
      resolve();
    };

    // Timeout fallback
    setTimeout(resolve, 2000);
  });
}
