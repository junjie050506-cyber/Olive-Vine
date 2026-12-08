import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useScrollWordProgress } from '../components/editorial/ScrollScrubText';
import {
  EditorialEyebrow,
  GoldLeafDivider,
  LavenderSprigSvg,
  OliveBranchSvg,
  WatercolorCloud,
  WatercolorDove,
  WaveRibbonDivider,
} from '../components/layout/BotanicalMotifs';
import { ExpandingPillButton } from '../components/layout/ExpandingPillButton';
import bottomSupportImg from '../assets/images/approach_bottom_support.jpg';
import faqConsultationImg from '../assets/images/faq_therapy_consultation.jpg';
import methodologyCounselingImg from '../assets/images/approach_methodology_counseling.jpg';
import clientCenteredImg from '../assets/images/article_02_client_centered.jpg';
import reflectionHeroImg from '../assets/images/approach_hero_reflection.jpg';

interface ApproachPageProps {
  onNavigateContact: () => void;
  onNavigateServices: () => void;
}

type PillarKey = 'mindful' | 'safe' | 'collaborative' | 'evidence' | 'empathetic';

interface PillarSpec {
  id: PillarKey;
  label: string;
  tagline: string;
  description: string;
  bullets: string[];
  color: string;
  dotColor: string;
  strokeColor?: string;
  labelColor: string;
}

const PILLARS: PillarSpec[] = [
  {
    id: 'mindful',
    label: 'Mindful',
    tagline: 'Cultivating present-moment calm and emotional awareness',
    description:
      'Meaningful change begins when we slow down enough to notice what the body holds. Steady breathwork and somatic attention help you observe anxious thoughts gently instead of getting pulled inside them.',
    bullets: [
      'Grounding breath and nervous-system calming habits',
      'Observing anxious loops without harsh self-criticism',
      'Soothing overwhelm during sudden stress spikes',
      'Reconnecting physical cues with clearer boundaries',
      'Three-minute reset anchors for busy workdays',
    ],
    color: '#556B3F',
    dotColor: '#556B3F',
    labelColor: '#F9F6EB',
  },
  {
    id: 'safe',
    label: 'Safe',
    tagline: 'A confidential haven built on genuine trust',
    description:
      'Breakthroughs rarely happen when you still feel guarded. From your opening conversation onward, every appointment protects strict privacy, gentle pacing, and candid dialogue without fear of judgment.',
    bullets: [
      'Private sanctuary suites & encrypted video rooms',
      'Conversation pacing guided by your comfort',
      'Trauma-informed ethics and clear confidentiality',
      'Room for sorrow, doubt, and unfiltered honesty',
      'Transparent expectations from day one',
    ],
    color: '#A8B997',
    dotColor: '#A8B997',
    labelColor: '#1B1B1B',
  },
  {
    id: 'collaborative',
    label: 'Collaborative',
    tagline: 'Working alongside you to shape meaningful goals',
    description:
      'You know your lived reality better than anyone else. Instead of imposing rigid scripts, we shape realistic weekly steps alongside your cultural values, home commitments, and personal priorities.',
    bullets: [
      'Shared therapy milestones set around your season',
      'Regular check-ins to adjust pace and focus',
      'Neutral alignment across partners and relatives',
      'Strength-oriented dialogue that honors your voice',
      'Practical takeaways fitted to daily routines',
    ],
    color: '#C8B6DA',
    dotColor: '#C8B6DA',
    labelColor: '#1B1B1B',
  },
  {
    id: 'evidence',
    label: 'Evidence-Based',
    tagline: 'Methodical psychological craft informed by practice since 2009',
    description:
      'Warmth travels furthest when backed by tested science. Our frameworks draw directly from behavioral research, practical goal mapping, and attentive reflection so relief holds firm over months.',
    bullets: [
      'Cognitive thought restructuring for calmer clarity',
      'Forward-looking problem solving with measurable shifts',
      'Senior therapist judgment shaped since 2009 in Malaysia',
      'Research-backed interventions for worry and burnout',
      'Trackable habits that strengthen month to month',
    ],
    color: '#F9F6EB',
    dotColor: '#F9F6EB',
    strokeColor: '#D9D2C5',
    labelColor: '#556B3F',
  },
  {
    id: 'empathetic',
    label: 'Empathetic',
    tagline: 'Compassionate accompaniment through every transition',
    description:
      'Career upheavals, bereavement, and unspoken relational drift can feel deeply lonely. We sit beside you with patient warmth, helping hard seasons turn into firmer self-trust and healthier intimacy.',
    bullets: [
      'Attentive, deeply human therapeutic presence',
      'Unrushed accompaniment through grief and milestones',
      'Gentler conflict repair with the people you love',
      'Honoring small shifts step by step',
      'Durable coping skills that outlive therapy',
    ],
    color: '#D9D2C5',
    dotColor: '#D9D2C5',
    labelColor: '#1B1B1B',
  },
];

interface JourneyStepSpec {
  number: string;
  title: string;
  description: string;
  image: string;
  tone: 'sage' | 'lavender';
}

const JOURNEY_STEPS: JourneyStepSpec[] = [
  {
    number: '01',
    title: 'Begin with a Conversation',
    description: 'Share your concerns, experiences and what brings you to therapy.',
    image: faqConsultationImg,
    tone: 'sage',
  },
  {
    number: '02',
    title: 'Explore Your Needs',
    description: 'Together, we explore your circumstances and identify what matters most to you.',
    image: methodologyCounselingImg,
    tone: 'lavender',
  },
  {
    number: '03',
    title: 'Shape Your Journey',
    description: 'Develop a personalised therapeutic approach based on your needs and goals.',
    image: clientCenteredImg,
    tone: 'sage',
  },
  {
    number: '04',
    title: 'Reflect, Adapt & Grow',
    description: 'Explore new perspectives, practise helpful strategies and reflect on your progress.',
    image: reflectionHeroImg,
    tone: 'lavender',
  },
];

const PillarIcon: React.FC<{
  id: PillarKey;
  size?: number;
  color: string;
  strokeColor?: string;
}> = ({ id, size = 30, color, strokeColor }) => {
  switch (id) {
    case 'mindful':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path
            d="M27 5C16.5 5 8 11.8 8 21.5C8 24.4 9.5 26.8 12.2 27.5C21.8 27.5 27 18.8 27 5Z"
            fill={color}
          />
          <path
            d="M8.5 25.5L22.5 11.5"
            stroke="#F9F6EB"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'safe':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path
            d="M14.3 4.8C15.3 3.9 16.7 3.9 17.7 4.8L26.2 12.3C26.7 12.8 27 13.4 27 14.1V24.5C27 26.4 25.4 28 23.5 28H8.5C6.6 28 5 26.4 5 24.5V14.1C5 13.4 5.3 12.8 5.8 12.3L14.3 4.8Z"
            fill={color}
          />
        </svg>
      );
    case 'collaborative':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path
            d="M16 3C17.4 10.6 21.4 14.6 29 16C21.4 17.4 17.4 21.4 16 29C14.6 21.4 10.6 17.4 3 16C10.6 14.6 14.6 10.6 16 3Z"
            fill={color}
          />
        </svg>
      );
    case 'evidence':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path
            d="M16 27.5C16 27.5 5 20.6 5 12.4C5 8.6 8 5.8 11.5 5.8C13.7 5.8 15.2 7 16 8.3C16.8 7 18.3 5.8 20.5 5.8C24 5.8 27 8.6 27 12.4C27 20.6 16 27.5 16 27.5Z"
            fill={color}
            stroke={strokeColor}
            strokeWidth={strokeColor ? 1.8 : 0}
          />
        </svg>
      );
    case 'empathetic':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path
            d="M5 27V21.5C5 20.7 5.7 20 6.5 20H12V14.5C12 13.7 12.7 13 13.5 13H19V7.5C19 6.7 19.7 6 20.5 6H25.5C26.3 6 27 6.7 27 7.5V25.5C27 26.3 26.3 27 25.5 27H5Z"
            fill={color}
          />
        </svg>
      );
  }
};

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createDonutArcPath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startAngle: number,
  endAngle: number
) {
  const p1 = polarToCartesian(cx, cy, outerR, startAngle);
  const p2 = polarToCartesian(cx, cy, outerR, endAngle);
  const p3 = polarToCartesian(cx, cy, innerR, endAngle);
  const p4 = polarToCartesian(cx, cy, innerR, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

const ScrollScrubHeading: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const progress = useScrollWordProgress(containerRef, false);
  const words = useMemo(() => text.split(' '), [text]);

  return (
    <h2 ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const threshold = (idx + 0.35) / words.length;
        const active = progress >= threshold;
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block transition-colors duration-300 mr-[0.26em] last:mr-0"
            style={{ color: active ? '#1B1B1B' : '#BDB8AE' }}
          >
            {word}
          </span>
        );
      })}
    </h2>
  );
};

export const ApproachPage: React.FC<ApproachPageProps> = ({
  onNavigateContact,
  onNavigateServices,
}) => {
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);
  const [activePillar, setActivePillar] = useState<PillarKey>('mindful');
  const [wheelIntroProgress, setWheelIntroProgress] = useState(0);
  const [centerShiftPx, setCenterShiftPx] = useState(0);

  const pillarsGridRef = useRef<HTMLDivElement | null>(null);
  const leftWheelColRef = useRef<HTMLDivElement | null>(null);
  const pillarRefs = useRef<Record<PillarKey, HTMLDivElement | null>>({
    mindful: null,
    safe: null,
    collaborative: null,
    evidence: null,
    empathetic: null,
  });

  // Single rAF scroll controller driving Centered-to-Left wheel glide and active pillar highlight
  useEffect(() => {
    let raf = 0;

    const syncDimensions = () => {
      if (pillarsGridRef.current && leftWheelColRef.current && window.innerWidth >= 1024) {
        const shift = Math.max(
          0,
          (pillarsGridRef.current.clientWidth - leftWheelColRef.current.clientWidth) / 2
        );
        setCenterShiftPx((prev) => (Math.abs(prev - shift) < 0.5 ? prev : shift));
      } else {
        setCenterShiftPx((prev) => (prev === 0 ? prev : 0));
      }
    };

    const update = () => {
      const vh = window.innerHeight || 900;
      const focalY = vh * 0.45;
      const isDesktop = window.innerWidth >= 1024;

      // Five Pillars wheel Stage-1 (centered oversized on top -> smooth glide to sticky left)
      if (pillarsGridRef.current && isDesktop) {
        const gridRect = pillarsGridRef.current.getBoundingClientRect();
        if (gridRect.top <= vh + 120 && gridRect.bottom >= -120) {
          const startY = vh * 0.65;
          const endY = vh * 0.2;
          const raw = (startY - gridRect.top) / Math.max(1, startY - endY);
          const clamped = Math.min(1, Math.max(0, raw));
          const smooth = Math.round(clamped * clamped * (3 - 2 * clamped) * 120) / 120;
          setWheelIntroProgress((prev) => (prev === smooth ? prev : smooth));
        }
      } else {
        setWheelIntroProgress((prev) => (prev === 1 ? prev : 1));
      }

      // 3. Determine which Five-Pillar box sits nearest the focal band
      if (pillarsGridRef.current) {
        const gridRect = pillarsGridRef.current.getBoundingClientRect();
        if (gridRect.top <= vh + 80 && gridRect.bottom >= -80) {
          let bestKey: PillarKey = 'mindful';
          let bestDist = Infinity;

          PILLARS.forEach((p) => {
            const el = pillarRefs.current[p.id];
            if (!el) return;
            const r = el.getBoundingClientRect();
            const center = r.top + r.height * 0.35;
            const dist = Math.abs(center - focalY);
            if (dist < bestDist) {
              bestDist = dist;
              bestKey = p.id;
            }
          });

          setActivePillar((prev) => (prev === bestKey ? prev : bestKey));
        }
      }
    };

    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };

    const onResize = () => {
      syncDimensions();
      onScroll();
    };

    syncDimensions();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToPillar = (key: PillarKey) => {
    setActivePillar(key);
    pillarRefs.current[key]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="pt-[84px] sm:pt-[92px] pb-0 bg-transparent">
      {/* =====================================================================
          1. HERO SECTION — Floating White Rounded Card + 4 Custom Geometric Photo Cutouts
      ===================================================================== */}
      <section
        id="approach-hero"
        className="relative z-20 px-3 sm:px-4"
      >
        <div
          className="relative overflow-hidden w-full rounded-[28px] sm:rounded-[34px] border border-[#D4AF5A]/60 ring-1 ring-[#E6C57A]/25 shadow-[0_18px_50px_rgba(106,59,110,0.12)] pt-10 sm:pt-14 pb-14 sm:pb-20 px-4 sm:px-8"
          style={{
            background:
              'linear-gradient(145deg, rgba(235, 224, 245, 0.88) 0%, rgba(249, 246, 235, 0.92) 44%, rgba(232, 238, 224, 0.86) 76%, rgba(226, 212, 240, 0.9) 100%)',
          }}
        >
          {/* PDF Page 1 & 7 Painted Watercolor Clouds + Flowing Gold Silk Curves (Visible on all viewports) */}
          <WatercolorCloud
            variant="mixed"
            className="w-[340px] sm:w-[460px] h-[220px] sm:h-[260px] -left-16 -top-10 opacity-95"
          />
          <WatercolorCloud
            variant="lavender"
            className="w-[320px] sm:w-[440px] h-[200px] sm:h-[250px] -right-14 -top-6 opacity-90"
          />
          <WatercolorCloud
            variant="mixed"
            className="w-[380px] sm:w-[520px] h-[220px] sm:h-[260px] left-1/2 -translate-x-1/2 bottom-0 opacity-85"
          />

          {/* Sweeping Metallic Gold & Sheer Lavender Flowing Silk Curves */}
          <svg
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-85 hero-scroll-depth"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="app-hero-silk" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#C8B6DA" stopOpacity="0.34" />
                <stop offset="50%" stopColor="#E6D9F3" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#A8B997" stopOpacity="0.28" />
              </linearGradient>
              <linearGradient id="app-hero-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#DFBD69" stopOpacity="0.78" />
                <stop offset="50%" stopColor="#F5E1A4" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#C8A24A" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <path
              d="M-40 120 C240 20, 420 220, 740 88 C950 2, 1080 120, 1240 48 L1240 105 C1060 165, 920 45, 710 135 C400 265, 220 75, -40 180 Z"
              fill="url(#app-hero-silk)"
            />
            <path
              d="M-40 124 C240 24, 420 224, 740 92 C950 6, 1080 124, 1240 52"
              stroke="url(#app-hero-gold)"
              strokeWidth="1.6"
            />
            <path
              d="M-40 340 Q280 250 620 315 T1240 275 L1240 420 L-40 420 Z"
              fill="#C8B6DA"
              fillOpacity="0.16"
            />
            <path
              d="M-40 342 Q280 252 620 317 T1240 277"
              stroke="url(#app-hero-gold)"
              strokeWidth="1.3"
            />
          </svg>

          {/* Botanical Corner Art: Olive Twigs, Lavender Blooms & Gold Mindful Profile */}
          <OliveBranchSvg
            tone="olive"
            className="pointer-events-none absolute -top-2 -left-6 w-32 sm:w-40 opacity-70 rotate-12"
          />
          <OliveBranchSvg
            tone="gold"
            flipX
            className="pointer-events-none absolute -top-2 -right-6 w-32 sm:w-40 opacity-75 -rotate-12"
          />
          <LavenderSprigSvg
            className="pointer-events-none absolute bottom-2 -left-3 w-24 sm:w-32 opacity-70"
          />
          <LavenderSprigSvg
            className="pointer-events-none hidden lg:block absolute top-52 right-10 xl:right-16 w-36 lg:w-44 opacity-85 animate-olive-sway drop-shadow-[0_10px_22px_rgba(106,59,110,0.10)]"
          />
          <div className="pointer-events-none hidden lg:block absolute top-56 left-8 xl:left-14 w-28 sm:w-32 opacity-85 animate-dove-glide drop-shadow-[0_12px_24px_rgba(85,107,63,0.12)]">
            <WatercolorDove />
          </div>

          <div className="relative z-10 max-w-[1220px] mx-auto text-center">
            <div>
              <div data-reveal="down" data-reveal-delay="0">
                <EditorialEyebrow
                  label="Client-Centered Philosophy"
                  tone="lavender"
                  className="mb-4"
                />
              </div>

              <h1
                data-reveal="pop"
                data-reveal-delay="85"
                className="font-editorial max-w-[840px] mx-auto text-4xl sm:text-5xl lg:text-[60px] font-semibold text-[#2D2C28] leading-[1.06] tracking-tight mb-4"
              >
                Our Therapeutic Approach as a{' '}
                <span className="italic text-[#6A3B6E]">philosophy of care</span>
              </h1>
              <div data-reveal="diag-bl" data-reveal-delay="165">
                <GoldLeafDivider className="mb-4" />

                <p className="max-w-[720px] mx-auto text-sm sm:text-base text-[#4D4841] leading-relaxed mb-6">
                  &quot;My approach is client-centered, collaborative, and evidence-based.
                  I prioritize building a trusting and safe therapeutic relationship.
                  I work with clients to identify their goals and develop a
                  personalized treatment plan that incorporates a variety of
                  techniques, including mindfulness, cognitive-behavioral therapy,
                  and solution-focused therapy.&quot;
                </p>
              </div>

              <div data-reveal="diag-br" data-reveal-delay="245">
                <WaveRibbonDivider className="max-w-3xl mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. YOUR THERAPY JOURNEY (Aeline Expanding Accordion Cards)
      ===================================================================== */}
      <section
        id="approach-journey"
        className="relative z-10 mx-3 sm:mx-4 mt-3 sm:mt-4 rounded-[28px] sm:rounded-[34px] border border-[#D4AF5A]/55 py-12 sm:py-16 px-5 sm:px-8 overflow-hidden bg-[#FCFBF7]/95 watercolor-wash-cream shadow-[0_20px_50px_rgba(85,107,63,0.08)]"
      >
        <WatercolorCloud
          variant="sage"
          className="w-[380px] h-[240px] -left-16 -top-12 opacity-60"
        />
        <WatercolorCloud
          variant="lavender"
          className="w-[360px] h-[220px] -right-14 -bottom-12 opacity-65"
        />

        <div className="max-w-[1220px] mx-auto relative z-10">
          <div data-reveal="down" className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <EditorialEyebrow label="Your Therapy Journey" tone="olive" className="mb-3" />
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.08] tracking-tight text-[#2D2C28] mb-3.5">
              Small Steps Towards{' '}
              <span className="italic text-[#556B3F]">Meaningful Change.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#595959] leading-relaxed mb-6">
              You don&apos;t need to have everything figured out before beginning therapy.
            </p>
            <div className="inline-block">
              <ExpandingPillButton
                label="Get Started"
                variant="olive-deep"
                size="md"
                onClick={onNavigateContact}
              />
            </div>
          </div>

          {/* Desktop: Horizontal Expanding Cards Matching Aeline Webflow Design */}
          <div
            data-reveal="pop"
            className="hidden lg:flex items-stretch gap-4 w-full h-[310px]"
          >
            {JOURNEY_STEPS.map((step, idx) => {
              const isActive = activeJourneyStep === idx;
              const isLavender = step.tone === 'lavender';
              return (
                <button
                  key={step.number}
                  type="button"
                  onMouseEnter={() => setActiveJourneyStep(idx)}
                  onFocus={() => setActiveJourneyStep(idx)}
                  onClick={() => setActiveJourneyStep(idx)}
                  aria-expanded={isActive}
                  style={{
                    flexGrow: isActive ? 2.25 : 1,
                    flexShrink: 1,
                    flexBasis: '0%',
                  }}
                  className={`group relative min-w-0 h-full overflow-hidden rounded-[22px] p-5 flex items-stretch text-left border cursor-pointer transition-[flex-grow,border-color,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? isLavender
                        ? 'bg-[#FCFAFD] watercolor-wash-lavender border-[#8E72AB]/75 shadow-[0_20px_48px_rgba(109,84,134,0.14)]'
                        : 'bg-[#FCFBF6] watercolor-wash-sage border-[#556B3F]/75 shadow-[0_20px_48px_rgba(85,107,63,0.14)]'
                      : 'bg-[#FAF8F2]/95 border-[#D4AF5A]/45 shadow-sm hover:border-[#8E72AB]/60'
                  }`}
                >
                  <div className="w-[186px] xl:w-[196px] shrink-0 flex flex-col justify-between">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-editorial text-sm font-bold transition-colors duration-300 ${
                        isActive
                          ? isLavender
                            ? 'bg-[#6D5486] text-white'
                            : 'bg-[#556B3F] text-white'
                          : isLavender
                            ? 'bg-[#EFEAF6] text-[#6D5486]'
                            : 'bg-[#DCE5D5] text-[#425430]'
                      }`}
                    >
                      {step.number}
                    </span>

                    <div className="mt-auto pt-4">
                      <h3 className="font-editorial text-[20px] xl:text-[21px] font-semibold leading-[1.18] tracking-tight text-[#2D2C28] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[13px] leading-[1.52] text-[#595959]">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      flexGrow: isActive ? 1 : 0,
                      flexShrink: 1,
                      flexBasis: '0%',
                      marginLeft: isActive ? '16px' : '0px',
                      opacity: isActive ? 1 : 0,
                    }}
                    className="min-w-0 h-full overflow-hidden rounded-[16px] bg-[#EFEBE2] transition-[flex-grow,margin-left,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover object-[50%_22%]"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile & Tablet Responsive Accordion Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
            {JOURNEY_STEPS.map((step, idx) => {
              const isActive = activeJourneyStep === idx;
              const isLavender = step.tone === 'lavender';
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveJourneyStep(idx)}
                  aria-expanded={isActive}
                  className={`rounded-[22px] p-5 text-left border transition-all duration-300 cursor-pointer flex flex-col justify-between gap-4 ${
                    isActive
                      ? isLavender
                        ? 'bg-[#FCFAFD] watercolor-wash-lavender border-[#8E72AB]/75 shadow-md'
                        : 'bg-[#FCFBF6] watercolor-wash-sage border-[#556B3F]/75 shadow-md'
                      : 'bg-[#FAF8F2]/95 border-[#D4AF5A]/45'
                  }`}
                >
                  <div className="space-y-3">
                    <span
                      className={`w-9 h-9 rounded-full inline-flex items-center justify-center font-editorial text-xs font-bold ${
                        isActive
                          ? isLavender
                            ? 'bg-[#6D5486] text-white'
                            : 'bg-[#556B3F] text-white'
                          : isLavender
                            ? 'bg-[#EFEAF6] text-[#6D5486]'
                            : 'bg-[#DCE5D5] text-[#425430]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-editorial text-xl font-semibold text-[#2D2C28] leading-snug mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#595959]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {isActive && (
                    <div className="w-full h-44 rounded-[14px] overflow-hidden border border-[#D4AF5A]/45 bg-[#EFEBE2]">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover object-[50%_22%]"
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. "THE FIVE PILLARS OF OUR THERAPEUTIC SPACE" (PDF Watercolor Canvas)
          Sticky Interactive 5-Segment Donut Wheel (Left) + 5 Pillar Blocks (Right)
      ===================================================================== */}
      <section
        id="approach-pillars"
        className="relative z-10 mx-3 sm:mx-4 mt-3 sm:mt-4 rounded-[28px] sm:rounded-[34px] border border-[#D4AF5A]/55 pt-10 pb-20 sm:pt-14 sm:pb-24 px-4 sm:px-6 overflow-x-clip watercolor-wash-lavender"
        style={{
          background:
            'linear-gradient(155deg, rgba(246, 241, 250, 0.92) 0%, rgba(249, 246, 235, 0.94) 50%, rgba(235, 241, 228, 0.9) 100%)',
        }}
      >
        <WatercolorCloud
          variant="mixed"
          className="w-[440px] h-[260px] -left-16 top-6 opacity-85"
        />
        <WatercolorCloud
          variant="lavender"
          className="w-[400px] h-[240px] -right-14 top-12 opacity-80"
        />
        <OliveBranchSvg
          tone="olive"
          className="pointer-events-none absolute top-2 -left-4 w-32 sm:w-40 opacity-55 rotate-12"
        />
        <LavenderSprigSvg
          flipX
          className="pointer-events-none absolute top-4 -right-2 w-24 sm:w-28 opacity-55"
        />
        <div className="max-w-[1200px] mx-auto relative z-10">
          {/* Intro Header */}
          <div data-reveal="down" className="text-center max-w-[780px] mx-auto mb-16 sm:mb-20">
            <EditorialEyebrow label="Five Pillars" tone="lavender" className="mb-4" />
            <ScrollScrubHeading
              text="The five pillars of our therapy environment"
              className="font-editorial text-3xl sm:text-5xl lg:text-[52px] font-semibold leading-[1.1] tracking-tight mb-4"
            />
            <GoldLeafDivider variant="filigree" className="mb-4" />
            <p className="text-sm sm:text-base text-[#595959] leading-relaxed max-w-[660px] mx-auto">
              Each pillar guides how every session unfolds—shaping a calm,
              collaborative, and effective healing journey fitted uniquely to
              you.
            </p>
          </div>

          {/* 2-Column Stage-1 Centered Wheel -> Sticky Left Donut + Scrolling Pillar Boxes */}
          <div
            ref={pillarsGridRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
          >
            {/* LEFT: Starts big & centered on top, glides smoothly to sticky left on scroll */}
            <div
              ref={leftWheelColRef}
              className="lg:col-span-5 lg:sticky lg:top-12 flex flex-col items-center z-20"
            >
              <div
                className="relative w-full max-w-[470px] aspect-square will-change-transform"
                style={{
                  transform: `translate3d(${(
                    (1 - wheelIntroProgress) *
                    centerShiftPx
                  ).toFixed(1)}px, 0, 0) scale(${(
                    1 +
                    (1 - wheelIntroProgress) * 0.32
                  ).toFixed(4)})`,
                  transformOrigin: 'center center',
                }}
              >
                <svg viewBox="0 0 400 400" className="w-full h-full overflow-visible">
                  {PILLARS.map((pillar, idx) => {
                    // Start at -72deg so Mindful sits top-left, Safe top-right, matching video order
                    const startAngle = idx * 72 - 72 + 1.8;
                    const endAngle = (idx + 1) * 72 - 72 - 1.8;
                    const midAngle = (startAngle + endAngle) / 2;
                    const isActive =
                      wheelIntroProgress > 0.72 && activePillar === pillar.id;
                    const outerR = 160;
                    const innerR = 74;
                    const d = createDonutArcPath(
                      200,
                      200,
                      innerR,
                      outerR,
                      startAngle,
                      endAngle
                    );
                    const labelPos = polarToCartesian(
                      200,
                      200,
                      125,
                      midAngle
                    );
                    const normMid = ((midAngle % 360) + 360) % 360;
                    const textRotation =
                      normMid > 90 && normMid < 270
                        ? normMid + 180
                        : normMid;

                    return (
                      <g
                        key={pillar.id}
                        onClick={() => scrollToPillar(pillar.id)}
                        className="cursor-pointer"
                        style={{
                          transformOrigin: '200px 200px',
                          transform: isActive ? 'scale(1.15)' : 'scale(1)',
                          opacity: isActive ? 1 : 0.84,
                          transition:
                            'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease',
                        }}
                      >
                        <path
                          d={d}
                          fill={pillar.color}
                          stroke={pillar.strokeColor}
                          strokeWidth={pillar.strokeColor ? 1.5 : 0}
                        />
                        <text
                          x={labelPos.x}
                          y={labelPos.y}
                          textAnchor="middle"
                          dominantBaseline="central"
                          transform={`rotate(${textRotation} ${labelPos.x} ${labelPos.y})`}
                          className="font-bold pointer-events-none select-none"
                          fill={pillar.labelColor}
                          style={{
                            fontSize: '13px',
                          }}
                        >
                          {pillar.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Inner White Buffer Ring (covers inner slice seam during radial scale pop) */}
                  <circle cx="200" cy="200" r="92" fill="#FFFFFF" />

                  {/* Inner Cream-Stone Center Hub */}
                  <circle
                    cx="200"
                    cy="200"
                    r="82"
                    fill="#F9F6EB"
                    stroke="#D9D2C5"
                    strokeWidth="1.5"
                  />
                  <text
                    x="200"
                    y="192"
                    textAnchor="middle"
                    className="fill-[#556B3F] font-extrabold text-[20px]"
                  >
                    Our Whole
                  </text>
                  <text
                    x="200"
                    y="218"
                    textAnchor="middle"
                    className="fill-[#556B3F] font-extrabold text-[20px]"
                  >
                    Approach
                  </text>
                </svg>
              </div>
            </div>

            {/* RIGHT: Starts below centered top wheel, scrolls up cleanly beside sticky left wheel */}
            <div className="lg:col-span-7 lg:pt-[520px] space-y-8 sm:space-y-10 pb-12">
              {PILLARS.map((pillar, idx) => {
                const isActive = activePillar === pillar.id;
                const boxBorderColor = pillar.strokeColor ?? pillar.color;
                const pillarDirections = ['diag-tr', 'right', 'diag-br', 'pop', 'flip'] as const;
                return (
                  <div key={pillar.id} data-reveal={pillarDirections[idx % pillarDirections.length]}>
                    <div
                      data-pillar={pillar.id}
                      ref={(el) => {
                        pillarRefs.current[pillar.id] = el;
                      }}
                      className={`relative overflow-hidden rounded-[24px] border-2 p-7 sm:p-9 transition-all duration-300 ${
                        pillar.id === 'mindful' || pillar.id === 'safe'
                          ? 'watercolor-wash-sage'
                          : 'watercolor-wash-lavender'
                      } ${
                        isActive
                          ? 'opacity-100 shadow-[0_18px_45px_rgba(106,59,110,0.12)]'
                          : 'opacity-88 shadow-sm'
                      }`}
                      style={{
                        borderColor: boxBorderColor,
                        backgroundColor:
                          pillar.id === 'evidence' ? '#FBF7EC' : '#FDFBF7',
                      }}
                    >
                      <OliveBranchSvg
                        tone={pillar.id === 'collaborative' || pillar.id === 'empathetic' ? 'lavender' : 'gold'}
                        flipX
                        className="pointer-events-none absolute -bottom-3 -right-2 w-24 opacity-35"
                      />
                      <div className="mb-4">
                        <PillarIcon
                          id={pillar.id}
                          size={32}
                          color={pillar.color}
                          strokeColor={pillar.strokeColor}
                        />
                      </div>
                      <h3 className="text-3xl sm:text-4xl font-extrabold text-[#1B1B1B] tracking-tight mb-2">
                        {pillar.label}
                      </h3>
                      <div className="text-base sm:text-lg text-[#556B3F] font-medium mb-4">
                        {pillar.tagline}
                      </div>
                      <p className="text-sm sm:text-base text-[#474747] leading-relaxed mb-6 max-w-xl">
                        {pillar.description}
                      </p>
                      <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#3B3B36]">
                        {pillar.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3">
                            <span
                              className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0"
                              style={{
                                backgroundColor: pillar.dotColor,
                                border: pillar.strokeColor
                                  ? `1.5px solid ${pillar.strokeColor}`
                                  : undefined,
                              }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. BOTTOM ROUNDED 50/50 SPLIT CTA CARD + FAQ ACCORDION
      ===================================================================== */}
      <section id="approach-cta" className="relative z-10 bg-transparent pt-14 sm:pt-16 pb-4 px-3 sm:px-4">
        <div className="max-w-[1260px] mx-auto space-y-12">
          {/* 50/50 Split CTA Banner matching Brand Identity PDF */}
          <div
            data-reveal="curtain"
            className="rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 border border-[#D4AF5A]/55 shadow-[0_22px_55px_rgba(106,59,110,0.12)]"
          >
            <div className="min-h-[340px] sm:min-h-[460px] overflow-hidden">
              <img
                src={bottomSupportImg}
                alt="Begin Personalized Psychotherapy with Olive & Vine"
                className="w-full h-full object-cover"
              />
            </div>

            <div data-reveal-stagger="radial" className="relative overflow-hidden bg-gradient-to-br from-[#F1EBF8] via-[#FAF7F0] to-[#EAEFE4] border-l border-[#D4AF5A]/45 p-10 sm:p-14 lg:p-16 flex flex-col justify-center items-start">
              <LavenderSprigSvg className="pointer-events-none absolute -bottom-4 -right-3 w-28 opacity-40" />
              <EditorialEyebrow label="Take the First Step" tone="lavender" align="left" className="mb-4" />
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#2D2C28] leading-[1.12] tracking-tight mb-4">
                Every Journey Begins{' '}
                <span className="italic text-[#6A3B6E]">with a Conversation.</span>
              </h2>
              <GoldLeafDivider align="left" className="mb-4" />
              <p className="text-sm sm:text-base text-[#433452] leading-relaxed mb-8 max-w-md relative z-10">
                Whatever season of life you are experiencing, we are here to
                listen, understand and support you as you explore your next
                steps.
              </p>
              <div className="flex flex-wrap items-center gap-3 relative z-10">
                <ExpandingPillButton
                  label="Book a Session"
                  variant="olive-deep"
                  size="md"
                  onClick={onNavigateContact}
                />
                <ExpandingPillButton
                  label="Explore Our Therapy Services"
                  variant="cream-plum"
                  size="md"
                  onClick={onNavigateServices}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
