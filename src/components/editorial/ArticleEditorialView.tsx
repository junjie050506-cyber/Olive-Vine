import React, { useEffect, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import type { ArticleItem } from '../../types/site';
import { ExpandingPillButton } from '../layout/ExpandingPillButton';
import { getArticleEditorialSpread } from '../../data/articleEditorialData';
import {
  EditorialEyebrow,
  GoldLeafDivider,
  WatercolorCloud,
} from '../layout/BotanicalMotifs';

interface ArticleEditorialViewProps {
  article: ArticleItem;
  allArticles: ArticleItem[];
  onSelectArticle: (article: ArticleItem | null) => void;
  onNavigateContact: () => void;
}

export const ArticleEditorialView: React.FC<ArticleEditorialViewProps> = ({
  article,
  allArticles,
  onSelectArticle,
  onNavigateContact,
}) => {
  const spread = getArticleEditorialSpread(article);
  const [spotlightExpanded, setSpotlightExpanded] = useState(false);
  const [deepDiveExpanded, setDeepDiveExpanded] = useState(false);

  useEffect(() => {
    setSpotlightExpanded(false);
    setDeepDiveExpanded(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [article.id]);

  const currentIdx = allArticles.findIndex((a) => a.id === article.id);
  const nextArticle =
    allArticles.length > 1
      ? allArticles[(currentIdx + 1) % allArticles.length]
      : null;

  return (
    <div className="pt-[88px] sm:pt-[96px] pb-3 sm:pb-4 space-y-6 sm:space-y-7">
      <article id="news-reader" className="w-full space-y-6 sm:space-y-7">
        {/* =================================================================
            1. TOP NAVIGATION BAR + HERO SPREAD CARD
        ================================================================= */}
        <section className="relative z-10 px-3 sm:px-4">
          <div className="max-w-[1260px] mx-auto relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#FCFBF7] watercolor-wash-cream border border-[#D4AF5A]/60 shadow-[0_24px_60px_rgba(106,59,110,0.09)]">
            <WatercolorCloud
              variant="lavender"
              className="w-72 h-56 -top-12 -right-12 opacity-35"
            />

            {/* Header Utility Row */}
            <header data-reveal="down" data-reveal-delay="0" className="relative z-10 px-6 sm:px-11 lg:px-12 py-4 border-b border-[#D4AF5A]/30 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#556B3F] hover:text-[#2D2C28] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Articles</span>
              </button>

              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2D2C28]">
                  {spread.publicationLabel}
                </span>
                <span className="hidden sm:inline text-[#D4AF5A]">·</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EFEAF6] text-[#6D5486] text-[10.5px] font-bold uppercase tracking-[0.14em]">
                  {article.category}
                </span>
                <span className="hidden sm:inline text-xs text-[#6B675E] tracking-wider uppercase">
                  {article.date} · {article.readTime}
                </span>
              </div>
            </header>

            {/* Hero Content Split */}
            <div className="relative z-10 p-6 sm:p-11 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <h1
                  data-reveal="diag-tl"
                  data-reveal-delay="85"
                  className="font-editorial text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.08] tracking-tight text-[#2D2C28]"
                >
                  {article.title}
                </h1>

                <div data-reveal="diag-bl" data-reveal-delay="165" className="space-y-6">
                  <GoldLeafDivider align="left" variant="dots" />

                  <p className="text-sm sm:text-base leading-[1.7] text-[#4A463F] max-w-xl">
                    {spread.heroIntro}
                  </p>
                </div>
              </div>

              <div data-reveal="diag-tr" data-reveal-delay="210" className="lg:col-span-6">
                <div className="relative h-[280px] sm:h-[340px] lg:h-[380px] w-full overflow-hidden rounded-[22px] border border-[#D4AF5A]/55 shadow-md bg-[#EFEBE2]">
                  <img
                    src={spread.heroImage}
                    alt={article.title}
                    className="w-full h-full object-cover object-[50%_25%] hero-scroll-backdrop"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            2. CORE CLINICAL PERSPECTIVE + 01..04 ALIGNED FEATURE CARDS
        ================================================================= */}
        <section className="relative z-10 px-3 sm:px-4">
          <div className="max-w-[1260px] mx-auto relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#FAF7F2] watercolor-wash-lavender border border-[#D4AF5A]/55 p-6 sm:p-11 lg:p-12 shadow-[0_20px_50px_rgba(85,107,63,0.08)]">
            <div data-reveal="left" className="max-w-3xl mb-8">
              <EditorialEyebrow
                label="Clinical Perspective"
                tone="olive"
                align="left"
                className="mb-2"
              />
              <h2 className="font-editorial text-3xl sm:text-[38px] font-semibold text-[#2D2C28] leading-[1.12] tracking-tight mb-4">
                {spread.spotlight.heading}
              </h2>
              <p className="text-sm sm:text-[15.5px] leading-[1.72] text-[#4A463F] mb-4">
                {spread.spotlight.body}
              </p>

              {spotlightExpanded && (
                <p className="text-sm sm:text-[15px] leading-[1.72] text-[#2D2C28] mb-4 pl-4 py-1 border-l-2 border-[#6D5486] bg-[#FCFBF7]/75 rounded-r-xl pr-4">
                  {spread.spotlight.expandedDetail}
                </p>
              )}

              <button
                type="button"
                onClick={() => setSpotlightExpanded((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#556B3F] hover:text-[#6A3B6E] transition-colors cursor-pointer"
              >
                <span>{spotlightExpanded ? 'Read less' : 'Read clinical note'}</span>
                {spotlightExpanded ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div data-reveal-stagger="radial" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
              {spread.spotlight.steps.map((step, idx) => (
                <div
                  key={step.number}
                  className="rounded-[20px] bg-[#FCFBF7] border border-[#D4AF5A]/50 overflow-hidden flex flex-col shadow-[0_8px_24px_rgba(45,44,40,0.04)]"
                >
                  <div className="h-[175px] w-full overflow-hidden bg-[#EFEBE2] shrink-0">
                    <img
                      src={step.image}
                      alt={step.caption}
                      className="w-full h-full object-cover object-[50%_22%]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col gap-2">
                    <span
                      className={`inline-flex self-start px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-[0.14em] ${
                        idx % 2 === 0
                          ? 'bg-[#E8ECDF] text-[#425430]'
                          : 'bg-[#EFEAF6] text-[#6D5486]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <p className="text-xs sm:text-[13.5px] leading-[1.6] text-[#4A463F]">
                      {step.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            3. PANORAMA BANNER + 3 KEY TAKEAWAYS
        ================================================================= */}
        <section className="relative z-10 px-3 sm:px-4">
          <div className="max-w-[1260px] mx-auto rounded-[28px] sm:rounded-[34px] bg-[#EFEBE2]/90 watercolor-wash-sage border border-[#D4AF5A]/55 p-6 sm:p-10 lg:p-12 space-y-7 shadow-[0_20px_50px_rgba(85,107,63,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div data-reveal="diag-tl" className="lg:col-span-5 space-y-4">
                <EditorialEyebrow
                  label="Core Takeaways"
                  tone="lavender"
                  align="left"
                />
                <h2 className="font-editorial text-3xl sm:text-[36px] font-semibold leading-[1.12] tracking-tight text-[#2D2C28]">
                  {spread.panorama.heading}
                </h2>
                <GoldLeafDivider align="left" variant="dots" />
              </div>

              <div data-reveal="diag-tr" className="lg:col-span-7">
                <div className="relative h-[240px] sm:h-[300px] w-full overflow-hidden rounded-[22px] border border-[#D4AF5A]/55 shadow-md bg-[#FCFBF7]">
                  <img
                    src={spread.panorama.image}
                    alt={spread.panorama.heading}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div data-reveal-stagger="radial" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {spread.panorama.columns.map((col, idx) => (
                <div
                  key={col.heading}
                  className="rounded-[20px] bg-[#FCFBF7] border border-[#D4AF5A]/45 p-6 shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-2.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        idx % 2 === 0 ? 'bg-[#556B3F]' : 'bg-[#6D5486]'
                      }`}
                    />
                    <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[#2D2C28]">
                      {col.heading}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[14px] leading-[1.68] text-[#595959]">
                    {col.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            4. DEEP DIVE SPLIT (Balanced 385px Height, Zero Blank Void)
        ================================================================= */}
        <section className="relative z-10 px-3 sm:px-4">
          <div className="max-w-[1260px] mx-auto rounded-[28px] sm:rounded-[34px] bg-[#FCFBF7] watercolor-wash-cream border border-[#D4AF5A]/60 p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(106,59,110,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div data-reveal="diag-bl" className="lg:col-span-5">
                <div className="relative h-[260px] sm:h-[320px] lg:h-[390px] w-full overflow-hidden rounded-[22px] border border-[#D4AF5A]/55 shadow-sm bg-[#EFEBE2]">
                  <img
                    src={spread.deepDive.primaryImage}
                    alt={spread.deepDive.heading}
                    className="w-full h-full object-cover object-[50%_22%]"
                  />
                </div>
              </div>

              <div data-reveal="diag-tr" className="lg:col-span-7 lg:min-h-[390px] flex flex-col justify-between gap-6">
                <div>
                  <EditorialEyebrow
                    label="In Practice"
                    tone="olive"
                    align="left"
                    className="mb-2"
                  />
                  <h2 className="font-editorial text-2xl sm:text-[34px] font-semibold text-[#2D2C28] leading-[1.14] tracking-tight mb-3.5">
                    {spread.deepDive.heading}
                  </h2>
                  <p className="text-sm sm:text-[15px] leading-[1.7] text-[#4A463F] mb-3.5">
                    {spread.deepDive.body}
                  </p>

                  {deepDiveExpanded && (
                    <p className="text-xs sm:text-[14px] leading-[1.68] text-[#2D2C28] mb-3.5 pl-3.5 py-1 border-l-2 border-[#556B3F] bg-[#F9F6EB]/80 rounded-r-xl pr-3">
                      {spread.deepDive.expandedDetail}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => setDeepDiveExpanded((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#6D5486] hover:text-[#2D2C28] transition-colors cursor-pointer"
                  >
                    <span>{deepDiveExpanded ? 'Show less' : 'Read practice insight'}</span>
                    {deepDiveExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Grounded Bottom Perspective Bar (No Floating Right-Edge Gap) */}
                <div className="grid grid-cols-12 gap-4 items-center pt-4 border-t border-[#D4AF5A]/35">
                  <div className="col-span-5 sm:col-span-4 rounded-xl overflow-hidden h-24 border border-[#D4AF5A]/50 bg-[#EFEBE2]">
                    <img
                      src={spread.deepDive.insetImage}
                      alt="Therapeutic perspective"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="col-span-7 sm:col-span-8">
                    <div className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#556B3F] mb-1">
                      Collaborative Alliance
                    </div>
                    <p className="text-xs leading-relaxed text-[#595959]">
                      Evidence-informed sessions adapted to your pace, daily routines, and therapeutic goals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            5. CLOSING INVITATION CARD + ARTICLE NAVIGATION BAR
        ================================================================= */}
        <section className="relative z-10 px-3 sm:px-4">
          <div className="max-w-[1260px] mx-auto rounded-[28px] sm:rounded-[34px] overflow-hidden bg-[#FCFBF7] border border-[#D4AF5A]/60 shadow-[0_24px_60px_rgba(85,107,63,0.1)]">
            {/* Upper Seamless Deep Olive Band */}
            <div className="relative bg-[#24301B] text-[#FAF6EC] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(109,84,134,0.3),transparent_62%)]"
              />

              <div data-reveal="pop" className="lg:col-span-5 relative z-10">
                <div className="rounded-2xl bg-[#FCFBF7] text-[#2D2C28] p-6 sm:p-8 border border-[#D4AF5A]/60 shadow-xl">
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#556B3F] leading-tight mb-3">
                    {spread.closing.heading}
                  </h2>
                  <p className="text-xs sm:text-[14px] leading-[1.68] text-[#4A463F] mb-5">
                    {spread.closing.body}
                  </p>
                  <ExpandingPillButton
                    label={spread.closing.ctaLabel}
                    variant="olive-deep"
                    size="md"
                    onClick={onNavigateContact}
                  />
                </div>
              </div>

              <div data-reveal-stagger="radial" className="lg:col-span-7 relative z-10 grid grid-cols-2 gap-4 sm:gap-5">
                {spread.closing.twinImages.map((imgSrc, idx) => (
                  <div
                    key={idx}
                    className="h-[220px] sm:h-[270px] w-full overflow-hidden rounded-[20px] border border-[#E6C57A]/40 bg-[#344528] shadow-md"
                  >
                    <img
                      src={imgSrc}
                      alt={`${article.title} sanctuary visual ${idx + 1}`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Clinical & Educational Disclaimer (APA Ethics Compliance) */}
            <div className="px-6 sm:px-10 lg:px-12 py-4 bg-[#F7F4E9] border-t border-b border-[#D4AF5A]/30">
              <p className="text-[11.5px] sm:text-xs text-[#595959] leading-relaxed">
                <span className="font-bold text-[#2D2C28]">Educational &amp; Clinical Disclaimer:</span>{' '}
                This article is provided for informational purposes only and does not establish a therapist–client relationship or substitute for individualized psychological assessment, diagnosis, or treatment. For urgent mental health support in Malaysia, contact <span className="font-semibold text-[#2D2C28]">999</span>, <span className="font-semibold text-[#2D2C28]">Talian HEAL (15555)</span>, or <span className="font-semibold text-[#2D2C28]">Befrienders KL (03-7627 2929)</span>.
              </p>
            </div>

            {/* Bottom Article Reader Navigation Bar */}
            <div className="px-6 sm:px-10 lg:px-12 py-6 bg-[#FCFBF7] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="max-w-xl">
                <h3 className="font-editorial text-lg font-semibold text-[#2D2C28] mb-0.5">
                  {spread.closing.footerPromptHeading}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#595959]">
                  {spread.closing.footerPromptText}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectArticle(null)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F9F6EB] hover:bg-[#EFEAF6] border border-[#D4AF5A]/65 text-[#425430] hover:text-[#6A3B6E] text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Articles</span>
                </button>

                {nextArticle && (
                  <ExpandingPillButton
                    label={`Next: ${nextArticle.category}`}
                    variant="lavender"
                    size="sm"
                    onClick={() => onSelectArticle(nextArticle)}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
};
