import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  HeartHandshake,
  Star,
  User,
} from 'lucide-react';
import { ScrollScrubText } from '../components/editorial/ScrollScrubText';
import { FaqSection, type FaqItem } from '../components/editorial/FaqSection';
import { EditorialEyebrow, GoldLeafDivider, OliveBranchSvg, WaveRibbonDivider } from '../components/layout/BotanicalMotifs';
import { ExpandingPillButton } from '../components/layout/ExpandingPillButton';
import { useViewportVideo } from '../hooks/useViewportVideo';
import lavenderVideo from '../assets/videos/lavender video.mp4';
import collaborativeSessionImg from '../assets/images/services_collaborative_session.jpg';

interface ServicesPageProps {
  faqItems: FaqItem[];
  onSelectService: (service: string) => void;
  onNavigateContact: () => void;
  onNavigateApproach: () => void;
}

interface CarePlanSpec {
  id: string;
  badge: string;
  subtitle: string;
  headline: string;
  description: string;
  serviceValue: string;
  ctaLabel: string;
  theme: 'sage' | 'olive' | 'lavender';
  icon: 'user' | 'star' | 'heart';
  features: string[];
}

const CARE_PLANS: CarePlanSpec[] = [
  {
    id: 'individual',
    badge: 'INDIVIDUAL THERAPY',
    subtitle: 'Healing & Growth',
    headline: 'Reconnect with Yourself',
    description:
      'A personalised space to explore your emotions, overcome challenges and develop a deeper understanding of yourself at your own pace.',
    serviceValue: 'Individual Psychotherapy',
    ctaLabel: 'Book a Session',
    theme: 'sage',
    icon: 'user',
    features: [
      'Self-Awareness & Emotional Regulation',
      'Managing Stress & Life Challenges',
      'Personal Growth & Resilience',
      'Mindfulness-Based Therapy',
      'Cognitive Behavioural Therapy (CBT)',
      'Solution-Focused Therapy',
    ],
  },
  {
    id: 'family',
    badge: 'FAMILY THERAPY',
    subtitle: 'Stronger Together',
    headline: 'Reconnect & Grow',
    description:
      "Nurturing healthier family relationships through understanding, open communication and meaningful connection, especially during life's challenging seasons.",
    serviceValue: 'Family Therapy',
    ctaLabel: "Begin Your Family's Journey",
    theme: 'olive',
    icon: 'star',
    features: [
      'Strengthening Family Bonds',
      'Healthier Communication',
      'Navigating Life Transitions',
      'Conflict Resolution & Understanding',
      'Emotional Support & Resilience',
      'Personalised Family Therapy',
    ],
  },
  {
    id: 'couples',
    badge: 'COUPLES THERAPY',
    subtitle: 'Love & Understanding',
    headline: 'Rediscover Your Connection',
    description:
      'A supportive space for couples to navigate challenges, rebuild trust, deepen emotional connection and move forward together with greater understanding.',
    serviceValue: 'Couples Therapy',
    ctaLabel: 'Book a Couples Session',
    theme: 'lavender',
    icon: 'heart',
    features: [
      'Open & Healthy Communication',
      'Rebuilding Trust & Connection',
      'Navigating Relationship Challenges',
      'Conflict Resolution & Understanding',
      'Emotional Intimacy & Growth',
      'Personalised Couples Therapy',
    ],
  },
];

interface HeroWordCard {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  footer: string;
  cardClass: string;
  eyebrowClass: string;
  titleClass: string;
  bodyClass: string;
  footerClass: string;
}

const HERO_WORD_CARDS: HeroWordCard[] = [
  {
    id: 'personalised',
    eyebrow: 'PERSONALISED THERAPY',
    title: 'Care That Understands You.',
    body: 'Individual, couples and family therapy tailored to your unique needs.',
    footer: 'Individual · Couples · Family',
    cardClass: 'bg-[#FCFBF7] border-[#D4AF5A]/50',
    eyebrowClass: 'text-[#6B655D]',
    titleClass: 'text-[#556B3F]',
    bodyClass: 'text-[#4A463F]',
    footerClass: 'border-[#D9D2C5]/80 text-[#556B3F]',
  },
  {
    id: 'trust',
    eyebrow: 'TRUST & CONFIDENTIALITY',
    title: 'A Space to Be Yourself.',
    body: 'Feel heard, respected and supported without judgement.',
    footer: 'Compassion · Respect · Trust',
    cardClass: 'bg-[#4B5B37] border-[#6A7B52]/60',
    eyebrowClass: 'text-[#E6D9B5]',
    titleClass: 'text-white',
    bodyClass: 'text-white/90',
    footerClass: 'border-white/20 text-[#EAECE0]',
  },
  {
    id: 'evidence',
    eyebrow: 'EVIDENCE-BASED THERAPY',
    title: 'Guided by Science.',
    body: 'Established therapeutic approaches adapted to your personal circumstances.',
    footer: 'Mindfulness · CBT · Solution-Focused',
    cardClass: 'bg-[#EDE4F6] border-[#C8B6DA]/70',
    eyebrowClass: 'text-[#6D5486]',
    titleClass: 'text-[#6A3B6E]',
    bodyClass: 'text-[#3B2B4E]',
    footerClass: 'border-[#C8B6DA]/60 text-[#6D5486]',
  },
  {
    id: 'flexible',
    eyebrow: 'FLEXIBLE THERAPY OPTIONS',
    title: 'Support Within Reach.',
    body: 'Access professional psychological support in a setting that suits your needs.',
    footer: 'In-Person · Online Therapy',
    cardClass: 'bg-[#FCFBF7] border-[#D4AF5A]/50',
    eyebrowClass: 'text-[#6B655D]',
    titleClass: 'text-[#556B3F]',
    bodyClass: 'text-[#4A463F]',
    footerClass: 'border-[#D9D2C5]/80 text-[#556B3F]',
  },
  {
    id: 'wellbeing',
    eyebrow: 'EMOTIONAL WELL-BEING',
    title: 'Find Your Inner Balance.',
    body: "Develop emotional awareness, practical coping skills and healthier responses to life's challenges.",
    footer: 'Clarity · Balance · Resilience',
    cardClass: 'bg-[#DCE5D5] border-[#A8B997]/75',
    eyebrowClass: 'text-[#425430]',
    titleClass: 'text-[#425430]',
    bodyClass: 'text-[#2D3822]',
    footerClass: 'border-[#556B3F]/20 text-[#425430]',
  },
  {
    id: 'relationships',
    eyebrow: 'MEANINGFUL RELATIONSHIPS',
    title: 'Nurture Your Connections.',
    body: 'Explore healthier communication, mutual understanding and stronger relationships.',
    footer: 'Connection · Understanding · Growth',
    cardClass: 'bg-[#6D5486] border-[#C8B6DA]/45',
    eyebrowClass: 'text-[#EFEAF6]',
    titleClass: 'text-white',
    bodyClass: 'text-white/90',
    footerClass: 'border-white/20 text-[#EFEAF6]',
  },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({
  faqItems,
  onSelectService,
  onNavigateContact,
  onNavigateApproach,
}) => {
  const [centerIdx, setCenterIdx] = useState(1);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  useViewportVideo(heroVideoRef);
  const [isDesktopStage, setIsDesktopStage] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktopStage(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const handlePlanClick = (serviceName: string) => {
    onSelectService(serviceName);
    onNavigateContact();
  };

  const handlePrevPlan = () => {
    setCenterIdx((prev) => (prev + CARE_PLANS.length - 1) % CARE_PLANS.length);
  };

  const handleNextPlan = () => {
    setCenterIdx((prev) => (prev + 1) % CARE_PLANS.length);
  };

  return (
    <div className="pt-[84px] sm:pt-[92px] pb-0">
      {/* =====================================================================
          1. FULL-WIDTH ROUNDED HERO BANNER + 5-CARD BENTO STRIP
      ===================================================================== */}
      <section
        id="services-hero"
        className="relative z-10 px-3 sm:px-4"
      >
        <div className="w-full">
          <div className="relative rounded-[28px] overflow-hidden min-h-[540px] flex flex-col justify-between bg-gradient-to-br from-[#2B3720] via-[#344227] to-[#3B2B4E] shadow-[0_24px_60px_rgba(106,59,110,0.2)] border border-[#D4AF5A]/55">
            {/* Hero Background Video (swap src={lavenderVideo} or replace with <img /> here) */}
            <video
              ref={heroVideoRef}
              src={lavenderVideo}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#2B1F38]/55 via-[#432B52]/25 to-[#2B1F38]/30" />

            {/* Top Hero Headline & CTA */}
            <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-2xl text-white">
              <div
                data-reveal="diag-tl"
                data-reveal-delay="0"
                className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#EAECE0] mb-4"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#E6C57A]" />
                <span>SERVICES &amp; CARE PATHWAYS</span>
              </div>
              <h1
                data-reveal="left"
                data-reveal-delay="85"
                className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.06] tracking-tight mb-4"
              >
                Evidence-based psychotherapy for{' '}
                <span className="italic text-[#F2DBA0]">lasting resilience</span>
              </h1>
              <div data-reveal="diag-bl" data-reveal-delay="165">
                <GoldLeafDivider align="left" light className="mb-4" />
                <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-lg mb-7">
                  Individual, partner, and whole-household counseling backed by
                  practice across Malaysia since 2009—combining structured tools
                  with unhurried human warmth.
                </p>
              </div>

              <div data-reveal="pop" data-reveal-delay="245" className="inline-block">
                <ExpandingPillButton
                  label="GET STARTED"
                  variant="sage-olive"
                  size="md"
                  onClick={onNavigateContact}
                />
              </div>
            </div>

            {/* Bottom Running 6-Card Fully-Words Bento Marquee */}
            <div data-reveal="diag-br" data-reveal-delay="260" className="relative z-10 pb-6 sm:pb-8 overflow-hidden">
              <div className="services-marquee-wrap w-full overflow-hidden py-1">
                <div className="services-marquee-track services-marquee-fast flex items-stretch gap-3.5 pr-3.5">
                  {[0, 1].map((dupIdx) => (
                    <React.Fragment key={dupIdx}>
                      {HERO_WORD_CARDS.map((card) => (
                        <div
                          key={`${dupIdx}-${card.id}`}
                          className={`w-[262px] sm:w-[276px] h-[220px] shrink-0 rounded-2xl p-5 flex flex-col justify-between shadow-lg border ${card.cardClass}`}
                        >
                          <div>
                            <div
                              className={`text-[10px] font-bold uppercase tracking-[0.14em] mb-2 ${card.eyebrowClass}`}
                            >
                              {card.eyebrow}
                            </div>
                            <h3
                              className={`font-editorial text-[21px] sm:text-[22px] font-semibold leading-[1.15] tracking-tight mb-2.5 ${card.titleClass}`}
                            >
                              {card.title}
                            </h3>
                            <p className={`text-xs leading-[1.55] ${card.bodyClass}`}>
                              {card.body}
                            </p>
                          </div>

                          <div
                            className={`pt-2.5 mt-3 border-t text-[10.5px] font-semibold leading-snug ${card.footerClass}`}
                          >
                            {card.footer}
                          </div>
                        </div>
                      ))}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveRibbonDivider className="my-2" />

      {/* =====================================================================
          2. CARE PLANS SECTION (Moved from Care Plans Page)
      ===================================================================== */}
      <section
        id="services-plans"
        className="relative z-10 px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20"
      >
        <div className="max-w-[1180px] mx-auto">
          <div data-reveal="pop" className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <EditorialEyebrow label="Care Plans" tone="olive" className="mb-4" />

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[52px] font-semibold text-[#2D2C28] tracking-tight leading-[1.08] mb-4">
              Personalized Plans Built for{' '}
              <span className="italic text-[#6A3B6E]">Every Stage of Healing</span>
            </h2>

            <GoldLeafDivider variant="star" className="mb-5" />

            <p className="text-sm sm:text-base text-[#595959] leading-relaxed max-w-xl mx-auto">
              Compare three dedicated pathways below—each adapted flexibly around
              your weekly calendar, relational goals, and pace of comfort.
            </p>
          </div>

          {/* 3-Card Layered Stage: Middle Elevated Front + Left/Right Recessed Behind */}
          <div data-reveal="flip" className="relative max-w-[1120px] mx-auto">
            {/* Left & Right Stage Arrow Controls */}
            <button
              type="button"
              onClick={handlePrevPlan}
              aria-label="Previous Care Plan"
              className="hidden md:flex items-center justify-center w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-[#FCFBF7]/95 hover:bg-[#556B3F] text-[#556B3F] hover:text-white border border-[#D4AF5A]/75 shadow-[0_12px_30px_rgba(85,107,63,0.16)] transition-all duration-300 cursor-pointer absolute left-0 lg:-left-3 top-1/2 -translate-y-1/2 z-40 group"
            >
              <ArrowLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={handleNextPlan}
              aria-label="Next Care Plan"
              className="hidden md:flex items-center justify-center w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-[#FCFBF7]/95 hover:bg-[#556B3F] text-[#556B3F] hover:text-white border border-[#D4AF5A]/75 shadow-[0_12px_30px_rgba(85,107,63,0.16)] transition-all duration-300 cursor-pointer absolute right-0 lg:-right-3 top-1/2 -translate-y-1/2 z-40 group"
            >
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>

            <div className="relative flex items-center justify-center min-h-[420px] lg:min-h-[685px] px-1 sm:px-4 md:px-14 py-2 overflow-visible">
              {CARE_PLANS.map((plan, idx) => {
                const rel = (idx - centerIdx + CARE_PLANS.length) % CARE_PLANS.length;
                const slot = rel === 0 ? 'center' : rel === 1 ? 'right' : 'left';
                const isCenter = slot === 'center';
                const isExpanded = isCenter;

                const themeMap = {
                  sage: {
                    cardBg: 'bg-[#FCFBF6] border-[#D4AF5A]/55',
                    headerBg: 'bg-[#A8B997] text-[#1B2216] border-b border-[#D4AF5A]/35',
                    eyebrow: 'text-[#1B2216]/80',
                    metricColor: 'text-[#425430]',
                    unitColor: 'text-[#6A655C]',
                    descColor: 'text-[#5F5A52]',
                    dividerColor: 'border-[#D9D2C5]/75',
                    checkBg: 'bg-[#A8B997]/45 text-[#425430]',
                    featText: 'text-[#2D2C28]',
                    btnBg: 'bg-[#556B3F] hover:bg-[#425430] text-[#F9F6EB]',
                    watermark: 'text-[#556B3F]',
                    branchTone: 'olive' as const,
                  },
                  olive: {
                    cardBg: 'bg-[#FCFBF6] border-[#D4AF5A]/70 ring-1 ring-[#E6C57A]/35',
                    headerBg: 'bg-[#556B3F] text-[#F9F6EB] border-b border-[#E6C57A]/45',
                    eyebrow: 'text-[#EAECE0]',
                    metricColor: 'text-[#556B3F]',
                    unitColor: 'text-[#7A756B]',
                    descColor: 'text-[#5F5A52]',
                    dividerColor: 'border-[#D9D2C5]/75',
                    checkBg: 'bg-[#556B3F] text-white',
                    featText: 'text-[#2D2C28]',
                    btnBg: 'bg-[#556B3F] hover:bg-[#425430] text-[#F9F6EB] shadow-md',
                    watermark: 'text-[#556B3F]',
                    branchTone: 'olive' as const,
                  },
                  lavender: {
                    cardBg: 'bg-[#FCFAFD] border-[#D4AF5A]/60',
                    headerBg: 'bg-[#C8B6DA] text-[#2E1F3D] border-b border-[#E6C57A]/40',
                    eyebrow: 'text-[#2E1F3D]/80',
                    metricColor: 'text-[#6D5486]',
                    unitColor: 'text-[#6D5486]',
                    descColor: 'text-[#4B4058]',
                    dividerColor: 'border-[#DDD4E8]',
                    checkBg: 'bg-[#6D5486] text-white',
                    featText: 'text-[#2B1F38]',
                    btnBg: 'bg-[#6D5486] hover:bg-[#58426E] text-white shadow-md',
                    watermark: 'text-[#6D5486]',
                    branchTone: 'lavender' as const,
                  },
                }[plan.theme];

                const IconComp =
                  plan.icon === 'star'
                    ? Star
                    : plan.icon === 'heart'
                    ? HeartHandshake
                    : User;

                const targetAnimate = isDesktopStage
                  ? {
                      x: isCenter ? 0 : slot === 'left' ? -308 : 308,
                      y: isCenter ? -6 : 6,
                      scale: isCenter ? 1.03 : 0.88,
                      opacity: isCenter ? 1 : 0.78,
                    }
                  : {
                      x: isCenter ? 0 : slot === 'left' ? -40 : 40,
                      y: 0,
                      scale: isCenter ? 1 : 0.94,
                      opacity: isCenter ? 1 : 0,
                    };

                return (
                  <div
                    key={plan.id}
                    style={{ zIndex: isCenter ? 30 : 10 }}
                    className={
                      isDesktopStage
                        ? 'absolute left-1/2 top-1/2 -translate-y-1/2 -ml-[188px] w-[376px] pointer-events-none'
                        : isCenter
                        ? 'relative w-full max-w-[380px]'
                        : 'hidden'
                    }
                  >
                  <motion.div
                    initial={false}
                    animate={targetAnimate}
                    transition={{
                      type: 'spring',
                      stiffness: 320,
                      damping: 32,
                      mass: 0.7,
                    }}
                    style={{
                      willChange: 'transform, opacity',
                    }}
                    onClick={() => {
                      if (!isCenter) setCenterIdx(idx);
                    }}
                    className={`pointer-events-auto relative w-full overflow-hidden rounded-[26px] border flex flex-col justify-between ${themeMap.cardBg} ${
                      isCenter
                        ? 'blur-none shadow-[0_24px_56px_rgba(85,107,63,0.18)]'
                        : 'blur-[2.5px] hover:blur-[1.5px] shadow-[0_14px_32px_rgba(45,44,40,0.09)] cursor-pointer'
                    }`}
                  >
                    {/* Header Swatch Band */}
                    <div className={`${themeMap.headerBg} px-7 py-5 relative`}>
                      <div
                        className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] mb-1 ${themeMap.eyebrow}`}
                      >
                        <IconComp
                          className={`w-3.5 h-3.5 ${plan.icon === 'star' ? 'fill-current' : ''}`}
                        />
                        <span>{plan.badge}</span>
                      </div>
                      <div className="font-editorial italic text-xl font-medium">
                        {plan.subtitle}
                      </div>
                    </div>

                    {/* Main Body (Middle Card Shows Full Checklist Open; Side Cards Stay Compact Behind) */}
                    <div className="relative p-7 sm:p-8 flex-1 flex flex-col justify-between">
                      {/* Soft Circular Emblem Watermark Behind Metric */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute right-5 top-4 w-28 h-28 rounded-full border-2 border-current opacity-[0.07] flex items-center justify-center ${themeMap.watermark}`}
                      >
                        <IconComp className="w-12 h-12" />
                      </div>

                      <div className="relative z-10">
                        <h3
                          className={`font-editorial text-[26px] sm:text-[30px] font-semibold tracking-tight leading-[1.15] mb-3 ${themeMap.metricColor}`}
                        >
                          {plan.headline}
                        </h3>

                        <p className={`text-sm leading-relaxed ${themeMap.descColor}`}>
                          {plan.description}
                        </p>

                        {/* Scale-immune CSS Grid Accordion Reveal (never clips on rapid arrow clicks) */}
                        <div
                          className={`grid transition-[grid-template-rows,opacity,margin-top] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isExpanded
                              ? 'grid-rows-[1fr] opacity-100 mt-5'
                              : 'grid-rows-[0fr] opacity-0 mt-0'
                          }`}
                        >
                          <div className="min-h-0 overflow-hidden">
                            <ul
                              className={`space-y-3 pt-4 border-t ${themeMap.dividerColor}`}
                            >
                              {plan.features.map((feat) => (
                                <li
                                  key={feat}
                                  className={`flex items-center gap-3 text-[13.5px] font-medium ${themeMap.featText}`}
                                >
                                  <span
                                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${themeMap.checkBg}`}
                                  >
                                    <Check className="w-3 h-3 stroke-[3]" />
                                  </span>
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 pt-6">
                        <ExpandingPillButton
                          label={plan.ctaLabel}
                          variant={
                            plan.theme === 'lavender'
                              ? 'lavender'
                              : plan.theme === 'olive'
                                ? 'olive-deep'
                                : 'sage-olive'
                          }
                          size="md"
                          fullWidth
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePlanClick(plan.serviceValue);
                          }}
                        />
                      </div>
                    </div>

                    <OliveBranchSvg
                      tone={themeMap.branchTone}
                      flipX={slot === 'right'}
                      className={`pointer-events-none absolute -bottom-3 ${
                        slot === 'right' ? '-right-2' : '-left-2'
                      } w-28 opacity-35`}
                    />
                  </motion.div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Stage Navigation Bar (Mobile Arrows + Clean Indicator Dots) */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrevPlan}
                aria-label="Previous Care Plan"
                className="md:hidden w-10 h-10 rounded-full bg-[#FCFBF7] hover:bg-[#556B3F] text-[#556B3F] hover:text-white border border-[#D4AF5A]/70 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F9F6EB]/90 border border-[#D4AF5A]/55 shadow-sm">
                {CARE_PLANS.map((p, idx) => {
                  const active = idx === centerIdx;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setCenterIdx(idx);
                      }}
                      aria-label={`Focus ${p.badge}`}
                      className={`transition-all duration-300 rounded-full cursor-pointer ${
                        active
                          ? 'w-7 h-2.5 bg-[#556B3F]'
                          : 'w-2.5 h-2.5 bg-[#C8B6DA] hover:bg-[#6D5486]'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNextPlan}
                aria-label="Next Care Plan"
                className="md:hidden w-10 h-10 rounded-full bg-[#FCFBF7] hover:bg-[#556B3F] text-[#556B3F] hover:text-white border border-[#D4AF5A]/70 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. WHY US SPLIT SECTION (Olive & Vine Diagonal Architectural Split)
      ===================================================================== */}
      <section
        id="services-why"
        className="relative z-10 py-14 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="relative z-10 max-w-[1220px] mx-auto">
          <div className="relative rounded-[28px] overflow-hidden border border-[#D4AF5A]/60 shadow-[0_24px_60px_rgba(106,59,110,0.12)] bg-[#F7F3E9] lg:min-h-[470px] flex flex-col lg:block">
            {/* Right-Side Full-Height Session Photography */}
            <div className="order-2 lg:order-none relative h-[280px] sm:h-[360px] lg:h-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%] overflow-hidden">
              <img
                src={collaborativeSessionImg}
                alt="Warm Collaborative Therapy Sessions"
                className="w-full h-full object-cover object-[100%_18%] lg:scale-[1.14] lg:origin-right"
              />
              {/* Subtle warm left scrim under diagonal edge overlap */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#EFE8F6]/60 to-transparent"
              />
            </div>

            {/* Mobile Horizontal Gold Seam Divider */}
            <div
              aria-hidden="true"
              className="order-2 lg:hidden h-px w-full bg-gradient-to-r from-transparent via-[#C8A24A]/65 to-transparent"
            />

            {/* Left Diagonal Watercolor Cream-to-Lavender Backdrop (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0 z-10"
              style={{
                clipPath: 'polygon(0 0, 56% 0, 44% 100%, 0 100%)',
                background:
                  'radial-gradient(ellipse 75% 85% at 15% 20%, rgba(255, 255, 255, 0.78) 0%, transparent 70%), radial-gradient(ellipse 65% 75% at 80% 85%, rgba(200, 182, 218, 0.34) 0%, transparent 72%), linear-gradient(128deg, #FAF7EE 0%, #EFE8F6 58%, #E4D7F0 100%)',
              }}
            />

            {/* Delicate Honey-Gold Hairline Tracing the Diagonal Cut (Desktop) */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-20"
            >
              <line
                x1="56"
                y1="0"
                x2="44"
                y2="100"
                stroke="#C8A24A"
                strokeOpacity="0.7"
                strokeWidth="0.32"
              />
            </svg>

            {/* Left Narrative Copy (Safely Inside Diagonal Margin) */}
            <div
              data-reveal="diag-tl"
              className="order-1 lg:order-none relative z-30 lg:w-[45%] px-7 sm:px-10 lg:pl-14 lg:pr-8 py-10 sm:py-14 lg:py-16 flex flex-col justify-center lg:min-h-[470px] bg-gradient-to-br from-[#FAF7EE] via-[#EFE8F6]/90 to-[#E8DDF3]/85 lg:bg-none"
            >
              <EditorialEyebrow label="Why Choose Us" tone="olive" align="left" className="mb-4" />
              <ScrollScrubText
                text="Rooted in Compassion. Guided by Understanding."
                accentFromWord={3}
                accentToWord={5}
                baseColor="#556B3F"
                accentColor="#6D5486"
                className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] tracking-tight mb-5"
              />
              <p className="text-sm sm:text-base text-[#595959] leading-relaxed max-w-md mb-4">
                We believe meaningful change begins with trust and genuine human
                connection. Through personalised, evidence-based therapy, we
                support you in developing greater self-awareness, practical
                coping skills and emotional resilience.
              </p>
              <p className="font-editorial italic text-sm sm:text-base font-medium text-[#6D5486] mb-6">
                Your journey. Your pace. Your possibilities.
              </p>
              <div className="inline-block">
                <ExpandingPillButton
                  label="Discover Our Approach"
                  variant="olive-deep"
                  size="md"
                  onClick={onNavigateApproach}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FREQUENTLY ASKED QUESTIONS (Moved from Care Plans Page)
      ===================================================================== */}
      <FaqSection sectionId="services-faq" items={faqItems} />
    </div>
  );
};
