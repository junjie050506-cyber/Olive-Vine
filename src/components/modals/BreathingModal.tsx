import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  X,
  Wind,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  AudioLines,
} from 'lucide-react';
import { OliveBranchSvg, WatercolorCloud } from '../layout/BotanicalMotifs';
import { ExpandingPillButton } from '../layout/ExpandingPillButton';
import {
  CALM_SPACE_VOICE_CUES,
  fetchTherapyTtsBlob,
  preloadTherapySpeechCues,
  registerVoicePreload,
  speakCalmFallback,
} from '../../utils/therapyVoice';

interface BreathingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScheduleAfterBreath: () => void;
}

type BreathPhase = 'inhale' | 'hold' | 'exhale';

const DURATION_OPTIONS = [
  { seconds: 60, label: '1m' },
  { seconds: 180, label: '3m' },
  { seconds: 300, label: '5m' },
];

const COMPLETE_DISPLAY_CUE = 'Session complete.';
const COMPLETE_VOICE_CUE = CALM_SPACE_VOICE_CUES[3];

const PHASE_CONFIG: Record<
  BreathPhase,
  {
    label: string;
    displayCue: string;
    voiceCue: string;
    durationSec: number;
  }
> = {
  inhale: {
    label: 'Inhale',
    displayCue: 'Breathe in gently...',
    voiceCue: CALM_SPACE_VOICE_CUES[0],
    durationSec: 4,
  },
  hold: {
    label: 'Hold',
    displayCue: 'Hold softly...',
    voiceCue: CALM_SPACE_VOICE_CUES[1],
    durationSec: 4,
  },
  exhale: {
    label: 'Exhale',
    displayCue: 'Let it go...',
    voiceCue: CALM_SPACE_VOICE_CUES[2],
    durationSec: 6,
  },
};

const BREATH_PETAL_ANGLES = Array.from({ length: 15 }, (_, i) => i * 24);

const formatTimeRemaining = (sec: number) => {
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return mins > 0 ? `${mins}:${rem.toString().padStart(2, '0')}` : `${sec}s`;
};

export const BreathingModal: React.FC<BreathingModalProps> = ({
  isOpen,
  onClose,
  onScheduleAfterBreath,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedDuration, setSelectedDuration] = useState(60);
  const [isActive, setIsActive] = useState(true);
  const [phase, setPhase] = useState<BreathPhase>('inhale');
  const [phaseRemaining, setPhaseRemaining] = useState(4);
  const [totalRemaining, setTotalRemaining] = useState(60);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isVoiceSpeaking, setIsVoiceSpeaking] = useState(false);
  const [sessionGeneration, setSessionGeneration] = useState(0);

  const voiceSeqRef = useRef(0);
  const voiceAbortRef = useRef<AbortController | null>(null);
  const voiceAudioRef = useRef<HTMLAudioElement | null>(null);
  const voiceBlobUrlRef = useRef<string | null>(null);
  const voiceTimerRef = useRef<number | null>(null);
  const pendingVoicePlayRef = useRef<(() => void) | null>(null);

  const stopCalmVoice = useCallback(() => {
    voiceSeqRef.current += 1;
    pendingVoicePlayRef.current = null;
    if (voiceTimerRef.current !== null) {
      window.clearTimeout(voiceTimerRef.current);
      voiceTimerRef.current = null;
    }
    if (voiceAbortRef.current) {
      voiceAbortRef.current.abort();
      voiceAbortRef.current = null;
    }
    if (voiceAudioRef.current) {
      voiceAudioRef.current.pause();
      voiceAudioRef.current.src = '';
      voiceAudioRef.current = null;
    }
    if (voiceBlobUrlRef.current) {
      URL.revokeObjectURL(voiceBlobUrlRef.current);
      voiceBlobUrlRef.current = null;
    }
    if (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      (window.speechSynthesis.speaking || window.speechSynthesis.pending)
    ) {
      window.speechSynthesis.cancel();
    }
    setIsVoiceSpeaking(false);
  }, []);

  useEffect(() => registerVoicePreload(), []);

  useEffect(() => {
    if (isOpen && voiceEnabled) {
      preloadTherapySpeechCues(CALM_SPACE_VOICE_CUES);
    }
  }, [isOpen, voiceEnabled]);

  useEffect(() => () => stopCalmVoice(), [stopCalmVoice]);

  useEffect(() => {
    const onAudioState = (e: Event) => {
      const custom = e as CustomEvent<{ isPlaying: boolean }>;
      setAudioPlaying(Boolean(custom.detail?.isPlaying));
    };
    window.addEventListener('ov-audio-state', onAudioState);
    window.dispatchEvent(new CustomEvent('ov-audio-query'));
    return () => window.removeEventListener('ov-audio-state', onAudioState);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setIsActive(true);
      setPhase('inhale');
      setPhaseRemaining(PHASE_CONFIG.inhale.durationSec);
      setTotalRemaining(selectedDuration);
      setSessionGeneration((prev) => prev + 1);
      window.dispatchEvent(new CustomEvent('ov-audio-query'));
    }
  }, [isOpen, selectedDuration]);

  useEffect(() => {
    if (!isOpen || !isActive || totalRemaining <= 0) return;

    const timer = window.setInterval(() => {
      setTotalRemaining((prev) => Math.max(0, prev - 1));
      setPhaseRemaining((prev) => {
        if (prev > 1) {
          return prev - 1;
        }
        setPhase((currentPhase) => {
          if (currentPhase === 'inhale') {
            setPhaseRemaining(PHASE_CONFIG.hold.durationSec);
            return 'hold';
          }
          if (currentPhase === 'hold') {
            setPhaseRemaining(PHASE_CONFIG.exhale.durationSec);
            return 'exhale';
          }
          setPhaseRemaining(PHASE_CONFIG.inhale.durationSec);
          return 'inhale';
        });
        return 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isOpen, isActive, totalRemaining]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleRestart = () => {
    stopCalmVoice();
    setIsActive(true);
    setPhase('inhale');
    setPhaseRemaining(PHASE_CONFIG.inhale.durationSec);
    setTotalRemaining(selectedDuration);
    setSessionGeneration((prev) => prev + 1);
  };

  const handleDurationSelect = (sec: number) => {
    stopCalmVoice();
    setSelectedDuration(sec);
    setIsActive(true);
    setPhase('inhale');
    setPhaseRemaining(PHASE_CONFIG.inhale.durationSec);
    setTotalRemaining(sec);
    setSessionGeneration((prev) => prev + 1);
  };

  const handleTogglePiano = () => {
    window.dispatchEvent(new CustomEvent('ov-audio-toggle'));
  };

  const handleToggleVoice = () => {
    setVoiceEnabled((prev) => !prev);
  };

  const currentConfig = PHASE_CONFIG[phase];
  const isFinished = totalRemaining === 0;

  useEffect(() => {
    if (!isOpen || !isActive || isFinished) return;

    const timer = window.setInterval(() => {
      setTotalRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
      setPhaseRemaining((prev) => {
        if (prev > 1) {
          return prev - 1;
        }
        setPhase((currentPhase) => {
          if (currentPhase === 'inhale') {
            setPhaseRemaining(PHASE_CONFIG.hold.durationSec);
            return 'hold';
          }
          if (currentPhase === 'hold') {
            setPhaseRemaining(PHASE_CONFIG.exhale.durationSec);
            return 'exhale';
          }
          setPhaseRemaining(PHASE_CONFIG.inhale.durationSec);
          return 'inhale';
        });
        return 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isOpen, isActive, isFinished]);

  useEffect(() => {
    if (!isOpen) return;
    const unlockPendingVoice = () => {
      pendingVoicePlayRef.current?.();
    };
    window.addEventListener('pointerdown', unlockPendingVoice, { passive: true });
    window.addEventListener('keydown', unlockPendingVoice);
    return () => {
      window.removeEventListener('pointerdown', unlockPendingVoice);
      window.removeEventListener('keydown', unlockPendingVoice);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !voiceEnabled || (!isActive && !isFinished)) {
      stopCalmVoice();
    }
  }, [isOpen, voiceEnabled, isActive, isFinished, stopCalmVoice]);

  useEffect(() => {
    if (!isOpen || !voiceEnabled || (!isActive && !isFinished)) {
      return;
    }

    const cueText = isFinished ? COMPLETE_VOICE_CUE : PHASE_CONFIG[phase].voiceCue;
    let cancelled = false;
    let waitTimer: number | null = null;
    let settledListener: (() => void) | null = null;
    let settlingAudio: HTMLAudioElement | null = null;

    const startCuePlayback = () => {
      if (cancelled) return;
      stopCalmVoice();
      const seq = voiceSeqRef.current;
      const controller = new AbortController();
      voiceAbortRef.current = controller;

      const audio = new Audio();
      audio.volume = 0.9;
      voiceAudioRef.current = audio;

      const runFallback = () => {
        speakCalmFallback({
          text: cueText,
          rate: 0.9,
          pitch: 1.0,
          volume: 0.9,
          timerRef: voiceTimerRef,
          isCurrent: () => seq === voiceSeqRef.current,
          onStart: () => setIsVoiceSpeaking(true),
          onEnd: () => setIsVoiceSpeaking(false),
        });
      };

      void (async () => {
        try {
          const wavBlob = await fetchTherapyTtsBlob(cueText, {
            cache: true,
            signal: controller.signal,
          });
          if (seq !== voiceSeqRef.current || cancelled) return;
          if (!wavBlob) {
            runFallback();
            return;
          }

          const blobUrl = URL.createObjectURL(wavBlob);
          voiceBlobUrlRef.current = blobUrl;
          audio.src = blobUrl;

          const cleanupAudio = () => {
            if (voiceAudioRef.current === audio) {
              voiceAudioRef.current = null;
            }
            if (voiceBlobUrlRef.current === blobUrl) {
              URL.revokeObjectURL(blobUrl);
              voiceBlobUrlRef.current = null;
            }
          };

          audio.onplay = () => {
            if (seq === voiceSeqRef.current) {
              pendingVoicePlayRef.current = null;
              setIsVoiceSpeaking(true);
            }
          };
          audio.onended = () => {
            cleanupAudio();
            if (seq === voiceSeqRef.current) {
              setIsVoiceSpeaking(false);
            }
          };
          audio.onerror = () => {
            cleanupAudio();
            if (seq === voiceSeqRef.current) {
              runFallback();
            }
          };

          try {
            await audio.play();
          } catch (playErr) {
            if (seq !== voiceSeqRef.current || cancelled) return;
            if (playErr instanceof DOMException && playErr.name === 'NotAllowedError') {
              pendingVoicePlayRef.current = () => {
                if (seq !== voiceSeqRef.current || cancelled) return;
                pendingVoicePlayRef.current = null;
                void audio.play().catch(() => {
                  cleanupAudio();
                  if (seq === voiceSeqRef.current) {
                    runFallback();
                  }
                });
              };
              return;
            }
            cleanupAudio();
            runFallback();
          }
        } catch (err) {
          if (seq !== voiceSeqRef.current || cancelled) return;
          if (err instanceof DOMException && err.name === 'AbortError') return;
          runFallback();
        }
      })();
    };

    const currentAudio = voiceAudioRef.current;
    if (currentAudio && !currentAudio.paused && !currentAudio.ended) {
      // Never chop off an in-flight word mid-syllable; wait briefly for it to finish
      settlingAudio = currentAudio;
      const finishWait = () => {
        if (waitTimer !== null) {
          window.clearTimeout(waitTimer);
          waitTimer = null;
        }
        if (settlingAudio && settledListener) {
          settlingAudio.removeEventListener('ended', settledListener);
        }
        settledListener = null;
        settlingAudio = null;
        startCuePlayback();
      };
      settledListener = finishWait;
      settlingAudio.addEventListener('ended', finishWait, { once: true });
      waitTimer = window.setTimeout(finishWait, 1200);
    } else {
      startCuePlayback();
    }

    return () => {
      cancelled = true;
      if (waitTimer !== null) {
        window.clearTimeout(waitTimer);
      }
      if (settlingAudio && settledListener) {
        settlingAudio.removeEventListener('ended', settledListener);
      }
      voiceAbortRef.current?.abort();
    };
  }, [isOpen, isActive, isFinished, phase, voiceEnabled, sessionGeneration, stopCalmVoice]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="grounding-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2E1F3D]/35 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[600px] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2.5rem)] overflow-hidden rounded-[32px] bg-[#FCFBF7] watercolor-wash-lavender border border-[#D4AF5A]/60 shadow-[0_28px_70px_rgba(106,59,110,0.24)] flex flex-col"
          >
            <WatercolorCloud
              variant="lavender"
              className="w-72 h-52 -top-12 -right-10"
            />
            <OliveBranchSvg
              tone="olive"
              className="pointer-events-none absolute -top-2 -left-4 w-28 opacity-40 rotate-12"
            />
            <OliveBranchSvg
              tone="lavender"
              flipX
              className="pointer-events-none absolute -bottom-2 -right-4 w-28 opacity-45"
            />

            <div className="relative z-10 overflow-y-auto overflow-x-hidden no-scrollbar p-5 sm:p-7 text-center">
            {/* Header Bar + 1m / 3m / 5m Duration Switcher */}
            <div className="relative z-10 flex items-center justify-between gap-2.5 mb-5">
              <div className="flex items-center gap-2 text-xs text-[#5F5A52]">
                <Wind className="w-4 h-4 text-[#6A3B6E]" aria-hidden="true" />
                <span className="font-semibold uppercase tracking-[0.14em] text-[#6A3B6E]">
                  Calm Space
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-semibold text-[#2D2C28]">
                  {formatTimeRemaining(totalRemaining)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex items-center rounded-full bg-[#EFEAF6] p-0.5 border border-[#D4AF5A]/45">
                  {DURATION_OPTIONS.map((opt) => {
                    const active = selectedDuration === opt.seconds;
                    return (
                      <button
                        key={opt.seconds}
                        type="button"
                        onClick={() => handleDurationSelect(opt.seconds)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#556B3F] text-[#F9F6EB] shadow-xs'
                            : 'text-[#5F5A52] hover:text-[#2D2C28]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#5F5A52] hover:text-[#2D2C28] hover:bg-[#EFEAF6] transition-colors cursor-pointer"
                  aria-label="Close The Calm Space"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <h2
              id="grounding-modal-title"
              className="relative z-10 text-3xl sm:text-4xl font-editorial font-semibold text-[#2D2C28] mb-1"
            >
              {isFinished ? 'Complete' : currentConfig.label}
            </h2>
            <p className="relative z-10 text-xs sm:text-[13px] italic text-[#5F5A52]/90 mb-2 min-h-[1.25rem]">
              {isFinished ? COMPLETE_DISPLAY_CUE : currentConfig.displayCue}
            </p>

            {/* Luminous Translucent Breathing Flower Mandala */}
            <div className="relative z-10 my-2 h-44 sm:h-48 flex items-center justify-center">
              {/* Soft Aqua-Mint to Honey-Gold Gradient Halo Backdrop */}
              <motion.div
                animate={{
                  scale:
                    prefersReducedMotion || !isActive || isFinished
                      ? 1
                      : phase === 'exhale'
                        ? 0.88
                        : 1.14,
                  opacity: phase === 'hold' ? 0.95 : 0.82,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : currentConfig.durationSec,
                  ease: 'easeInOut',
                }}
                className="absolute w-44 h-44 sm:w-48 sm:h-48 rounded-full blur-lg pointer-events-none"
                style={{
                  background:
                    'linear-gradient(118deg, rgba(64,214,196,0.82) 0%, rgba(182,232,222,0.74) 46%, rgba(247,204,76,0.86) 100%)',
                }}
              />

              {/* Rotating & Blooming 15-Petal Translucent Rosette */}
              <motion.div
                animate={{
                  scale:
                    prefersReducedMotion || !isActive || isFinished
                      ? 0.96
                      : phase === 'exhale'
                        ? 0.82
                        : 1.08,
                  rotate:
                    prefersReducedMotion || !isActive || isFinished
                      ? 0
                      : phase === 'inhale'
                        ? 24
                        : phase === 'hold'
                          ? 30
                          : 0,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : currentConfig.durationSec,
                  ease: 'easeInOut',
                }}
                className="relative w-40 h-40 sm:w-44 sm:h-44 flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 240 240"
                  className="w-full h-full drop-shadow-[0_10px_28px_rgba(94,219,200,0.22)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="ov-petal-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.44" />
                      <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.26" />
                      <stop offset="100%" stopColor="#FFFDF4" stopOpacity="0.34" />
                    </linearGradient>
                    <radialGradient id="ov-petal-core" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
                      <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {BREATH_PETAL_ANGLES.map((angle) => (
                    <path
                      key={angle}
                      d="M 120 156 L 94 46 A 26 26 0 0 1 146 46 Z"
                      transform={`rotate(${angle} 120 120)`}
                      fill="url(#ov-petal-sheen)"
                    />
                  ))}

                  <circle cx="120" cy="120" r="68" fill="url(#ov-petal-core)" />
                </svg>
              </motion.div>

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                {!isFinished ? (
                  <span
                    className="font-sans text-2xl sm:text-[26px] leading-none font-semibold text-[#2B1F38] tabular-nums drop-shadow-[0_1px_6px_rgba(255,255,255,0.95)]"
                    style={{ fontVariantNumeric: 'tabular-nums lining-nums' }}
                  >
                    {phaseRemaining}s
                  </span>
                ) : (
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2D2C28]">
                    Done
                  </span>
                )}
              </div>
            </div>

            {/* Minimal Controls: Pause, Voice Guide, Soft Piano, Restart, Book Session */}
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 mt-4">
              {!isFinished && (
                <button
                  type="button"
                  onClick={() => setIsActive((prev) => !prev)}
                  aria-label={isActive ? 'Pause breathing' : 'Resume breathing'}
                  title={isActive ? 'Pause' : 'Resume'}
                  className="w-10 h-10 rounded-full inline-flex items-center justify-center text-[#2D2C28] bg-[#F2EFE4] hover:bg-[#EFEAF6] border border-[#D9D2C5] transition-colors cursor-pointer"
                >
                  {isActive ? (
                    <Pause className="w-4 h-4 text-[#6A3B6E]" />
                  ) : (
                    <Play className="w-4 h-4 text-[#556B3F]" />
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={handleToggleVoice}
                aria-pressed={voiceEnabled}
                aria-label={voiceEnabled ? 'Mute voice guide' : 'Enable voice guide'}
                title={voiceEnabled ? 'Voice Guide On' : 'Voice Guide Off'}
                className={`h-10 px-3.5 rounded-full inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-wide border transition-colors cursor-pointer ${
                  voiceEnabled
                    ? 'bg-[#EFEAF6] text-[#6A3B6E] border-[#C8B6DA]'
                    : 'bg-[#F9F6EB] text-[#5F5A52] border-[#D9D2C5] hover:bg-[#EFEAF6] hover:text-[#6A3B6E]'
                }`}
              >
                <AudioLines
                  className={`w-3.5 h-3.5 ${isVoiceSpeaking ? 'animate-pulse' : ''}`}
                  aria-hidden="true"
                />
                <span>Voice</span>
              </button>

              <button
                type="button"
                onClick={handleTogglePiano}
                aria-pressed={audioPlaying}
                aria-label={audioPlaying ? 'Mute piano sound' : 'Play soft piano'}
                title={audioPlaying ? 'Piano On' : 'Soft Piano'}
                className={`h-10 px-3.5 rounded-full inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-wide border transition-colors cursor-pointer ${
                  audioPlaying
                    ? 'bg-[#EFEAF6] text-[#6A3B6E] border-[#C8B6DA]'
                    : 'bg-[#F9F6EB] text-[#5F5A52] border-[#D9D2C5] hover:bg-[#EFEAF6] hover:text-[#6A3B6E]'
                }`}
              >
                {audioPlaying ? (
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>Piano</span>
              </button>

              <button
                type="button"
                onClick={handleRestart}
                aria-label="Restart breathing session"
                title="Restart"
                className="w-10 h-10 rounded-full inline-flex items-center justify-center text-[#5F5A52] hover:text-[#2D2C28] bg-[#F9F6EB] border border-[#D9D2C5] hover:bg-[#EFEAF6] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <ExpandingPillButton
                label="Book Session"
                variant="olive-deep"
                size="sm"
                onClick={() => {
                  onClose();
                  onScheduleAfterBreath();
                }}
              />
            </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
