import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROFILE, type RoutePath } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onNavigate: (path: RoutePath) => void;
  onContactClick: () => void;
}

const DINO_NOTES = [
  "HI! I'M A PRODUCT DESIGNER.",
  'UX THINKING, UI CRAFTING.',
  'RESEARCH BEFORE PIXELS.',
  'TURNING COMPLEXITY INTO CLARITY.',
  'WIREFRAMES, FLOWS & PROTOTYPES.',
  'OBSESSED WITH THE LITTLE DETAILS.',
  'EXPLORING AI-POWERED DESIGN.',
  'ALWAYS CURIOUS. ALWAYS CREATING.',
];

export function Hero({ onNavigate, onContactClick }: HeroProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isHopping, setIsHopping] = useState(false);
  const [noteIndex, setNoteIndex] = useState<number | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({
      rx: -ny * 6,
      ry: nx * 7,
      tx: nx * 6,
      ty: ny * 4,
    });
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 });
  };

  const handleDinoClick = () => {
    setIsHopping(false);
    requestAnimationFrame(() => setIsHopping(true));
    setNoteIndex((prev) => (prev === null ? 0 : (prev + 1) % DINO_NOTES.length));
  };

  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-5 pb-7 sm:px-8 sm:pt-6 sm:pb-8 md:pt-7 md:pb-10 lg:px-12 lg:pt-8 lg:pb-11">
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:items-stretch md:gap-8 lg:gap-10">
        {/* Left column: Introduction & CTA */}
        <div className="md:col-span-7 flex flex-col justify-center">
          <h1 className="font-display text-[34px] font-semibold leading-[1.06] tracking-tight text-[#04111F] sm:text-[38px] md:text-[42px] lg:text-[48px] xl:text-[52px] [text-wrap:balance]">
            {PORTFOLIO_PROFILE.name}
          </h1>

          <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.55] text-[#5B5F63] sm:text-[16px] md:mt-3.5 lg:text-[18px] [text-wrap:balance]">
            {PORTFOLIO_PROFILE.tagline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-6 lg:gap-3">
            <button
              type="button"
              onClick={() =>
                onNavigate('/case-studies/bringing-clarity-to-construction')
              }
              className="group inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center rounded-full bg-[#04111F] px-5 py-2.5 text-[14px] font-medium text-white transition-all duration-200 ease-out hover:bg-[#0B1A2B] hover:pr-4 focus-visible:bg-[#0B1A2B] focus-visible:pr-4 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
            >
              <span>My latest work</span>
              <span
                aria-hidden="true"
                className="flex h-4 w-0 items-center justify-center overflow-hidden opacity-0 transition-all duration-200 ease-out group-hover:ml-2 group-hover:w-4 group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:w-4 group-focus-visible:opacity-100"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 shrink-0 scale-75 transition-transform duration-200 ease-out group-hover:scale-100 group-focus-visible:scale-100"
                >
                  <path d="M12 2.5C12.9 8.1 15.9 11.1 21.5 12C15.9 12.9 12.9 15.9 12 21.5C11.1 15.9 8.1 12.9 2.5 12C8.1 11.1 11.1 8.1 12 2.5Z" />
                </svg>
              </span>
            </button>

            <button
              type="button"
              onClick={onContactClick}
              className="group inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center rounded-full bg-[#F0F1F3] px-5 py-2.5 text-[14px] font-medium text-[#04111F] transition-all duration-200 ease-out hover:bg-[#E7E8EC] hover:pr-2.5 focus-visible:bg-[#E7E8EC] focus-visible:pr-2.5 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
            >
              <span>Get in touch</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-0 items-center justify-center overflow-hidden rounded-full bg-[#04111F] text-white opacity-0 transition-all duration-200 ease-out group-hover:ml-2.5 group-hover:w-7 group-hover:opacity-100 group-focus-visible:ml-2.5 group-focus-visible:w-7 group-focus-visible:opacity-100"
              >
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </span>
            </button>
          </div>
        </div>

        {/* Right column: Interactive Dinosaur Study Illustration matched to left block height */}
        <div className="relative flex flex-col items-center md:col-span-5 md:items-end">
          <div
            ref={stageRef}
            onPointerEnter={() => setIsHovered(true)}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative flex flex-col items-center md:absolute md:inset-y-0 md:right-0 md:items-end"
          >
            {/* Interactive speech bubble triggered on click */}
            <div
              aria-live="polite"
              className={`pointer-events-none absolute -top-2 right-0 z-20 w-max max-w-[250px] rounded-lg bg-[#04111F] px-3.5 py-2.5 text-[12px] font-medium leading-[1.35] tracking-[0.02em] text-white shadow-md transition-all duration-200 md:top-2 md:right-full md:mr-3 md:max-w-[260px] ${
                noteIndex !== null
                  ? 'translate-y-0 opacity-100 scale-100'
                  : 'translate-y-2 opacity-0 scale-95 md:translate-y-0 md:translate-x-2'
              }`}
            >
              {noteIndex !== null ? DINO_NOTES[noteIndex] : ''}
              {/* Mobile downward pointer */}
              <svg
                aria-hidden="true"
                viewBox="0 0 12 7"
                className="absolute -bottom-[6px] right-8 h-[7px] w-3 text-[#04111F] md:hidden"
                fill="currentColor"
              >
                <path d="M0 0h12L6 7z" />
              </svg>
              {/* Desktop right-facing pointer centered on flat edge */}
              <svg
                aria-hidden="true"
                viewBox="0 0 7 12"
                className="hidden md:block absolute top-1/2 -right-[6px] h-3 w-[7px] -translate-y-1/2 text-[#04111F]"
                fill="currentColor"
              >
                <path d="M0 0v12l7-6z" />
              </svg>
            </div>

            <button
              type="button"
              onClick={handleDinoClick}
              onAnimationEnd={() => setIsHopping(false)}
              aria-label="Interactive dinosaur working at a study desk — click to interact"
              className={`group relative flex h-full items-center justify-center cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB] ${
                isHopping ? 'animate-dino-hop' : ''
              }`}
            >
              <div
                className="flex h-full items-center justify-center"
                style={{
                  transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(${tilt.tx}px, ${tilt.ty}px, 0) scale(${isHovered ? 1.03 : 1})`,
                  transition: isHovered
                    ? 'transform 120ms ease-out'
                    : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <ResilientImage
                  src="/assets/aistudio/Cartoon_Dinosaur_Study_Setup_f7669e77.png"
                  alt="Cartoon dinosaur wearing glasses and headphones, working on a laptop surrounded by books, camera, water bottle, and sketchbook"
                  className="max-h-[180px] w-auto object-contain mix-blend-multiply sm:max-h-[200px] md:h-full md:max-h-none"
                />
              </div>
            </button>

            <p className="mt-1.5 text-center text-[11.5px] font-medium whitespace-nowrap text-[#717880] transition-colors md:absolute md:top-full md:right-0 md:mt-1 md:text-right">
              {noteIndex !== null
                ? 'Click to discover more about me →'
                : 'Click the dino · Move cursor to tilt'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
