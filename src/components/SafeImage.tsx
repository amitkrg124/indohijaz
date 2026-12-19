import React, {useState} from 'react';
import {Compass} from 'lucide-react';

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
        <Compass className="w-7 h-7 text-[#C5A15A] mb-2 opacity-85" strokeWidth={1.35} />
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
