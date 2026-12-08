import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ChevronRight,
  Compass,
  HeartHandshake,
  Plus,
  Quote,
  Star,
  UserCheck,
} from 'lucide-react';
import { ExpandingPillButton } from '../components/layout/ExpandingPillButton';
import {
  EditorialEyebrow,
  GoldLeafDivider,
  LavenderSprigSvg,
  OliveBranchSvg,
  WatercolorCloud,
} from '../components/layout/BotanicalMotifs';
import { useViewportVideo } from '../hooks/useViewportVideo';
import founderHeroVideo from '../assets/videos/founder_lalitha_hero.mp4';
import collaborativeSessionImg from '../assets/images/services_collaborative_session.jpg';
import faqConsultationImg from '../assets/images/faq_therapy_consultation.jpg';
import transitionsGroupImg from '../assets/images/therapy_life_transitions_group.jpg';
import familyDialogueImg from '../assets/images/therapy_family_dialogue.jpg';
import couplesConnectionImg from '../assets/images/therapy_couples_connection.jpg';
import individualTrustImg from '../assets/images/therapy_individual_trust.jpg';
import founderPortraitImg from '../assets/images/founder_lalitha_manoharan.jpg';

interface AboutPageProps {
  onNavigateContact: () => void;
}

const HERO_CREDENTIALS = [
  {
    icon: UserCheck,
    title: '15+ Years · Psychotherapy Experience',
    detail: 'Professional support for emotional and relational wellbeing.',
  },
  {
    icon: Compass,
    title: 'Since 2009 · Clinical Practice',
    detail: 'Providing psychotherapy support in Malaysia.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalised Therapeutic Support',
    detail: 'Individual, couples and family therapy.',
  },
  {
    icon: Award,
    title: 'Accessible Flexible Sessions',
    detail: 'In-person and online psychotherapy.',
  },
];

interface FocusCard {
  id: string;
  tag: string;
  title: string;
  summary: string;
  image: string;
}

const CLINICAL_FOCUS_CARDS: FocusCard[] = [
  {
    id: 'family',
    tag: 'Households',
    title: 'Family Systems',
    summary:
      'Untangling generational expectations and recurring conflict so parents, teens, and adults hear each other calmly.',
    image: familyDialogueImg,
  },
  {
    id: 'transitions',
    tag: 'Crossroads',
    title: 'Life Transitions',
    summary:
      'Steadier companionship when bereavement, career pivots, parenting shifts, or unfamiliar chapters feel overwhelming.',
    image: transitionsGroupImg,
  },
  {
    id: 'mindfulness',
    tag: 'Nervous System',
    title: 'Somatic Mindfulness',
    summary:
      'Body-aware breathing and present attention that ease chronic tension before stress spirals take over the day.',
    image: individualTrustImg,
  },
  {
    id: 'cbt',
    tag: 'Goal Clarity',
    title: 'Structured Frameworks',
    summary:
      'Blending clear cognitive reframing with realistic weekly habits shaped thoughtfully around daily commitments.',
    image: couplesConnectionImg,
  },
];

/** Hand-drawn watercolor botanical grapevine tendril motif paired with OliveBranchSvg. */
const VineSprigSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 140 120"
    fill="none"
    aria-hidden="true"
    className={`select-none ${className}`}
  >
    <path
      d="M12 104C22 72 44 46 78 36C96 30 112 24 128 16"
      stroke="#6C7D4C"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path
      d="M78 36C85 24 96 18 92 10C88 4 79 9 83 16"
      stroke="#849860"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M42 64C29 64 20 55 24 44C28 34 40 34 44 45C46 52 46 59 42 64Z"
      fill="#A8BA7A"
      fillOpacity="0.82"
      stroke="#6C7D4C"
      strokeWidth="1.1"
    />
    <path
      d="M66 42C55 34 54 19 64 14C74 10 83 18 79 29C77 35 72 40 66 42Z"
      fill="#95AA68"
      fillOpacity="0.86"
      stroke="#5E7042"
      strokeWidth="1.1"
    />
    <path
      d="M96 34C102 22 117 20 124 29C130 37 123 48 112 46C105 45 99 40 96 34Z"
      fill="#B8C88B"
      fillOpacity="0.85"
      stroke="#6C7D4C"
      strokeWidth="1.1"
    />
    <path
      d="M36 78C46 84 48 97 39 102C30 107 20 100 22 90C24 83 30 80 36 78Z"
      fill="#9FB372"
      fillOpacity="0.78"
      stroke="#6C7D4C"
      strokeWidth="1.1"
    />
    <path
      d="M116 21C124 21 131 15 127 9C123 4 117 9 120 14"
      stroke="#8E72AB"
      strokeOpacity="0.7"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigateContact }) => {
  const [focusIdx, setFocusIdx] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const focusTrackRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  useViewportVideo(heroVideoRef);

  const syncScrollArrows = useCallback(() => {
    const track = focusTrackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanScrollLeft(track.scrollLeft > 4);
    setCanScrollRight(maxScroll > 4 && track.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    syncScrollArrows();
    const track = focusTrackRef.current;
    const ro =
      typeof ResizeObserver !== 'undefined' && track
        ? new ResizeObserver(syncScrollArrows)
        : null;
    if (ro && track) ro.observe(track);
    window.addEventListener('resize', syncScrollArrows, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncScrollArrows);
    };
  }, [syncScrollArrows]);

  const scrollFocusTrack = (direction: -1 | 1) => {
    const track = focusTrackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (maxScroll === 0) return;
    const step = 345;
    const targetLeft =
      direction === 1
        ? Math.min(maxScroll, track.scrollLeft + step)
        : Math.max(0, track.scrollLeft - step);
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  return (
    <div className="pt-[88px] sm:pt-[96px] pb-3 sm:pb-4 space-y-6 sm:space-y-7">
      {/* =====================================================================
          1. DEEP OLIVE EDITORIAL FOUNDER HERO
      ===================================================================== */}
      <section id="about-hero" className="relative z-10 px-3 sm:px-4">
        <div className="max-w-[1260px] mx-auto">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#24301B] text-[#FCFBF7] border border-[#D4AF5A]/55 shadow-[0_28px_70px_rgba(43,55,32,0.28)]">
            <div className="relative lg:absolute lg:inset-y-0 lg:right-0 h-[280px] sm:h-[340px] lg:h-full lg:w-[68%] overflow-hidden lg-mask-fade-left">
              <video
                ref={heroVideoRef}
                src={founderHeroVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                className="w-full h-full object-cover object-[58%_18%] transform-gpu hero-scroll-backdrop"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 lg:hidden bg-gradient-to-t from-[#24301B] via-[#24301B]/40 to-transparent"
              />
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#24301B]/95 via-[#24301B]/65 to-transparent"
              />
            </div>

            <OliveBranchSvg
              tone="olive"
              className="pointer-events-none absolute -top-6 -left-6 w-40 opacity-20 rotate-12"
            />

            <div className="relative z-10 p-7 sm:p-11 lg:px-14 lg:py-12">
              <div className="max-w-2xl pt-1 lg:pt-4 pb-8 lg:pb-11">
                <div
                  data-reveal="diag-tl"
                  data-reveal-delay="0"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A8B997]/20 border border-[#E6C57A]/45 text-[11px] font-bold uppercase tracking-[0.2em] text-[#EAECE0] mb-5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E6C57A]" aria-hidden="true" />
                  <span>About Olive &amp; Vine · Psychological Solutions</span>
                </div>

                <h1
                  data-reveal="left"
                  data-reveal-delay="85"
                  className="font-editorial text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight leading-[1.06] text-[#FAF6EC] mb-5"
                >
                  <span className="block">Rooted in Compassion.</span>
                  <span className="block italic text-[#E6C57A]">
                    Dedicated to Growth.
                  </span>
                </h1>

                <p
                  data-reveal="diag-bl"
                  data-reveal-delay="165"
                  className="text-sm sm:text-base text-[#E4EAD9]/90 leading-[1.65] max-w-lg mb-8"
                >
                  Led by Lalitha Manoharan with 15+ years&apos; experience, our
                  personalised Malaysian psychotherapy supports individuals,
                  couples, and families toward lasting wellbeing and growth.
                </p>

                <div data-reveal="pop" data-reveal-delay="240" className="inline-block">
                  <ExpandingPillButton
                    label="Book a Consultation"
                    variant="sage-olive"
                    size="md"
                    onClick={onNavigateContact}
                  />
                </div>
              </div>

              <div
                data-reveal-stagger="radial"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-6 border-t border-white/15"
              >
                {HERO_CREDENTIALS.map((cred) => {
                  const Icon = cred.icon;
                  return (
                    <div key={cred.title} className="flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 rounded-xl bg-[#A8B997]/20 border border-[#E6C57A]/35 text-[#E6C57A] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-xs font-bold text-[#FAF6EC] tracking-wide">
                          {cred.title}
                        </div>
                        <p className="text-[11.5px] text-[#DCE2D2]/80 leading-relaxed mt-0.5">
                          {cred.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. OUR MISSION (Organic Blob Frame + Founder Signature Layout)
      ===================================================================== */}
      <section id="about-mission" className="relative z-10 px-3 sm:px-4">
        <div className="max-w-[1260px] mx-auto">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#FCFBF7] watercolor-wash-lavender border border-[#D4AF5A]/60 shadow-[0_20px_50px_rgba(106,59,110,0.08)] p-7 sm:p-11 lg:p-14">
            <WatercolorCloud
              variant="sage"
              className="w-72 h-56 -top-12 -left-10 opacity-45"
            />
            <WatercolorCloud
              variant="lavender"
              className="w-64 h-48 -bottom-12 -right-8 opacity-40"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center lg:pr-20">
              <div data-reveal="diag-bl" className="lg:col-span-5">
                <EditorialEyebrow
                  label="Purpose & Vision"
                  tone="olive"
                  align="left"
                  className="mb-3"
                />
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#2D2C28] leading-[1.12] tracking-tight mb-4">
                  Our <span className="italic text-[#556B3F]">Mission</span>
                </h2>
                <GoldLeafDivider align="left" className="mb-4" />
                <div className="space-y-2.5 text-xs sm:text-[13.5px] text-[#4A463F] leading-[1.68] max-w-xl">
                  <p className="font-medium text-[#2D2C28]/90">
                    At Olive &amp; Vine Psychological Solutions, we believe that
                    emotional wellbeing is an essential part of living a
                    fulfilling and meaningful life.
                  </p>
                  <p>
                    We provide a safe, compassionate and supportive environment
                    where individuals, couples and families can explore their
                    emotions, overcome personal challenges and develop healthier
                    relationships.
                  </p>
                  <p>
                    Through personalised psychotherapy and psychological support,
                    we help you navigate life&apos;s uncertainties, build
                    emotional resilience and rediscover a sense of balance.
                  </p>
                  <p className="font-editorial italic text-sm sm:text-[15px] font-medium text-[#6A3B6E] pt-0.5">
                    Every journey is different. Every story matters.
                  </p>
                </div>
              </div>

              <div data-reveal="diag-tr" className="lg:col-span-7">
                <div className="relative pb-16 sm:pb-24 pl-2 sm:pl-4">
                  {/* SVG Clip-Path Definition Matching Reference Organic Silhouette */}
                  <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
                    <defs>
                      <clipPath id="about-mission-blob-clip" clipPathUnits="objectBoundingBox">
                        <path d="M 0.11,0.22 C 0.22,0.06 0.36,0.16 0.50,0.14 C 0.65,0.12 0.77,0.01 0.90,0.09 C 0.98,0.14 1.00,0.34 0.97,0.58 C 0.94,0.80 0.86,0.95 0.75,0.97 C 0.60,0.99 0.43,0.86 0.27,0.75 C 0.12,0.65 0.01,0.56 0.01,0.39 C 0.01,0.30 0.05,0.27 0.11,0.22 Z" />
                      </clipPath>
                    </defs>
                  </svg>

                  {/* Soft Underlying Pastel Organic Pebble Blob w/ Founder Signature Centered Inside */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 w-[64%] sm:w-[58%] h-[78%] flex flex-col justify-end"
                  >
                    <svg
                      viewBox="0 0 320 265"
                      preserveAspectRatio="none"
                      className="absolute inset-0 w-full h-full"
                    >
                      <path
                        d="M 62,28 C 138,-2 238,24 282,78 C 324,130 318,214 264,244 C 206,276 82,272 34,224 C -16,174 -6,56 62,28 Z"
                        fill="#ECE7F3"
                      />
                    </svg>
                    <div className="relative z-10 pl-12 sm:pl-16 pr-6 pb-9 sm:pb-12">
                      <svg
                        viewBox="0 0 180 46"
                        className="w-28 sm:w-32 h-auto text-[#6D5486]/75 mb-1.5"
                        fill="none"
                      >
                        <path
                          d="M14 35C22 10 28 8 28 31C28 37 40 16 46 24C50 29 47 36 57 29C67 22 72 15 74 28C76 36 86 19 95 27C104 34 118 20 132 25C146 30 158 21 170 22"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div className="text-[11.5px] font-semibold text-[#2D2C28]/85 leading-tight">
                        Lalitha Manoharan
                      </div>
                      <div className="text-[10.5px] text-[#6D5486] font-medium">
                        Founder &amp; Psychotherapist
                      </div>
                    </div>
                  </div>

                  {/* Primary Foreground Organic Blob Mask Frame */}
                  <div
                    className="relative z-10 ml-auto w-[96%] sm:w-[92%]"
                    style={{
                      filter: 'drop-shadow(0 20px 42px rgba(85, 107, 63, 0.16))',
                    }}
                  >
                    <div
                      className="relative w-full aspect-[16/11] bg-[#EFEBE2]"
                      style={{
                        clipPath: 'url(#about-mission-blob-clip)',
                      }}
                    >
                      <img
                        src={faqConsultationImg}
                        alt="Our Mission — Collaborative psychological care at Olive & Vine"
                        className="w-full h-full object-cover object-center"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#24301B]/22 via-transparent to-[#24301B]/20"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-11 right-12 sm:top-14 sm:right-14 text-right text-white/95 drop-shadow-[0_2px_8px_rgba(27,34,22,0.55)]"
                      >
                        <div className="font-editorial italic text-xl sm:text-2xl font-semibold tracking-tight leading-none">
                          Olive &amp; Vine
                        </div>
                        <div className="text-[10px] uppercase tracking-[0.16em] text-[#F2DBA0] font-bold mt-1">
                          Est. 2009
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. THE MEANING BEHIND OLIVE & VINE (Borderless Botanical Interlude)
      ===================================================================== */}
      <section id="about-meaning" className="relative z-10 px-3 sm:px-4">
        <div
          className="max-w-[1260px] mx-auto relative overflow-hidden rounded-[28px] px-6 sm:px-10 lg:px-12 lg:pr-20 py-8 sm:py-10"
          style={{
            background:
              'radial-gradient(ellipse 94% 88% at 50% 50%, rgba(252, 251, 247, 0.92) 40%, rgba(252, 251, 247, 0.65) 74%, rgba(252, 251, 247, 0) 100%)',
          }}
        >
          <div data-reveal="pop" className="relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
              <div className="lg:col-span-3">
                <EditorialEyebrow
                  label="Symbolism"
                  tone="olive"
                  align="left"
                  className="mb-2"
                />
                <h2 className="font-editorial text-2xl sm:text-[30px] font-semibold text-[#2D2C28] leading-[1.15] tracking-tight">
                  The Meaning Behind{' '}
                  <span className="italic text-[#556B3F] block sm:inline lg:block">
                    Olive &amp; Vine
                  </span>
                </h2>
              </div>

              <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center">
                <div className="flex items-start gap-3.5">
                  <OliveBranchSvg
                    tone="olive"
                    className="w-20 sm:w-24 shrink-0 -mt-1 -rotate-12 opacity-90"
                  />
                  <div>
                    <h3 className="font-editorial text-[17px] sm:text-[18px] font-semibold text-[#2D2C28] leading-snug mb-1.5">
                      The Olive{' '}
                      <span className="font-normal text-[#556B3F]">
                        — Peace &amp; Resilience
                      </span>
                    </h3>
                    <p className="text-xs sm:text-[13.5px] text-[#595959] leading-relaxed">
                      Symbolising peace, hope, renewal and the inner strength to
                      navigate life&apos;s challenges.
                    </p>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="hidden md:block w-px h-20 bg-gradient-to-b from-transparent via-[#D4AF5A]/55 to-transparent"
                />

                <div className="flex items-start gap-3.5">
                  <VineSprigSvg className="w-20 sm:w-24 shrink-0 -mt-1 opacity-95" />
                  <div>
                    <h3 className="font-editorial text-[17px] sm:text-[18px] font-semibold text-[#2D2C28] leading-snug mb-1.5">
                      The Vine{' '}
                      <span className="font-normal text-[#6A3B6E]">
                        — Connection &amp; Growth
                      </span>
                    </h3>
                    <p className="text-xs sm:text-[13.5px] text-[#595959] leading-relaxed">
                      Representing meaningful relationships, nurturing connections
                      and continuous personal growth.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-7 pt-5 border-t border-[#D4AF5A]/30 text-center font-editorial italic text-sm sm:text-[15.5px] font-medium text-[#4A463F] max-w-4xl mx-auto leading-relaxed">
              Together, Olive &amp; Vine reflects our commitment to nurturing
              emotional wellbeing, strengthening human connections and
              supporting each individual&apos;s journey towards healing and
              personal growth.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. FOUNDER BIO INTRO (Our Story — Rooted in Care, Growing Together)
      ===================================================================== */}
      <section id="about-bio" className="relative z-10 px-3 sm:px-4">
        <div className="max-w-[1260px] mx-auto">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#FCFBF7] watercolor-wash-cream border border-[#D4AF5A]/60 shadow-[0_20px_50px_rgba(106,59,110,0.08)]">
            <WatercolorCloud
              variant="lavender"
              className="w-72 h-56 -top-12 -right-12 opacity-40"
            />

            <div className="relative z-10 p-7 sm:p-11 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
              <div data-reveal="diag-tl" className="lg:col-span-4">
                <div className="relative h-[280px] sm:h-[320px] lg:h-full overflow-hidden rounded-[24px] border border-[#D4AF5A]/65 bg-[#EFEBE2] shadow-sm">
                  <img
                    src={founderPortraitImg}
                    alt="Lalitha Manoharan — Founder & Licensed Psychotherapist"
                    className="absolute inset-0 w-full h-full object-cover object-[50%_18%]"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-col justify-between gap-5 lg:pr-8">
                <div>
                  <EditorialEyebrow
                    label="Our Story"
                    tone="lavender"
                    align="left"
                    className="mb-2"
                  />
                  <h2
                    data-reveal="diag-tr"
                    className="font-editorial text-2xl sm:text-3xl lg:text-[35px] font-semibold text-[#2D2C28] leading-[1.2] tracking-tight"
                  >
                    Rooted in Care,{' '}
                    <span className="italic text-[#6A3B6E]">
                      Growing Together
                    </span>
                  </h2>
                </div>

                <div data-reveal-stagger="radial" className="max-w-2xl">
                  <p className="text-sm sm:text-[15.5px] text-[#4A463F] leading-[1.8]">
                    Emotional healing shouldn&apos;t feel cold, rushed, or
                    distant. We believe psychological care works best when
                    clinical excellence meets genuine human warmth—an unhurried
                    space across Malaysia uniting evidence-based therapy,
                    practical clarity, and culturally attuned support so
                    individuals, couples, and families can grow stronger every
                    day.
                  </p>
                </div>

                <div data-reveal="pop" className="pt-1">
                  <ExpandingPillButton
                    label="Book Consultation"
                    variant="olive-deep"
                    size="md"
                    onClick={onNavigateContact}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CLINICAL FOCUS CARDS (Tall Portrait Flush Cards w/ Right Peek)
      ===================================================================== */}
      <section id="about-focus" className="relative z-10 px-3 sm:px-4">
        <div className="max-w-[1260px] mx-auto">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#FAF7F2] watercolor-wash-lavender border border-[#D4AF5A]/55 p-7 sm:p-11 lg:p-12 shadow-[0_20px_50px_rgba(85,107,63,0.08)]">
            <div data-reveal="down" className="mb-8">
              <EditorialEyebrow
                label="Clinical Focus"
                tone="olive"
                align="left"
                className="mb-2"
              />
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#2D2C28] tracking-tight leading-[1.1]">
                Areas of <span className="italic text-[#6A3B6E]">clinical expertise</span>
              </h2>
            </div>

            <div data-reveal="diag-br" className="relative">
              <button
                type="button"
                onClick={() => scrollFocusTrack(-1)}
                aria-label="Scroll focus section left"
                aria-hidden={!canScrollLeft}
                tabIndex={canScrollLeft ? 0 : -1}
                className={`flex absolute -left-3 sm:-left-5 lg:-left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FCFBF7]/95 hover:bg-[#556B3F] text-[#556B3F] hover:text-white border border-[#D4AF5A]/80 shadow-[0_10px_28px_rgba(36,48,27,0.18)] backdrop-blur-sm items-center justify-center transition-all duration-200 cursor-pointer ${
                  canScrollLeft ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollFocusTrack(1)}
                aria-label="Scroll focus section right"
                aria-hidden={!canScrollRight}
                tabIndex={canScrollRight ? 0 : -1}
                className={`flex absolute -right-3 sm:-right-5 lg:-right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#556B3F] hover:bg-[#425430] text-white border border-[#E6C57A]/75 shadow-[0_10px_28px_rgba(36,48,27,0.24)] items-center justify-center transition-all duration-200 cursor-pointer ${
                  canScrollRight ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
                }`}
              >
                <ArrowRight className="w-4 h-4" />
              </button>

              <div
                ref={focusTrackRef}
                onScroll={syncScrollArrows}
                className="overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory lg:w-[calc(100%+3rem)] lg:-mr-12 pr-6 sm:pr-10 lg:pr-12"
              >
              <div className="flex flex-nowrap gap-4 sm:gap-5 items-stretch w-max">
                {CLINICAL_FOCUS_CARDS.map((card, idx) => {
                  const isHighlighted = idx === focusIdx;
                  return (
                    <div
                      key={card.id}
                      onMouseEnter={() => setFocusIdx(idx)}
                      onFocus={() => setFocusIdx(idx)}
                      onClick={() => setFocusIdx(idx)}
                      tabIndex={0}
                      className={`group relative w-[275px] sm:w-[305px] lg:w-[325px] shrink-0 snap-start rounded-[22px] pt-5 px-5 pb-0 border flex flex-col justify-between transition-[border-color,box-shadow,color] duration-300 ease-out cursor-pointer overflow-hidden bg-[#F4F1EA] focus:outline-none ${
                        isHighlighted
                          ? 'text-[#FCFBF7] border-[#E6C57A]/65 shadow-[0_18px_40px_rgba(52,69,37,0.22)]'
                          : 'text-[#2D2C28] border-[#E2DAC8] hover:border-[#6D5486]/55'
                      }`}
                    >
                      {/* Smoothly Crossfaded Green Layer Following Hover */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-[#556B3F] to-[#344525] transition-opacity duration-300 ease-out ${
                          isHighlighted ? 'opacity-100' : 'opacity-0'
                        }`}
                      />

                      <div className="relative z-10 mb-5">
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <span
                            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full border transition-colors duration-200 ${
                              isHighlighted
                                ? 'bg-white/10 border-white/30 text-[#FAF6EC]'
                                : 'bg-[#FCFBF7] border-[#D4AF5A]/45 text-[#2D2C28]'
                            }`}
                          >
                            <Star
                              className={`w-3 h-3 fill-current transition-colors duration-200 ${
                                isHighlighted ? 'text-[#E6C57A]' : 'text-[#556B3F]'
                              }`}
                            />
                            <span>{card.tag}</span>
                          </span>

                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                              isHighlighted
                                ? 'bg-[#FCFBF7] text-[#344525] shadow-sm'
                                : 'bg-[#FCFBF7] border border-[#D4AF5A]/45 text-[#2D2C28]'
                            }`}
                          >
                            {isHighlighted ? (
                              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                            ) : (
                              <Plus className="w-4 h-4 stroke-[2.2]" />
                            )}
                          </span>
                        </div>

                        <h3 className="font-editorial text-[26px] font-semibold leading-[1.12] tracking-tight mb-2.5 min-h-[3.6rem]">
                          {card.title}
                        </h3>

                        <p
                          className={`text-xs leading-relaxed line-clamp-3 transition-colors duration-200 ${
                            isHighlighted ? 'text-[#E8EFE0]/90' : 'text-[#595959]'
                          }`}
                        >
                          {card.summary}
                        </p>
                      </div>

                      <div
                        className={`relative z-10 rounded-t-[16px] overflow-hidden h-[215px] sm:h-[235px] shrink-0 border-t border-x transition-[border-color,box-shadow] duration-300 ${
                          isHighlighted
                            ? 'border-white/20 shadow-[0_-6px_20px_rgba(0,0,0,0.22)]'
                            : 'border-[#D4AF5A]/35 shadow-sm'
                        }`}
                      >
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. COACHING & TRAINING BENTO (Clean Image Without Floating Overlay)
      ===================================================================== */}
      <section id="about-philosophy" className="relative z-10 px-3 sm:px-4">
        <div className="max-w-[1260px] mx-auto rounded-[28px] sm:rounded-[34px] bg-[#EFEBE2]/85 watercolor-wash-sage border border-[#D4AF5A]/55 p-5 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(85,107,63,0.08)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            <div data-reveal="diag-bl" className="lg:col-span-4 rounded-[24px] bg-[#E8ECDF] watercolor-wash-olive border border-[#D4AF5A]/60 p-7 sm:p-8 lg:h-[360px] flex flex-col justify-between gap-4">
              <div>
                <EditorialEyebrow
                  label="Coaching & Training"
                  tone="lavender"
                  align="left"
                  className="mb-2.5"
                />
                <h3 className="font-editorial text-2xl sm:text-[32px] font-semibold text-[#2D2C28] leading-[1.12] mb-4">
                  Beyond the <span className="italic text-[#6A3B6E]">clinic room</span>
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#4A463F] leading-relaxed">
                  Bringing applied psychological science into executive retreats,
                  community talks, and team workshops—translating burnout
                  prevention and conflict poise into healthier workplaces.
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4AF5A]/30 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#556B3F]">
                Coaching · Workshops · Team Wellbeing
              </div>
            </div>

            <div data-reveal="diag-tr" className="lg:col-span-8 relative rounded-[24px] overflow-hidden h-[280px] sm:h-[320px] lg:h-[360px] border border-[#D4AF5A]/60 shadow-md">
              <img
                src={transitionsGroupImg}
                alt="Mindfulness and collaborative resilience support"
                className="absolute inset-0 w-full h-full object-cover object-[50%_28%]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#24301B]/35 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FOUNDER ETHOS STATEMENT + CLOSING FOUNDER INVITATION
      ===================================================================== */}
      <section id="about-philosophy-quotes" className="relative z-10 px-3 sm:px-4">
        <div className="max-w-[1260px] mx-auto rounded-[28px] sm:rounded-[34px] overflow-hidden bg-gradient-to-br from-[#F3ECF9] via-[#FAF7EF] to-[#EAEFE4] border border-[#D4AF5A]/60 shadow-[0_24px_60px_rgba(106,59,110,0.1)]">
          <div
            data-reveal="pop"
            className="relative overflow-hidden watercolor-wash-lavender p-7 sm:p-11 lg:px-14 lg:py-11 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12"
          >
            <WatercolorCloud
              variant="lavender"
              className="w-72 h-52 -top-14 -left-10 opacity-45"
            />
            <WatercolorCloud
              variant="sage"
              className="w-64 h-48 -bottom-16 -right-8 opacity-40"
            />
            <div className="relative z-10 max-w-3xl">
              <EditorialEyebrow
                label="Founder Ethos"
                tone="lavender"
                align="left"
                className="mb-3.5"
              />
              <div className="flex items-start gap-4">
                <Quote className="w-7 h-7 text-[#6D5486] shrink-0 mt-1" />
                <p className="font-editorial text-xl sm:text-2xl lg:text-[26px] font-medium text-[#2D2C28] leading-[1.38]">
                  People rarely need to be fixed—they need an unhurried space where
                  their story is honored, their shoulders can finally drop, and
                  clearer choices come into view.
                </p>
              </div>
            </div>
            <div className="relative z-10 lg:text-right shrink-0">
              <div className="text-xs sm:text-sm font-bold text-[#2D2C28]">
                Lalitha Manoharan
              </div>
              <div className="text-[11px] text-[#6D5486] font-medium">
                Founder &amp; Licensed Psychotherapist
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden bg-[#24301B] text-[#FAF6EC] min-h-[300px] sm:min-h-[330px] flex flex-col lg:flex-row lg:items-center border-t border-[#D4AF5A]/45">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(109,84,134,0.32),transparent_62%)]"
            />
            <div className="order-2 lg:order-none relative lg:absolute lg:inset-y-0 lg:right-0 w-full h-[220px] sm:h-[260px] lg:h-full lg:w-[66%] overflow-hidden lg-mask-fade-left">
              <img
                src={collaborativeSessionImg}
                alt="Warm consultation environment at Olive & Vine"
                className="w-full h-full object-cover object-[50%_20%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 lg:hidden bg-gradient-to-b from-[#24301B] via-[#24301B]/45 to-transparent"
              />
            </div>

            <LavenderSprigSvg
              className="pointer-events-none hidden lg:block absolute -top-4 left-6 w-28 opacity-20 rotate-12"
            />

            <div data-reveal="diag-tl" className="order-1 lg:order-none relative z-10 w-full p-7 sm:p-11 lg:p-12">
              <div className="relative overflow-hidden rounded-[24px] bg-[#FAF7F0] bg-gradient-to-br from-[#F1EBF8] via-[#FAF7F0] to-[#EAEFE4] text-[#2D2C28] p-6 sm:p-8 max-w-md shadow-[0_20px_50px_rgba(24,32,18,0.34)] border border-[#D4AF5A]/65">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 watercolor-wash-cream"
                />
                <OliveBranchSvg
                  tone="olive"
                  className="pointer-events-none absolute -bottom-3 -right-3 w-24 opacity-25"
                />
                <div className="relative z-10">
                  <EditorialEyebrow
                    label="Private Consultation"
                    tone="olive"
                    align="left"
                    className="mb-3"
                  />
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#2D2C28] leading-tight mb-3">
                    Begin with a quiet{' '}
                    <span className="italic text-[#6A3B6E]">first step</span>
                  </h3>
                  <GoldLeafDivider align="left" className="mb-3.5" />
                  <p className="text-xs sm:text-sm text-[#4A463F] leading-relaxed mb-5">
                    Reserve an introductory session directly with Lalitha—in suite
                    or over encrypted video—for personal, partner, or household care.
                  </p>
                  <ExpandingPillButton
                    label="Book With Lalitha"
                    variant="olive-deep"
                    size="md"
                    onClick={onNavigateContact}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
