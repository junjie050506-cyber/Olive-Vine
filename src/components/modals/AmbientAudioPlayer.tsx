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

interface AmbientAudioPlayerProps {
  className?: string;
}

const DEFAULT_VOLUME = 0.58;

export const AmbientAudioPlayer: React.FC<AmbientAudioPlayerProps> = ({
  className = '',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [isHovered, setIsHovered] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isPlayingRef = useRef(false);
  const volumeRef = useRef(DEFAULT_VOLUME);
  const containerRef = useRef<HTMLDivElement | null>(null);

  volumeRef.current = volume;

  const ensureAudioElement = useCallback((): HTMLAudioElement => {
    if (audioRef.current) {
      return audioRef.current;
    }

    const audio = new Audio(sanctuaryAmbientMp3);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = volumeRef.current;

    audio.addEventListener('play', () => {
      isPlayingRef.current = true;
      setIsPlaying(true);
      window.dispatchEvent(new CustomEvent('ov-audio-state', { detail: { isPlaying: true } }));
    });

    audio.addEventListener('pause', () => {
      isPlayingRef.current = false;
      setIsPlaying(false);
      window.dispatchEvent(new CustomEvent('ov-audio-state', { detail: { isPlaying: false } }));
    });

    audioRef.current = audio;
    return audio;
  }, []);

  const togglePlay = useCallback(async () => {
    const audio = ensureAudioElement();
    if (!audio.paused) {
      audio.pause();
      return;
    }

    audio.loop = true;
    audio.volume = volumeRef.current;
    try {
      await audio.play();
    } catch {
      isPlayingRef.current = false;
      setIsPlaying(false);
      window.dispatchEvent(new CustomEvent('ov-audio-state', { detail: { isPlaying: false } }));
    }
  }, [ensureAudioElement]);

  const restartTrack = useCallback(async () => {
    const audio = ensureAudioElement();
    audio.currentTime = 0;
    audio.loop = true;
    audio.volume = volumeRef.current;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        // User interaction needed if blocked
      }
    }
  }, [ensureAudioElement]);

  const togglePlayRef = useRef(togglePlay);
  togglePlayRef.current = togglePlay;

  useEffect(() => {
    const onRemoteToggle = () => {
      void togglePlayRef.current();
    };
    const onStateQuery = () => {
      window.dispatchEvent(
        new CustomEvent('ov-audio-state', { detail: { isPlaying: isPlayingRef.current } })
      );
    };
    window.addEventListener('ov-audio-toggle', onRemoteToggle);
    window.addEventListener('ov-audio-query', onStateQuery);
    return () => {
      window.removeEventListener('ov-audio-toggle', onRemoteToggle);
      window.removeEventListener('ov-audio-query', onStateQuery);
    };
  }, []);

  const handleVolumeChange = (nextVal: number) => {
    setVolume(nextVal);
    volumeRef.current = nextVal;
    if (audioRef.current) {
      audioRef.current.volume = nextVal;
    }
  };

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
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
    };
  }, []);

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
                  Continuous gentle piano loop
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#6D5486] text-white shrink-0">
                <Repeat className="w-2.5 h-2.5" />
                <span>Repeat</span>
              </span>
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
        title={`Olive & Vine Calming Piano · Repeat On (${isPlaying ? 'Playing' : 'Opt-in Off'})`}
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
              : 'Play Sanctuary Calming Piano (repeat enabled)'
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
