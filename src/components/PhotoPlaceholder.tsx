import { useState } from 'react';
import { ImagePlus } from 'lucide-react';

interface PhotoPlaceholderProps {
  src?: string;
  alt: string;
  label: string;
  aspectClass?: string;
  variant?: 'dark' | 'light';
  className?: string;
}

export default function PhotoPlaceholder({
  src,
  alt,
  label,
  aspectClass = 'aspect-[4/3]',
  variant = 'light',
  className = '',
}: PhotoPlaceholderProps) {
  const [hasError, setHasError] = useState(false);

  const showImage = Boolean(src && src.trim().length > 0 && !hasError);

  if (showImage) {
    return (
      <div
        className={`relative overflow-hidden ${aspectClass} ${
          variant === 'dark'
            ? 'bg-[#17171A] border border-[#FAF8F5]/12'
            : 'bg-[#EBE3D9] border border-[#1C1C1F]/12'
        } ${className}`}
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const isDark = variant === 'dark';

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden ${aspectClass} ${
        isDark
          ? 'border border-[#FAF8F5]/14 bg-gradient-to-br from-[#19191D] via-[#121215] to-[#1D1715]'
          : 'border border-[#1C1C1F]/14 bg-gradient-to-br from-[#F3ECE4] via-[#EDE3D7] to-[#E5D7CA]'
      } ${className}`}
      role="img"
      aria-label={`${alt} placeholder`}
    >
      {/* Subtle architectural corner marks */}
      <span
        className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#C69583]/60"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#C69583]/60"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#C69583]/60"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#C69583]/60"
        aria-hidden="true"
      />

      {/* Subtle hairline crossframe */}
      <div
        className={`pointer-events-none absolute inset-6 border border-dashed ${
          isDark ? 'border-[#FAF8F5]/8' : 'border-[#1C1C1F]/10'
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div
          className={`mb-3 flex h-11 w-11 items-center justify-center border ${
            isDark
              ? 'border-[#C69583]/35 bg-[#0B0B0D]/60 text-[#C69583]'
              : 'border-[#C69583]/45 bg-[#FAF8F5]/75 text-[#9D6F5E]'
          }`}
        >
          <ImagePlus className="h-4 w-4 stroke-[1.5]" />
        </div>
        <p
          className={`font-serif text-base font-medium tracking-wide ${
            isDark ? 'text-[#FAF8F5]/85' : 'text-[#1C1C1F]/85'
          }`}
        >
          Photo Placeholder
        </p>
        <p
          className={`mt-1 text-xs ${
            isDark ? 'text-[#A8A097]' : 'text-[#5D5751]'
          }`}
        >
          {label}
        </p>
      </div>
    </div>
  );
}
