import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, CheckCircle2, Compass, HeartHandshake, ShieldCheck } from 'lucide-react';
import { EditorialEyebrow, GoldLeafDivider, OliveBranchSvg, OrganicLayeredWaveDivider, WatercolorCloud } from '../layout/BotanicalMotifs';
import { ExpandingPillButton } from '../layout/ExpandingPillButton';
import journeyAccessibleImg from '../../assets/images/journey_01_accessible.webp';
import journeyRelationshipImg from '../../assets/images/journey_02_relationship.webp';
import journeyModalitiesImg from '../../assets/images/journey_03_modalities.webp';
import journeyVisionImg from '../../assets/images/journey_04_vision.webp';

interface ScrollytellingJourneyProps {
  onNavigateContact: () => void;
  onNavigateApproach: () => void;
  onScrollToElement?: (el: HTMLElement) => void;
  isHeaderHidden?: boolean;
}

interface JourneyChapter {
  step: string;
  tag: string;
  title: string;
  highlight: string;
  description: string;
  detail: string;
  image: string;
  bullets: string[];
  icon: 'compass' | 'heart' | 'sparkles' | 'shield';
}

const CHAPTERS: JourneyChapter[] = [
  {
    step: '01',
    tag: 'ACCESSIBLE DOORS',
    title: 'Support Within',
    highlight: 'Reach',
    description:
      'Everyone deserves access to quality mental health care. With flexible in-person and online sessions, we aim to make seeking professional support more approachable and accessible.',
    detail: 'Care that fits into your life.',
    image: journeyAccessibleImg,
    bullets: [
      'Direct WhatsApp & web intake',
      'Hybrid clinic & telehealth access',
      'Confidential opening consults',
    ],
    icon: 'compass',
  },
  {
    step: '02',
    tag: 'MEANINGFUL CONNECTION',
    title: 'A Space to',
    highlight: 'Be Yourself',
    description:
      'Healing begins with trust. We create a respectful, non-judgemental environment where you can express yourself openly, explore your experiences and work towards meaningful change at your own pace.',
    detail: 'Be heard. Be understood. Be yourself.',
    image: journeyRelationshipImg,
    bullets: [
      'Adults, partners & extended kin',
      'Paced gently around your readiness',
      'Private, judgment-free refuge',
    ],
    icon: 'heart',
  },
  {
    step: '03',
    tag: 'PROFESSIONAL EXPERTISE',
    title: 'Guided by Science,',
    highlight: 'Grounded in Care',
    description:
      'Our therapeutic approach integrates evidence-based practices, including mindfulness-based therapy, cognitive behavioural therapy (CBT) and solution-focused therapy, tailored to your individual needs.',
    detail: 'Thoughtful care with a purposeful approach.',
    image: journeyModalitiesImg,
    bullets: [
      'Nervous-system reset techniques',
      'Healthy thought restructuring',
      'Actionable week-to-week tools',
    ],
    icon: 'sparkles',
  },
  {
    step: '04',
    tag: 'EVERYDAY WELL-BEING',
    title: 'Make Well-being a',
    highlight: 'Way of Life',
    description:
      'Caring for your mental health is an essential part of caring for yourself. We encourage greater emotional awareness, healthier relationships and practical skills that support well-being beyond the therapy room.',
    detail: 'Small steps. Meaningful growth.',
    image: journeyVisionImg,
    bullets: [
      'Reducing silent mental stigma',
      'Steadier conflict repair at home',
      'Maintenance rhythms that last',
    ],
    icon: 'shield',
  },
];

const ChapterIcon: React.FC<{ kind: JourneyChapter['icon'] }> = ({ kind }) => {
  if (kind === 'compass') return <Compass className="w-5 h-5" />;
  if (kind === 'heart') return <HeartHandshake className="w-5 h-5" />;
  if (kind === 'sparkles') return <BookOpen className="w-5 h-5" />;
  return <ShieldCheck className="w-5 h-5" />;
};

export const ScrollytellingJourney: React.FC<ScrollytellingJourneyProps> = ({
  onNavigateContact,
  onNavigateApproach,
  onScrollToElement,
  isHeaderHidden = false,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stickyCardRef = useRef<HTMLDivElement | null>(null);
  const [stickyTopPx, setStickyTopPx] = useState<number>(isHeaderHidden ? 96 : 120);
  const [desktopPad, setDesktopPad] = useState<{ top: number; bottom: number } | null>(null);

  // Keep the left sticky card vertically centered in the visible viewport
  // whether the top navbar is visible or hidden, and align chapter padding cleanly
  useEffect(() => {
    const syncLayout = () => {
      if (window.innerWidth < 1024) {
        setDesktopPad(null);
        return;
      }

      const cardH = stickyCardRef.current?.offsetHeight ?? 460;
      const vh = window.innerHeight;
      // Navbar height is ~72px when visible; center inside [navbarBottom..vh] or [0..vh]
      const centeredTop = isHeaderHidden
        ? Math.max(24, Math.round((vh - cardH) / 2))
        : Math.max(88, Math.round((vh + 72 - cardH) / 2));

      setStickyTopPx(centeredTop);
      setDesktopPad({
        top: isHeaderHidden ? 20 : 32,
        bottom: 48,
      });
    };

    syncLayout();
    const ro =
      typeof ResizeObserver !== 'undefined' && stickyCardRef.current
        ? new ResizeObserver(syncLayout)
        : null;
    if (ro && stickyCardRef.current) {
      ro.observe(stickyCardRef.current);
    }
    window.addEventListener('resize', syncLayout, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncLayout);
    };
  }, [isHeaderHidden, activeIndex]);

  // Activate whichever chapter card crosses the middle band of the viewport
  useEffect(() => {
    const elements = stepRefs.current.filter(Boolean) as HTMLDivElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-chapter-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '-34% 0px -34% 0px',
        threshold: 0.15,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToChapter = (idx: number) => {
    setActiveIndex(idx);
    const el = stepRefs.current[idx];
    if (!el) return;
    if (onScrollToElement) {
      onScrollToElement(el);
      return;
    }
    const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.28;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const active = CHAPTERS[activeIndex] ?? CHAPTERS[0];
  const isLavenderStage = activeIndex % 2 === 1;

  return (
    <section
      id="journey"
      className="relative z-10 pt-2 sm:pt-4 pb-16 sm:pb-24 overflow-x-clip"
      aria-label="Therapeutic Scrollytelling Journey"
    >
      <WatercolorCloud
        variant="mixed"
        className="w-[460px] h-[280px] -right-12 top-16 opacity-80"
      />
      <OrganicLayeredWaveDivider className="mb-4" />
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div>
            <EditorialEyebrow
              label="Scroll Your Healing Pathway"
              tone="lavender"
              align="left"
              className="mb-3"
            />
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#2D2C28] leading-tight">
              How Compassionate Therapy{' '}
              <span className="italic text-[#6A3B6E]">Unfolds</span>
            </h2>
            <GoldLeafDivider align="left" className="mt-3" />
          </div>

          <p className="text-sm sm:text-base text-[#5F5A52] max-w-md leading-relaxed">
            Scroll through the four stages of care at Olive &amp; Vine—from your first
            conversation to lifelong emotional clarity.
          </p>
        </div>

        {/* Split-Screen Sticky Scrollytelling Stage + Scrolling Story Beats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Sticky Visual Stage that stays vertically centered with or without navbar */}
          <div
            ref={stickyCardRef}
            style={desktopPad ? { top: `${stickyTopPx}px` } : undefined}
            className="lg:col-span-6 lg:sticky transition-[top] duration-300 ease-out"
          >
            <div
              className={`w-full bg-white rounded-[28px] border ring-1 ring-[#E6C57A]/35 transition-colors duration-500 overflow-hidden ${
                isLavenderStage
                  ? 'border-[#C8B6DA] shadow-[0_24px_60px_rgba(106,59,110,0.16)]'
                  : 'border-[#D4AF5A]/55 shadow-[0_24px_60px_rgba(85,107,63,0.12)]'
              }`}
            >
              {/* Crossfading Image Stage */}
              <div className="relative h-44 sm:h-48 lg:h-[192px] w-full overflow-hidden bg-[#EAECE0]">
                {CHAPTERS.map((chap, idx) => (
                  <img
                    key={chap.step}
                    src={chap.image}
                    alt={`${chap.title} ${chap.highlight}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${
                      idx === activeIndex
                        ? 'opacity-100'
                        : 'opacity-0 pointer-events-none'
                    }`}
                  />
                ))}
              </div>

              {/* Dynamic Stage Details + Quick Step Selector */}
              <div className="p-5 sm:p-6 bg-white">
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-2">
                    {CHAPTERS.map((chap, idx) => (
                      <button
                        key={chap.step}
                        type="button"
                        onClick={() => scrollToChapter(idx)}
                        aria-label={`Jump to step ${chap.step}: ${chap.tag}`}
                        className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center ${
                          idx === activeIndex
                            ? isLavenderStage
                              ? 'w-11 bg-[#6D5486]'
                              : 'w-11 bg-[#425430]'
                            : idx < activeIndex
                              ? 'w-5 bg-[#C8B6DA] hover:bg-[#6D5486]'
                              : 'w-4 bg-[#D9D2C5] hover:bg-[#C8B6DA]'
                        }`}
                      />
                    ))}
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.16em] tabular-nums transition-colors ${
                      isLavenderStage ? 'text-[#6D5486]' : 'text-[#556B3F]'
                    }`}
                  >
                    Stage {active.step} / 0{CHAPTERS.length}
                  </span>
                </div>

                <div key={active.step} className="journey-beat-enter">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#1B1B1B] mb-2">
                    {active.title}{' '}
                    <span className={isLavenderStage ? 'text-[#6D5486]' : 'text-[#425430]'}>
                      {active.highlight}
                    </span>
                  </h3>

                  <ul className="space-y-1.5 mb-5">
                    {active.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#474747]"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            isLavenderStage ? 'text-[#6D5486]' : 'text-[#425430]'
                          }`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <ExpandingPillButton
                    label="Begin Your Journey"
                    variant={isLavenderStage ? 'lavender' : 'olive-deep'}
                    size="sm"
                    onClick={onNavigateContact}
                  />
                  <ExpandingPillButton
                    label="Our Approach"
                    variant={isLavenderStage ? 'cream-olive' : 'cream-plum'}
                    size="sm"
                    onClick={onNavigateApproach}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Narrative Chapters that Activate on Scroll */}
          <div
            style={
              desktopPad
                ? { paddingTop: desktopPad.top, paddingBottom: desktopPad.bottom }
                : undefined
            }
            className="lg:col-span-6 space-y-6 lg:space-y-8"
          >
            {CHAPTERS.map((chap, idx) => {
              const isActive = idx === activeIndex;
              const isLavCard = idx % 2 === 1;
              return (
                <div
                  key={chap.step}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-chapter-index={idx}
                  onClick={() => scrollToChapter(idx)}
                  className={`group relative overflow-hidden rounded-3xl p-7 sm:p-9 border transition-all duration-500 cursor-pointer ${
                    isActive
                      ? isLavCard
                        ? 'bg-[#FCFAFD] watercolor-wash-lavender border-[#8E72AB] shadow-[0_20px_50px_rgba(109,84,134,0.14)] opacity-100 translate-x-0'
                        : 'bg-[#FCFBF6] watercolor-wash-sage border-[#556B3F] shadow-[0_20px_50px_rgba(85,107,63,0.12)] opacity-100 translate-x-0'
                      : 'bg-[#FAF7F2] border-[#E4DFD4] hover:border-[#C8B6DA] lg:translate-x-2'
                  }`}
                >
                  <OliveBranchSvg
                    tone={isLavCard ? 'lavender' : 'olive'}
                    flipX
                    className={`pointer-events-none absolute -bottom-3 -right-2 w-28 transition-opacity duration-500 ${
                      isActive ? 'opacity-45' : 'opacity-15'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span
                      className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-[0.16em] transition-colors ${
                        isActive
                          ? isLavCard
                            ? 'bg-[#6D5486] text-white'
                            : 'bg-[#556B3F] text-white'
                          : isLavCard
                            ? 'bg-[#EFEAF6] text-[#6D5486]'
                            : 'bg-[#EAECE0] text-[#556B3F]'
                      }`}
                    >
                      <span>{chap.step}</span>
                      <span>//</span>
                      <span>{chap.tag}</span>
                    </span>

                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                        isActive
                          ? isLavCard
                            ? 'bg-[#C8B6DA] text-[#3B2B4E]'
                            : 'bg-[#EAECE0] text-[#556B3F]'
                          : isLavCard
                            ? 'bg-[#F3EEF8] text-[#6D5486]'
                            : 'bg-[#F9F6EB] text-[#7A756B]'
                      }`}
                    >
                      <ChapterIcon kind={chap.icon} />
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-[28px] font-extrabold text-[#1B1B1B] leading-snug mb-3">
                    {chap.title}{' '}
                    <span className={isLavCard ? 'text-[#6D5486]' : 'text-[#425430]'}>
                      {chap.highlight}
                    </span>
                  </h3>

                  <p className="text-base text-[#474747] leading-relaxed mb-3">
                    {chap.description}
                  </p>

                  <p className="text-sm text-[#595959] leading-relaxed">
                    {chap.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
