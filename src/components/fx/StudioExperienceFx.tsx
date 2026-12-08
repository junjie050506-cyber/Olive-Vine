import React, { useEffect, useRef } from 'react';

interface StudioExperienceFxProps {
  routeKey: string;
}

/**
 * Global Webflow-level micro-interaction layer:
 * 1. Floating desktop studio cursor follower + context pill label
 * 2. Magnetic pull on circular / pill CTA buttons
 * 3. Interactive radial cursor spotlight inside showcase & service cards (zero 3D tilt)
 */
export const StudioExperienceFx: React.FC<StudioExperienceFxProps> = ({
  routeKey,
}) => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const clearCursorPillRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canHover = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!canHover || reducedMotion) return;

    const cursor = cursorRef.current;
    const label = labelRef.current;
    if (!cursor || !label) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let isVisible = false;
    let isPressed = false;
    let activePillLabel = '';
    let rafId = 0;
    let targetCheckRaf = 0;
    let lastTarget: HTMLElement | null = null;

    const setCursorLabel = (text: string) => {
      if (activePillLabel === text) return;
      activePillLabel = text;
      label.textContent = text;
      if (text) {
        cursor.dataset.mode = 'pill';
      } else {
        cursor.dataset.mode = 'ring';
      }
    };
    clearCursorPillRef.current = () => {
      cursor.dataset.interactive = 'false';
      setCursorLabel('');
    };

    const scheduleLoop = () => {
      if (!rafId && !document.hidden) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const evaluateTarget = () => {
      targetCheckRaf = 0;
      const target = lastTarget;
      if (!target) {
        setCursorLabel('');
        return;
      }

      const customCursorEl = target.closest<HTMLElement>('[data-cursor]');
      if (customCursorEl) {
        setCursorLabel(customCursorEl.dataset.cursor || 'VIEW');
        return;
      }

      const clickableArticle = target.closest('article');
      if (clickableArticle) {
        setCursorLabel('READ');
        return;
      }

      const btn = target.closest('button, a');
      if (btn) {
        cursor.dataset.interactive = 'true';
        setCursorLabel('');
      } else {
        cursor.dataset.interactive = 'false';
        setCursorLabel('');
      }
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        curX = mouseX;
        curY = mouseY;
        isVisible = true;
        cursor.style.opacity = '1';
      }
      scheduleLoop();

      lastTarget = e.target as HTMLElement | null;
      if (!targetCheckRaf) {
        targetCheckRaf = window.requestAnimationFrame(evaluateTarget);
      }
    };

    const onLeaveDoc = () => {
      isVisible = false;
      cursor.style.opacity = '0';
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onDown = () => {
      isPressed = true;
      scheduleLoop();
    };

    const onUp = () => {
      isPressed = false;
      scheduleLoop();
    };

    const loop = () => {
      rafId = 0;
      if (!isVisible || document.hidden) return;
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      const scale = isPressed ? 0.84 : 1;
      cursor.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(
        1
      )}px, 0) translate3d(-50%, -50%, 0) scale(${scale})`;

      const settled =
        Math.abs(mouseX - curX) < 0.08 && Math.abs(mouseY - curY) < 0.08;
      if (!settled || isPressed) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeaveDoc);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (targetCheckRaf) window.cancelAnimationFrame(targetCheckRaf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeaveDoc);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, []);

  // Re-bind magnetic pills and card spotlights cleanly whenever route or lazy content mounts
  useEffect(() => {
    clearCursorPillRef.current();
    const canHover = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!canHover || reducedMotion) return;

    const boundEls = new WeakSet<Element>();
    const cleanups: (() => void)[] = [];

    const bindInteractiveTargets = () => {
      // 1. Magnetic Pill Buttons
      const pillButtons = Array.from(
        document.querySelectorAll<HTMLElement>(
          'a.rounded-full, button.rounded-full, [data-magnetic]'
        )
      ).filter((el) => {
        if (boundEls.has(el)) return false;
        const rect = el.getBoundingClientRect();
        return (
          rect.width >= 90 &&
          rect.height >= 34 &&
          !el.closest('[aria-label="Page Story Chapters"]')
        );
      });

      pillButtons.forEach((btn) => {
        boundEls.add(btn);
        let cachedRect: DOMRect | null = null;
        let moveRaf = 0;
        let pendingX = 0;
        let pendingY = 0;

        const onBtnEnter = () => {
          cachedRect = btn.getBoundingClientRect();
        };
        const onBtnMove = (e: PointerEvent) => {
          pendingX = e.clientX;
          pendingY = e.clientY;
          if (moveRaf) return;
          moveRaf = window.requestAnimationFrame(() => {
            moveRaf = 0;
            const r = cachedRect ?? btn.getBoundingClientRect();
            cachedRect = r;
            const dx = (pendingX - (r.left + r.width / 2)) / (r.width / 2);
            const dy = (pendingY - (r.top + r.height / 2)) / (r.height / 2);
            btn.style.transform = `translate3d(${(dx * 5.5).toFixed(1)}px, ${(
              dy * 4.5
            ).toFixed(1)}px, 0)`;
            btn.style.transition = 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)';
          });
        };
        const onBtnLeave = () => {
          if (moveRaf) {
            window.cancelAnimationFrame(moveRaf);
            moveRaf = 0;
          }
          cachedRect = null;
          btn.style.transform = '';
          btn.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
        };
        btn.addEventListener('pointerenter', onBtnEnter, { passive: true });
        btn.addEventListener('pointermove', onBtnMove, { passive: true });
        btn.addEventListener('pointerleave', onBtnLeave);
        btn.addEventListener('pointercancel', onBtnLeave);
        cleanups.push(() => {
          if (moveRaf) window.cancelAnimationFrame(moveRaf);
          btn.removeEventListener('pointerenter', onBtnEnter);
          btn.removeEventListener('pointermove', onBtnMove);
          btn.removeEventListener('pointerleave', onBtnLeave);
          btn.removeEventListener('pointercancel', onBtnLeave);
          btn.style.transform = '';
        });
      });

      // 2. Interactive Cursor Spotlight on Bento, Plan, Service, Pillar & Article Cards (Zero 3D Tilt)
      const spotlightSelectors = [
        '#home-stats .grid > div',
        '#home-plans .grid > div',
        '#home-techniques .grid > div',
        '#services-plans .grid > div',
        '#news-insights article',
        '#news-trending article',
        '#about-journey .grid > div',
      ].join(', ');

      const spotlightCards = Array.from(
        document.querySelectorAll<HTMLElement>(spotlightSelectors)
      ).filter((card) => !boundEls.has(card));

      spotlightCards.forEach((card) => {
        boundEls.add(card);
        card.classList.add('interactive-spotlight');
        let cachedRect: DOMRect | null = null;
        let spotRaf = 0;
        let lastX = 0;
        let lastY = 0;

        const onSpotEnter = () => {
          cachedRect = card.getBoundingClientRect();
        };
        const onSpotMove = (e: PointerEvent) => {
          lastX = e.clientX;
          lastY = e.clientY;
          if (spotRaf) return;
          spotRaf = window.requestAnimationFrame(() => {
            spotRaf = 0;
            const r = cachedRect ?? card.getBoundingClientRect();
            cachedRect = r;
            card.style.setProperty('--spot-x', `${(lastX - r.left).toFixed(1)}px`);
            card.style.setProperty('--spot-y', `${(lastY - r.top).toFixed(1)}px`);
          });
        };
        const onSpotLeave = () => {
          if (spotRaf) {
            window.cancelAnimationFrame(spotRaf);
            spotRaf = 0;
          }
          cachedRect = null;
        };
        card.addEventListener('pointerenter', onSpotEnter, { passive: true });
        card.addEventListener('pointermove', onSpotMove, { passive: true });
        card.addEventListener('pointerleave', onSpotLeave);
        cleanups.push(() => {
          if (spotRaf) window.cancelAnimationFrame(spotRaf);
          card.removeEventListener('pointerenter', onSpotEnter);
          card.removeEventListener('pointermove', onSpotMove);
          card.removeEventListener('pointerleave', onSpotLeave);
        });
      });
    };

    bindInteractiveTargets();
    let rafBind = 0;
    const mo = new MutationObserver(() => {
      if (rafBind) return;
      rafBind = window.requestAnimationFrame(() => {
        rafBind = 0;
        bindInteractiveTargets();
      });
    });
    const mainEl = document.querySelector('main');
    if (mainEl) {
      mo.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      mo.disconnect();
      if (rafBind) window.cancelAnimationFrame(rafBind);
      cleanups.forEach((fn) => fn());
    };
  }, [routeKey]);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-mode="ring"
      data-interactive="false"
      className="studio-cursor-follower hidden lg:flex items-center justify-center fixed top-0 left-0 z-[9999] pointer-events-none opacity-0"
    >
      <span
        ref={labelRef}
        className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F9F6EB] leading-none"
      />
    </div>
  );
};
