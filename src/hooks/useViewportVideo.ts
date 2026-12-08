import { useEffect, type RefObject } from 'react';

/**
 * Automatically pauses a background looping `<video>` when scrolled offscreen
 * and resumes playback cleanly as soon as it re-enters the viewport.
 */
export function useViewportVideo(videoRef: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === 'undefined') return;

    const syncVisibility = (inView: boolean) => {
      if (inView && !document.hidden) {
        if (video.paused) {
          void video.play().catch(() => {});
        }
      } else if (!video.paused) {
        video.pause();
      }
    };

    let currentlyInView = true;
    const observer = new IntersectionObserver(
      (entries) => {
        currentlyInView = Boolean(entries[0]?.isIntersecting);
        syncVisibility(currentlyInView);
      },
      { threshold: 0.01 }
    );

    const onVisibility = () => {
      syncVisibility(currentlyInView);
    };

    observer.observe(video);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [videoRef]);
}
