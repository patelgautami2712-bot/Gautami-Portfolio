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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04111F]/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close viewer"
        className="fixed top-4 right-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#04111F] shadow-lg transition-transform duration-150 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:top-6 sm:right-6"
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
          className="fixed left-3 top-1/2 z-50 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#04111F] shadow-lg transition-transform duration-150 hover:scale-105 cursor-pointer sm:left-6"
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
          className="fixed right-3 top-1/2 z-50 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#04111F] shadow-lg transition-transform duration-150 hover:scale-105 cursor-pointer sm:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      <div
        className="relative flex max-h-[88vh] max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-2xl sm:p-3">
          <ResilientImage
            src={media.src}
            alt={media.alt}
            className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain"
          />
        </div>
        {(media.title || media.subtitle) && (
          <div className="mt-4 text-center text-white">
            {media.title && (
              <p className="font-display text-[17px] font-semibold">{media.title}</p>
            )}
            {media.subtitle && (
              <p className="mt-0.5 text-[13px] text-white/75">{media.subtitle}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
