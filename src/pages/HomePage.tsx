import React, { lazy, Suspense } from 'react';
import {
  Calendar,
  Check,
  CircleDot,
  MessageCircle,
  Paperclip,
  Wind,
} from 'lucide-react';
import homeHeroSanctuaryImg from '../assets/images/home_hero_therapy_sanctuary.jpg';
import {
  EditorialEyebrow,
  GoldLeafDivider,
  LavenderSprigSvg,
  WatercolorCloud,
} from '../components/layout/BotanicalMotifs';
import { ExpandingPillButton } from '../components/layout/ExpandingPillButton';
import { WHATSAPP_URL } from '../data/siteContent';
import type { ArticleItem, PageId } from '../types/site';

const ScrollytellingJourney = lazy(() =>
  import('../components/editorial/ScrollytellingJourney').then((m) => ({
    default: m.ScrollytellingJourney,
  }))
);

interface HomePageProps {
  isHeaderHidden: boolean;
  onNavigate: (page: PageId, article?: ArticleItem | null) => void;
  onOpenBreathing: () => void;
  onOpenCheckIn: () => void;
  onScrollToElement: (el: HTMLElement) => void;
  bookingStep: 1 | 2 | 3;
  goToBookingStep: (step: 1 | 2 | 3) => void;
  bookingSuccess: boolean;
  bookingError: string;
  setBookingError: (v: string) => void;
  formName: string;
  setFormName: (v: string) => void;
  formEmail: string;
  setFormEmail: (v: string) => void;
  formPhone: string;
  setFormPhone: (v: string) => void;
  formMessage: string;
  setFormMessage: (v: string) => void;
  attachmentNames: string[];
  setAttachmentNames: (v: string[]) => void;
  onBookingNext: (e: React.FormEvent) => void;
  onBookingCancel: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  isHeaderHidden,
  onNavigate,
  onOpenBreathing,
  onOpenCheckIn,
  onScrollToElement,
  bookingStep,
  goToBookingStep,
  bookingSuccess,
  bookingError,
  setBookingError,
  formName,
  setFormName,
  formEmail,
  setFormEmail,
  formPhone,
  setFormPhone,
  formMessage,
  setFormMessage,
  attachmentNames,
  setAttachmentNames,
  onBookingNext,
  onBookingCancel,
}) => (
  <>
    {/* HERO SECTION */}
    <section id="home-hero" className="relative w-full z-10 overflow-x-clip">
      <div
        className="pointer-events-none select-none absolute inset-x-0 top-0 h-[102%] lg:inset-x-auto lg:top-1/2 lg:-translate-y-[53%] lg:right-0 lg:w-[59%] lg:h-auto lg:aspect-[1024/672] overflow-hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 6%, rgba(0, 0, 0, 0.94) 13%, black 20%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 6%, rgba(0, 0, 0, 0.94) 13%, black 20%)',
        }}
      >
        <img
          src={homeHeroSanctuaryImg}
          alt="Olive & Vine Psychological Solutions — A Space to Heal, A Place to Grow."
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center lg:object-contain opacity-45 lg:opacity-95 hero-scroll-depth"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.78) 6%, black 14%, black 76%, rgba(0, 0, 0, 0.55) 90%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.78) 6%, black 14%, black 76%, rgba(0, 0, 0, 0.55) 90%, transparent 100%)',
          }}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 h-[108%] bg-gradient-to-r from-[#FAF6EE]/88 via-[#FAF6EE]/65 to-[#FAF6EE]/20 lg:hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, black 66%, rgba(0, 0, 0, 0.55) 84%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, black 0%, black 66%, rgba(0, 0, 0, 0.55) 84%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="w-full relative flex flex-col lg:flex-row items-center min-h-[540px] lg:min-h-[590px] xl:min-h-[625px]">
        <div className="hidden lg:flex flex-col items-center justify-between absolute left-7 top-28 bottom-8 w-8 z-30">
          <div className="flex flex-col items-center gap-5 text-[#2D2C28]">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message us on WhatsApp"
              title="WhatsApp Intake"
              className="w-8 h-8 rounded-full bg-[#556B3F] text-white flex items-center justify-center hover:bg-[#6D5486] transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              aria-label="Schedule Appointment"
              title="Schedule Appointment"
              className="text-[#556B3F] hover:text-[#6D5486] transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenBreathing}
              aria-label="Enter The Calm Space"
              title="The Calm Space"
              className="text-[#556B3F] hover:text-[#6D5486] transition-colors cursor-pointer"
            >
              <Wind className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenCheckIn}
              aria-label="Open Olive & Vine AI Guide"
              title="Ask Olive & Vine AI"
              className="text-[#6A3B6E] hover:text-[#556B3F] transition-colors cursor-pointer"
            >
              <CircleDot className="w-4 h-4" />
            </button>
          </div>

          <div className="w-12 h-12 rounded-full border-[5px] border-[#C8B6DA] my-4 ml-16 shadow-[0_0_24px_rgba(200,182,218,0.45)]" />

          <div className="flex flex-col items-center gap-3">
            <div className="w-[1px] h-8 bg-[#C6B89A]" />
            <span
              className="font-editorial text-[11px] font-semibold tracking-[0.3em] text-[#556B3F] uppercase"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              SANCTUARY
            </span>
          </div>
        </div>

        <div className="w-full lg:w-[44%] pt-24 pb-12 lg:pt-14 lg:pb-8 pl-6 sm:pl-16 lg:pl-24 pr-6 lg:pr-4 z-20 flex flex-col justify-center">
          <div className="lg:-mr-6 lg:-mt-5 relative z-20">
            <div data-reveal="diag-tl" data-reveal-delay="0">
              <EditorialEyebrow
                label="COMPASSIONATE PSYCHOTHERAPY IN MALAYSIA"
                align="left"
                tone="olive"
                className="mb-4 lg:-mr-24 lg:whitespace-nowrap"
              />
            </div>

            <h1
              data-reveal="left"
              data-reveal-delay="85"
              className="font-editorial text-[32px] sm:text-[38px] lg:text-[42px] xl:text-[44px] leading-[1.12] font-semibold tracking-tight text-[#2D2C28] mb-4"
            >
              <span className="block">
                A Space to{' '}
                <span className="relative inline-block italic font-semibold text-[#6A3B6E] px-1">
                  <span
                    className="absolute inset-x-0 bottom-1 h-2.5 bg-[#E6D9F3]/75 -z-10 rounded-full border-b border-[#E6C57A]/60"
                    aria-hidden="true"
                  />
                  Heal,
                </span>
              </span>
              <span className="block mt-1 text-[#556B3F]">A Place to Grow.</span>
            </h1>

            <div data-reveal="diag-bl" data-reveal-delay="165">
              <GoldLeafDivider align="left" className="mb-3.5" />

              <p className="text-sm sm:text-[15.5px] text-[#4A463F] leading-relaxed max-w-[490px] mb-6">
                Olive &amp; Vine Psychological Solutions provides personalised
                psychotherapy for individuals, couples and families in Malaysia.
                Our evidence-based therapeutic approach supports emotional
                well-being, healthier relationships and personal growth.
              </p>
            </div>

            <div
              data-reveal="pop"
              data-reveal-delay="245"
              className="flex flex-wrap items-center gap-3.5"
            >
              <ExpandingPillButton
                label="Our Services"
                variant="olive-deep"
                size="lg"
                onClick={() => onNavigate('services')}
              />
              <ExpandingPillButton
                label="Our Approach"
                variant="cream-plum"
                size="lg"
                onClick={() => onNavigate('approach')}
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* WELCOME TO OLIVE & VINE + OVERLAPPING "DROP US A LINE!" CARD */}
    <section id="home-welcome" className="relative z-20 pt-14 pb-4 sm:pb-6 overflow-x-clip">
      <WatercolorCloud
        variant="mixed"
        className="w-[420px] h-[260px] -left-12 top-6 opacity-80"
      />
      <WatercolorCloud
        variant="mixed"
        className="hidden lg:block w-[360px] h-[220px] right-4 bottom-2 opacity-75"
      />
      <div className="max-w-[1240px] mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div data-reveal="diag-tl" className="lg:col-span-7 pt-4 lg:pt-8">
            <div data-scroll-scrub="x-left" className="flex flex-col items-start lg:items-end lg:text-right">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="w-7 h-[2px] bg-[#425430]" />
                <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-[#474747]">
                  WELCOME TO OLIVE &amp; VINE
                </span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#2D2C28] tracking-tight mb-3">
                Every Season of{' '}
                <span className="italic text-[#556B3F]">Life</span>{' '}
                <span className="italic text-[#6A3B6E]">Deserves Care</span>
              </h2>

              <GoldLeafDivider className="mb-4" />

              <div className="space-y-3 text-base sm:text-[17px] text-[#5F5A52] leading-relaxed max-w-2xl">
                <p>
                  Life brings moments of joy, uncertainty, change and challenge.
                  Sometimes, we need a space to make sense of it all.
                </p>
                <p>
                  At Olive &amp; Vine, we believe that emotional well-being
                  begins with feeling heard, understood and supported. Through
                  personalised psychological care, we help individuals, couples and
                  families navigate life&apos;s complexities and discover
                  healthier ways to live, connect and grow.
                </p>
              </div>
            </div>
          </div>

          <div
            id="appointment-card"
            data-reveal="flip"
            className="lg:col-span-5 lg:-mt-40 relative z-30"
          >
            <div className="bg-white watercolor-wash-cream rounded-[32px] shadow-[0_24px_60px_rgba(106,59,110,0.14)] border border-[#D4AF5A]/65 ring-1 ring-[#E6C57A]/35 p-8 sm:p-11 max-w-[440px] mx-auto relative overflow-hidden">
              <LavenderSprigSvg className="pointer-events-none absolute -bottom-4 -right-4 w-24 opacity-25" />
              <div
                className="pointer-events-none absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#556B3F] via-[#E6C57A] to-[#6A3B6E]"
                aria-hidden="true"
              />
              <h3 className="font-editorial text-center text-3xl sm:text-[32px] font-semibold text-[#2D2C28] leading-tight mb-1.5">
                Schedule an Appointment
              </h3>
              <p className="font-editorial italic text-center text-base text-[#6A3B6E] mb-4">
                Drop us a line — confidential &amp; welcoming
              </p>
              <GoldLeafDivider className="mb-5" />

              <div className="relative flex items-start justify-between mb-8 px-4">
                <div className="absolute top-4 left-10 right-10 h-[1.5px] bg-gradient-to-r from-[#556B3F]/40 via-[#D4AF5A]/65 to-[#C8B6DA] z-0" />

                <button
                  type="button"
                  onClick={() => goToBookingStep(1)}
                  className="relative z-10 flex flex-col items-center cursor-pointer"
                >
                  <span
                    className={`w-9 h-9 rounded-full text-sm font-bold flex items-center justify-center transition-colors ${
                      bookingStep >= 1
                        ? 'bg-[#556B3F] text-white ring-2 ring-[#E6C57A]/70 shadow-[0_4px_12px_rgba(85,107,63,0.3)]'
                        : 'bg-white border border-[#D4AF5A]/60 text-[#595959]'
                    }`}
                  >
                    1
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#595959] mt-2">
                    STEP 1
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => goToBookingStep(2)}
                  className="relative z-10 flex flex-col items-center cursor-pointer"
                >
                  <span
                    className={`w-9 h-9 rounded-full text-sm font-bold flex items-center justify-center transition-colors ${
                      bookingStep >= 2
                        ? 'bg-[#556B3F] text-white ring-2 ring-[#E6C57A]/70 shadow-[0_4px_12px_rgba(85,107,63,0.3)]'
                        : 'bg-white border border-[#D4AF5A]/60 text-[#595959]'
                    }`}
                  >
                    2
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#595959] mt-2">
                    STEP 2
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => goToBookingStep(3)}
                  className="relative z-10 flex flex-col items-center cursor-pointer"
                >
                  <span
                    className={`w-9 h-9 rounded-full text-sm font-bold flex items-center justify-center transition-colors ${
                      bookingStep >= 3
                        ? 'bg-[#6A3B6E] text-white ring-2 ring-[#E6C57A]/70 shadow-[0_4px_12px_rgba(106,59,110,0.35)]'
                        : 'bg-white border border-[#D4AF5A]/60 text-[#595959]'
                    }`}
                  >
                    3
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#595959] mt-2">
                    STEP 3
                  </span>
                </button>
              </div>

              {bookingSuccess ? (
                <div className="py-10 text-center space-y-2.5">
                  <div className="w-14 h-14 rounded-full bg-[#ECE6F2] text-[#6D5486] flex items-center justify-center mx-auto">
                    <Check className="w-7 h-7" />
                  </div>
                  <p className="text-lg font-bold text-[#556B3F]">
                    Thank you for contacting Olive &amp; Vine Psychological Solutions!
                  </p>
                  <p className="text-sm text-[#474747]">
                    Our coordinator will follow up with you during weekday clinic
                    hours (Mon–Fri, 09:00 – 17:00 MYT).
                  </p>
                </div>
              ) : (
                <form onSubmit={onBookingNext} noValidate className="space-y-4">
                  {bookingStep === 1 && (
                    <>
                      <input
                        type="text"
                        placeholder="Name"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full px-6 py-4 rounded-full border border-[#E4DFD4] text-sm sm:text-base text-[#1B1B1B] placeholder:text-[#7A756B] focus:outline-none focus:border-[#425430]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email*"
                        value={formEmail}
                        onChange={(e) => {
                          setFormEmail(e.target.value);
                          if (bookingError) setBookingError('');
                        }}
                        className={`w-full px-6 py-4 rounded-full border text-sm sm:text-base text-[#1B1B1B] placeholder:text-[#7A756B] focus:outline-none ${
                          bookingError
                            ? 'border-[#8C4A68] focus:border-[#6D5486]'
                            : 'border-[#E4DFD4] focus:border-[#425430]'
                        }`}
                      />
                      <input
                        type="tel"
                        placeholder="Phone"
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        className="w-full px-6 py-4 rounded-full border border-[#E4DFD4] text-sm sm:text-base text-[#1B1B1B] placeholder:text-[#7A756B] focus:outline-none focus:border-[#425430]"
                      />
                    </>
                  )}

                  {bookingStep === 2 && (
                    <>
                      <input
                        type="text"
                        placeholder="Drop us a line!"
                        value={formMessage}
                        onChange={(e) => setFormMessage(e.target.value)}
                        className="w-full px-6 py-4 rounded-full border border-[#E4DFD4] text-sm sm:text-base text-[#1B1B1B] placeholder:text-[#7A756B] focus:outline-none focus:border-[#425430]"
                      />
                      <label className="w-full px-6 py-3.5 rounded-full border border-dashed border-[#CCCCCC] text-sm text-[#595959] flex items-center justify-between cursor-pointer hover:border-[#425430]">
                        <span className="inline-flex items-center gap-2">
                          <Paperclip className="w-4 h-4 text-[#556B3F]" />
                          <span>Attach Files</span>
                        </span>
                        <span>Attachments ({attachmentNames.length})</span>
                        <input
                          type="file"
                          multiple
                          className="hidden"
                          onChange={(e) =>
                            setAttachmentNames(
                              e.target.files
                                ? Array.from(e.target.files).map((f) => f.name)
                                : []
                            )
                          }
                        />
                      </label>
                      <p className="text-[11px] text-[#7A756B] text-center leading-relaxed px-2">
                        Your inquiry is private and confidential.
                      </p>
                    </>
                  )}

                  {bookingStep === 3 && (
                    <div className="p-5 rounded-2xl bg-[#F9F6EB] border border-[#DFD5EB] text-sm text-[#2D2C28] space-y-2">
                      <div>
                        <span className="font-bold text-[#556B3F]">Name:</span>{' '}
                        {formName.trim() || 'Not provided'}
                      </div>
                      <div>
                        <span className="font-bold text-[#556B3F]">Email:</span>{' '}
                        {formEmail.trim()}
                      </div>
                      <div>
                        <span className="font-bold text-[#556B3F]">Phone:</span>{' '}
                        {formPhone.trim() || 'Not provided'}
                      </div>
                      <div>
                        <span className="font-bold text-[#556B3F]">Message:</span>{' '}
                        {formMessage.trim() || 'None'}
                      </div>
                      <div>
                        <span className="font-bold text-[#556B3F]">Attachments:</span> (
                        {attachmentNames.length})
                      </div>
                    </div>
                  )}

                  {bookingError && (
                    <p
                      role="alert"
                      className="text-xs font-semibold text-[#6D5486] bg-[#EFEAF6] border border-[#C8B6DA] rounded-full px-4 py-2 text-center"
                    >
                      {bookingError}
                    </p>
                  )}

                  <div className="flex items-center gap-3 pt-1">
                    <ExpandingPillButton
                      type="submit"
                      label={bookingStep === 3 ? 'SEND' : 'NEXT'}
                      variant="olive-deep"
                      size="lg"
                      fullWidth
                      className="flex-1"
                    />
                    {bookingStep > 1 && (
                      <button
                        type="button"
                        onClick={onBookingCancel}
                        className="px-5 py-3.5 rounded-full bg-[#F9F6EB] hover:bg-[#EFEAF6] border border-[#D4AF5A]/65 text-xs font-bold uppercase tracking-wider text-[#4A463F] hover:text-[#6A3B6E] transition-colors cursor-pointer"
                      >
                        CANCEL
                      </button>
                    )}
                  </div>
                </form>
              )}
              <div className="mt-5 pt-4 border-t border-[#EFEAF6] flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-[#7A756B]">
                <span>In Person &amp; Online Sessions</span>
                <span aria-hidden="true">·</span>
                <span>Mon–Fri 09–05</span>
                <span aria-hidden="true">·</span>
                <span>100% Confidential</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* LAZY BELOW-THE-FOLD SCROLLYTELLING JOURNEY */}
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <ScrollytellingJourney
        isHeaderHidden={isHeaderHidden}
        onNavigateContact={() => onNavigate('contact')}
        onNavigateApproach={() => onNavigate('approach')}
        onScrollToElement={onScrollToElement}
      />
    </Suspense>
  </>
);
