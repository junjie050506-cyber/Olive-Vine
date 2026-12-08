import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Minus, Plus } from 'lucide-react';
import { GoldLeafDivider, LavenderSprigSvg, OliveBranchSvg, WatercolorCloud } from '../layout/BotanicalMotifs';
import faqConsultationImg from '../../assets/images/faq_therapy_consultation.jpg';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  items: FaqItem[];
  sectionId?: string;
  onExploreApproach?: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  items,
  sectionId = 'home-faq',
  onExploreApproach,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? items : items.slice(0, 3);
  const hasMore = items.length > 3;

  return (
    <section id={sectionId} className="relative z-10 py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <div
          data-reveal="flip"
          className="relative overflow-hidden bg-[#FCFBF7] watercolor-wash-lavender rounded-[36px] border border-[#D4AF5A]/60 shadow-[0_24px_60px_rgba(106,59,110,0.1)] lg:min-h-[540px] flex flex-col lg:block"
        >
          <WatercolorCloud
            variant="mixed"
            className="w-80 h-64 -top-16 -right-16 opacity-45"
          />
          <WatercolorCloud
            variant="sage"
            className="w-72 h-56 -bottom-16 -left-16 opacity-35"
          />
          <OliveBranchSvg
            tone="olive"
            className="pointer-events-none absolute -top-4 -left-4 w-36 opacity-40 rotate-12"
          />
          <LavenderSprigSvg
            className="pointer-events-none z-20 absolute -bottom-4 -left-4 w-32 opacity-40 rotate-12"
          />
          <div className="relative z-10 lg:min-h-[540px] flex flex-col lg:flex-row lg:items-center">
            {/* LEFT COLUMN: Heading + Clean Accordion */}
            <div className="lg:w-[54%] p-8 sm:p-12 lg:p-14 lg:pr-10 relative z-20">
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-tight text-[#556B3F]">
                Frequently Asked{' '}
                <span className="italic text-[#6A3B6E]">Questions</span>
              </h2>
              <GoldLeafDivider align="left" variant="dots" className="mt-3 mb-7" />

              {/* Clean Minimal Accordion List (Click to expand/collapse reliably) */}
              <div className="divide-y divide-[#E4DFD4] border-b border-[#E4DFD4]">
                {visibleItems.map((item, idx) => {
                    const isOpen = openIndex === idx;
                    return (
                      <div key={item.question} className="py-4 first:pt-2">
                        <button
                          type="button"
                          onClick={() => setOpenIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className={`w-full flex items-center justify-between gap-4 text-left py-0.5 text-sm sm:text-[15px] font-bold transition-colors cursor-pointer ${
                            isOpen
                              ? 'text-[#6D5486]'
                              : 'text-[#1B1B1B] hover:text-[#6D5486]'
                          }`}
                        >
                          <span>{item.question}</span>
                          {isOpen ? (
                            <Minus className="w-4 h-4 text-[#6D5486] shrink-0" />
                          ) : (
                            <Plus className="w-4 h-4 text-[#8E72AB] shrink-0" />
                          )}
                        </button>
                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen
                              ? 'grid-rows-[1fr] opacity-100'
                              : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="text-xs sm:text-sm text-[#595959] leading-relaxed pt-2.5 pr-6">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* Subtle Bottom Expand Chevron (matching reference) */}
              <div className="mt-4 flex items-center justify-between">
                {hasMore ? (
                  <button
                    type="button"
                    onClick={() => setShowAll((prev) => !prev)}
                    aria-label={showAll ? 'Show fewer questions' : 'Show more questions'}
                    className="mx-auto inline-flex items-center justify-center w-9 h-9 rounded-full text-[#7A756B] hover:text-[#556B3F] hover:bg-[#F9F6EB] transition-colors cursor-pointer"
                  >
                    {showAll ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                ) : (
                  <span />
                )}
                {onExploreApproach && showAll && (
                  <button
                    type="button"
                    onClick={onExploreApproach}
                    className="text-xs font-bold uppercase tracking-wider text-[#425430] hover:text-[#556B3F] transition-colors cursor-pointer"
                  >
                    How Therapy Works →
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Flush Top/Right/Bottom Consultation Photo, Crisp Doctor Framing + Minimal Left Feather */}
            <div className="relative w-full h-[360px] sm:h-[420px] lg:h-auto lg:w-[47%] lg:absolute lg:inset-y-0 lg:right-0 overflow-hidden z-10">
              <div
                className="relative w-full h-full overflow-hidden"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 7%, #000 16%, #000 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 7%, #000 16%, #000 100%)',
                }}
              >
                <img
                  src={faqConsultationImg}
                  alt="Psychotherapist listening compassionately during an individual consultation session"
                  className="w-full h-full object-cover object-[20%_64%] brightness-[1.03] saturate-[0.94] contrast-[0.96]"
                />
                {/* Subtle left-edge ivory/lavender melt veil only */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-20 bg-gradient-to-r from-[#FCFBF7]/75 via-[#F7F1FA]/25 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
