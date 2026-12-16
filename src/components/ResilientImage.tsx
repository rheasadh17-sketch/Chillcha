import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackGradientClass?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'CHILLCHA',
  fallbackGradientClass = 'from-cream-deep via-cream-soft to-peach/25',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    const isDecorative = alt === '';
    return (
      <div
        role={isDecorative ? undefined : 'img'}
        aria-label={isDecorative ? undefined : alt}
        aria-hidden={isDecorative ? true : undefined}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br ${fallbackGradientClass} p-6 text-center ${className}`}
      >
        <BrandMark className="scale-90 opacity-85" />
        <span className="font-display text-sm font-semibold text-charcoal/75">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
