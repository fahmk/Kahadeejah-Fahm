import React, { useState } from 'react';
import { Cpu } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackLabel,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#301912] via-[#4A2C21] to-[#301912] text-[#F3E9DC] p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-lg border border-[#B58B6A]/40 flex items-center justify-center mb-3">
          <Cpu className="w-5 h-5 text-[#B58B6A]" aria-hidden="true" />
        </div>
        <span className="font-display text-lg font-semibold tracking-tight text-[#F3E9DC]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};
