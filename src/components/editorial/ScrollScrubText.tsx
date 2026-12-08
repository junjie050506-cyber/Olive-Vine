import React, { useEffect, useMemo, useRef, useState } from 'react';

/**
 * Computes normalized 0..1 scroll progress across a viewport window.
 * When `requireScrollPastRest` is true, elements already visible on load start at 0 until scrolled.
 */
export function useScrollWordProgress(
  ref: React.RefObject<HTMLElement | null>,
  requireScrollPastRest = false,
  resetKey?: unknown
) {
  const [progress, setProgress] = useState(0);
  const startThresholdRef = useRef<number | null>(null);

  useEffect(() => {
    let raf = 0;
    const syncThreshold = () => {
      if (!requireScrollPastRest || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const docTop = rect.top + window.scrollY;
      const vh = window.innerHeight || 900;
      startThresholdRef.current = Math.min(vh * 0.85, docTop - 8);
    };

    const update = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.top > vh + 80 || rect.bottom < -80) return;

      const startY =
        requireScrollPastRest && startThresholdRef.current !== null
          ? startThresholdRef.current
          : vh * 0.85;
      const endY = vh * 0.22;
      const span = Math.max(160, startY - endY);
      const raw = (startY - rect.top) / span;
      const next = Math.round(Math.min(1, Math.max(0, raw)) * 80) / 80;
      setProgress((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };

    syncThreshold();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncThreshold, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncThreshold);
      window.cancelAnimationFrame(raf);
    };
  }, [ref, requireScrollPastRest, resetKey]);

  return progress;
}

interface ScrollScrubTextProps {
  text: string;
  accentFromWord?: number;
  accentToWord?: number;
  accentColor?: string;
  baseColor?: string;
  className?: string;
}

/**
 * Scroll-scrubbed word-by-word illumination heading with pointer hover ripple.
 * Pauses scroll updates when offscreen to keep frame times at 60–120fps.
 */
export const ScrollScrubText: React.FC<ScrollScrubTextProps> = ({
  text,
  accentFromWord = -1,
  accentToWord = -1,
  accentColor = '#6D5486',
  baseColor = '#1B1B1B',
  className = '',
}) => {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [hoveredWord, setHoveredWord] = useState<number | null>(null);
  const words = useMemo(() => text.split(' '), [text]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      if (!headingRef.current) return;
      const r = headingRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (r.top > vh + 80 || r.bottom < -80) return;
      const raw = (vh * 0.86 - r.top) / (vh * 0.46);
      const next = Math.round(Math.min(1, Math.max(0, raw)) * 40) / 40;
      setProgress((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <h2 ref={headingRef} className={className}>
      {words.map((word, idx) => {
        const threshold = (idx + 0.35) / words.length;
        const active = progress >= threshold;
        const isAccent =
          accentFromWord >= 0 &&
          idx >= accentFromWord &&
          (accentToWord < 0 || idx <= accentToWord);
        const isNearHover =
          hoveredWord !== null && Math.abs(hoveredWord - idx) <= 1;

        return (
          <span
            key={`${word}-${idx}`}
            onMouseEnter={() => setHoveredWord(idx)}
            onMouseLeave={() => setHoveredWord(null)}
            className="inline-block mr-[0.26em] last:mr-0 transition-all duration-300 cursor-default"
            style={{
              color: isNearHover
                ? isAccent || baseColor === '#1B1B1B'
                  ? accentColor
                  : baseColor
                : active
                  ? isAccent
                    ? accentColor
                    : baseColor
                  : '#C5BFB4',
              transform: isNearHover ? 'translateY(-2px)' : 'translateY(0)',
            }}
          >
            {word}
          </span>
        );
      })}
    </h2>
  );
};
