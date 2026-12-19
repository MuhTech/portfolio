import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-[#1B1B21] via-[#151519] to-[#0B0B0D] px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(201,164,92,0.22),transparent_55%)] opacity-30"
        />
        <ImageOff className="relative h-6 w-6 text-[#C9A45C]/80" aria-hidden="true" />
        <span className="relative font-display text-lg text-[#F5F3EF]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#151519] ${className}`}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#151519] via-[#1B1B21] to-[#0B0B0D]"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${imgClassName} transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
