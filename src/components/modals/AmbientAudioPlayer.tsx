import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Pause,
  Play,
  Repeat,
  RotateCcw,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import sanctuaryAmbientMp3 from '../../assets/audio/sanctuary_ambient.mp3';
import type { AmbientLayerId, SanctuaryAudioState } from '../../types/site';

interface AmbientAudioPlayerProps {
  className?: string;
}

const DEFAULT_VOLUME = 0.58;
const DEFAULT_AMBIENT_VOLUME = 0.42;

interface AmbientLayerNodes {
  stop: () => void;
  setGain: (v: number) => void;
}

function createNoiseBuffer(ctx: AudioContext, seconds: number, kind: 'pink' | 'brown'): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  if (kind === 'pink') {
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
      b6 = white * 0.115926;
    }
  } else {
    let lastOut = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 2.2;
    }
  }
  return buffer;
}

function startAmbientLayerGraph(
  ctx: AudioContext,
  layer: AmbientLayerId,
  initialVol: number
): AmbientLayerNodes | null {
  if (layer === 'none') return null;

  const masterGain = ctx.createGain();
  const scale = layer === 'rain' ? 0.24 : layer === 'breeze' ? 0.26 : 0.13;
  masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, initialVol * scale), ctx.currentTime + 0.8);
  masterGain.connect(ctx.destination);

  const stopCallbacks: Array<() => void> = [];

  if (layer === 'rain') {
    const src = ctx.createBufferSource();
    src.buffer = createNoiseBuffer(ctx, 4, 'pink');
    src.loop = true;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 260;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1450;

    src.connect(hp);
    hp.connect(lp);
    lp.connect(masterGain);
    src.start();
    stopCallbacks.push(() => {
      try {
        src.stop();
      } catch {
        // already stopped
      }
      src.disconnect();
      hp.disconnect();
      lp.disconnect();
    });
  } else if (layer === 'breeze') {
    const src = ctx.createBufferSource();
    src.buffer = createNoiseBuffer(ctx, 5, 'brown');
    src.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 340;
    bp.Q.value = 1.4;

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.11;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 130;
    lfo.connect(lfoGain);
    lfoGain.connect(bp.frequency);

    src.connect(bp);
    bp.connect(masterGain);
    src.start();
    lfo.start();
    stopCallbacks.push(() => {
      try {
        src.stop();
        lfo.stop();
      } catch {
        // already stopped
      }
      src.disconnect();
      lfo.disconnect();
      lfoGain.disconnect();
      bp.disconnect();
    });
  } else if (layer === 'harmony') {
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 460;
    lp.connect(masterGain);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 174;

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = 261.63;

    const g1 = ctx.createGain();
    g1.gain.value = 0.55;
    const g2 = ctx.createGain();
    g2.gain.value = 0.35;

    osc1.connect(g1);
    g1.connect(lp);
    osc2.connect(g2);
    g2.connect(lp);
    osc1.start();
    osc2.start();

    stopCallbacks.push(() => {
      try {
        osc1.stop();
        osc2.stop();
      } catch {
        // already stopped
      }
      osc1.disconnect();
      osc2.disconnect();
      g1.disconnect();
      g2.disconnect();
      lp.disconnect();
    });
  }

  return {
    setGain: (v: number) => {
      const target = Math.max(0.0001, v * scale);
      masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.08);
    },
    stop: () => {
      try {
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.06);
      } catch {
        // context closed
      }
      window.setTimeout(() => {
        stopCallbacks.forEach((cb) => cb());
        try {
          masterGain.disconnect();
        } catch {
          // ignore
        }
      }, 160);
    },
  };
}

export const AmbientAudioPlayer: React.FC<AmbientAudioPlayerProps> = ({
  className = '',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [ambientVolume, setAmbientVolume] = useState(DEFAULT_AMBIENT_VOLUME);
  const [loop, setLoop] = useState(true);
  const [ambientLayer, setAmbientLayer] = useState<AmbientLayerId>('none');
  const [timerMinutes, setTimerMinutes] = useState<number | null>(null);
  const [timerRemainingSec, setTimerRemainingSec] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const layerNodesRef = useRef<AmbientLayerNodes | null>(null);

  const isPlayingRef = useRef(false);
  const volumeRef = useRef(DEFAULT_VOLUME);
  const ambientVolumeRef = useRef(DEFAULT_AMBIENT_VOLUME);
  const loopRef = useRef(true);
  const ambientLayerRef = useRef<AmbientLayerId>('none');
  const timerMinutesRef = useRef<number | null>(null);
  const timerRemainingRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  volumeRef.current = volume;
  ambientVolumeRef.current = ambientVolume;
  loopRef.current = loop;
  ambientLayerRef.current = ambientLayer;
  timerMinutesRef.current = timerMinutes;
  timerRemainingRef.current = timerRemainingSec;

  const broadcastState = useCallback(() => {
    const audio = audioRef.current;
    const detail: SanctuaryAudioState = {
      isPlaying: isPlayingRef.current,
      volume: volumeRef.current,
      ambientVolume: ambientVolumeRef.current,
      currentTime: audio && Number.isFinite(audio.currentTime) ? audio.currentTime : 0,
      duration: audio && Number.isFinite(audio.duration) ? audio.duration : 0,
      loop: loopRef.current,
      ambientLayer: ambientLayerRef.current,
      timerMinutes: timerMinutesRef.current,
      timerRemainingSec: timerRemainingRef.current,
    };
    window.dispatchEvent(new CustomEvent<SanctuaryAudioState>('ov-audio-state', { detail }));
  }, []);

  const stopAmbientGraph = useCallback(() => {
    if (layerNodesRef.current) {
      layerNodesRef.current.stop();
      layerNodesRef.current = null;
    }
  }, []);

  const syncAmbientGraph = useCallback(
    (playing: boolean, layer: AmbientLayerId, ambVol: number) => {
      stopAmbientGraph();
      if (!playing || layer === 'none') return;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      layerNodesRef.current = startAmbientLayerGraph(ctx, layer, ambVol);
    },
    [stopAmbientGraph]
  );

  const ensureAudioElement = useCallback((): HTMLAudioElement => {
    if (audioRef.current) {
      return audioRef.current;
    }

    const audio = new Audio(sanctuaryAmbientMp3);
    audio.loop = loopRef.current;
    audio.preload = 'metadata';
    audio.volume = volumeRef.current;

    audio.addEventListener('play', () => {
      isPlayingRef.current = true;
      setIsPlaying(true);
      syncAmbientGraph(true, ambientLayerRef.current, ambientVolumeRef.current);
      broadcastState();
    });

    audio.addEventListener('pause', () => {
      isPlayingRef.current = false;
      setIsPlaying(false);
      stopAmbientGraph();
      broadcastState();
    });

    audio.addEventListener('ended', () => {
      if (!audio.loop) {
        isPlayingRef.current = false;
        setIsPlaying(false);
        stopAmbientGraph();
        broadcastState();
      }
    });

    audio.addEventListener('loadedmetadata', () => {
      broadcastState();
    });

    audio.addEventListener('timeupdate', () => {
      broadcastState();
    });

    audioRef.current = audio;
    return audio;
  }, [broadcastState, stopAmbientGraph, syncAmbientGraph]);

  const startPlayback = useCallback(async () => {
    const audio = ensureAudioElement();
    audio.loop = loopRef.current;
    audio.volume = volumeRef.current;
    if (!audio.paused) return;
    try {
      await audio.play();
    } catch {
      isPlayingRef.current = false;
      setIsPlaying(false);
      stopAmbientGraph();
      broadcastState();
    }
  }, [broadcastState, ensureAudioElement, stopAmbientGraph]);

  const pausePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
  }, []);

  const togglePlay = useCallback(async () => {
    const audio = ensureAudioElement();
    if (!audio.paused) {
      audio.pause();
      return;
    }
    await startPlayback();
  }, [ensureAudioElement, startPlayback]);

  const restartTrack = useCallback(async () => {
    const audio = ensureAudioElement();
    audio.currentTime = 0;
    audio.loop = loopRef.current;
    audio.volume = volumeRef.current;
    broadcastState();
    if (audio.paused) {
      await startPlayback();
    }
  }, [broadcastState, ensureAudioElement, startPlayback]);

  const handleVolumeChange = useCallback(
    (nextVal: number) => {
      const clamped = Math.max(0, Math.min(1, nextVal));
      setVolume(clamped);
      volumeRef.current = clamped;
      if (audioRef.current) {
        audioRef.current.volume = clamped;
      }
      broadcastState();
    },
    [broadcastState]
  );

  const handleAmbientVolumeChange = useCallback(
    (nextVal: number) => {
      const clamped = Math.max(0, Math.min(1, nextVal));
      setAmbientVolume(clamped);
      ambientVolumeRef.current = clamped;
      if (layerNodesRef.current) {
        layerNodesRef.current.setGain(clamped);
      }
      broadcastState();
    },
    [broadcastState]
  );

  const handleLayerChange = useCallback(
    (nextLayer: AmbientLayerId, autoPlay = false) => {
      setAmbientLayer(nextLayer);
      ambientLayerRef.current = nextLayer;
      if (isPlayingRef.current) {
        syncAmbientGraph(true, nextLayer, ambientVolumeRef.current);
      }
      broadcastState();
      if (autoPlay && !isPlayingRef.current) {
        void startPlayback();
      }
    },
    [broadcastState, startPlayback, syncAmbientGraph]
  );

  const handleLoopToggle = useCallback(
    (nextLoop?: boolean) => {
      const resolved = typeof nextLoop === 'boolean' ? nextLoop : !loopRef.current;
      setLoop(resolved);
      loopRef.current = resolved;
      if (audioRef.current) {
        audioRef.current.loop = resolved;
      }
      broadcastState();
    },
    [broadcastState]
  );

  const handleSeek = useCallback(
    (timeSec: number) => {
      const audio = ensureAudioElement();
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.max(0, Math.min(audio.duration, timeSec));
        broadcastState();
      }
    },
    [broadcastState, ensureAudioElement]
  );

  const handleSetTimer = useCallback(
    (minutes: number | null) => {
      setTimerMinutes(minutes);
      timerMinutesRef.current = minutes;
      const secs = minutes ? minutes * 60 : null;
      setTimerRemainingSec(secs);
      timerRemainingRef.current = secs;
      broadcastState();
    },
    [broadcastState]
  );

  const hasActiveTimer = timerRemainingSec !== null;

  // Sleep timer countdown while playing
  useEffect(() => {
    if (!isPlaying || !hasActiveTimer) return;

    const id = window.setInterval(() => {
      const current = timerRemainingRef.current;
      if (current === null) return;
      const next = current - 1;
      if (next <= 0) {
        timerMinutesRef.current = null;
        timerRemainingRef.current = null;
        setTimerMinutes(null);
        setTimerRemainingSec(null);
        pausePlayback();
        broadcastState();
      } else {
        timerRemainingRef.current = next;
        setTimerRemainingSec(next);
        broadcastState();
      }
    }, 1000);

    return () => window.clearInterval(id);
  }, [broadcastState, hasActiveTimer, isPlaying, pausePlayback]);

  // Remote event bridge for CalmSpacePage and other triggers
  const handlersRef = useRef({
    togglePlay,
    startPlayback,
    pausePlayback,
    restartTrack,
    handleVolumeChange,
    handleAmbientVolumeChange,
    handleLayerChange,
    handleLoopToggle,
    handleSeek,
    handleSetTimer,
    broadcastState,
    ensureAudioElement,
  });
  handlersRef.current = {
    togglePlay,
    startPlayback,
    pausePlayback,
    restartTrack,
    handleVolumeChange,
    handleAmbientVolumeChange,
    handleLayerChange,
    handleLoopToggle,
    handleSeek,
    handleSetTimer,
    broadcastState,
    ensureAudioElement,
  };

  useEffect(() => {
    const onRemoteToggle = () => void handlersRef.current.togglePlay();
    const onRemotePlay = () => void handlersRef.current.startPlayback();
    const onRemotePause = () => handlersRef.current.pausePlayback();
    const onRemoteRestart = () => void handlersRef.current.restartTrack();
    const onRemoteVolume = (e: Event) => {
      const detail = (e as CustomEvent<{ volume: number }>).detail;
      if (typeof detail?.volume === 'number') {
        handlersRef.current.handleVolumeChange(detail.volume);
      }
    };
    const onRemoteAmbientVolume = (e: Event) => {
      const detail = (e as CustomEvent<{ ambientVolume: number }>).detail;
      if (typeof detail?.ambientVolume === 'number') {
        handlersRef.current.handleAmbientVolumeChange(detail.ambientVolume);
      }
    };
    const onRemoteLayer = (e: Event) => {
      const detail = (e as CustomEvent<{ layer: AmbientLayerId; autoPlay?: boolean }>).detail;
      if (detail?.layer) {
        handlersRef.current.handleLayerChange(detail.layer, Boolean(detail.autoPlay));
      }
    };
    const onRemoteLoop = (e: Event) => {
      const detail = (e as CustomEvent<{ loop?: boolean }>).detail;
      handlersRef.current.handleLoopToggle(detail?.loop);
    };
    const onRemoteSeek = (e: Event) => {
      const detail = (e as CustomEvent<{ time: number }>).detail;
      if (typeof detail?.time === 'number') {
        handlersRef.current.handleSeek(detail.time);
      }
    };
    const onRemoteTimer = (e: Event) => {
      const detail = (e as CustomEvent<{ minutes: number | null }>).detail;
      handlersRef.current.handleSetTimer(detail?.minutes ?? null);
    };
    const onStateQuery = () => {
      handlersRef.current.ensureAudioElement();
      handlersRef.current.broadcastState();
    };

    window.addEventListener('ov-audio-toggle', onRemoteToggle);
    window.addEventListener('ov-audio-play', onRemotePlay);
    window.addEventListener('ov-audio-pause', onRemotePause);
    window.addEventListener('ov-audio-restart', onRemoteRestart);
    window.addEventListener('ov-audio-volume', onRemoteVolume);
    window.addEventListener('ov-audio-ambient-volume', onRemoteAmbientVolume);
    window.addEventListener('ov-audio-layer', onRemoteLayer);
    window.addEventListener('ov-audio-loop', onRemoteLoop);
    window.addEventListener('ov-audio-seek', onRemoteSeek);
    window.addEventListener('ov-audio-timer', onRemoteTimer);
    window.addEventListener('ov-audio-query', onStateQuery);

    return () => {
      window.removeEventListener('ov-audio-toggle', onRemoteToggle);
      window.removeEventListener('ov-audio-play', onRemotePlay);
      window.removeEventListener('ov-audio-pause', onRemotePause);
      window.removeEventListener('ov-audio-restart', onRemoteRestart);
      window.removeEventListener('ov-audio-volume', onRemoteVolume);
      window.removeEventListener('ov-audio-ambient-volume', onRemoteAmbientVolume);
      window.removeEventListener('ov-audio-layer', onRemoteLayer);
      window.removeEventListener('ov-audio-loop', onRemoteLoop);
      window.removeEventListener('ov-audio-seek', onRemoteSeek);
      window.removeEventListener('ov-audio-timer', onRemoteTimer);
      window.removeEventListener('ov-audio-query', onStateQuery);
    };
  }, []);

  useEffect(() => {
    if (!panelOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanelOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setPanelOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [panelOpen]);

  useEffect(() => {
    return () => {
      isPlayingRef.current = false;
      stopAmbientGraph();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
    };
  }, [stopAmbientGraph]);

  const isExpanded = isHovered || panelOpen;

  const neuRaised =
    'bg-[#F4F1E8] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.9),2px_3px_7px_rgba(110,103,92,0.2)] hover:shadow-[inset_1px_1px_2px_rgba(255,255,255,0.95),1px_2px_5px_rgba(110,103,92,0.18)]';
  const neuPressed =
    'bg-[#EFECE2] shadow-[inset_3px_3px_7px_rgba(128,120,106,0.24),inset_-3px_-3px_7px_rgba(255,255,255,0.9)]';

  const secondarySlotClass = `transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
    isExpanded
      ? 'w-10 opacity-100 scale-100 mr-1.5 overflow-visible'
      : 'w-0 opacity-0 scale-75 mr-0 overflow-hidden pointer-events-none'
  }`;

  const layerLabelMap: Record<AmbientLayerId, string> = {
    none: 'Continuous gentle piano loop',
    rain: 'Calming piano + soft rain layer',
    breeze: 'Calming piano + olive grove breeze',
    harmony: 'Calming piano + warm harmonic drone',
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setPanelOpen(false);
      }}
      onFocus={() => setIsHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsHovered(false);
          setPanelOpen(false);
        }
      }}
      className={`relative flex flex-col items-end select-none ${className}`}
    >
      {/* Expandable Neumorphic Music & Volume Popover */}
      {panelOpen && (
        <div className="absolute bottom-full right-0 pb-3 z-10">
          <div
            role="dialog"
            aria-label="Sanctuary Ambient Sound Controls"
            className="w-[280px] rounded-3xl bg-[#F4F1E8]/98 backdrop-blur-md border border-[#DFD9CD] shadow-[0_14px_32px_rgba(27,34,22,0.2)] p-4.5 text-[#3A3834]"
          >
            <div className="flex items-start justify-between gap-3 mb-3.5">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6D5486]">
                  Sanctuary Audio
                </div>
                <h3 className="font-editorial text-lg font-semibold text-[#2D2C28] leading-tight mt-0.5">
                  Calming Piano
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                aria-label="Close ambient audio panel"
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[#5A5751] transition-all cursor-pointer ${neuRaised}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className={`${neuPressed} border border-[#C8B6DA]/60 px-3.5 py-2.5 rounded-2xl mb-4 flex items-center justify-between gap-2`}>
              <div>
                <div className="text-xs font-bold text-[#2D2C28]">
                  Olive &amp; Vine Default Theme
                </div>
                <p className="text-[11px] text-[#6A665E] mt-0.5">
                  {layerLabelMap[ambientLayer]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleLoopToggle()}
                aria-pressed={loop}
                className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 transition-colors cursor-pointer ${
                  loop ? 'bg-[#6D5486] text-white' : 'bg-[#DED9CD] text-[#5A5751]'
                }`}
              >
                <Repeat className="w-2.5 h-2.5" />
                <span>{loop ? 'Repeat' : 'Once'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2.5 pt-2.5 border-t border-[#E4DFD3]">
              <button
                type="button"
                onClick={() => handleVolumeChange(volume === 0 ? DEFAULT_VOLUME : 0)}
                aria-label={volume === 0 ? 'Unmute ambient audio' : 'Mute ambient audio'}
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[#4E4C47] hover:text-[#6D5486] transition-all cursor-pointer ${neuRaised}`}
              >
                {volume === 0 ? (
                  <VolumeX className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                aria-label="Ambient sound volume"
                className="w-full h-1.5 rounded-full appearance-none bg-[#DED9CD] accent-[#6D5486] cursor-pointer"
              />
              <span className="text-[10px] font-semibold text-[#5A5751] w-8 text-right tabular-nums">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Neumorphic Pill: collapses to ONE circular button at rest, opens leftward on hover */}
      <div
        className={`flex items-center rounded-full bg-[#F4F1E8] border border-[#DFD9CD] shadow-[0_10px_24px_rgba(27,34,22,0.18)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExpanded ? 'px-2.5 py-2' : 'p-1.5'
        }`}
        title={`Olive & Vine Calming Piano · ${loop ? 'Repeat On' : 'Single Play'} (${isPlaying ? 'Playing' : 'Paused'})`}
      >
        <div className={`${secondarySlotClass} flex items-center justify-center shrink-0 py-1`}>
          <button
            type="button"
            tabIndex={isExpanded ? 0 : -1}
            onClick={() => setPanelOpen((prev) => !prev)}
            aria-expanded={panelOpen}
            aria-label="Open ambient audio controls and volume"
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
              panelOpen
                ? `${neuPressed} text-[#6D5486]`
                : `${neuRaised} text-[#5A5751] hover:text-[#2D2C28]`
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className={`${secondarySlotClass} flex items-center justify-center shrink-0 py-1`}>
          <button
            type="button"
            tabIndex={isExpanded ? 0 : -1}
            onClick={() => void restartTrack()}
            aria-label="Restart calming piano from beginning"
            className={`w-8 h-8 rounded-full flex items-center justify-center text-[#5A5751] hover:text-[#2D2C28] transition-all cursor-pointer active:scale-95 ${neuRaised}`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className={`${secondarySlotClass} flex items-center justify-center shrink-0 py-1`}>
          <button
            type="button"
            tabIndex={isExpanded ? 0 : -1}
            onClick={() => handleVolumeChange(volume === 0 ? DEFAULT_VOLUME : 0)}
            aria-label={volume === 0 ? 'Unmute sanctuary music' : 'Mute sanctuary music'}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-[#5A5751] hover:text-[#2D2C28] transition-all cursor-pointer active:scale-95 ${neuRaised}`}
          >
            {volume === 0 ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Primary Play/Pause Circle Button */}
        <button
          type="button"
          onClick={() => void togglePlay()}
          aria-pressed={isPlaying}
          aria-label={
            isPlaying
              ? 'Pause Sanctuary Calming Piano'
              : 'Play Sanctuary Calming Piano'
          }
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer active:scale-95 ${
            isPlaying
              ? `${neuPressed} text-[#6D5486]`
              : `${neuRaised} text-[#4E4C47] hover:text-[#2D2C28]`
          }`}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          )}
        </button>
      </div>
    </div>
  );
};
