import { ArrowUpRight, Play } from 'lucide-react';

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
  return (
    <div className="overflow-hidden rounded-[20px] bg-[#F0F1F3]">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EAED] bg-[#F0F1F3] px-5 py-3.5 sm:px-6">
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
    </div>
  );
}
