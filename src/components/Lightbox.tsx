import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface LightboxMedia {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}

interface LightboxProps {
  media: LightboxMedia | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function Lightbox({ media, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    if (!media) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && onPrev) onPrev();
      if (event.key === 'ArrowRight' && onNext) onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [media, onClose, onPrev, onNext]);

  if (!media) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={media.title || media.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#FAFAFA]/80 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close viewer"
        className="fixed top-4 right-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#04111F]/80 bg-white/90 text-[#04111F] transition-colors duration-150 hover:bg-[#04111F] hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB] sm:top-6 sm:right-6"
      >
        <X className="h-5 w-5" />
      </button>

      {onPrev && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous item"
          className="fixed left-3 top-1/2 z-50 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#04111F]/20 bg-white/90 text-[#04111F] shadow-sm transition-colors duration-150 hover:border-[#04111F] hover:bg-white cursor-pointer sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {onNext && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next item"
          className="fixed right-3 top-1/2 z-50 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#04111F]/20 bg-white/90 text-[#04111F] shadow-sm transition-colors duration-150 hover:border-[#04111F] hover:bg-white cursor-pointer sm:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      <div
        className="relative flex max-h-[90vh] max-w-[92vw] flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <ResilientImage
          src={media.src}
          alt={media.alt}
          className="max-h-[82vh] w-auto max-w-full rounded-[16px] object-contain shadow-[0_20px_60px_rgba(4,17,31,0.12)]"
        />
        {(media.title || media.subtitle) && (
          <div className="mt-3.5 text-center">
            {media.title && (
              <p className="font-display text-[15px] font-semibold text-[#04111F]">{media.title}</p>
            )}
            {media.subtitle && (
              <p className="mt-0.5 text-[13px] text-[#5B5F63]">{media.subtitle}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
