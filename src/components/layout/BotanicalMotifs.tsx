import React from 'react';
import pageWatercolorBackdropImg from '../../assets/images/page_watercolor_filigree_backdrop.jpg';
import watercolorOliveGoldBranchImg from '../../assets/images/watercolor_olive_gold_branch.png';
import watercolorDoveImg from '../../assets/images/watercolor_dove.png';
import watercolorLavenderOliveImg from '../../assets/images/watercolor_lavender_olive.png';

interface OliveBranchSvgProps {
  className?: string;
  flipX?: boolean;
  tone?: 'olive' | 'lavender' | 'light' | 'gold';
}

/**
 * Painterly botanical olive & gold-filigree watercolor sprig for Olive & Vine stationery.
 */
export const OliveBranchSvg: React.FC<OliveBranchSvgProps> = ({
  className = '',
  flipX = false,
  tone = 'olive',
}) => {
  const toneFilter =
    tone === 'gold'
      ? 'saturate(1.08) contrast(1.04)'
      : tone === 'light'
        ? 'brightness(1.12) saturate(0.92)'
        : 'saturate(1.02)';

  return (
    <img
      src={watercolorOliveGoldBranchImg}
      alt=""
      aria-hidden="true"
      className={`select-none h-auto object-contain ${className}`}
      style={{
        transform: flipX ? 'scaleX(-1)' : undefined,
        filter: toneFilter,
      }}
    />
  );
};

/**
 * Hand-painted sky-blue watercolor dove soaring gently alongside Olive & Vine's branches.
 */
export const WatercolorDove: React.FC<{
  className?: string;
  flipX?: boolean;
}> = ({ className = '', flipX = false }) => (
  <img
    src={watercolorDoveImg}
    alt=""
    aria-hidden="true"
    className={`select-none h-auto object-contain ${className}`}
    style={flipX ? { transform: 'scaleX(-1)' } : undefined}
  />
);

/**
 * Hand-painted lavender & golden-olive watercolor bouquet with soft mist edges.
 */
export const LavenderSprigSvg: React.FC<{
  className?: string;
  flipX?: boolean;
}> = ({ className = '', flipX = false }) => (
  <img
    src={watercolorLavenderOliveImg}
    alt=""
    aria-hidden="true"
    className={`select-none h-auto object-contain ${className}`}
    style={flipX ? { transform: 'scaleX(-1)' } : undefined}
  />
);

/**
 * Brand Identity Page 7 Section & Divider Styles (leaf, filigree, dots, star).
 */
export const GoldLeafDivider: React.FC<{
  className?: string;
  align?: 'center' | 'left';
  light?: boolean;
  variant?: 'leaf' | 'filigree' | 'dots' | 'star';
}> = ({ className = '', align = 'center', light = false, variant = 'leaf' }) => {
  const gradLeft = light
    ? 'from-transparent via-[#E6C57A]/75 to-[#E6C57A]'
    : 'from-transparent via-[#C8A24A]/70 to-[#DFBD69]';
  const gradRight = light
    ? 'from-transparent via-[#E6C57A]/75 to-[#E6C57A]'
    : 'from-transparent via-[#C8A24A]/70 to-[#DFBD69]';

  return (
    <div
      className={`flex items-center gap-3 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      } ${className}`}
      aria-hidden="true"
    >
      <span className={`h-[1.2px] w-14 sm:w-24 bg-gradient-to-r ${gradLeft}`} />
      {variant === 'leaf' && (
        <svg viewBox="0 0 42 20" className="w-8 h-4 shrink-0" fill="none">
          <path
            d="M21 17C21 12 19 8 11 5C11 11 15 16 21 17Z"
            fill={light ? '#E6C57A' : '#8FA473'}
            stroke={light ? '#F5E4B7' : '#C8A24A'}
            strokeWidth="0.9"
          />
          <path
            d="M21 17C21 12 23 8 31 5C31 11 27 16 21 17Z"
            fill={light ? '#DFBD69' : '#A8B997'}
            stroke={light ? '#F5E4B7' : '#C8A24A'}
            strokeWidth="0.9"
          />
          <path
            d="M21 17C23 11 22 5 21 2C20 5 19 11 21 17Z"
            fill={light ? '#F5E4B7' : '#D4AF5A'}
          />
        </svg>
      )}
      {variant === 'filigree' && (
        <svg viewBox="0 0 46 20" className="w-9 h-4 shrink-0" fill="none">
          <path
            d="M4 10C10 4 15 4 23 10C31 16 36 16 42 10C36 4 31 4 23 10C15 16 10 16 4 10Z"
            stroke={light ? '#F5E4B7' : '#C8A24A'}
            strokeWidth="1.2"
          />
          <circle cx="23" cy="10" r="2.2" fill={light ? '#E6C57A' : '#D4AF5A'} />
        </svg>
      )}
      {variant === 'dots' && (
        <span className="inline-flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DFBD69]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#C8A24A]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#DFBD69]" />
        </span>
      )}
      {variant === 'star' && (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none">
          <path
            d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
            fill={light ? '#F5E4B7' : '#D4AF5A'}
            stroke={light ? '#E6C57A' : '#C8A24A'}
            strokeWidth="0.8"
          />
        </svg>
      )}
      <span className={`h-[1.2px] w-14 sm:w-24 bg-gradient-to-l ${gradRight}`} />
    </div>
  );
};

/**
 * Page 7 Metallic Honey Gold Mindful Profile & Heart-Brain Filigree Silhouette.
 */
export const MindfulProfileGoldSvg: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 220 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ov-profile-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#DFBD69" stopOpacity="0.85" />
        <stop offset="65%" stopColor="#C8A24A" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#E6C57A" stopOpacity="0.15" />
      </linearGradient>
    </defs>
    {/* Minimalist Profile Line Silhouette */}
    <path
      d="M78 240 C86 205, 84 185, 62 175 C52 170, 50 160, 56 150 C48 145, 48 136, 55 129 C40 124, 34 114, 48 96 C54 62, 78 30, 124 28 C168 26, 196 58, 194 106 C192 146, 174 176, 166 238"
      stroke="url(#ov-profile-gold)"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Delicate Heart-Brain Botanical Line Motif */}
    <path
      d="M122 108 C102 96, 94 74, 108 60 C118 50, 128 58, 130 68 C132 58, 142 50, 152 60 C166 74, 158 96, 138 108 C132 112, 128 112, 122 108 Z"
      stroke="url(#ov-profile-gold)"
      strokeWidth="1.25"
    />
    <path
      d="M110 76 C122 72, 126 84, 130 94 C134 84, 138 72, 150 76"
      stroke="url(#ov-profile-gold)"
      strokeWidth="0.95"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Page 7 Flowing Silk & Olive Branch Wave Divider traced with Metallic Honey Gold.
 */
export const WaveRibbonDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div className={`pointer-events-none select-none w-full overflow-hidden ${className}`} aria-hidden="true">
    <svg viewBox="0 0 1200 84" preserveAspectRatio="none" className="w-full h-12 sm:h-16">
      <defs>
        <linearGradient id="ov-silk-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C8B6DA" stopOpacity="0" />
          <stop offset="25%" stopColor="#E6D9F3" stopOpacity="0.56" />
          <stop offset="52%" stopColor="#CFE6DD" stopOpacity="0.42" />
          <stop offset="78%" stopColor="#C8B6DA" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#C8B6DA" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ov-sage-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A8B997" stopOpacity="0" />
          <stop offset="45%" stopColor="#A8B997" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#A8B997" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ov-gold-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E6C57A" stopOpacity="0" />
          <stop offset="22%" stopColor="#DFBD69" stopOpacity="0.78" />
          <stop offset="50%" stopColor="#C8A24A" stopOpacity="0.92" />
          <stop offset="78%" stopColor="#E6C57A" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#E6C57A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 44 C260 14, 480 74, 760 36 C960 8, 1090 54, 1200 30 L1200 62 C1070 76, 920 34, 730 58 C470 88, 240 32, 0 64 Z"
        fill="url(#ov-silk-grad)"
      />
      <path
        d="M0 54 C300 22, 540 76, 860 40 C1020 22, 1110 56, 1200 42 L1200 72 C1040 80, 880 46, 620 68 C360 88, 180 46, 0 70 Z"
        fill="url(#ov-sage-grad)"
      />
      <path
        d="M0 44 C260 14, 480 74, 760 36 C960 8, 1090 54, 1200 30"
        fill="none"
        stroke="url(#ov-gold-line)"
        strokeWidth="1.5"
      />
      <path
        d="M0 58 C240 30, 470 78, 730 50 C920 28, 1070 68, 1200 48"
        fill="none"
        stroke="url(#ov-gold-line)"
        strokeWidth="1.0"
      />
      {/* Delicate Center Olive Twig Accent Along Silk Wave (Page 7 Section Divider) */}
      <g transform="translate(572 32) scale(0.72)">
        <path d="M0 24C22 18 46 10 74 4" stroke="#6F8258" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
        <path d="M18 19C10 10 14 2 24 0C30 7 28 14 18 19Z" fill="#8FA473" opacity="0.82" />
        <path d="M36 14C46 20 58 18 66 10C56 6 44 8 36 14Z" fill="#556B3F" opacity="0.72" />
        <path d="M54 9C49 0 56 -6 66 -4C67 3 62 7 54 9Z" fill="#A8B997" opacity="0.86" />
      </g>
    </svg>
  </div>
);

/**
 * Layered Organic Double-Wave Section Divider (inspired by flowing layered wave curves)
 * rendered in Olive & Vine's translucent lavender, sage, and honey-gold tones.
 */
export const OrganicLayeredWaveDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div className={`pointer-events-none select-none w-full overflow-hidden ${className}`} aria-hidden="true">
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-20 sm:h-28">
      <defs>
        <linearGradient id="ov-lw-sage" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A8B997" stopOpacity="0" />
          <stop offset="18%" stopColor="#CFE6DD" stopOpacity="0.46" />
          <stop offset="52%" stopColor="#A8B997" stopOpacity="0.34" />
          <stop offset="84%" stopColor="#CFE6DD" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#A8B997" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ov-lw-lavender" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C8B6DA" stopOpacity="0" />
          <stop offset="20%" stopColor="#E6D9F3" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#C8B6DA" stopOpacity="0.42" />
          <stop offset="85%" stopColor="#D7C5E8" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#C8B6DA" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ov-lw-plum" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9A79AE" stopOpacity="0" />
          <stop offset="35%" stopColor="#B89DCA" stopOpacity="0.30" />
          <stop offset="72%" stopColor="#8E6BA3" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#9A79AE" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ov-lw-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E6C57A" stopOpacity="0" />
          <stop offset="18%" stopColor="#DFBD69" stopOpacity="0.62" />
          <stop offset="52%" stopColor="#C8A24A" stopOpacity="0.82" />
          <stop offset="84%" stopColor="#E6C57A" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#E6C57A" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Layer 1: Flowing mist-sage underwave */}
      <path
        d="M 0 54 C 240 112, 480 42, 780 68 C 1020 88, 1240 24, 1440 46 L 1440 84 C 1210 56, 980 114, 720 90 C 440 64, 210 118, 0 74 Z"
        fill="url(#ov-lw-sage)"
      />

      {/* Layer 2: Interlocking lavender wave crest */}
      <path
        d="M 0 68 C 220 96, 460 16, 760 46 C 1040 74, 1250 18, 1440 34 L 1440 94 C 1220 118, 990 48, 720 76 C 450 104, 210 38, 0 82 Z"
        fill="url(#ov-lw-lavender)"
      />

      {/* Layer 3: Sculpted foreground plum-lavender swell */}
      <path
        d="M 460 66 C 650 32, 920 16, 1185 44 C 1315 58, 1390 48, 1440 38 L 1440 74 C 1340 102, 1145 84, 920 62 C 735 44, 590 74, 460 66 Z"
        fill="url(#ov-lw-plum)"
      />

      {/* Delicate metallic gold contour lines along wave edges */}
      <path
        d="M 0 68 C 220 96, 460 16, 760 46 C 1040 74, 1250 18, 1440 34"
        fill="none"
        stroke="url(#ov-lw-gold)"
        strokeWidth="1.35"
      />
      <path
        d="M 0 74 C 210 118, 440 64, 720 90 C 980 114, 1210 56, 1440 84"
        fill="none"
        stroke="url(#ov-lw-gold)"
        strokeWidth="0.95"
      />
    </svg>
  </div>
);

interface EditorialEyebrowProps {
  label: string;
  tone?: 'olive' | 'lavender';
  align?: 'center' | 'left';
  light?: boolean;
  className?: string;
}

/**
 * Tracked serif caption flanked by Honey Gold botanical rules (matching the Brand Identity divider).
 */
export const EditorialEyebrow: React.FC<EditorialEyebrowProps> = ({
  label,
  tone = 'olive',
  align = 'center',
  light = false,
  className = '',
}) => {
  const textColor = light
    ? 'text-[#F9F4E8]'
    : tone === 'lavender'
      ? 'text-[#6A3B6E]'
      : 'text-[#556B3F]';

  return (
    <div
      className={`inline-flex items-center gap-2.5 sm:gap-3 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      } ${className}`}
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        <span className="h-[1.5px] w-8 sm:w-12 bg-gradient-to-r from-transparent via-[#C8A24A] to-[#E6C57A]" />
        <span className="w-2 h-2 rotate-45 bg-[#D4AF5A] rounded-[1px] shadow-[0_0_6px_rgba(230,197,122,0.55)]" />
      </span>
      <span
        className={`font-editorial text-[12px] sm:text-[13.5px] font-semibold uppercase tracking-[0.26em] ${textColor}`}
      >
        {label}
      </span>
      {align === 'center' && (
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          <span className="w-2 h-2 rotate-45 bg-[#D4AF5A] rounded-[1px] shadow-[0_0_6px_rgba(230,197,122,0.55)]" />
          <span className="h-[1.5px] w-8 sm:w-12 bg-gradient-to-l from-transparent via-[#C8A24A] to-[#E6C57A]" />
        </span>
      )}
    </div>
  );
};

interface WatercolorCloudProps {
  className?: string;
  variant?: 'lavender' | 'sage' | 'mixed';
}

/**
 * Decorative watercolor cloud slot (intentionally omitted so the global filigree floral backdrop remains unobstructed).
 */
export const WatercolorCloud: React.FC<WatercolorCloudProps> = () => null;

/**
 * Full-viewport painterly watercolor lavender & olive floral page canvas backdrop.
 */
export const PageWatercolorBackdrop: React.FC = () => (
  <div
    className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none transform-gpu"
    style={{ contain: 'strict' }}
    aria-hidden="true"
  >
    <img
      src={pageWatercolorBackdropImg}
      alt=""
      decoding="async"
      fetchPriority="high"
      className="w-full h-full object-cover object-center opacity-[0.86]"
    />
    {/* Subtle center parchment luminizer so scrolled body text and cards stay crystal crisp */}
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 72% 72% at 50% 50%, rgba(250, 246, 238, 0.28) 0%, rgba(250, 246, 238, 0.04) 70%, transparent 100%)',
      }}
    />
  </div>
);
