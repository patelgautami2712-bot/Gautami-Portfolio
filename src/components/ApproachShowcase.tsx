import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface ApproachImageItem {
  src: string;
  alt: string;
  label?: string;
}

export interface ApproachSlide {
  id: string;
  label: string;
  description?: string;
  image?: ApproachImageItem;
  images?: ApproachImageItem[];
  customContent?: ReactNode;
}

interface ApproachShowcaseProps {
  slides: ApproachSlide[];
  onOpenMedia: (src: string, alt: string, title?: string) => void;
}

export function ApproachShowcase({ slides, onOpenMedia }: ApproachShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);
  const touchStartX = useRef<number | null>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const activeSlide = slides[activeIndex] ?? slides[0];

  const measureIndicator = () => {
    const activeEl = tabRefs.current[activeIndex];
    if (!tablistRef.current || !activeEl) return;
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    measureIndicator();
  }, [activeIndex, slides.length]);

  useEffect(() => {
    const container = tablistRef.current;
    if (!container) return;
    const handleResize = () => measureIndicator();
    window.addEventListener('resize', handleResize);
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(handleResize);
      ro.observe(container);
    }
    return () => {
      window.removeEventListener('resize', handleResize);
      ro?.disconnect();
    };
  }, [activeIndex]);

  // Reset to first slide if case study changes
  const firstSlideId = slides[0]?.id;
  useEffect(() => {
    setActiveIndex(0);
    setDirection(null);
  }, [firstSlideId]);

  const goToIndex = (nextIndex: number) => {
    const wrapped = (nextIndex + slides.length) % slides.length;
    if (wrapped === activeIndex) return;
    const delta = wrapped - activeIndex;
    if (Math.abs(delta) === slides.length - 1) {
      setDirection(delta < 0 ? 'right' : 'left');
    } else {
      setDirection(delta > 0 ? 'right' : 'left');
    }
    setActiveIndex(wrapped);
  };

  const handlePrev = () => {
    setDirection('left');
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setDirection('right');
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 48) {
      if (diff < 0) handleNext();
      else handlePrev();
    }
  };

  const primaryEnlargeImage = activeSlide?.image ?? activeSlide?.images?.[0];
  const canTopEnlarge = Boolean(primaryEnlargeImage && !activeSlide?.customContent);

  const slideAnimClass =
    direction === 'right'
      ? 'animate-slide-from-right'
      : direction === 'left'
        ? 'animate-slide-from-left'
        : '';

  return (
    <div
      className="w-full"
      onKeyDown={handleKeyDown}
    >
      {/* Controls Bar: Named Segmented Tabs + Left/Right Shift Arrows + Icon-Only Enlarge */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="max-w-full overflow-x-auto pb-1 sm:pb-0">
          <div
            ref={tablistRef}
            role="tablist"
            aria-label="Process artifacts"
            className="relative inline-flex items-center gap-0.5 rounded-full bg-[#E9E9F0] p-1"
          >
            {indicator.ready && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[#FFFFFF] shadow-[0_1px_2px_rgba(4,17,31,0.04)] transition-[transform,width] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateX(${indicator.left}px)`,
                  width: `${indicator.width}px`,
                }}
              />
            )}

            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`approach-panel-${slide.id}`}
                  id={`approach-tab-${slide.id}`}
                  onClick={() => goToIndex(idx)}
                  className={`relative z-10 shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB] sm:px-4 ${
                    isActive
                      ? indicator.ready
                        ? 'text-[#04111F]'
                        : 'bg-[#FFFFFF] text-[#04111F] shadow-[0_1px_2px_rgba(4,17,31,0.04)]'
                      : 'text-[#5B5F63] hover:text-[#04111F]'
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Left / Right Arrows + Icon-Only Enlarge */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F0F1F3] text-[#04111F] transition-colors hover:bg-[#E4E6EA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F0F1F3] text-[#04111F] transition-colors hover:bg-[#E4E6EA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {canTopEnlarge && primaryEnlargeImage && !activeSlide.images && (
            <button
              type="button"
              onClick={() =>
                onOpenMedia(
                  primaryEnlargeImage.src,
                  primaryEnlargeImage.alt,
                  primaryEnlargeImage.label || activeSlide.label,
                )
              }
              aria-label={`Enlarge ${activeSlide.label}`}
              title={`Enlarge ${activeSlide.label}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F0F1F3] text-[#04111F] transition-colors hover:bg-[#E4E6EA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
            >
              <Expand className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Active Slide Content (Full Content Width, No Outer Box) */}
      <div
        id={`approach-panel-${activeSlide.id}`}
        role="tabpanel"
        aria-labelledby={`approach-tab-${activeSlide.id}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="mt-5 w-full overflow-x-clip"
      >
        <div key={activeSlide.id} className={slideAnimClass}>
          {activeSlide.description && (
            <p className="mb-4 max-w-[68ch] text-[15px] leading-[1.65] text-[#5B5F63]">
              {activeSlide.description}
            </p>
          )}

          {activeSlide.customContent && activeSlide.customContent}

          {activeSlide.image && !activeSlide.customContent && (
            <button
              type="button"
              onClick={() =>
                onOpenMedia(
                  activeSlide.image!.src,
                  activeSlide.image!.alt,
                  activeSlide.image!.label || activeSlide.label,
                )
              }
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB]"
              aria-label={`Enlarge ${activeSlide.label}`}
            >
              <ResilientImage
                src={activeSlide.image.src}
                alt={activeSlide.image.alt}
                loading="lazy"
                className="block h-auto w-full rounded-[16px]"
              />
              <span
                aria-hidden="true"
                className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#04111F] opacity-0 shadow-sm backdrop-blur-xs transition-opacity group-hover:opacity-100"
              >
                <Expand className="h-4 w-4" />
              </span>
            </button>
          )}

          {activeSlide.images && activeSlide.images.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {activeSlide.images.map((item) => (
                <figure key={item.src} className="w-full">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenMedia(item.src, item.alt, item.label || activeSlide.label)
                    }
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB]"
                    aria-label={`Enlarge ${item.label || item.alt}`}
                  >
                    <ResilientImage
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="block h-auto w-full rounded-[16px]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#04111F] opacity-0 shadow-sm backdrop-blur-xs transition-opacity group-hover:opacity-100"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </button>
                  {item.label && (
                    <figcaption className="mt-2.5 flex items-center justify-between gap-3">
                      <span className="text-[13px] font-medium text-[#5B5F63]">
                        {item.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenMedia(item.src, item.alt, item.label)}
                        aria-label={`Enlarge ${item.label}`}
                        title={`Enlarge ${item.label}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#5B5F63] transition-colors hover:bg-[#F0F1F3] hover:text-[#04111F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
                      >
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Indicator Dots */}
      <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            tabIndex={-1}
            onClick={() => goToIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
              idx === activeIndex ? 'w-6 bg-[#04111F]' : 'w-1.5 bg-[#D4D6DA] hover:bg-[#A0A5AC]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
