import { ArrowUpRight } from 'lucide-react';
import { ABOUT_COPY, EXPERIENCES, PORTFOLIO_PROFILE } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onContactClick: () => void;
}

export function AboutPage({ onContactClick }: AboutPageProps) {
  return (
    <main className="mx-auto max-w-[1280px] px-5 pt-10 pb-8 sm:px-8 sm:pt-12 lg:px-12 lg:pt-14">
      {/* Intro Split */}
      <section className="grid grid-cols-1 items-stretch gap-8 rounded-[20px] border border-[#E8EAED] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
        <div className="lg:col-span-5">
          <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl bg-[#F0F1F3]">
            <ResilientImage
              src={PORTFOLIO_PROFILE.aboutPortrait}
              alt="Gautami Patel portrait — This is me"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-3 text-[13px] font-medium text-[#717880]">This is me</p>
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <h1 className="font-display text-[30px] font-semibold tracking-tight text-[#04111F] sm:text-[36px]">
              {ABOUT_COPY.greeting}
            </h1>
            <p className="mt-2 font-display text-[20px] font-medium leading-[1.35] text-[#04111F] sm:text-[22px]">
              {ABOUT_COPY.subtitle}
            </p>
            <p className="mt-1.5 text-[15px] text-[#717880]">{ABOUT_COPY.intro}</p>

            <div className="mt-8 border-t border-[#E8EAED] pt-7">
              <p className="font-display text-[18px] font-semibold tracking-tight text-[#4513EB]">
                {ABOUT_COPY.rawr}
              </p>
              <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.7] text-[#3B4248]">
                {ABOUT_COPY.bio}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center gap-2 rounded-full bg-[#04111F] px-5 py-2.5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#4513EB] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
            >
              <span>Let&apos;s connect</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-[#E8EAED] bg-[#F0F1F3] px-5 py-2.5 text-[14px] font-medium text-[#04111F] transition-colors hover:bg-[#E8EAED]"
            >
              <span>View Resume</span>
              <ArrowUpRight className="h-4 w-4 text-[#717880]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="mt-14">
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
