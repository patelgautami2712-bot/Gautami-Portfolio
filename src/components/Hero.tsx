import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROFILE, type RoutePath } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onNavigate: (path: RoutePath) => void;
  onContactClick: () => void;
}

export function Hero({ onNavigate, onContactClick }: HeroProps) {
  const [isHopping, setIsHopping] = useState(false);

  const triggerHop = () => {
    setIsHopping(false);
    requestAnimationFrame(() => setIsHopping(true));
  };

  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-12 lg:px-12 lg:pt-20 lg:pb-14">
      <div className="max-w-2xl">
        <button
          type="button"
          onClick={triggerHop}
          onAnimationEnd={() => setIsHopping(false)}
          title="RAWRRRRR!"
          aria-label="Pixel T-Rex mascot — click to hop"
          className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E8EAED] bg-white p-2.5 shadow-[0_2px_10px_rgba(4,17,31,0.03)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB] ${
            isHopping ? 'animate-dino-hop' : ''
          }`}
        >
          <ResilientImage
            src={PORTFOLIO_PROFILE.dinoImage}
            alt={PORTFOLIO_PROFILE.dinoAlt}
            className="h-full w-full object-contain"
          />
        </button>

        <h1 className="font-display text-[34px] font-semibold leading-[1.15] tracking-tight text-[#04111F] sm:text-[40px] [text-wrap:balance]">
          {PORTFOLIO_PROFILE.name}
        </h1>

        <p className="mt-3.5 max-w-[56ch] text-[16px] leading-[1.6] text-[#5B5F63] sm:text-[18px]">
          {PORTFOLIO_PROFILE.tagline}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/case-studies/bringing-clarity-to-construction')}
            className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center gap-2 rounded-full bg-[#04111F] px-5 py-2.5 text-[14px] font-medium text-white transition-all duration-150 hover:bg-[#4513EB] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
          >
            <span>My latest work</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onContactClick}
            className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center justify-center rounded-full border border-[#E8EAED] bg-[#F0F1F3] px-5 py-2.5 text-[14px] font-medium text-[#04111F] transition-colors duration-150 hover:bg-[#E8EAED] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
          >
            Get in touch
          </button>
        </div>
      </div>
    </section>
  );
}
