import React from 'react';
import { Menu, Phone, X } from 'lucide-react';
import oliveVineLogoImg from '../../assets/images/olive_vine_logo.png';
import type { ArticleItem, PageId } from '../../types/site';
import { ExpandingPillButton } from './ExpandingPillButton';

interface OliveVineLogoProps {
  darkText?: boolean;
  onNavigate: (page: PageId) => void;
}

export const OliveVineLogo: React.FC<OliveVineLogoProps> = ({
  darkText = true,
  onNavigate,
}) => (
  <button
    type="button"
    onClick={() => onNavigate('home')}
    className="inline-flex items-center group focus:outline-none shrink-0 border-0 bg-transparent p-0 cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
  >
    <img
      src={oliveVineLogoImg}
      alt="Olive & Vine Psychological Solutions"
      decoding="async"
      className={`w-auto object-contain bg-transparent ${
        darkText
          ? 'h-11 sm:h-12 lg:h-14'
          : 'h-16 sm:h-20 lg:h-24 drop-shadow-[0_2px_10px_rgba(20,28,15,0.22)]'
      }`}
    />
  </button>
);

interface SiteHeaderProps {
  currentPage: PageId;
  isHomeEntering: boolean;
  isHeaderHidden: boolean;
  isScrolled: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onNavigate: (page: PageId, article?: ArticleItem | null) => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  currentPage,
  isHomeEntering,
  isHeaderHidden,
  isScrolled,
  mobileMenuOpen,
  setMobileMenuOpen,
  onNavigate,
}) => (
  <header
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
      currentPage === 'home' && isHomeEntering
        ? 'opacity-0 -translate-y-4 pointer-events-none'
        : isHeaderHidden && !mobileMenuOpen
          ? 'opacity-0 -translate-y-full pointer-events-none'
          : 'opacity-100 translate-y-0'
    } ${
      isScrolled
        ? 'bg-[#F9F6EB]/92 backdrop-blur-md border-b border-[#D4AF5A]/55 shadow-[0_8px_28px_rgba(85,107,63,0.09)]'
        : 'bg-[#F9F6EB]/74 backdrop-blur-sm border-b border-[#D4AF5A]/35 shadow-none'
    }`}
  >
    <div
      className="h-[4px] w-full bg-gradient-to-r from-[#425430] via-[#556B3F] to-[#6A3B6E] border-b border-[#E6C57A]/80"
      aria-hidden="true"
    />
    <div
      className={`w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 bg-transparent transition-all duration-300 ease-out ${
        isScrolled ? 'h-16' : 'h-20'
      }`}
    >
      <OliveVineLogo darkText onNavigate={onNavigate} />

      <nav className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 text-[14px] font-semibold text-[#2E2E2B] whitespace-nowrap">
        {(
          [
            { id: 'about', label: 'About' },
            { id: 'services', label: 'Therapy Service' },
            { id: 'approach', label: 'Approach' },
            { id: 'news', label: 'Articles' },
            { id: 'calm-space', label: 'Calm Space' },
          ] as { id: PageId; label: string }[]
        ).map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id, item.id === 'news' ? null : undefined)}
              className={`relative py-1 transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? "text-[#556B3F] font-bold after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-gradient-to-r after:from-[#556B3F] after:via-[#D4AF5A] after:to-[#6A3B6E]"
                  : 'hover:text-[#6A3B6E]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-3 shrink-0">
        <ExpandingPillButton
          label="Book Appointment"
          variant="olive-deep"
          size="sm"
          icon={<Phone className="w-3.5 h-3.5" />}
          onClick={() => onNavigate('contact')}
          className="hidden sm:inline-flex"
        />

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 text-[#1B1B1B] hover:text-[#556B3F] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </div>

    <div
      aria-hidden={!mobileMenuOpen}
      onClick={() => setMobileMenuOpen(false)}
      className={`lg:hidden fixed inset-0 ${
        isScrolled ? 'top-16' : 'top-20'
      } bg-[#1B2216]/25 backdrop-blur-[2px] transition-opacity duration-300 z-40 ${
        mobileMenuOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
      }`}
    />
    <div
      aria-hidden={!mobileMenuOpen}
      className={`lg:hidden relative z-50 grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] bg-white border-b border-[#E2E2E2] shadow-xl ${
        mobileMenuOpen
          ? 'grid-rows-[1fr] opacity-100'
          : 'grid-rows-[0fr] opacity-0 pointer-events-none border-b-0'
      }`}
    >
      <div className="overflow-hidden">
        <div className="px-6 py-6 space-y-3.5">
          {(
            [
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About & Vision' },
              { id: 'services', label: 'Therapy Service' },
              { id: 'approach', label: 'Our Approach' },
              { id: 'news', label: 'Health News & Articles' },
              { id: 'calm-space', label: 'Calm Space' },
              { id: 'contact', label: 'Book Appointment' },
            ] as { id: PageId; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => onNavigate(item.id)}
              className={`block w-full text-left text-base py-1.5 cursor-pointer ${
                currentPage === item.id
                  ? 'font-extrabold text-[#556B3F]'
                  : 'font-semibold text-[#1B1B1B]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  </header>
);
