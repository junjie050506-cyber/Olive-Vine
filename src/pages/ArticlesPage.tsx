import React, { useRef } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { ArticleItem } from '../types/site';
import { ArticleEditorialView } from '../components/editorial/ArticleEditorialView';
import { ScrollScrubText, useScrollWordProgress } from '../components/editorial/ScrollScrubText';
import { EditorialEyebrow, GoldLeafDivider, LavenderSprigSvg, OliveBranchSvg, WatercolorCloud, WatercolorDove } from '../components/layout/BotanicalMotifs';
import { ExpandingPillButton } from '../components/layout/ExpandingPillButton';
import couplesImg from '../assets/images/therapy_couples_connection.jpg';
import familiesImg from '../assets/images/therapy_family_dialogue.jpg';
import individualsImg from '../assets/images/therapy_individual_trust.jpg';
import oliveBranchBannerImg from '../assets/images/olive_branch_banner.jpg';
import showcaseMindfulSessionImg from '../assets/images/articles_showcase_mindful_session.jpg';

interface ArticlesPageProps {
  articles: ArticleItem[];
  selectedArticle: ArticleItem | null;
  onSelectArticle: (article: ArticleItem | null) => void;
  selectedCategory: string;
  onNavigateContact: () => void;
}

export const ArticlesPage: React.FC<ArticlesPageProps> = ({
  articles,
  selectedArticle,
  onSelectArticle,
  selectedCategory,
  onNavigateContact,
}) => {
  const heroHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const heroProgress = useScrollWordProgress(heroHeadingRef, true, selectedArticle?.id ?? null);
  const totalHeroWords = 9;
  const wordStyle = (idx: number): React.CSSProperties => ({
    color:
      heroProgress >= (idx + 0.25) / totalHeroWords
        ? '#1B1B1B'
        : 'rgba(27, 27, 27, 0.26)',
  });

  const trendingArticles = articles.slice(0, 3);
  const filteredArticles = articles.filter(
    (a) => selectedCategory === 'ALL' || a.category === selectedCategory
  );

  if (selectedArticle) {
    return (
      <ArticleEditorialView
        article={selectedArticle}
        allArticles={articles}
        onSelectArticle={onSelectArticle}
        onNavigateContact={onNavigateContact}
      />
    );
  }

  return (
    <div className="pb-0">
      {/* =====================================================================
          0. TOP EDITORIAL SPLIT HEADER + 4-CARD BENTO SHOWCASE
      ===================================================================== */}
      <section
        id="news-showcase"
        className="relative z-10 bg-transparent pt-28 sm:pt-32 pb-12 sm:pb-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-[1160px] mx-auto">
          {/* Split Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-10 sm:mb-12">
            <div data-reveal="diag-tl" className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="text-xs sm:text-sm font-medium text-[#595959]">
                  Trusted by individuals &amp; families
                </span>
                <div className="flex items-center -space-x-2">
                  {[
                    { img: individualsImg, alt: 'Individual Care' },
                    { img: familiesImg, alt: 'Family Harmony' },
                    { img: couplesImg, alt: 'Couples Support' },
                  ].map((avatar) => (
                    <img
                      key={avatar.alt}
                      src={avatar.img}
                      alt={avatar.alt}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-[#F9F6EB]"
                    />
                  ))}
                </div>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#2D2C28] tracking-tight leading-[1.06]">
                Empowering well-being through{' '}
                <span className="italic text-[#6A3B6E]">mindfulness &amp; care</span>
              </h1>
              <GoldLeafDivider align="left" className="mt-4" />
            </div>

            <div data-reveal="diag-tr" className="lg:col-span-5 lg:pb-1">
              <p className="text-sm sm:text-[15px] text-[#595959] leading-relaxed max-w-md mb-5">
                Therapist notes written to bring calm habits, emotional
                awareness, and gentler conversations into everyday life.
              </p>

              <ExpandingPillButton
                label="GET STARTED"
                variant="olive-deep"
                size="md"
                onClick={onNavigateContact}
              />
            </div>
          </div>

          {/* 4-Card Asymmetric Bento Showcase */}
          <div
            data-reveal-stagger="radial"
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
          >
            {/* Left Tall Portrait Photo Card */}
            <div
              onClick={() =>
                trendingArticles[0] && onSelectArticle(trendingArticles[0])
              }
              className="lg:col-span-5 relative rounded-[24px] overflow-hidden min-h-[320px] sm:min-h-[380px] border border-[#D9D2C5] shadow-[0_16px_40px_rgba(85,107,63,0.08)] cursor-pointer group"
            >
              <img
                src={showcaseMindfulSessionImg}
                alt="Olive & Vine Clinical Sanctuary"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B2216]/30 via-transparent to-transparent" />
            </div>

            {/* Right Asymmetric Bento Column */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {/* Top Half: Layered Cards + Sage 100% Metric Card */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 flex-1">
                {/* Stacked Floating Summary Cards */}
                <div className="sm:col-span-7 relative rounded-[24px] bg-[#EAECE0]/75 border border-[#D9D2C5] px-4 py-6 min-h-[210px] flex items-center justify-center overflow-hidden">
                  {/* Back Dark Card */}
                  <div data-scroll-scrub="tilt-l" className="relative z-10 shrink-0 w-[144px] sm:w-[152px] rounded-2xl bg-[#2E1F3D] text-white p-4 -rotate-3 -mr-7 -translate-y-4 shadow-xl">
                    <div className="flex items-center justify-between text-[10px] text-white/70 mb-2">
                      <span>Practice Notes</span>
                      <span>↗</span>
                    </div>
                    <div
                      data-countup="15"
                      data-countup-suffix="+"
                      className="text-2xl font-extrabold leading-none"
                    >
                      15+
                    </div>
                    <div className="text-[10px] text-[#C8B6DA] mt-1">
                      Years Experience
                    </div>
                  </div>

                  {/* Front White Card */}
                  <div data-scroll-scrub="tilt-r" className="relative z-20 shrink-0 w-[176px] sm:w-[188px] rounded-2xl bg-white border border-[#E4DFD4] p-4 rotate-1 translate-y-4 shadow-[0_18px_40px_rgba(27,34,22,0.14)]">
                    <div className="text-[10px] text-[#7A756B] font-semibold">
                      Featured Journal
                    </div>
                    <div className="text-sm font-extrabold text-[#1B1B1B] mt-0.5 mb-2.5">
                      <span data-countup={String(articles.length)}>
                        {articles.length}
                      </span>{' '}
                      Articles{' '}
                      <span className="text-[#6D5486] font-semibold">
                        / Live
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#EFEAF6] overflow-hidden mb-2.5">
                      <div
                        data-scroll-meter
                        className="scroll-meter-bar h-full w-4/5 rounded-full bg-gradient-to-r from-[#556B3F] via-[#8E72AB] to-[#C8B6DA]"
                      />
                    </div>
                    <div className="space-y-1.5 text-[10px] text-[#474747]">
                      <div className="flex items-center justify-between border-t border-[#F2EFE4] pt-1">
                        <span className="font-semibold">Mindfulness</span>
                        <span
                          data-countup="3"
                          data-countup-suffix=" min"
                          className="text-[#425430] font-bold"
                        >
                          3 min
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-t border-[#F2EFE4] pt-1">
                        <span className="font-semibold">CBT Clarity</span>
                        <span
                          data-countup="5"
                          data-countup-suffix=" min"
                          className="text-[#425430] font-bold"
                        >
                          5 min
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sage 100% Highlight Card */}
                <div className="sm:col-span-5 rounded-[24px] bg-[#A8B997] p-6 flex flex-col justify-between min-h-[195px] text-[#1B2216]">
                  <div className="text-xs sm:text-sm font-medium text-[#1B2216]/85">
                    Commitment to care
                  </div>
                  <div
                    data-countup="100"
                    data-countup-suffix="%"
                    className="text-4xl sm:text-[44px] font-extrabold tracking-tight leading-none my-2"
                  >
                    100%
                  </div>
                  <p className="text-xs text-[#1B2216]/85 leading-relaxed">
                    Thoughtful essays shaped by real Malaysian practice and
                    practical daily reflection.
                  </p>
                </div>
              </div>

              {/* Bottom Wide Scenic Tag Cloud Card */}
              <div className="relative rounded-[24px] overflow-hidden min-h-[168px] border border-[#D9D2C5] flex items-center justify-center p-5">
                <img
                  src={oliveBranchBannerImg}
                  alt="Therapeutic Pathways Overview"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#F9F6EB]/72" />

                <div className="relative z-10 flex flex-col items-center gap-2 max-w-md">
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {['Emotional Hygiene', 'Grief & Change', 'Daily Anchors'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-3.5 py-1 rounded-full bg-white/92 text-[#1B1B1B] text-[11px] font-semibold shadow-xs border border-white/80"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {[
                      'Couple Repair',
                      'Workplace Burnout',
                      'Healthy Boundaries',
                      'Rest & Sleep',
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1 rounded-full bg-white/92 text-[#1B1B1B] text-[11px] font-semibold shadow-xs border border-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {['Inner Dialogue', 'Family Roles', 'Calm Habits'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-3.5 py-1 rounded-full bg-white/92 text-[#1B1B1B] text-[11px] font-semibold shadow-xs border border-white/80"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          1. CENTERED HERO BANNER WITH CATEGORY CHIPS
      ===================================================================== */}
      <section
        id="news-hero"
        className="relative z-10 overflow-hidden border-b border-[#E4DFD4]/80 min-h-[88vh] lg:min-h-screen flex items-center justify-center pt-32 sm:pt-36 pb-24 sm:pb-32 px-4 sm:px-6 lg:px-8"
      >
        {/* Organic multi-peak wave clipPath preserving existing parchment colors */}
        <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
          <defs>
            <clipPath id="news-hero-wave-clip" clipPathUnits="objectBoundingBox">
              <path d="M 0 0.042 C 0.032 0.055, 0.055 0.140, 0.092 0.140 C 0.142 0.140, 0.190 0.016, 0.242 0.016 C 0.292 0.016, 0.328 0.110, 0.376 0.110 C 0.435 0.110, 0.485 0.056, 0.565 0.056 C 0.650 0.056, 0.720 0.112, 0.788 0.112 C 0.855 0.112, 0.895 0.020, 0.948 0.020 C 0.974 0.020, 0.990 0.030, 1 0.038 L 1 1 L 0 1 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Wave-clipped parchment background + existing ambient light washes */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F2EFE4] via-[#F7F4E9] to-[#F9F6EB]"
          style={{ clipPath: 'url(#news-hero-wave-clip)' }}
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 opacity-75 hero-scroll-depth"
            style={{
              background:
                'radial-gradient(ellipse 65% 55% at 50% 35%, rgba(255,255,255,0.9), transparent 72%), linear-gradient(125deg, rgba(200,182,218,0.22) 0%, transparent 45%, rgba(168,185,151,0.14) 100%)',
            }}
          />
          <WatercolorCloud
            variant="lavender"
            className="w-[460px] h-[280px] left-1/2 -translate-x-1/2 top-4"
          />
        </div>

        {/* Crisp hairline trace along the curved top wave edge */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full z-[2]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 0 37.8 C 46.08 49.5, 79.2 126, 132.48 126 C 204.48 126, 273.6 14.4, 348.48 14.4 C 420.48 14.4, 472.32 99, 541.44 99 C 626.4 99, 698.4 50.4, 813.6 50.4 C 936 50.4, 1036.8 100.8, 1134.72 100.8 C 1231.2 100.8, 1288.8 18, 1365.12 18 C 1402.56 18, 1425.6 27, 1440 34.2"
            stroke="#E4DFD4"
            strokeOpacity="0.85"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="relative z-10 w-full max-w-[1040px] mx-auto text-center">
          <OliveBranchSvg
            tone="gold"
            className="pointer-events-none hidden md:block absolute -left-8 -top-10 w-52 lg:w-64 opacity-85 animate-olive-sway drop-shadow-[0_10px_22px_rgba(85,107,63,0.12)]"
          />
          <div className="pointer-events-none hidden md:block absolute -right-4 -top-12 w-36 lg:w-44 opacity-90 animate-dove-glide drop-shadow-[0_12px_24px_rgba(85,107,63,0.12)]">
            <WatercolorDove flipX />
          </div>
          <OliveBranchSvg
            tone="olive"
            flipX
            className="pointer-events-none hidden md:block absolute -right-16 xl:-right-24 -bottom-20 w-48 lg:w-56 opacity-85 animate-droplet-sway drop-shadow-[0_10px_22px_rgba(85,107,63,0.12)]"
          />
          <LavenderSprigSvg
            flipX
            className="pointer-events-none hidden md:block absolute -left-14 xl:-left-20 -bottom-20 w-48 lg:w-56 opacity-80 animate-olive-sway drop-shadow-[0_10px_22px_rgba(106,59,110,0.10)]"
          />
          <div className="relative z-10">
            <div data-reveal="down" data-reveal-delay="0">
              <EditorialEyebrow
                label="Journal & Perspectives"
                tone="lavender"
                className="mb-6"
              />
            </div>

            <div data-reveal="pop" data-reveal-delay="85">
              <h2
                ref={heroHeadingRef}
                className="font-editorial text-4xl sm:text-5xl lg:text-[64px] font-semibold leading-[1.12] tracking-tight mb-6"
              >
              {['Insights', 'for', 'building', 'a'].map((word, idx) => (
                <span
                  key={word}
                  className="inline-block transition-colors duration-200 mr-[0.25em] last:mr-0"
                  style={wordStyle(idx)}
                >
                  {word}
                </span>
              ))}
              <br />
              <span
                className="inline-block transition-colors duration-200 mr-[0.25em]"
                style={wordStyle(4)}
              >
                compassionate
              </span>
              <span
                className="inline-flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#C8B6DA] text-[#1B1B1B] align-middle mx-1 shadow-xs transition-opacity duration-200"
                style={{ opacity: heroProgress >= 4.5 / totalHeroWords ? 1 : 0.45 }}
                aria-hidden="true"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3a9 9 0 1 0 9 9h-9V3Z" fill="#FFFFFF" />
                  <path d="M15 3.6A9 9 0 0 1 20.4 9H15V3.6Z" fill="#556B3F" />
                </svg>
              </span>{' '}
              <span
                className="inline-block transition-colors duration-200"
                style={wordStyle(5)}
              >
                future
              </span>
              <span className="block mt-1.5">
                <span
                  className="inline-block transition-colors duration-200 mr-[0.25em]"
                  style={wordStyle(6)}
                >
                  and
                </span>
                <span
                  className="inline-flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#A8B997] text-[#1B2216] align-middle mx-1 shadow-xs transition-opacity duration-200"
                  style={{ opacity: heroProgress >= 6.5 / totalHeroWords ? 1 : 0.45 }}
                  aria-hidden="true"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 21h6v-1.5H9V21Zm3-19a6.5 6.5 0 0 0-3.8 11.76c.56.42.9 1.08.9 1.78V17h5.8v-1.46c0-.7.34-1.36.9-1.78A6.5 6.5 0 0 0 12 2Z" />
                  </svg>
                </span>{' '}
                <span
                  className="inline-block transition-colors duration-200 mr-[0.25em]"
                  style={wordStyle(7)}
                >
                  more
                </span>
                <span
                  className="inline-block transition-colors duration-200"
                  style={wordStyle(8)}
                >
                  balanced
                </span>
              </span>
            </h2>
            </div>

            <p
              data-reveal="diag-bl"
              data-reveal-delay="180"
              className="text-base sm:text-lg text-[#595959] max-w-2xl mx-auto leading-relaxed"
            >
              Practical perspectives on nervous-system rest, conflict repair, and
              preventive emotional care for calmer everyday living.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. OUR TRENDING ARTICLES [3] — EDITORIAL LIST + RIGHT THUMBNAILS
      ===================================================================== */}
      <section
        id="news-trending"
        className="relative z-10 bg-[#F9F6EB]/82 px-4 sm:px-6 lg:px-8 py-16 sm:py-22 border-t border-[#D4AF5A]/30"
      >
        <div className="max-w-[1140px] mx-auto">
          <div data-reveal="diag-tl" className="mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFEAF6] text-[#6D5486] text-[11px] font-bold uppercase tracking-[0.14em] mb-3">
              <BookOpen className="w-3 h-3" />
              <span>Articles</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#2D2C28] tracking-tight">
              Our Trending Articles
            </h2>
          </div>

          <div className="divide-y divide-[#E4DFD4]">
            {trendingArticles.map((art, idx) => (
              <article
                key={art.id}
                data-reveal={idx % 2 === 0 ? 'diag-bl' : 'diag-br'}
                onClick={() => onSelectArticle(art)}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-12 items-center py-8 first:pt-0 last:pb-0 group cursor-pointer"
              >
                {/* Left Column: Tag, Title & Excerpt */}
                <div className="md:col-span-6">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#556B3F] mb-2.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#425430]" />
                    <span>{art.category}</span>
                    <span className="text-[#A8A297]">•</span>
                    <span className="text-[#7A756B] font-semibold">
                      {art.date}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-[22px] font-extrabold text-[#1B1B1B] group-hover:text-[#425430] leading-snug mb-3 transition-colors">
                    {art.title}
                  </h3>

                  <p className="text-sm text-[#595959] leading-relaxed line-clamp-3 max-w-lg">
                    {art.excerpt}
                  </p>
                </div>

                {/* Right Column: Clean Wide Rounded Image */}
                <div className="md:col-span-6">
                  <div className="rounded-[18px] overflow-hidden h-[210px] sm:h-[235px] w-full border border-[#D9D2C5] bg-[#EAECE0] shadow-[0_12px_32px_rgba(85,107,63,0.08)]">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CENTERED HEADLINE + CLEAN 3-COLUMN ARTICLES GRID
      ===================================================================== */}
      <section
        id="news-insights"
        className="relative z-10 bg-[#F9F6EB]/45 border-t border-[#D4AF5A]/35 px-4 sm:px-6 lg:px-8 py-16 sm:py-22"
      >
        <div className="max-w-[1140px] mx-auto">
          <div
            data-reveal="pop"
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
          >
            <ScrollScrubText
              text="Guiding Individuals Toward Lasting Well-Being"
              accentFromWord={3}
              accentToWord={4}
              className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold leading-[1.14] tracking-tight"
            />
            <GoldLeafDivider variant="filigree" className="mt-4" />
          </div>

          <div data-reveal-stagger="radial" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredArticles.map((art) => (
              <article
                key={art.id}
                onClick={() => onSelectArticle(art)}
                className="group cursor-pointer bg-[#FCF9F1] watercolor-wash-lavender rounded-[20px] p-3.5 pb-5 border border-[#D4AF5A]/55 hover:border-[#6A3B6E] shadow-[0_10px_28px_rgba(106,59,110,0.08)] hover:shadow-[0_18px_40px_rgba(106,59,110,0.16)] transition-all duration-300 flex flex-col"
              >
                <div className="rounded-[14px] overflow-hidden h-[195px] sm:h-[210px] mb-4 bg-[#EAECE0] border border-[#E4DFD4]/70">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                </div>

                <div className="px-1.5 flex-1 flex flex-col">
                  <h3 className="text-base sm:text-[17px] font-extrabold text-[#1B1B1B] leading-snug mb-2 group-hover:text-[#425430] transition-colors line-clamp-2">
                    {art.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#595959] leading-relaxed line-clamp-3 mb-4">
                    {art.excerpt}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#425430] group-hover:text-[#1B1B1B] transition-colors">
                    <span>Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
