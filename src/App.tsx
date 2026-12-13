/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import { Wind } from 'lucide-react';
import { StudioExperienceFx } from './components/fx/StudioExperienceFx';
import { AmbientAudioPlayer } from './components/modals/AmbientAudioPlayer';
import { PageWatercolorBackdrop } from './components/layout/BotanicalMotifs';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { HomePage } from './pages/HomePage';
import {
  ARTICLES,
  FAQ_ITEMS,
  PAGE_CHAPTERS,
  WEEKLY_HOURS,
  WHATSAPP_URL,
} from './data/siteContent';
import type { ArticleItem, PageId } from './types/site';
import { CALM_SPACE_VOICE_CUES, preloadTherapySpeechCues } from './utils/therapyVoice';

const AmbientSanctuaryShader = lazy(() =>
  import('./components/fx/AmbientSanctuaryShader').then((m) => ({
    default: m.AmbientSanctuaryShader,
  }))
);
const MoodCheckIn = lazy(() =>
  import('./components/modals/MoodCheckIn').then((m) => ({
    default: m.MoodCheckIn,
  }))
);
const BreathingModal = lazy(() =>
  import('./components/modals/BreathingModal').then((m) => ({
    default: m.BreathingModal,
  }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const ArticlesPage = lazy(() =>
  import('./pages/ArticlesPage').then((m) => ({ default: m.ArticlesPage }))
);
const ApproachPage = lazy(() =>
  import('./pages/ApproachPage').then((m) => ({ default: m.ApproachPage }))
);
const CalmSpacePage = lazy(() =>
  import('./pages/CalmSpacePage').then((m) => ({ default: m.CalmSpacePage }))
);

export type { PageId, ArticleItem };

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [selectedNewsCategory] = useState<string>('ALL');

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [breathingOpen, setBreathingOpen] = useState(false);
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [mountShader, setMountShader] = useState(false);
  const [mountCheckIn, setMountCheckIn] = useState(false);

  // Booking / Intake state
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3>(1);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formService, setFormService] = useState('Individual Psychotherapy');
  const [formDate, setFormDate] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [attachmentNames, setAttachmentNames] = useState<string[]>([]);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);

  // Footer newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  // Header & scrollytelling state
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const isScrolledRef = useRef(false);
  const isHeaderHiddenRef = useRef(false);
  const [activeStoryChapter, setActiveStoryChapter] = useState<string>('home-hero');
  const lastScrollYRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const ambientLayerRef = useRef<HTMLDivElement | null>(null);
  const ambientSlowRef = useRef<HTMLDivElement | null>(null);
  const ambientMedRef = useRef<HTMLDivElement | null>(null);
  const ambientFastRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const bookingTimerRef = useRef<number | null>(null);
  const scrollProgressBarRef = useRef<HTMLDivElement | null>(null);
  const [footerStep, setFooterStep] = useState(0);

  // Transition & Entrance state
  const [transitionKey, setTransitionKey] = useState(0);
  const [isPageTransitioning, setIsPageTransitioning] = useState(false);
  const [transitionOrigin, setTransitionOrigin] = useState({ x: '50vw', y: '50vh' });
  const lastPointerOriginRef = useRef<{ x: string; y: string; ts: number }>({
    x: '50vw',
    y: '50vh',
    ts: 0,
  });
  const [outgoingView, setOutgoingView] = useState<{
    page: PageId;
    article: ArticleItem | null;
    scrollY: number;
  } | null>(null);
  const [homeEntranceRunId] = useState(1);
  const [isHomeEntering, setIsHomeEntering] = useState(true);
  const currentPageRef = useRef<PageId>(currentPage);
  currentPageRef.current = currentPage;
  const isHomeEnteringRef = useRef(isHomeEntering);
  isHomeEnteringRef.current = isHomeEntering;
  const scrubNodesRef = useRef<HTMLElement[]>([]);
  const refreshScrubRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      preloadTherapySpeechCues(CALM_SPACE_VOICE_CUES);
    }, 900);
    return () => {
      window.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (bookingTimerRef.current !== null) {
        window.clearTimeout(bookingTimerRef.current);
      }
    };
  }, []);

  // Footer staggered entrance observer
  useEffect(() => {
    setFooterStep(0);
    const el = footerRef.current;
    if (!el) return;

    let cancelled = false;
    let started = false;
    let observer: IntersectionObserver | null = null;
    const stepTimers: number[] = [];

    const startFooterSequence = () => {
      if (started || cancelled) return;
      started = true;
      setFooterStep(1);
      stepTimers.push(window.setTimeout(() => !cancelled && setFooterStep(2), 150));
      stepTimers.push(window.setTimeout(() => !cancelled && setFooterStep(3), 300));
      stepTimers.push(window.setTimeout(() => !cancelled && setFooterStep(4), 450));
    };

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.92 && rect.bottom > 40) {
        startFooterSequence();
        return true;
      }
      return false;
    };

    const onScroll = () => {
      if (checkVisible()) {
        observer?.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };

    const rafId = window.requestAnimationFrame(() => {
      if (cancelled || checkVisible()) return;
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            startFooterSequence();
            observer?.disconnect();
            window.removeEventListener('scroll', onScroll);
          }
        },
        { threshold: 0.08 }
      );
      observer.observe(el);
      window.addEventListener('scroll', onScroll, { passive: true });
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      stepTimers.forEach((t) => window.clearTimeout(t));
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [currentPage, selectedArticle?.id, transitionKey]);

  useEffect(() => {
    if (checkInOpen || breathingOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [checkInOpen, breathingOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const captureOrigin = (e: PointerEvent) => {
      lastPointerOriginRef.current = {
        x: `${e.clientX}px`,
        y: `${e.clientY}px`,
        ts: Date.now(),
      };
    };
    window.addEventListener('pointerdown', captureOrigin, { capture: true, passive: true });
    return () => window.removeEventListener('pointerdown', captureOrigin, { capture: true });
  }, []);

  // Defer WebGL shader & modal chunks until after initial frame so page startup stays ultra-fast
  useEffect(() => {
    setIsHomeEntering(true);
    const tDone = window.setTimeout(() => setIsHomeEntering(false), 2200);
    const tShader = window.setTimeout(() => setMountShader(true), 700);
    const tCheckInChunk = window.setTimeout(() => setMountCheckIn(true), 2350);
    const tCheckInOpen = window.setTimeout(() => {
      setMountCheckIn(true);
      setCheckInOpen(true);
    }, 2750);
    const tPrefetch = window.setTimeout(() => {
      void import('./pages/AboutPage');
      void import('./pages/ServicesPage');
      void import('./pages/ApproachPage');
      void import('./pages/ArticlesPage');
      void import('./pages/CalmSpacePage');
      void import('./pages/ContactPage');
      void import('./components/modals/BreathingModal');
      void import('./components/modals/MoodCheckIn');
      void import('./components/editorial/ScrollytellingJourney');
    }, 350);

    return () => {
      window.clearTimeout(tDone);
      window.clearTimeout(tShader);
      window.clearTimeout(tCheckInChunk);
      window.clearTimeout(tCheckInOpen);
      window.clearTimeout(tPrefetch);
    };
  }, [homeEntranceRunId]);

  const navigateTo = (page: PageId, article?: ArticleItem | null) => {
    const nextArticle =
      article !== undefined ? article : page !== 'news' ? null : selectedArticle;

    const recent = Date.now() - lastPointerOriginRef.current.ts < 800;
    if (recent) {
      setTransitionOrigin({
        x: lastPointerOriginRef.current.x,
        y: lastPointerOriginRef.current.y,
      });
    } else if (document.activeElement instanceof HTMLElement) {
      const r = document.activeElement.getBoundingClientRect();
      setTransitionOrigin({
        x: `${(r.left + r.width / 2).toFixed(1)}px`,
        y: `${(r.top + r.height / 2).toFixed(1)}px`,
      });
    } else {
      setTransitionOrigin({ x: '50vw', y: '50vh' });
    }

    setIsHomeEntering(false);
    setOutgoingView({ page: currentPage, article: selectedArticle, scrollY: window.scrollY });
    setIsPageTransitioning(true);
    setTransitionKey((prev) => prev + 1);
    setCurrentPage(page);
    setSelectedArticle(nextArticle);
    setMobileMenuOpen(false);
    isHeaderHiddenRef.current = false;
    setIsHeaderHidden(false);
    lastScrollYRef.current = 0;
    mainRef.current?.style.setProperty('--hero-scroll', '0');
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => {
    if (!isPageTransitioning) return;
    const timer = window.setTimeout(() => {
      setIsPageTransitioning(false);
      setOutgoingView(null);
    }, 640);
    return () => window.clearTimeout(timer);
  }, [isPageTransitioning, transitionKey]);

  // Lenis smooth scroll + header state + GPU ambient layer transform
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = [
        'home',
        'about',
        'services',
        'approach',
        'news',
        'calm-space',
        'contact',
      ];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
        setSelectedArticle(null);
        setMobileMenuOpen(false);
        isHeaderHiddenRef.current = false;
        setIsHeaderHidden(false);
        lastScrollYRef.current = 0;
        lenisRef.current?.scrollTo(0, { immediate: true });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const refreshBounds = () => {
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (lastScrollYRef.current > cachedMaxScroll) {
        lastScrollYRef.current = cachedMaxScroll;
      }
    };
    const docRo = new ResizeObserver(refreshBounds);
    docRo.observe(document.documentElement);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastHeroScroll = -1;
    const setScrolledSafe = (next: boolean) => {
      if (isScrolledRef.current === next) return;
      isScrolledRef.current = next;
      setIsScrolled(next);
    };

    const setHeaderHiddenSafe = (next: boolean) => {
      if (isHeaderHiddenRef.current === next) return;
      isHeaderHiddenRef.current = next;
      setIsHeaderHidden(next);
    };

    const updateScrollMetrics = (scrollPos: number) => {
      const currentScrollY = Math.max(0, scrollPos);
      if (ambientSlowRef.current) {
        ambientSlowRef.current.style.transform = `translate3d(0, ${(-currentScrollY * 0.05).toFixed(1)}px, 0)`;
      }
      if (ambientMedRef.current) {
        ambientMedRef.current.style.transform = `translate3d(0, ${(-currentScrollY * 0.09).toFixed(1)}px, 0)`;
      }
      if (ambientFastRef.current) {
        ambientFastRef.current.style.transform = `translate3d(0, ${(-currentScrollY * 0.14).toFixed(1)}px, 0)`;
      }

      const heroProgress = Math.min(1, Math.max(0, Math.round((currentScrollY / 520) * 1000) / 1000));
      if (heroProgress !== lastHeroScroll && mainRef.current) {
        lastHeroScroll = heroProgress;
        mainRef.current.style.setProperty('--hero-scroll', String(heroProgress));
      }

      if (!prefersReducedMotion && scrubNodesRef.current.length > 0) {
        const vh = window.innerHeight || 900;
        const centerY = vh * 0.5;
        const span = Math.max(260, vh * 0.65);
        const nodes = scrubNodesRef.current;
        for (let i = 0; i < nodes.length; i += 1) {
          const el = nodes[i];
          if (!el.isConnected) continue;
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -vh * 0.25 || rect.top > vh * 1.25) continue;
          const elCenter = rect.top + rect.height * 0.5;
          const norm = Math.max(-1, Math.min(1, (elCenter - centerY) / span));
          el.style.setProperty('--scrub', norm.toFixed(3));
          el.style.setProperty('--scrub-abs', Math.abs(norm).toFixed(3));
        }
      }

      if (scrollProgressBarRef.current) {
        const progress = Math.min(1, Math.max(0, currentScrollY / cachedMaxScroll));
        scrollProgressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      setScrolledSafe(currentScrollY > 24);
      if (currentScrollY > 80) {
        setIsHomeEntering((prev) => (prev ? false : prev));
      }

      if (currentScrollY <= 48) {
        const firstChapter = PAGE_CHAPTERS[currentPageRef.current]?.[0];
        if (firstChapter) {
          setActiveStoryChapter((prev) => (prev === firstChapter.id ? prev : firstChapter.id));
        }
        setHeaderHiddenSafe(false);
        lastScrollYRef.current = currentScrollY;
        return;
      }

      const delta = currentScrollY - lastScrollYRef.current;
      if (cachedMaxScroll > 120 && currentScrollY >= cachedMaxScroll - 72) {
        const pageChaps = PAGE_CHAPTERS[currentPageRef.current];
        const lastChap = pageChaps?.[pageChaps.length - 1];
        if (lastChap) {
          setActiveStoryChapter((prev) => (prev === lastChap.id ? prev : lastChap.id));
        }
        setHeaderHiddenSafe(true);
        if (currentScrollY > lastScrollYRef.current) {
          lastScrollYRef.current = currentScrollY;
        }
        return;
      }

      if (delta > 14) {
        setHeaderHiddenSafe(true);
        lastScrollYRef.current = currentScrollY;
      } else if (delta < -24) {
        setHeaderHiddenSafe(false);
        lastScrollYRef.current = currentScrollY;
      }
    };

    const handleScroll = () => updateScrollMetrics(window.scrollY);
    refreshScrubRef.current = () => updateScrollMetrics(window.scrollY);
    lastScrollYRef.current = Math.max(0, window.scrollY);
    handleScroll();

    let rafId = 0;
    let lenis: Lenis | null = null;

    if (!prefersReducedMotion) {
      lenis = new Lenis({ lerp: 0.145, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on('scroll', ({ scroll }: { scroll: number }) => updateScrollMetrics(scroll));
      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    } else {
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('resize', refreshBounds, { passive: true });
    return () => {
      docRo.disconnect();
      window.removeEventListener('hashchange', handleHashChange);
      if (prefersReducedMotion) window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', refreshBounds);
      refreshScrubRef.current = null;
      scrubNodesRef.current = [];
      if (rafId) window.cancelAnimationFrame(rafId);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  // Reveal, count-up, meter, and chapter rail observers
  useEffect(() => {
    const timers: number[] = [];
    const rafs: number[] = [];
    const observedReveals = new WeakSet<Element>();
    const observedCounts = new WeakSet<Element>();
    const observedChapters = new WeakSet<Element>();
    const observedMeters = new WeakSet<Element>();
    const isInOutgoing = (el: Element) => Boolean(el.closest('[data-outgoing-view]'));
    const isInitialHomeEntrance = currentPage === 'home' && transitionKey === 0;
    const isNavArrival = transitionKey > 0;
    const navEffectStart = performance.now();

    const triggerReveal = (el: HTMLElement, delay: number) => {
      if (el.classList.contains('is-revealed')) return;
      if (isInitialHomeEntrance && el.closest('#home-hero')) {
        el.classList.add('is-revealed');
        return;
      }
      el.style.transitionDelay = `${delay}ms`;
      el.classList.add('is-revealing');
      const r1 = window.requestAnimationFrame(() => {
        const r2 = window.requestAnimationFrame(() => el.classList.add('is-revealed'));
        rafs.push(r2);
      });
      rafs.push(r1);

      timers.push(
        window.setTimeout(() => {
          el.classList.remove('is-revealing');
          el.style.transitionDelay = '';
        }, delay + 780)
      );
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const fastPast = entry.boundingClientRect.bottom < window.innerHeight * 0.35;
            const hasExplicitDelay = el.hasAttribute('data-reveal-delay');
            const delay = hasExplicitDelay
              ? Number(el.dataset.revealDelay || 0)
              : fastPast
                ? 0
                : Math.min(batchIdx * 45, 135);
            if (!fastPast && !hasExplicitDelay) batchIdx += 1;
            triggerReveal(el, delay);
            revealObserver.unobserve(el);
          }
        });
      },
      { rootMargin: '40px 0px 40px 0px', threshold: 0.01 }
    );

    const formatCountValue = (val: number, padWidth: number, prefix: string, suffix: string) =>
      `${prefix}${padWidth > 0 ? String(val).padStart(padWidth, '0') : String(val)}${suffix}`;

    const runCountUp = (el: HTMLElement) => {
      const target = Number(el.dataset.countup ?? '0');
      const startFrom = Number(el.dataset.countupStart ?? '0');
      const padWidth = Number(el.dataset.countupPad ?? '0');
      const suffix = el.dataset.countupSuffix ?? '';
      const prefix = el.dataset.countupPrefix ?? '';
      const duration = 680;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = formatCountValue(Math.round(startFrom + (target - startFrom) * eased), padWidth, prefix, suffix);
        if (t < 1) rafs.push(window.requestAnimationFrame(step));
        else el.textContent = formatCountValue(target, padWidth, prefix, suffix);
      };
      rafs.push(window.requestAnimationFrame(step));
    };

    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            countObserver.unobserve(el);
            runCountUp(el);
          }
        });
      },
      { threshold: 0.15 }
    );

    const chapters = PAGE_CHAPTERS[currentPage] ?? [];
    if (chapters[0]) setActiveStoryChapter(chapters[0].id);

    const chapterObserver = new IntersectionObserver(
      (entries) => {
        if (isHomeEnteringRef.current && window.scrollY <= 48) return;
        if (window.scrollY <= 48) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveStoryChapter(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0 }
    );

    const meterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-filled');
            meterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const scanLiveDom = () => {
      const arrivalSyncDelay = isNavArrival
        ? Math.max(0, Math.round(210 - (performance.now() - navEffectStart)))
        : 0;
      let aboveFoldIdx = 0;

      document
        .querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-stagger] > *')
        .forEach((el) => {
          if (isInOutgoing(el) || observedReveals.has(el)) return;
          observedReveals.add(el);
          if (isInitialHomeEntrance && el.closest('#home-hero')) {
            el.classList.add('is-revealed');
            return;
          }
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.98 && rect.height > 0) {
            const hasExplicitDelay = el.hasAttribute('data-reveal-delay');
            const staggerDelay = hasExplicitDelay
              ? Number(el.dataset.revealDelay || 0)
              : Math.min(aboveFoldIdx * 75, 360);
            if (!hasExplicitDelay) aboveFoldIdx += 1;
            triggerReveal(el, arrivalSyncDelay + staggerDelay);
          } else {
            revealObserver.observe(el);
          }
        });

      document.querySelectorAll<HTMLElement>('[data-countup]').forEach((el) => {
        if (isInOutgoing(el) || observedCounts.has(el)) return;
        observedCounts.add(el);
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight * 0.96) runCountUp(el);
        else countObserver.observe(el);
      });

      chapters.forEach((c) => {
        const el = Array.from(document.querySelectorAll<HTMLElement>(`#${CSS.escape(c.id)}`)).find(
          (node) => !isInOutgoing(node)
        );
        if (el && !observedChapters.has(el)) {
          observedChapters.add(el);
          chapterObserver.observe(el);
        }
      });

      document.querySelectorAll<HTMLElement>('[data-scroll-meter]').forEach((el) => {
        if (isInOutgoing(el) || observedMeters.has(el)) return;
        observedMeters.add(el);
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight * 0.96) el.classList.add('is-filled');
        else meterObserver.observe(el);
      });

      document.querySelectorAll<HTMLImageElement>('main img:not([decoding])').forEach((img) => {
        img.decoding = 'async';
      });

      const nextScrubs: HTMLElement[] = [];
      document.querySelectorAll<HTMLElement>('[data-scroll-scrub]').forEach((el) => {
        if (!isInOutgoing(el)) nextScrubs.push(el);
      });
      scrubNodesRef.current = nextScrubs;
      refreshScrubRef.current?.();
    };

    scanLiveDom();
    let moRaf = 0;
    const mo = new MutationObserver(() => {
      if (moRaf) return;
      moRaf = window.requestAnimationFrame(() => {
        moRaf = 0;
        scanLiveDom();
      });
    });
    if (mainRef.current) mo.observe(mainRef.current, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      if (moRaf) window.cancelAnimationFrame(moRaf);
      timers.forEach((t) => window.clearTimeout(t));
      rafs.forEach((r) => window.cancelAnimationFrame(r));
      revealObserver.disconnect();
      countObserver.disconnect();
      chapterObserver.disconnect();
      meterObserver.disconnect();
    };
  }, [currentPage, selectedArticle?.id, transitionKey, homeEntranceRunId, selectedNewsCategory]);

  const clearBookingTimer = () => {
    if (bookingTimerRef.current !== null) {
      window.clearTimeout(bookingTimerRef.current);
      bookingTimerRef.current = null;
    }
  };

  const resetBookingFields = () => {
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormService('Individual Psychotherapy');
    setFormDate('');
    setFormMessage('');
    setAttachmentNames([]);
    setBookingError('');
  };

  const isEmailValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const goToBookingStep = (step: 1 | 2 | 3) => {
    if (step > 1 && !isEmailValid(formEmail)) {
      setBookingError('Please enter a valid email address first.');
      setBookingStep(1);
      return;
    }
    setBookingError('');
    setBookingStep(step);
  };

  const handleBookingNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingStep === 1) {
      if (!isEmailValid(formEmail)) {
        setBookingError('Please enter a valid email address to continue.');
        return;
      }
      setBookingError('');
      setBookingStep(2);
    } else if (bookingStep === 2) {
      setBookingError('');
      setBookingStep(3);
    } else {
      if (!isEmailValid(formEmail)) {
        setBookingError('Please provide a valid email address before sending.');
        setBookingStep(1);
        return;
      }
      clearBookingTimer();
      setBookingError('');
      setBookingSuccess(true);
      bookingTimerRef.current = window.setTimeout(() => {
        bookingTimerRef.current = null;
        setBookingSuccess(false);
        setBookingStep(1);
        resetBookingFields();
      }, 4500);
    }
  };

  const handleBookingCancel = () => {
    clearBookingTimer();
    setBookingSuccess(false);
    setBookingStep(1);
    resetBookingFields();
  };

  const handleDirectContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmailValid(formEmail)) {
      setBookingError('Please enter a valid email address.');
      return;
    }
    if (isSubmittingContact) return;

    setBookingError('');
    setIsSubmittingContact(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '91b3c59f-f0b0-4b4d-ab44-51bb91e61409',
          subject: `New Appointment Inquiry — ${formService || 'Olive & Vine'}`,
          from_name: 'Olive & Vine Psychological Solutions',
          name: formName.trim() || 'Website Visitor',
          email: formEmail.trim(),
          phone: formPhone.trim() || 'Not provided',
          'Interested In': formService || 'Individual Psychotherapy',
          preferred_date: formDate || 'Flexible / Not specified',
          message: formMessage.trim() || 'Appointment inquiry submitted via website.',
          ...(attachmentNames.length > 0
            ? { attachments: attachmentNames.join(', ') }
            : {}),
          botcheck: false,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        setBookingError(
          data?.message ||
            'Unable to send your inquiry right now. Please try again or reach us via WhatsApp.'
        );
        return;
      }

      clearBookingTimer();
      setBookingSuccess(true);
      bookingTimerRef.current = window.setTimeout(() => {
        bookingTimerRef.current = null;
        setBookingSuccess(false);
        resetBookingFields();
      }, 4500);
    } catch {
      setBookingError(
        'Network error while sending your inquiry. Please try again or reach us via WhatsApp.'
      );
    } finally {
      setIsSubmittingContact(false);
    }
  };

  const scrollToStorySection = (sectionId: string) => {
    const target =
      Array.from(document.querySelectorAll<HTMLElement>(`#${CSS.escape(sectionId)}`)).find(
        (el) => !el.closest('[data-outgoing-view]')
      ) ?? null;
    if (!target) return;
    setActiveStoryChapter(sectionId);
    const offset = sectionId === 'contact' ? -24 : sectionId === 'contact-form-fields' ? -110 : -72;
    if (sectionId === 'contact-hours') {
      if (lenisRef.current) lenisRef.current.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset });
    } else {
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY + offset);
      window.scrollTo({ top, behavior: 'smooth' });
    }
    if (sectionId === 'contact-form-fields' || sectionId === 'contact-form') {
      const firstInput = target.querySelector<HTMLElement>('input:not([type="hidden"]), textarea, select');
      firstInput?.focus({ preventScroll: true });
    }
  };

  const renderPageView = (page: PageId, article: ArticleItem | null, isOutgoing = false) => (
    <>
      {page === 'home' && (
        <HomePage
          isHeaderHidden={isHeaderHidden}
          onNavigate={navigateTo}
          onOpenBreathing={() => setBreathingOpen(true)}
          onOpenCheckIn={() => {
            setMountCheckIn(true);
            setCheckInOpen(true);
          }}
          onScrollToElement={(el) => {
            if (lenisRef.current) {
              lenisRef.current.scrollTo(el, { offset: -Math.round(window.innerHeight * 0.26) });
            } else {
              const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.26;
              window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
            }
          }}
          bookingStep={bookingStep}
          goToBookingStep={goToBookingStep}
          bookingSuccess={bookingSuccess}
          bookingError={bookingError}
          setBookingError={setBookingError}
          formName={formName}
          setFormName={setFormName}
          formEmail={formEmail}
          setFormEmail={setFormEmail}
          formPhone={formPhone}
          setFormPhone={setFormPhone}
          formMessage={formMessage}
          setFormMessage={setFormMessage}
          attachmentNames={attachmentNames}
          setAttachmentNames={setAttachmentNames}
          onBookingNext={handleBookingNext}
          onBookingCancel={handleBookingCancel}
        />
      )}
      {page === 'about' && <AboutPage onNavigateContact={() => navigateTo('contact')} />}
      {page === 'services' && (
        <ServicesPage
          faqItems={FAQ_ITEMS}
          onSelectService={setFormService}
          onNavigateContact={() => navigateTo('contact')}
          onNavigateApproach={() => navigateTo('approach')}
        />
      )}
      {page === 'approach' && (
        <ApproachPage
          onNavigateContact={() => navigateTo('contact')}
          onNavigateServices={() => navigateTo('services')}
        />
      )}
      {page === 'news' && (
        <ArticlesPage
          articles={ARTICLES}
          selectedArticle={article}
          onSelectArticle={(art) => navigateTo('news', art)}
          selectedCategory={selectedNewsCategory}
          onNavigateContact={() => navigateTo('contact')}
        />
      )}
      {page === 'calm-space' && (
        <CalmSpacePage
          isActiveView={!isOutgoing}
          onNavigateHome={() => navigateTo('home')}
          onNavigateContact={() => navigateTo('contact')}
        />
      )}
      {page === 'contact' && (
        <ContactPage
          whatsappUrl={WHATSAPP_URL}
          weeklyHours={WEEKLY_HOURS}
          bookingSuccess={bookingSuccess}
          bookingError={bookingError}
          isSubmitting={isSubmittingContact}
          formName={formName}
          setFormName={setFormName}
          formEmail={formEmail}
          setFormEmail={setFormEmail}
          formPhone={formPhone}
          setFormPhone={setFormPhone}
          formService={formService}
          setFormService={setFormService}
          formDate={formDate}
          setFormDate={setFormDate}
          formMessage={formMessage}
          setFormMessage={setFormMessage}
          attachmentNames={attachmentNames}
          setAttachmentNames={setAttachmentNames}
          onSubmit={handleDirectContactSubmit}
          onCancel={handleBookingCancel}
          onScrollToForm={() => scrollToStorySection('contact-form')}
        />
      )}
    </>
  );

  const hideChapterRail =
    currentPage === 'calm-space' ||
    (currentPage === 'services' && activeStoryChapter === 'services-plans') ||
    (currentPage === 'about' && activeStoryChapter === 'about-focus');

  return (
    <div className="min-h-screen w-full bg-[#F9F6EB] text-[#1B1B1B] relative overflow-x-clip flex flex-col justify-between">
      <div className="pointer-events-none fixed top-0 left-0 right-0 h-[3px] z-[60] bg-transparent" aria-hidden="true">
        <div
          ref={scrollProgressBarRef}
          className="h-full w-full bg-gradient-to-r from-[#556B3F] via-[#E6C57A] to-[#6A3B6E] origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {!(currentPage === 'home' && isHomeEntering) &&
        !isPageTransitioning &&
        !(currentPage === 'news' && selectedArticle) && (
          <nav
            aria-label="Page Story Chapters"
            aria-hidden={hideChapterRail}
            className={`hidden xl:flex fixed right-3 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-1.5 pointer-events-none transition-opacity duration-300 ${
              hideChapterRail ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {(PAGE_CHAPTERS[currentPage] ?? []).map((chap) => {
              const isActive = activeStoryChapter === chap.id;
              return (
                <div
                  key={chap.id}
                  className="relative flex items-center justify-end pointer-events-none"
                >
                  <button
                    type="button"
                    tabIndex={hideChapterRail ? -1 : 0}
                    aria-label={`Jump to ${chap.label}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => scrollToStorySection(chap.id)}
                    className={`peer/dot relative z-10 w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D5486] ${
                      hideChapterRail ? 'pointer-events-none' : 'pointer-events-auto'
                    }`}
                  >
                    <span
                      className={`rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-3 h-3 bg-[#6D5486] ring-4 ring-[#ECE6F2] shadow-sm'
                          : 'w-2.5 h-2.5 bg-[#C8B6DA] hover:bg-[#6D5486] shadow-xs'
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => scrollToStorySection(chap.id)}
                    className={`order-first mr-1.5 text-[10px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded-full whitespace-nowrap transition-all duration-300 cursor-pointer ${
                      isActive
                        ? `opacity-100 translate-x-0 bg-[#6D5486] text-white shadow-sm ${
                            hideChapterRail ? 'pointer-events-none' : 'pointer-events-auto'
                          }`
                        : 'opacity-0 translate-x-2 pointer-events-none peer-hover/dot:opacity-100 peer-hover/dot:translate-x-0 peer-focus-visible/dot:opacity-100 peer-focus-visible/dot:translate-x-0 bg-white/95 text-[#6D5486] border border-[#C8B6DA] shadow-sm'
                    }`}
                  >
                    {chap.label}
                  </button>
                </div>
              );
            })}
          </nav>
        )}

      {currentPage === 'home' && isHomeEntering && (
        <div
          key={`home-entrance-${homeEntranceRunId}`}
          className="fixed inset-0 z-40 pointer-events-none select-none overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#F9F6EB] animate-home-mask-bottom" />
          <div className="absolute top-0 left-0 right-0 h-[22vh] bg-[#F9F6EB] animate-home-mask-top" />
          <div className="absolute top-0 bottom-0 left-0 w-[23vw] bg-[#F9F6EB] animate-home-mask-left" />
          <div className="absolute top-0 bottom-0 right-0 w-[23vw] bg-[#F9F6EB] animate-home-mask-right" />
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="overflow-hidden h-[76px] sm:h-[92px] flex items-center">
              <div className="font-editorial flex items-start text-[60px] sm:text-[78px] font-medium tracking-tight text-[#556B3F] leading-[76px] sm:leading-[92px] animate-home-odometer-exit">
                <div className="flex flex-col animate-home-odometer-tens">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d, idx) => (
                    <span key={`tens-${idx}`} className="h-[76px] sm:h-[92px] flex items-center justify-center">
                      {d}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col animate-home-odometer-ones">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 2, 9].map((d, idx) => (
                    <span key={`ones-${idx}`} className="h-[76px] sm:h-[92px] flex items-center justify-center">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {mountShader && (
        <Suspense fallback={null}>
          <AmbientSanctuaryShader />
        </Suspense>
      )}
      <PageWatercolorBackdrop
        src={
          currentPage === 'home'
            ? '/assets/aistudio/image_8e4d25c3.png'
            : currentPage === 'about'
              ? '/assets/aistudio/page_design_for_About_page_b0c01816.webp'
              : currentPage === 'services'
                ? '/assets/aistudio/page_design_for_Thararpy_Services_page_67ee5173.webp'
                : currentPage === 'approach'
                  ? '/assets/aistudio/page_design_for_Approuch_page_fb6eea5c.webp'
                  : currentPage === 'news'
                    ? '/assets/aistudio/page_design_for_Article_page_63db7cb2.webp'
                    : currentPage === 'contact'
                      ? '/assets/aistudio/page_design_for_Appointment_page_d7603471.webp'
                      : '/assets/aistudio/image_90c31e44.png'
        }
      />
      <StudioExperienceFx routeKey={`${currentPage}-${selectedArticle?.id ?? 'index'}-${selectedNewsCategory}`} />
      <div
        ref={ambientLayerRef}
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        style={{ contain: 'layout style paint' }}
      >
        <div
          ref={ambientSlowRef}
          className="scrolly-ambient-slow absolute top-[6%] left-[2%] w-[560px] h-[560px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(200,182,218,0.42) 0%, rgba(200,182,218,0.12) 45%, rgba(200,182,218,0) 72%)',
          }}
        />
        <div
          ref={ambientMedRef}
          className="scrolly-ambient-med absolute top-[38%] right-[0%] w-[600px] h-[600px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(200,182,218,0.34) 0%, rgba(168,185,151,0.18) 45%, rgba(168,185,151,0) 74%)',
          }}
        />
        <div
          ref={ambientFastRef}
          className="scrolly-ambient-fast absolute bottom-[8%] left-[4%] w-[540px] h-[540px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(200,182,218,0.36) 0%, rgba(217,210,197,0.18) 48%, rgba(200,182,218,0) 74%)',
          }}
        />
      </div>

      <SiteHeader
        currentPage={currentPage}
        isHomeEntering={isHomeEntering}
        isHeaderHidden={isHeaderHidden}
        isScrolled={isScrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onNavigate={navigateTo}
      />

      {isPageTransitioning && outgoingView && (
        <div
          key={`exo-outgoing-${transitionKey}`}
          data-outgoing-view="true"
          className="fixed inset-0 z-20 bg-transparent pointer-events-none overflow-hidden"
          aria-hidden="true"
          inert={true}
        >
          <div className="w-full min-h-screen bg-transparent text-[#1B1B1B] animate-exo-outgoing">
            <div
              className="w-full"
              style={{ transform: `translate3d(0, -${outgoingView.scrollY}px, 0)` }}
            >
              {renderPageView(outgoingView.page, outgoingView.article, true)}
            </div>
          </div>
        </div>
      )}

      {isPageTransitioning && (
        <div
          key={`circle-portal-${transitionKey}`}
          className="fixed inset-0 z-30 pointer-events-none overflow-hidden animate-circle-portal"
          style={{ '--tx': transitionOrigin.x, '--ty': transitionOrigin.y } as React.CSSProperties}
          aria-hidden="true"
        />
      )}

      <main
        ref={mainRef}
        key={`${currentPage}-${selectedArticle?.id ?? 'index'}-${
          currentPage === 'home' && transitionKey === 0 ? homeEntranceRunId : transitionKey
        }`}
        style={
          isPageTransitioning && transitionKey > 0
            ? ({ '--tx': transitionOrigin.x, '--ty': transitionOrigin.y } as React.CSSProperties)
            : undefined
        }
        className={`relative flex-1 w-full bg-transparent ${isPageTransitioning ? 'z-40' : 'z-30'} ${
          currentPage === 'home' && isHomeEntering && transitionKey === 0
            ? 'animate-home-stage-motion'
            : isPageTransitioning && transitionKey > 0
              ? 'animate-exo-incoming'
              : ''
        }`}
      >
        <div className={currentPage === 'home' && transitionKey === 0 ? '' : 'animate-exo-text'}>
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center font-editorial italic text-xl text-[#6D5486]">
                Opening sanctuary page…
              </div>
            }
          >
            {renderPageView(currentPage, selectedArticle)}
          </Suspense>
        </div>
      </main>

      <SiteFooter
        footerRef={footerRef}
        footerStep={footerStep}
        currentPage={currentPage}
        hasSelectedArticle={Boolean(selectedArticle)}
        newsletterEmail={newsletterEmail}
        setNewsletterEmail={setNewsletterEmail}
        newsletterSent={newsletterSent}
        setNewsletterSent={setNewsletterSent}
        onNavigate={navigateTo}
        onOpenBreathing={() => setBreathingOpen(true)}
      />

      {mountCheckIn && (
        <Suspense fallback={null}>
          <MoodCheckIn
            isOpen={checkInOpen}
            onClose={() => setCheckInOpen(false)}
            onSelectForBooking={(service) => {
              setFormService(service);
              navigateTo('contact');
            }}
            onExploreService={() => navigateTo('services')}
            onOpenCalmSpace={() => setBreathingOpen(true)}
          />
        </Suspense>
      )}

      <Suspense fallback={null}>
        <BreathingModal
          isOpen={breathingOpen && currentPage !== 'calm-space'}
          onClose={() => setBreathingOpen(false)}
          onScheduleAfterBreath={() => navigateTo('contact')}
        />
      </Suspense>

      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 sm:gap-3">
        {currentPage !== 'calm-space' && (
          <button
            type="button"
            onClick={() => setBreathingOpen(true)}
            aria-label="Open The Calm Space breathing sanctuary"
            className="group flex items-center justify-center bg-[#F4F1E8]/95 hover:bg-[#EFEAF6] border border-[#D4AF5A]/65 text-[#556B3F] hover:text-[#6A3B6E] p-4 rounded-full shadow-[0_10px_24px_rgba(27,34,22,0.18)] transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-extrabold uppercase tracking-wider group-hover:max-w-[130px] group-hover:pl-1.5 group-hover:mr-2.5 transition-all duration-300">
              Calm Space
            </span>
            <Wind className="w-6 h-6 shrink-0" />
          </button>
        )}

        <AmbientAudioPlayer />

        <a
          href="https://api.whatsapp.com/send?phone=60143307703"
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp"
          aria-label="Message us on WhatsApp"
          className="group flex items-center justify-center bg-[#556B3F] hover:bg-[#6D5486] text-[#F9F6EB] border border-[#C8B6DA]/40 p-3.5 rounded-full shadow-[0_10px_24px_rgba(27,34,22,0.28)] hover:shadow-[0_12px_28px_rgba(109,84,134,0.34)] transition-all duration-300 hover:scale-105"
        >
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-extrabold uppercase tracking-wider group-hover:max-w-[120px] group-hover:pl-2 group-hover:mr-3 transition-all duration-300">
            WhatsApp
          </span>
          <svg className="w-7 h-7 fill-current shrink-0" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.004 3.2c-7.068 0-12.8 5.732-12.8 12.8 0 2.258.59 4.462 1.71 6.404L3.2 28.8l6.56-1.692a12.74 12.74 0 0 0 6.244 1.624h.006c7.066 0 12.79-5.732 12.79-12.8 0-3.42-1.332-6.636-3.75-9.054A12.715 12.715 0 0 0 16.004 3.2zm0 23.384h-.004a10.61 10.61 0 0 1-5.41-1.482l-.388-.23-3.892 1.004 1.038-3.794-.252-.402a10.59 10.59 0 0 1-1.63-5.68c0-5.868 4.774-10.642 10.644-10.642 2.842 0 5.514 1.108 7.524 3.118a10.573 10.573 0 0 1 3.116 7.526c0 5.87-4.776 10.582-10.746 10.582zm5.838-7.972c-.32-.16-1.892-.934-2.186-1.04-.292-.106-.506-.16-.72.16-.212.32-.826 1.04-1.012 1.252-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.586-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.374.48-.56.16-.186.212-.32.32-.534.106-.212.054-.4-.026-.56-.08-.16-.72-1.732-.986-2.372-.26-.624-.526-.538-.72-.548l-.612-.01c-.214 0-.56.08-.854.4-.292.32-1.12 1.094-1.12 2.666s1.146 3.092 1.306 3.306c.16.212 2.256 3.444 5.466 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.128.614-.092 1.892-.774 2.16-1.52.266-.746.266-1.386.186-1.52-.08-.134-.294-.214-.614-.374z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
