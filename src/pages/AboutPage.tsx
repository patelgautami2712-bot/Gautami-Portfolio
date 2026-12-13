import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ABOUT_COPY, ABOUT_SLIDES, EXPERIENCES } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onContactClick: () => void;
}

export function AboutPage({ onContactClick }: AboutPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = ABOUT_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + ABOUT_SLIDES.length) % ABOUT_SLIDES.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % ABOUT_SLIDES.length);
  };

  return (
    <main className="mx-auto max-w-[1280px] px-5 pt-10 pb-8 sm:px-8 sm:pt-12 lg:px-12 lg:pt-16">
      {/* Intro Split */}
      <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-14">
        {/* Left: Interactive 4-slide Photo Carousel */}
        <div className="mx-auto w-full max-w-[400px] md:col-span-5 md:mx-0 md:max-w-none">
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="group relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#EFEFEF]"
          >
            {ABOUT_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                    isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                >
                  <ResilientImage
                    src={slide.image}
                    alt={slide.alt}
                    className={`h-full w-full object-cover ${slide.objectPosition}`}
                  />
                </div>
              );
            })}

            {/* Subtle left/right controls on hover */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 hover:bg-black/55 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 hover:bg-black/55 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Bottom-center translucent dot pill */}
            <div
              role="tablist"
              aria-label="About photo slides"
              className="absolute bottom-3.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 backdrop-blur-md"
            >
              {ABOUT_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View slide ${index + 1}: ${slide.caption}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 w-2 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isActive
                        ? 'scale-110 bg-white'
                        : 'bg-white/45 hover:bg-white/75'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <p
            aria-live="polite"
            className="mt-3 text-center text-[13px] font-medium text-[#717880] transition-opacity duration-300"
          >
            {currentSlide.caption}
          </p>
        </div>

        {/* Right: Story & Interactive Let's Connect CTA */}
        <div className="md:col-span-7">
          <h1 className="font-display text-[28px] font-semibold leading-[1.2] tracking-tight text-[#04111F] sm:text-[32px] lg:text-[34px]">
            {ABOUT_COPY.heading}
          </h1>
          <p className="mt-1.5 font-display text-[20px] font-normal leading-[1.35] text-[#6B7280] sm:text-[23px] lg:text-[25px]">
            {ABOUT_COPY.subtitle}
          </p>

          <div className="mt-6 max-w-[58ch] space-y-4 text-[15px] leading-[1.65] text-[#5B5F63] sm:text-[15.5px]">
            {ABOUT_COPY.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={onContactClick}
              className="group inline-flex min-h-[44px] items-center rounded-full bg-[#EFEFEF] px-5 py-2 text-[14px] font-medium text-[#04111F] transition-all duration-200 hover:bg-[#E7E8EC] hover:pr-2.5 focus-visible:bg-[#E7E8EC] focus-visible:pr-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB] cursor-pointer"
            >
              <span>Let&apos;s connect</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-0 items-center justify-center overflow-hidden rounded-full bg-[#04111F] text-white opacity-0 transition-all duration-200 group-hover:ml-2.5 group-hover:w-7 group-hover:opacity-100 group-focus-visible:ml-2.5 group-focus-visible:w-7 group-focus-visible:opacity-100"
              >
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="mt-16 sm:mt-20">
        <div className="mb-6 flex items-baseline justify-between border-b border-[#E8EAED] pb-4">
          <h2 className="font-display text-[22px] font-semibold tracking-tight text-[#04111F] sm:text-[24px]">
            Experience
          </h2>
          <span className="text-[13px] font-medium text-[#717880] tabular-nums">
            2025 – 2026
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="flex flex-col justify-between rounded-[20px] border border-[#E8EAED] bg-white p-6 transition-colors duration-150 hover:border-[#D4D4D4]"
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-[#E8EAED] bg-[#FAFAFA] p-2">
                  <ResilientImage
                    src={exp.logo}
                    alt={`${exp.company} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>

                <h3 className="mt-5 font-display text-[18px] font-semibold leading-[1.3] text-[#04111F]">
                  {exp.role}
                </h3>
                <p className="mt-1 text-[15px] font-medium text-[#4513EB]">
                  @ {exp.company}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E8EAED] pt-4 text-[13px] text-[#717880]">
                <p className="font-medium text-[#04111F] tabular-nums">{exp.period}</p>
                <p className="mt-0.5">{exp.location}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
