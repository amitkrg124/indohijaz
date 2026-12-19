import React from 'react';
import {BRAND_LOGOS} from '../data/siteConfig';

export type BrandMarkVariant = 'horizontal' | 'emblem' | 'icon';

interface BrandMarkProps {
  variant?: BrandMarkVariant;
  tone?: 'dark' | 'light';
  size?: 'nav' | 'footer' | 'card' | 'seal' | 'sm';
  className?: string;
}

/**
 * Renders the appropriate official IndoHijaz Pvt. Ltd. logo variant
 * with calibrated cropping/sizing so the artwork itself reads boldly
 * despite transparent padding inside the source PNGs.
 * On dark surfaces (`tone="light"`), wraps green-text marks in a crisp
 * warm-ivory plaque; the `icon` variant already sits on deep emerald.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'horizontal',
  tone = 'dark',
  size = 'nav',
  className = '',
}) => {
  if (variant === 'icon') {
    const dim =
      size === 'seal'
        ? 'w-20 h-20 sm:w-24 sm:h-24'
        : size === 'card'
          ? 'w-16 h-16'
          : size === 'sm'
            ? 'w-10 h-10'
            : 'w-12 h-12';

    return (
      <img
        src={BRAND_LOGOS.icon}
        alt="IndoHijaz IH Emblem"
        className={`${dim} object-contain select-none shrink-0 drop-shadow-sm ${className}`}
        draggable={false}
      />
    );
  }

  if (variant === 'emblem') {
    const heightClass =
      size === 'footer'
        ? 'h-32 sm:h-36'
        : size === 'card'
          ? 'h-36 sm:h-44'
          : 'h-28 sm:h-32';

    const img = (
      <img
        src={BRAND_LOGOS.emblem}
        alt="IndoHijaz Pvt. Ltd. Emblem"
        className={`${heightClass} w-auto object-contain select-none block -my-4`}
        draggable={false}
      />
    );

    if (tone === 'light') {
      return (
        <span
          className={`inline-flex items-center justify-center bg-[#FAF8F1] px-5 py-4 rounded-sm shadow-sm overflow-hidden shrink-0 ${className}`}
        >
          {img}
        </span>
      );
    }

    return (
      <span className={`inline-flex items-center overflow-hidden shrink-0 ${className}`}>
        {img}
      </span>
    );
  }

  // Primary horizontal lockup (`Logo__2__7960970d.png` — 94% x 64% visible fill)
  const navImgClass =
    size === 'footer'
      ? 'h-24 sm:h-28 -my-4'
      : size === 'card'
        ? 'h-24 sm:h-28 -my-4'
        : 'h-[76px] sm:h-[88px] lg:h-[98px] -my-3.5 sm:-my-4';

  const img = (
    <img
      src={BRAND_LOGOS.horizontal}
      alt="IndoHijaz Pvt. Ltd. — Hajj & Umrah Travel Services"
      className={`${navImgClass} w-auto object-contain select-none block`}
      draggable={false}
    />
  );

  if (tone === 'light') {
    return (
      <span
        className={`inline-flex items-center bg-[#FAF8F1] px-4 py-3 rounded-sm shadow-sm overflow-hidden shrink-0 ${className}`}
      >
        {img}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center overflow-hidden shrink-0 ${className}`}>
      {img}
    </span>
  );
};
