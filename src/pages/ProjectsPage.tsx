import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type RoutePath } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';

interface ProjectsPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [featured, ...secondary] = PROJECTS;

  return (
    <main className="mx-auto max-w-[1280px] px-5 pb-8 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {/* Featured Case Study (KURO) */}
        <article className="md:col-span-2">
          <button
            type="button"
            onClick={() => onNavigate(featured.slug)}
            className="group block w-full overflow-hidden rounded-[20px] border border-[#E8EAED] bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4D4D4] hover:shadow-[0_10px_28px_rgba(4,17,31,0.06)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB]"
          >
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F0F1F3] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
                <ResilientImage
                  src={featured.image}
                  alt={featured.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <div className="flex items-center gap-2 text-[13px] font-medium text-[#717880] tabular-nums">
                    <span>{featured.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featured.year}</span>
                  </div>
                  <h2 className="mt-3 font-display text-[26px] font-semibold leading-[1.2] tracking-tight text-[#04111F] transition-colors group-hover:text-[#4513EB] sm:text-[32px] [text-wrap:balance]">
                    {featured.title}
                  </h2>
                  <p className="mt-3.5 text-[15px] leading-[1.6] text-[#5B5F63]">
                    {featured.summary}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#E8EAED] pt-5 text-[13px] font-medium text-[#04111F]">
                  <span className="text-[#717880]">
                    {featured.role} · {featured.platform}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#04111F] transition-colors group-hover:text-[#4513EB]">
                    <span>View case study</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </div>
          </button>
        </article>

        {/* Secondary Case Studies (EaseBus & Cifer) */}
        {secondary.map((project) => (
          <article key={project.id} className="flex">
            <button
              type="button"
              onClick={() => onNavigate(project.slug)}
              className="group flex w-full flex-col overflow-hidden rounded-[20px] border border-[#E8EAED] bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4D4D4] hover:shadow-[0_10px_28px_rgba(4,17,31,0.06)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F0F1F3]">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-[13px] font-medium text-[#717880] tabular-nums">
                    <span>{project.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>
                  <h2 className="mt-2.5 font-display text-[22px] font-semibold leading-[1.25] tracking-tight text-[#04111F] transition-colors group-hover:text-[#4513EB] sm:text-[24px] [text-wrap:balance]">
                    {project.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5B5F63]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E8EAED] pt-4 text-[13px] font-medium">
                  <span className="text-[#717880]">
                    {project.timeline} · {project.platform}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#04111F] transition-colors group-hover:text-[#4513EB]">
                    <span>Read case study</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}
