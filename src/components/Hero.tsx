import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROFILE, type RoutePath } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onNavigate: (path: RoutePath) => void;
  onContactClick: () => void;
}

const DINO_NOTES = [
  'RAWRRRRR!',
  'Sketching wireframes & flows...',
  'Hunting for unusual photo angles',
  'Part-time dinosaur enthusiast',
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
    <section className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12 md:py-14 lg:px-12 lg:py-16">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-6 lg:gap-10 xl:gap-12">
        {/* Left column: Introduction & CTA */}
        <div className="md:col-span-6">
          <h1 className="font-display text-[36px] font-semibold leading-[1.12] tracking-tight text-[#04111F] sm:text-[40px] md:text-[42px] lg:text-[50px] xl:text-[52px] [text-wrap:balance]">
            {PORTFOLIO_PROFILE.name}
          </h1>

          <p className="mt-3.5 max-w-[46ch] text-[15px] leading-[1.6] text-[#5B5F63] sm:text-[16px] md:mt-4 lg:text-[18px] [text-wrap:balance]">
            {PORTFOLIO_PROFILE.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 md:mt-7 lg:gap-3">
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

        {/* Right column: Interactive Dinosaur Study Illustration */}
        <div className="flex flex-col items-center md:col-span-6 md:items-end">
          <div
            ref={stageRef}
            onPointerEnter={() => setIsHovered(true)}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative flex w-full max-w-[300px] flex-col items-center sm:max-w-[340px] md:max-w-[320px] lg:max-w-[410px] xl:max-w-[460px]"
          >
            {/* Interactive speech bubble triggered on click */}
            <div
              aria-live="polite"
              className={`pointer-events-none absolute -top-2 right-2 z-20 rounded-xl bg-[#04111F] px-3.5 py-2 text-[13px] font-medium text-white shadow-md transition-all duration-200 md:right-4 lg:right-8 ${
                noteIndex !== null
                  ? 'translate-y-0 opacity-100 scale-100'
                  : 'translate-y-2 opacity-0 scale-95'
              }`}
            >
              {noteIndex !== null ? DINO_NOTES[noteIndex] : ''}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-6 h-3 w-3 rotate-45 bg-[#04111F]"
              />
            </div>

            <button
              type="button"
              onClick={handleDinoClick}
              onAnimationEnd={() => setIsHopping(false)}
              aria-label="Interactive dinosaur working at a study desk — click to interact"
              className={`group relative block w-full cursor-pointer rounded-3xl p-1.5 md:p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB] ${
                isHopping ? 'animate-dino-hop' : ''
              }`}
            >
              <div
                style={{
                  transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(${tilt.tx}px, ${tilt.ty}px, 0) scale(${isHovered ? 1.02 : 1})`,
                  transition: isHovered
                    ? 'transform 120ms ease-out'
                    : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <ResilientImage
                  src="/assets/aistudio/Cartoon_Dinosaur_Study_Setup_f7669e77.png"
                  alt="Cartoon dinosaur wearing glasses and headphones, working on a laptop surrounded by books, camera, water bottle, and sketchbook"
                  className="mx-auto max-h-[240px] w-auto object-contain mix-blend-multiply sm:max-h-[270px] md:max-h-[260px] lg:max-h-[330px] xl:max-h-[360px]"
                />
              </div>
            </button>

            <p className="mt-1 text-center text-[12px] font-medium text-[#717880] transition-colors">
              {noteIndex !== null
                ? 'Click again for another note'
                : 'Click the dino · Move cursor to tilt'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
