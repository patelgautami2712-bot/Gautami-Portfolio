import { useEffect, useRef, useState } from 'react';
import { ChevronsLeftRight, Expand, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface ComparisonItem {
  image: string;
  label: string;
  alt?: string;
}

interface BeforeAfterSliderProps {
  before: ComparisonItem;
  after: ComparisonItem;
  defaultPosition?: number;
}

export function BeforeAfterSlider({
  before,
  after,
  defaultPosition = 50,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(defaultPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const modalStageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [expanded]);

  const updateFromClientX = (clientX: number, targetEl: HTMLDivElement | null) => {
    if (!targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(100, Math.max(0, raw));
    setPosition(clamped);
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    targetEl: HTMLDivElement | null,
  ) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX, targetEl);
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLDivElement>,
    targetEl: HTMLDivElement | null,
  ) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX, targetEl);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleHandleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(0, prev - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(100, prev + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  const renderStage = (
    refObj: React.RefObject<HTMLDivElement | null>,
    heightClass: string,
  ) => (
    <div
      ref={refObj}
      onPointerDown={(e) => handlePointerDown(e, refObj.current)}
      onPointerMove={(e) => handlePointerMove(e, refObj.current)}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full select-none overflow-hidden bg-[#FAFAFA] touch-none cursor-ew-resize ${heightClass}`}
    >
      {/* After Layer (Right / Underneath): Revised Information Architecture */}
      <div className="absolute inset-0 flex items-center justify-center bg-[#FAFAFA] p-4 sm:p-6">
        <ResilientImage
          src={after.image}
          alt={after.alt ?? after.label}
          className="h-full w-full object-contain pointer-events-none"
        />
      </div>

      {/* Before Layer (Left / Clipped Top): Initial Information architecture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-[#FAFAFA] p-4 sm:p-6"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <ResilientImage
          src={before.image}
          alt={before.alt ?? before.label}
          className="h-full w-full object-contain pointer-events-none"
        />
      </div>

      {/* Corner Labels inside Stage */}
      <div
        className={`pointer-events-none absolute top-3 left-3 z-10 rounded-lg border border-[#E8EAED] bg-white/95 px-2.5 py-1 text-[12px] font-medium text-[#04111F] shadow-xs backdrop-blur-xs transition-opacity duration-150 sm:top-4 sm:left-4 ${
          position < 14 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {before.label}
      </div>

      <div
        className={`pointer-events-none absolute top-3 right-3 z-10 rounded-lg border border-[#E8EAED] bg-white/95 px-2.5 py-1 text-[12px] font-medium text-[#04111F] shadow-xs backdrop-blur-xs transition-opacity duration-150 sm:top-4 sm:right-4 ${
          position > 86 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {after.label}
      </div>

      {/* Vertical Divider Line + Drag Handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label={`Compare ${before.label} and ${after.label}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onKeyDown={handleHandleKeyDown}
        onClick={(e) => e.stopPropagation()}
        style={{ left: `${position}%` }}
        className="absolute inset-y-0 z-20 -translate-x-1/2 focus-visible:outline-none group"
      >
        <div
          className={`mx-auto h-full w-[2px] transition-colors ${
            isDragging ? 'bg-[#4513EB]' : 'bg-[#04111F] group-hover:bg-[#4513EB]'
          }`}
        />
        <div
          className={`absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-white text-[#04111F] shadow-md transition-all ${
            isDragging
              ? 'scale-105 border-[#4513EB] text-[#4513EB] ring-3 ring-[#4513EB]/20'
              : 'border-[#E8EAED] group-hover:border-[#4513EB] group-hover:text-[#4513EB] group-focus-visible:border-[#4513EB] group-focus-visible:ring-3 group-focus-visible:ring-[#4513EB]/25'
          }`}
        >
          <ChevronsLeftRight className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>
    </div>
  );

  return (
    <figure className="overflow-hidden rounded-[20px] border border-[#E8EAED] bg-white">
      {/* Top Bar: Quick Jump Pills + Expand */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EAED] bg-[#F0F1F3]/60 px-4 py-3 sm:px-5">
        <div
          role="group"
          aria-label="Quick comparison presets"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            onClick={() => setPosition(100)}
            className={`rounded-lg px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
              position >= 90
                ? 'bg-[#04111F] text-white'
                : 'border border-[#E8EAED] bg-white text-[#5B5F63] hover:text-[#04111F]'
            }`}
          >
            {before.label}
          </button>

          <button
            type="button"
            onClick={() => setPosition(0)}
            className={`rounded-lg px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
              position <= 10
                ? 'bg-[#04111F] text-white'
                : 'border border-[#E8EAED] bg-white text-[#5B5F63] hover:text-[#04111F]'
            }`}
          >
            {after.label}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-label="Expand Information Architecture comparison"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E8EAED] bg-white text-[#04111F] transition-colors hover:border-[#D4D4D4] hover:bg-[#FAFAFA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
        >
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Interactive Slider Stage */}
      {renderStage(stageRef, 'h-[280px] sm:h-[360px] md:h-[410px]')}

      {/* Caption Footer */}
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8EAED] px-5 py-3 text-[13px] text-[#5B5F63]">
        <span className="font-medium">
          {before.label} vs. {after.label}
        </span>
        <span className="text-[12px] text-[#717880]">Slide horizontally to compare</span>
      </figcaption>

      {/* Fullscreen Comparison Modal */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${before.label} and ${after.label} comparison`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setExpanded(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04111F]/80 p-3 backdrop-blur-sm sm:p-6"
        >
          <div className="flex h-[88dvh] w-full max-w-[1280px] flex-col overflow-hidden rounded-[18px] border border-[#E8EAED] bg-white shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EAED] bg-[#FAFAFA] px-5 py-3.5">
              <strong className="text-[14px] font-semibold text-[#04111F]">
                {before.label} · {after.label}
              </strong>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPosition(100)}
                  className={`rounded-lg px-2.5 py-1 text-[12px] font-medium cursor-pointer ${
                    position >= 90
                      ? 'bg-[#04111F] text-white'
                      : 'border border-[#E8EAED] bg-white text-[#5B5F63] hover:text-[#04111F]'
                  }`}
                >
                  {before.label}
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(0)}
                  className={`rounded-lg px-2.5 py-1 text-[12px] font-medium cursor-pointer ${
                    position <= 10
                      ? 'bg-[#04111F] text-white'
                      : 'border border-[#E8EAED] bg-white text-[#5B5F63] hover:text-[#04111F]'
                  }`}
                >
                  {after.label}
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="ml-1 inline-flex min-h-[34px] items-center gap-1.5 rounded-[9px] border border-[#E8EAED] bg-white px-3 py-1 text-[12px] font-medium text-[#04111F] hover:bg-[#F0F1F3] cursor-pointer"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-hidden">
              {renderStage(modalStageRef, 'h-full')}
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}
