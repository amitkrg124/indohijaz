import React, {useState} from 'react';
import {BRAND_LOGOS} from '../data/siteConfig';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B2F27] via-[#064E3B] to-[#114235] text-[#FAF8F1] p-6 text-center ${className}`}
      >
        <img
          src={BRAND_LOGOS.icon}
          alt=""
          aria-hidden="true"
          className="w-14 h-14 object-contain mb-3 opacity-95"
        />
        <span className="font-serif text-lg tracking-wide text-[#FAF8F1]/95">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
