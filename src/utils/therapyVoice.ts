const THERAPY_BLOB_CACHE = new Map<string, Blob>();
const IN_FLIGHT_TTS = new Map<string, Promise<Blob | null>>();
const MAX_CACHED_PHRASES = 24;

export const CALM_SPACE_VOICE_CUES = [
  'Breathe in gently.',
  'Hold softly.',
  'Let it go.',
  'Session complete.',
] as const;

const MALE_VOICE_RE =
  /\b(david|mark|guy|andrew|brian|christopher|eric|roger|steffan|ryan|george|daniel|alex|fred|thomas|oliver|arthur|james|william|liam|connor|mitchell|prabhat|ravi|sam|wayne|aaron|albert|bruce|ralph|reed|rocko|sandy|shelley|grandpa|junior|male|man)\b/i;

const CALM_FEMALE_PRIORITY_PATTERNS: RegExp[] = [
  // Top-tier calm, soft, natural female voices (Edge/Windows Natural, macOS, Chrome)
  /\b(aria|jenny|ava|emma|sonia|libby|natasha|clara|molly|michelle|ana)\b.*natural/i,
  /natural.*\b(aria|jenny|ava|emma|sonia|libby|natasha|clara|molly|michelle|ana)\b/i,
  /google uk english female/i,
  /google us english/i,
  /\b(samantha|serena|ava|allison|karen|moira|tessa|fiona|kate|victoria|susan|veena|martha|nicky|zoe|chloe)\b/i,
  /microsoft\s+(zira|hazel|heera|helen|catherine|linda|susan|eva)/i,
  /\b(female|woman|girl)\b/i,
];

/**
 * Strictly selects a calm, relaxed female English voice from the browser SpeechSynthesis registry
 * for fallback when server TTS is unavailable—never picking male voices like David or Andrew.
 */
export function pickCalmVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const englishVoices = voices.filter((v) => /^en([-_]|$)/i.test(v.lang));
  const pool = englishVoices.length ? englishVoices : voices;
  const nonMalePool = pool.filter((v) => !MALE_VOICE_RE.test(v.name));
  const candidatePool = nonMalePool.length ? nonMalePool : pool;

  for (const pattern of CALM_FEMALE_PRIORITY_PATTERNS) {
    const match = candidatePool.find((v) => pattern.test(v.name));
    if (match) return match;
  }

  // Prefer natural non-male English voice before generic fallback
  const naturalFemale = candidatePool.find((v) => /natural|neural|online/i.test(v.name));
  if (naturalFemale) return naturalFemale;

  return candidatePool[0] || pool[0] || voices[0];
}

/**
 * Ensures browser speech synthesis voices are preloaded while a component is mounted.
 */
export function registerVoicePreload(): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return () => {};
  }
  window.speechSynthesis.getVoices();
  const preload = () => window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', preload);
  return () => {
    window.speechSynthesis.removeEventListener?.('voiceschanged', preload);
  };
}

/**
 * Fetches Gemini therapy speech audio from `/api/assistant/tts`, with optional in-memory Blob caching
 * so recurring cues (e.g. breathing prompts) play instantaneously without repeat API calls.
 */
export async function fetchTherapyTtsBlob(
  text: string,
  options?: { cache?: boolean; signal?: AbortSignal }
): Promise<Blob | null> {
  const normalized = text.trim();
  if (!normalized) return null;

  const useCache = Boolean(options?.cache);
  if (useCache) {
    const cached = THERAPY_BLOB_CACHE.get(normalized);
    if (cached) return cached;
  }

  const requestPromise = (async (): Promise<Blob | null> => {
    if (useCache) {
      const existing = IN_FLIGHT_TTS.get(normalized);
      if (existing) return existing;
    }

    const fetchPromise = (async () => {
      try {
        const res = await fetch('/api/assistant/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: normalized }),
          signal: useCache ? undefined : options?.signal,
        });
        if (!res.ok) return null;
        const blob = await res.blob();
        if (blob.size <= 44) return null;

        if (useCache) {
          if (THERAPY_BLOB_CACHE.size >= MAX_CACHED_PHRASES) {
            const oldestKey = THERAPY_BLOB_CACHE.keys().next().value;
            if (oldestKey) THERAPY_BLOB_CACHE.delete(oldestKey);
          }
          THERAPY_BLOB_CACHE.set(normalized, blob);
        }
        return blob;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          throw err;
        }
        return null;
      } finally {
        if (useCache) {
          IN_FLIGHT_TTS.delete(normalized);
        }
      }
    })();

    if (useCache) {
      IN_FLIGHT_TTS.set(normalized, fetchPromise);
    }
    return fetchPromise;
  })();

  const signal = options?.signal;
  if (!signal) return requestPromise;
  if (signal.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  return new Promise<Blob | null>((resolve, reject) => {
    const onAbort = () => reject(new DOMException('Aborted', 'AbortError'));
    signal.addEventListener('abort', onAbort, { once: true });
    requestPromise.then(
      (blob) => {
        signal.removeEventListener('abort', onAbort);
        resolve(blob);
      },
      (err) => {
        signal.removeEventListener('abort', onAbort);
        reject(err);
      }
    );
  });
}

/**
 * Quietly warms the client cache for fixed spoken prompts in the background.
 */
export function preloadTherapySpeechCues(phrases: readonly string[]): void {
  void (async () => {
    for (const phrase of phrases) {
      if (THERAPY_BLOB_CACHE.has(phrase.trim())) continue;
      await fetchTherapyTtsBlob(phrase, { cache: true }).catch(() => null);
    }
  })();
}

/**
 * Speaks a calm, relaxed female browser Web Speech API utterance as a fallback
 * when Gemini TTS is unavailable. Waits briefly for browser voices to populate
 * so Chrome/Windows never falls back to a default male voice on first load.
 */
export function speakCalmFallback(options: {
  text: string;
  rate?: number;
  pitch?: number;
  volume?: number;
  isCurrent: () => boolean;
  onStart?: () => void;
  onEnd?: () => void;
  timerRef: { current: number | null };
}): void {
  const { text, rate = 0.9, pitch = 1.05, volume = 0.9, isCurrent, onStart, onEnd, timerRef } =
    options;
  if (!isCurrent() || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (isCurrent()) onEnd?.();
    return;
  }

  const dispatchSpeak = () => {
    if (!isCurrent()) return;
    try {
      window.speechSynthesis.resume();
    } catch {
      // Ignore resume errors on browsers without full support
    }
    const utterance = new SpeechSynthesisUtterance(text);
    const chosen = pickCalmVoice();
    if (chosen) {
      utterance.voice = chosen;
      utterance.lang = chosen.lang;
    } else {
      utterance.lang = 'en-US';
    }
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;
    utterance.onstart = () => {
      if (isCurrent()) onStart?.();
    };
    utterance.onend = () => {
      if (isCurrent()) onEnd?.();
    };
    utterance.onerror = () => {
      if (isCurrent()) onEnd?.();
    };
    window.speechSynthesis.speak(utterance);
  };

  const runWhenVoicesReady = () => {
    const existingVoices = window.speechSynthesis.getVoices();
    if (existingVoices.length > 0) {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
        timerRef.current = window.setTimeout(dispatchSpeak, 45);
      } else {
        dispatchSpeak();
      }
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener?.('voiceschanged', finish);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (!isCurrent()) return;
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
        timerRef.current = window.setTimeout(dispatchSpeak, 45);
      } else {
        dispatchSpeak();
      }
    };

    window.speechSynthesis.addEventListener?.('voiceschanged', finish, { once: true });
    timerRef.current = window.setTimeout(finish, 350);
  };

  runWhenVoicesReady();
}
