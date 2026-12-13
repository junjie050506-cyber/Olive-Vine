import React from 'react';
import { Wind } from 'lucide-react';
import footerOliveBranchImg from '../../assets/images/footer_olive_branch.png';
import footerOliveDropletImg from '../../assets/images/footer_olive_droplet.png';
import { WHATSAPP_URL } from '../../data/siteContent';
import type { ArticleItem, PageId } from '../../types/site';
import { ExpandingPillButton } from './ExpandingPillButton';
import { OliveVineLogo } from './SiteHeader';

interface SiteFooterProps {
  footerRef: React.RefObject<HTMLElement | null>;
  footerStep: number;
  currentPage: PageId;
  hasSelectedArticle: boolean;
  newsletterEmail: string;
  setNewsletterEmail: (v: string) => void;
  newsletterSent: boolean;
  setNewsletterSent: (v: boolean) => void;
  onNavigate: (page: PageId, article?: ArticleItem | null) => void;
  onOpenBreathing: () => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({
  footerRef,
  footerStep,
  currentPage,
  hasSelectedArticle,
  newsletterEmail,
  setNewsletterEmail,
  newsletterSent,
  setNewsletterSent,
  onNavigate,
  onOpenBreathing,
}) => (
  <footer
    id="contact"
    ref={footerRef}
    className={`relative z-10 w-full px-3 sm:px-4 ${
      currentPage === 'about' || (currentPage === 'news' && hasSelectedArticle)
        ? 'pt-3 sm:pt-3 pb-4'
        : 'pt-3 pb-3'
    }`}
  >
    <div
      className={`footer-scrolly-shell ${
        footerStep >= 1 ? 'is-visible' : ''
      } ${
        currentPage === 'about' || (currentPage === 'news' && hasSelectedArticle)
          ? 'max-w-[1260px] mx-auto '
          : ''
      }relative overflow-hidden w-full bg-gradient-to-br from-[#38472A]/58 via-[#425433]/50 to-[#38472A]/46 backdrop-blur-[8px] backdrop-saturate-[1.15] text-[#F9F6EB] rounded-[28px] sm:rounded-[34px] p-8 pb-24 sm:p-12 lg:p-14 shadow-[0_24px_60px_rgba(56,71,42,0.14)] border border-[#D4AF5A]/45 ring-1 ring-inset ring-white/15`}
    >
      <img
        src={footerOliveBranchImg}
        alt=""
        decoding="async"
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-4 -right-6 w-44 sm:w-56 xl:w-64 opacity-80 animate-olive-sway drop-shadow-[0_12px_26px_rgba(0,0,0,0.28)]"
      />
      <img
        src={footerOliveDropletImg}
        alt=""
        decoding="async"
        aria-hidden="true"
        className="pointer-events-none select-none hidden xl:block absolute -top-1 left-[32%] w-28 opacity-85 animate-droplet-sway drop-shadow-[0_10px_22px_rgba(0,0,0,0.26)]"
      />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div
          className={`footer-scrolly-beat footer-scrolly-left ${
            footerStep >= 2 ? 'is-visible' : ''
          } lg:col-span-5 space-y-5`}
        >
          <OliveVineLogo darkText={false} onNavigate={onNavigate} />

          <p className="text-sm text-white/75 leading-relaxed max-w-sm">
            Confidential psychotherapy, life-transition counseling, and
            strength-based coaching across Malaysia—online and in clinic.
          </p>

          <div className="pt-1">
            <div className="text-xs font-semibold text-white/90 mb-3">
              Have a question? Send us an inquiry
            </div>

            {newsletterSent ? (
              <div className="py-3 px-5 rounded-full bg-white/10 border border-[#C8B6DA]/50 text-sm text-[#DFD3EC] inline-block">
                Thank you for your inquiry! We will be in touch soon.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) {
                    setNewsletterSent(true);
                    setNewsletterEmail('');
                  }
                }}
                className="flex items-center justify-between gap-2 rounded-full bg-white/10 border border-white/15 focus-within:border-[#C8B6DA] p-1.5 pl-5 max-w-[380px] transition-colors"
              >
                <input
                  type="text"
                  required
                  placeholder="Enter your email or inquiry"
                  aria-label="Send an inquiry"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/50 focus:outline-none min-w-0"
                />
                <ExpandingPillButton
                  type="submit"
                  label="INQUIRY"
                  variant="lavender"
                  size="sm"
                  className="shrink-0"
                />
              </form>
            )}
          </div>
        </div>

        <div
          className={`footer-scrolly-beat footer-scrolly-right ${
            footerStep >= 3 ? 'is-visible' : ''
          } lg:col-span-7 grid grid-cols-2 sm:grid-cols-[0.9fr_0.95fr_1.35fr] gap-6 sm:gap-8 text-sm lg:pr-20 xl:pr-36`}
        >
          <div className="space-y-3">
            <div className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#E6C57A]/85 pb-1">
              Explore
            </div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={`block text-left whitespace-nowrap transition-colors cursor-pointer ${
                currentPage === 'home'
                  ? 'text-white font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={`block text-left whitespace-nowrap transition-colors cursor-pointer ${
                currentPage === 'about'
                  ? 'text-white font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              About &amp; Vision
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className={`block text-left whitespace-nowrap transition-colors cursor-pointer ${
                currentPage === 'services'
                  ? 'text-white font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Care Plans
            </button>
            <button
              type="button"
              onClick={() => onNavigate('approach')}
              className={`block text-left whitespace-nowrap transition-colors cursor-pointer ${
                currentPage === 'approach'
                  ? 'text-white font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Our Approach
            </button>
          </div>

          <div className="space-y-3">
            <div className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#E6C57A]/85 pb-1">
              Support
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news', null)}
              className={`block text-left whitespace-nowrap transition-colors cursor-pointer ${
                currentPage === 'news'
                  ? 'text-white font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Articles
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('services');
                window.setTimeout(() => {
                  document
                    .getElementById('services-faq')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 180);
              }}
              className="block text-left whitespace-nowrap text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              Common FAQ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('calm-space')}
              className={`block text-left whitespace-nowrap transition-colors cursor-pointer ${
                currentPage === 'calm-space'
                  ? 'text-white font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Calm Space
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`block text-left whitespace-nowrap transition-colors cursor-pointer ${
                currentPage === 'contact'
                  ? 'text-white font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Book Session
            </button>
          </div>

          <div className="col-span-2 sm:col-span-1 space-y-3">
            <div className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#E6C57A]/85 pb-1">
              Clinic Hours
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block whitespace-nowrap text-white/90 hover:text-[#A8B997] font-semibold transition-colors"
            >
              011-1932 3307
            </a>
            <div className="text-white/70 whitespace-nowrap">
              Mon–Fri · 09:00 – 17:00
            </div>
            <div className="text-white/70 whitespace-nowrap">
              Weekends · Closed
            </div>
            <div className="text-white/70 whitespace-nowrap">
              In-Clinic &amp; Online · Est. 2009
            </div>
          </div>
        </div>
      </div>

      <div
        className={`footer-scrolly-beat ${
          footerStep >= 4 ? 'is-visible' : ''
        } relative z-10 pt-8 mt-10 sm:pr-[290px] lg:pr-[320px] border-t border-white/10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-xs text-white/55`}
      >
        <div className="text-[#E6C57A]/90 font-editorial italic tracking-wide">
          Copyright © 2026 Olive&amp;Vine
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Vision
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigate('services');
              window.setTimeout(() => {
                document
                  .getElementById('services-faq')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 180);
            }}
            className="hover:text-white transition-colors cursor-pointer"
          >
            FAQ
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Book Session
          </button>
          <button
            type="button"
            onClick={onOpenBreathing}
            className="hover:text-[#DFD3EC] transition-colors cursor-pointer inline-flex items-center gap-1.5"
          >
            <Wind className="w-3.5 h-3.5" />
            <span>The Calm Space</span>
          </button>
        </div>
      </div>
    </div>
  </footer>
);
