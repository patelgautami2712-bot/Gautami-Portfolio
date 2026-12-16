import { useEffect, useState } from 'react';
import { ArrowUpRight, Expand, Play, X } from 'lucide-react';

interface FigmaPrototypeEmbedProps {
  title: string;
  subtitle?: string;
  embedUrl: string;
  prototypeUrl: string;
}

export function FigmaPrototypeEmbed({
  title,
  subtitle = 'Click through the live Figma prototype directly below',
  embedUrl,
  prototypeUrl,
}: FigmaPrototypeEmbedProps) {
  const [expanded, setExpanded] = useState(false);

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

  return (
    <div className="overflow-hidden rounded-[20px] border border-[#E8EAED] bg-white">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EAED] bg-[#FAFAFA] px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#4513EB]/10 text-[#4513EB]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
          </span>
          <div>
            <p className="text-[14px] font-semibold text-[#04111F]">{title}</p>
            <p className="text-[12px] text-[#717880]">{subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[10px] border border-[#E8EAED] bg-white px-3 py-1.5 text-[12px] font-medium text-[#04111F] transition-colors hover:border-[#D4D4D4] hover:bg-[#F0F1F3] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Expand</span>
          </button>

          <a
            href={prototypeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[10px] bg-[#04111F] px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-[#4513EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
          >
            <span>Open in Figma</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Embedded Prototype Viewport */}
      <div className="h-[460px] w-full bg-[#F0F1F3] sm:h-[580px] lg:h-[640px]">
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>

      {/* Fullscreen Modal */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} fullscreen prototype`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setExpanded(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04111F]/80 p-3 backdrop-blur-sm sm:p-6"
        >
          <div className="flex h-[90dvh] w-full max-w-[1280px] flex-col overflow-hidden rounded-[18px] border border-[#E8EAED] bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-[#E8EAED] bg-[#FAFAFA] px-5 py-3.5">
              <strong className="truncate text-[14px] font-semibold text-[#04111F]">
                {title}
              </strong>
              <div className="flex items-center gap-2">
                <a
                  href={prototypeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[9px] border border-[#E8EAED] bg-white px-3 py-1.5 text-[12px] font-medium text-[#04111F] transition-colors hover:border-[#4513EB] hover:text-[#4513EB]"
                >
                  <span>Open in Figma</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[9px] border border-[#E8EAED] bg-white px-3 py-1.5 text-[12px] font-medium text-[#04111F] hover:bg-[#F0F1F3] cursor-pointer"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#F0F1F3]">
              <iframe
                src={embedUrl}
                title={`${title} fullscreen`}
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
