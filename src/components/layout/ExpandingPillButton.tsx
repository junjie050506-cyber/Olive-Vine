import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export type PillButtonVariant =
  | 'sage-olive'
  | 'cream-olive'
  | 'cream-plum'
  | 'olive-deep'
  | 'lavender';
export type PillButtonSize = 'sm' | 'md' | 'lg';

interface ExpandingPillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: React.ReactNode;
  variant?: PillButtonVariant;
  size?: PillButtonSize;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

const SIZE_CLASSES: Record<PillButtonSize, string> = {
  sm: 'h-[38px] pl-4 pr-[44px] text-[11px] [--btn-circle:1.875rem]',
  md: 'h-[44px] pl-6 pr-[52px] text-xs [--btn-circle:2.25rem]',
  lg: 'h-[48px] pl-6 pr-[56px] text-xs sm:text-[13px] [--btn-circle:2.5rem]',
};

/**
 * Reusable pill CTA button where the right circular icon badge expands smoothly
 * across the capsule track on hover/focus-visible.
 */
export const ExpandingPillButton: React.FC<ExpandingPillButtonProps> = ({
  label,
  variant = 'sage-olive',
  size = 'md',
  fullWidth = false,
  icon,
  className = '',
  type = 'button',
  ...rest
}) => (
  <button
    type={type}
    data-variant={variant}
    className={`ov-expand-btn font-bold uppercase tracking-[0.16em] whitespace-nowrap cursor-pointer shadow-[0_8px_22px_rgba(43,55,32,0.14)] ${
      fullWidth ? 'w-full justify-center' : 'justify-start'
    } ${SIZE_CLASSES[size]} ${className}`}
    {...rest}
  >
    <span aria-hidden="true" className="ov-expand-fill" />
    <span className="ov-expand-label">{label}</span>
    <span
      aria-hidden="true"
      data-icon-kind={icon ? 'custom' : 'arrow'}
      className="ov-expand-icon"
    >
      {icon ?? <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />}
    </span>
  </button>
);
