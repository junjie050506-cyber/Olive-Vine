import React, { useRef } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Globe,
  MessageCircle,
  Paperclip,
  Phone,
} from 'lucide-react';
import oliveTreeSanctuaryVideo from '../assets/videos/olive_tree_sanctuary.mp4';
import { EditorialEyebrow, GoldLeafDivider, LavenderSprigSvg, OliveBranchSvg, WatercolorCloud } from '../components/layout/BotanicalMotifs';
import { ExpandingPillButton } from '../components/layout/ExpandingPillButton';
import { useViewportVideo } from '../hooks/useViewportVideo';

export interface WeeklyHourItem {
  day: string;
  hours: string;
  open: boolean;
}

interface ContactPageProps {
  whatsappUrl: string;
  weeklyHours: WeeklyHourItem[];
  bookingSuccess: boolean;
  bookingError?: string;
  isSubmitting?: boolean;
  formName: string;
  setFormName: (v: string) => void;
  formEmail: string;
  setFormEmail: (v: string) => void;
  formPhone: string;
  setFormPhone: (v: string) => void;
  formService: string;
  setFormService: (v: string) => void;
  formDate: string;
  setFormDate: (v: string) => void;
  formMessage: string;
  setFormMessage: (v: string) => void;
  attachmentNames: string[];
  setAttachmentNames: (v: string[]) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  onScrollToForm?: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  whatsappUrl,
  weeklyHours,
  bookingSuccess,
  bookingError = '',
  isSubmitting = false,
  formName,
  setFormName,
  formEmail,
  setFormEmail,
  formPhone,
  setFormPhone,
  formService,
  setFormService,
  formDate,
  setFormDate,
  formMessage,
  setFormMessage,
  attachmentNames,
  setAttachmentNames,
  onSubmit,
  onCancel,
  onScrollToForm,
}) => {
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  useViewportVideo(bgVideoRef);

  const scrollToForm = () => {
    if (onScrollToForm) {
      onScrollToForm();
      return;
    }
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <div className="pt-[84px] sm:pt-[92px] pb-0">
      <section className="relative z-10 px-3 sm:px-4">
        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch">
            {/* ===============================================================
                LEFT PANEL: "Reach out today" + Contact Details + Weekly Hours
            =============================================================== */}
            <div
              id="contact-hours"
              data-reveal="diag-tl"
              data-reveal-delay="0"
              className="relative overflow-hidden lg:col-span-5 bg-[#FCFBF6] watercolor-wash-lavender rounded-[28px] border border-[#D4AF5A]/55 p-8 sm:p-11 flex flex-col justify-between shadow-[0_18px_45px_rgba(106,59,110,0.08)]"
            >
              <OliveBranchSvg
                tone="olive"
                flipX
                className="pointer-events-none absolute -top-3 -right-3 w-36 opacity-35"
              />
              <div data-reveal-stagger="radial" className="relative z-10">
                <EditorialEyebrow label="Booking & Desk" tone="lavender" align="left" className="mb-3" />
                <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#2D2C28] tracking-tight leading-[1.08] mb-3">
                  Reach out <span className="italic text-[#6A3B6E]">today</span>
                </h1>
                <GoldLeafDivider align="left" className="mb-4" />
                <p className="text-sm sm:text-base text-[#5F5A52] leading-relaxed max-w-sm">
                  Questions before booking? Message our intake desk directly or
                  request a weekday suite or video slot below.
                </p>
              </div>

              <div className="space-y-6 mt-10 pt-6 border-t border-[#D9D2C5]">
                <div>
                  <div className="text-xs font-medium text-[#595959] mb-1">
                    WhatsApp &amp; Phone:
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg sm:text-xl font-bold text-[#1B1B1B] hover:text-[#425430] transition-colors"
                  >
                    +60 14-330 7703
                  </a>
                </div>

                <div>
                  <div className="text-xs font-medium text-[#595959] mb-1">
                    Practice:
                  </div>
                  <div className="text-base sm:text-lg font-bold text-[#1B1B1B] leading-snug">
                    Olive &amp; Vine Psychological Solutions
                  </div>
                  <div className="text-xs sm:text-sm text-[#595959] mt-0.5">
                    Private Clinic Suites &amp; Encrypted Online Consults
                  </div>
                </div>

                {/* Compact Weekly Hours */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-medium text-[#595959]">
                      Business Hours:
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EFEAF6] text-[#6D5486] text-[10px] font-extrabold uppercase tracking-wider">
                      Open Today 09–05
                    </span>
                  </div>
                  <div className="bg-white/80 rounded-2xl border border-[#D9D2C5] px-4 py-2.5 divide-y divide-[#EAE5DA] text-xs sm:text-sm">
                    {weeklyHours.map((item) => (
                      <div
                        key={item.day}
                        className="py-1.5 flex items-center justify-between"
                      >
                        <span className="font-bold text-[#1B1B1B]">
                          {item.day}
                        </span>
                        <span
                          className={
                            item.open
                              ? 'text-[#556B3F] font-semibold'
                              : 'text-[#7A756B]'
                          }
                        >
                          {item.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Circular Action Icons (matching reference bottom row) */}
                <div>
                  <div className="text-xs font-medium text-[#595959] mb-2.5">
                    Connect With Us:
                  </div>
                  <div className="flex items-center gap-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Message on WhatsApp"
                      className="w-9 h-9 rounded-full bg-[#556B3F] hover:bg-[#425430] text-white flex items-center justify-center transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Call Practice"
                      className="w-9 h-9 rounded-full bg-[#556B3F] hover:bg-[#425430] text-white flex items-center justify-center transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={scrollToForm}
                      aria-label="Schedule Appointment"
                      className="w-9 h-9 rounded-full bg-[#6D5486] hover:bg-[#58426E] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={scrollToForm}
                      aria-label="Telehealth Availability"
                      className="w-9 h-9 rounded-full bg-[#6D5486] hover:bg-[#58426E] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Globe className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* ===============================================================
                RIGHT PANEL: Sanctuary Photo Backdrop + Frosted Frame + White Form Card
            =============================================================== */}
            <div
              id="contact-form"
              data-reveal="diag-br"
              data-reveal-delay="140"
              className="lg:col-span-7 relative rounded-[28px] overflow-hidden p-5 sm:p-8 lg:p-10 flex items-center justify-center shadow-[0_24px_60px_rgba(85,107,63,0.12)]"
            >
              <video
                ref={bgVideoRef}
                src={oliveTreeSanctuaryVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transform-gpu"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#6A3B6E]/18 via-transparent to-[#2B1F38]/25" />

              {/* Frosted Glass Frame */}
              <div className="relative z-10 w-full max-w-[620px] rounded-[28px] bg-[#FCFBF7]/45 backdrop-blur-md border border-[#D4AF5A]/60 p-3 sm:p-4 shadow-2xl">
                <div className="relative overflow-hidden bg-[#FCFBF7] watercolor-wash-cream rounded-[22px] p-6 sm:p-9 border border-[#D4AF5A]/45">
                  <WatercolorCloud
                    variant="lavender"
                    className="pointer-events-none w-56 h-44 -top-12 -right-12 opacity-40"
                  />
                  <LavenderSprigSvg
                    className="pointer-events-none absolute -bottom-3 -right-2 w-24 opacity-35 rotate-12"
                  />
                  <GoldLeafDivider variant="dots" align="left" className="mb-5 relative z-10" />
                  {bookingSuccess ? (
                    <div className="relative z-10 py-12 text-center space-y-3 bg-[#FAF6EC]/90 watercolor-wash-sage rounded-2xl p-8 border border-[#D4AF5A]/55">
                      <div className="w-16 h-16 rounded-full bg-[#ECE6F2] text-[#556B3F] flex items-center justify-center mx-auto">
                        <Check className="w-8 h-8" />
                      </div>
                      <h2 className="text-2xl font-extrabold text-[#556B3F]">
                        Message Sent Successfully!
                      </h2>
                      <p className="text-sm sm:text-base text-[#474747] max-w-md mx-auto">
                        We have received your note and will reply via WhatsApp or
                        email during weekday clinic hours (09:00 am – 05:00 pm MYT).
                      </p>
                    </div>
                  ) : (
                    <form id="contact-form-fields" onSubmit={onSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-[#1B1B1B] mb-1.5">
                            Full name
                          </label>
                          <input
                            type="text"
                            placeholder="Your full name"
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            className="w-full px-4 py-3.5 rounded-xl bg-[#F9F6EB] border border-[#E4DFD4] text-sm text-[#1B1B1B] placeholder:text-[#7A756B] focus:outline-none focus:bg-white focus:border-[#425430] transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-[#1B1B1B] mb-1.5">
                            Email address*
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="Your email address"
                            value={formEmail}
                            onChange={(e) => setFormEmail(e.target.value)}
                            className="w-full px-4 py-3.5 rounded-xl bg-[#F9F6EB] border border-[#E4DFD4] text-sm text-[#1B1B1B] placeholder:text-[#7A756B] focus:outline-none focus:bg-white focus:border-[#425430] transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-[#1B1B1B] mb-1.5">
                            Phone
                          </label>
                          <input
                            type="tel"
                            placeholder="Your phone number"
                            value={formPhone}
                            onChange={(e) => setFormPhone(e.target.value)}
                            className="w-full px-4 py-3.5 rounded-xl bg-[#F9F6EB] border border-[#E4DFD4] text-sm text-[#1B1B1B] placeholder:text-[#7A756B] focus:outline-none focus:bg-white focus:border-[#425430] transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-[#1B1B1B] mb-1.5">
                            Service / Session Type
                          </label>
                          <select
                            value={formService}
                            onChange={(e) => setFormService(e.target.value)}
                            className="w-full px-4 py-3.5 rounded-xl bg-[#F9F6EB] border border-[#E4DFD4] text-sm text-[#1B1B1B] focus:outline-none focus:bg-white focus:border-[#425430] transition-colors"
                          >
                            <option value="Individual Psychotherapy">
                              Individual Psychotherapy
                            </option>
                            <option value="Family Therapy">Family Therapy</option>
                            <option value="Couples Therapy">Couples Therapy</option>
                            <option value="Challenging Life Transitions">
                              Challenging Life Transitions
                            </option>
                            <option value="Mindfulness-Based Therapy">
                              Mindfulness-Based Therapy
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#1B1B1B] mb-1.5">
                          Preferred Appointment Date (Optional)
                        </label>
                        <input
                          type="date"
                          value={formDate}
                          onChange={(e) => setFormDate(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl bg-[#F9F6EB] border border-[#E4DFD4] text-sm text-[#1B1B1B] focus:outline-none focus:bg-white focus:border-[#425430] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#1B1B1B] mb-1.5">
                          Messages
                        </label>
                        <textarea
                          rows={4}
                          placeholder="Your messages here..."
                          value={formMessage}
                          onChange={(e) => setFormMessage(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl bg-[#F9F6EB] border border-[#E4DFD4] text-sm text-[#1B1B1B] placeholder:text-[#7A756B] focus:outline-none focus:bg-white focus:border-[#425430] transition-colors resize-y"
                        />
                      </div>

                      <div>
                        <label className="w-full px-4 py-3 rounded-xl border border-dashed border-[#C4BCB0] text-xs sm:text-sm text-[#474747] flex items-center justify-between cursor-pointer hover:border-[#425430] bg-[#F9F6EB]">
                          <span className="inline-flex items-center gap-2 font-semibold">
                            <Paperclip className="w-4 h-4 text-[#556B3F]" />
                            <span>Attach Files</span>
                          </span>
                          <span className="font-bold text-[#556B3F]">
                            Attachments ({attachmentNames.length})
                          </span>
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
                        {attachmentNames.length > 0 && (
                          <div className="mt-1.5 text-xs text-[#556B3F] pl-1">
                            Selected: {attachmentNames.join(', ')}
                          </div>
                        )}
                      </div>

                      {bookingError && (
                        <div
                          role="alert"
                          className="rounded-xl border border-[#B85C5C]/35 bg-[#FFF5F5] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#8C2F2F]"
                        >
                          {bookingError}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="flex items-center gap-3">
                          <ExpandingPillButton
                            type="submit"
                            label={isSubmitting ? 'SENDING...' : 'SUBMIT'}
                            variant="olive-deep"
                            size="md"
                            disabled={isSubmitting}
                            className={isSubmitting ? 'opacity-70 pointer-events-none' : ''}
                          />

                          <button
                            type="button"
                            onClick={onCancel}
                            disabled={isSubmitting}
                            className="px-4 py-2.5 rounded-full bg-[#F9F6EB] hover:bg-[#EFEAF6] border border-[#D4AF5A]/65 text-xs font-bold uppercase tracking-wider text-[#4A463F] hover:text-[#6A3B6E] transition-colors cursor-pointer disabled:opacity-50"
                          >
                            CLEAR
                          </button>
                        </div>

                        <div className="inline-flex items-center gap-1.5 text-[11px] text-[#7A756B]">
                          <Clock className="w-3.5 h-3.5 text-[#425430]" />
                          <span>09:00 am – 05:00 pm</span>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
