import React from 'react';

interface BrandMarkProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/** Minimal geometric eight-point star emblem paired with the IndoHijaz wordmark. */
export const BrandMark: React.FC<BrandMarkProps> = ({tone = 'dark', className = ''}) => {
  const strokeColor = tone === 'light' ? '#C5A15A' : '#064E3B';
  const accentColor = '#C5A15A';
  const textColor = tone === 'light' ? 'text-[#FAF8F1]' : 'text-[#0B2F27]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="7.5"
          y="7.5"
          width="17"
          height="17"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <rect
          x="7.5"
          y="7.5"
          width="17"
          height="17"
          transform="rotate(45 16 16)"
          stroke={accentColor}
          strokeWidth="1.25"
        />
        <circle cx="16" cy="16" r="2.2" fill={strokeColor} />
      </svg>
      <span
        className={`font-serif text-[23px] font-semibold tracking-[0.02em] leading-none ${textColor}`}
      >
        IndoHijaz
      </span>
    </span>
  );
};
