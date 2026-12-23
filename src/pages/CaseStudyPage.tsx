import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Expand } from 'lucide-react';
import {
  CIFER_CASE_STUDY,
  EASEBUS_CASE_STUDY,
  KURO_CASE_STUDY,
  KURO_SHOWCASE_PAGES,
  PROJECTS,
  type ProjectSummary,
  type RoutePath,
} from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { ResponsiveShowcase } from '../components/ResponsiveShowcase';
import { FigmaPrototypeEmbed } from '../components/FigmaPrototypeEmbed';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ApproachShowcase } from '../components/ApproachShowcase';
import { Lightbox, type LightboxMedia } from '../components/Lightbox';

interface CaseStudyPageProps {
  projectId: ProjectSummary['id'];
  onNavigate: (path: RoutePath) => void;
}

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'research', label: 'Research' },
  { id: 'approach', label: 'Approach' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'reflection', label: 'Reflection' },
] as const;

export function CaseStudyPage({ projectId, onNavigate }: CaseStudyPageProps) {
  const project = PROJECTS.find((p) => p.id === projectId) ?? PROJECTS[0];
  const otherProjects = PROJECTS.filter((p) => p.id !== project.id);
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [lightboxMedia, setLightboxMedia] = useState<LightboxMedia | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 },
    );

    for (const s of SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [projectId]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openMedia = (src: string, alt: string, title?: string) => {
    setLightboxMedia({ src, alt, title });
  };

  return (
    <main className="mx-auto max-w-[1280px] px-5 pt-6 pb-8 sm:px-8 sm:pt-8 lg:px-12">
      {/* Mobile section strip */}
      <nav
        aria-label="Case study sections"
        className="mb-5 flex flex-wrap items-center gap-1 border-b border-[#E8EAED] pb-3 lg:hidden"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className={`rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#04111F] text-white'
                  : 'text-[#5B5F63] hover:bg-[#F0F1F3] hover:text-[#04111F]'
              }`}
            >
              {sec.label}
            </button>
          );
        })}
      </nav>

      {/* Compact Side-by-Side Intro: Info Left, Image Right */}
      <header className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch md:gap-8 lg:gap-12">
        <div className="flex flex-col justify-end md:col-span-6">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#717880] tabular-nums">
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="mt-2 font-display text-[28px] font-semibold leading-[1.12] tracking-tight text-[#04111F] sm:text-[34px] lg:text-[40px] [text-wrap:balance]">
            {project.title}
          </h1>

          <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.55] text-[#5B5F63] sm:text-[16px]">
            {project.summary}
          </p>

          {/* Compact 4-column Metadata Row */}
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[#E8EAED] pt-4 sm:grid-cols-4">
            <div>
              <dt className="text-[12px] font-medium text-[#717880]">Role</dt>
              <dd className="mt-0.5 text-[13.5px] font-semibold text-[#04111F]">{project.role}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-medium text-[#717880]">Timeline</dt>
              <dd className="mt-0.5 text-[13.5px] font-semibold text-[#04111F] tabular-nums">
                {project.timeline}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] font-medium text-[#717880]">Team</dt>
              <dd className="mt-0.5 text-[13.5px] font-semibold text-[#04111F]">{project.team}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-medium text-[#717880]">Platform</dt>
              <dd className="mt-0.5 text-[13.5px] font-semibold text-[#04111F]">{project.platform}</dd>
            </div>
          </dl>
        </div>

        {/* Right: Larger Zoomable Hero Image aligned to the bottom of left info */}
        <div className="md:col-span-6">
          <div className="h-full overflow-hidden rounded-[20px] bg-[#F0F1F3]">
            <button
              type="button"
              onClick={() => openMedia(project.image, project.imageAlt, project.title)}
              className="group relative block h-full w-full cursor-zoom-in"
              aria-label={`Inspect ${project.title} showcase image`}
            >
              <div className="aspect-[16/10] h-full w-full overflow-hidden bg-[#F0F1F3] lg:max-h-[380px]">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#04111F] opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
              >
                <Expand className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Desktop Sidebar */}
      <div className="mt-10 grid grid-cols-1 gap-12 border-t border-[#E8EAED] pt-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav
            aria-label="Case study table of contents"
            className="sticky top-24 flex flex-col gap-1 border-r border-[#E8EAED] pr-6"
          >
            <p className="mb-2 text-[12px] font-semibold text-[#717880]">Section</p>
            {SECTIONS.map((sec, idx) => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`flex min-h-[38px] items-center justify-between rounded-lg px-3 py-2 text-left text-[14px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB] ${
                    isActive
                      ? 'bg-[#F0F1F3] text-[#04111F]'
                      : 'text-[#717880] hover:bg-[#F0F1F3]/60 hover:text-[#04111F]'
                  }`}
                >
                  <span>{sec.label}</span>
                  <span className="text-[12px] tabular-nums opacity-70">
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="flex flex-col gap-16 lg:col-span-9">
          {projectId === 'kuro' && <KuroBody onOpenMedia={openMedia} />}
          {projectId === 'easebus' && <EaseBusBody onOpenMedia={openMedia} />}
          {projectId === 'cifer' && <CiferBody onOpenMedia={openMedia} />}
        </div>
      </div>

      {/* Explore More */}
      <section className="mt-20 border-t border-[#E8EAED] pt-12">
        <h2 className="font-display text-[22px] font-semibold tracking-tight text-[#04111F] sm:text-[24px]">
          Explore more
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {otherProjects.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.slug)}
              className="group flex flex-col overflow-hidden rounded-[20px] bg-[#F0F1F3] text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(4,17,31,0.06)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#F0F1F3]">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 items-center justify-between gap-4 p-6">
                <div>
                  <p className="text-[13px] font-medium text-[#717880] tabular-nums">
                    {item.client} · {item.year}
                  </p>
                  <h3 className="mt-1.5 font-display text-[19px] font-semibold leading-[1.3] text-[#04111F] transition-colors group-hover:text-[#4513EB]">
                    {item.title}
                  </h3>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[#717880] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4513EB]"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      <Lightbox media={lightboxMedia} onClose={() => setLightboxMedia(null)} />
    </main>
  );
}

interface MediaTriggerProps {
  src: string;
  alt: string;
  caption?: string;
  onOpen: (src: string, alt: string, title?: string) => void;
}

function MediaFigure({ src, alt, caption, onOpen }: MediaTriggerProps) {
  return (
    <figure className="w-full">
      <button
        type="button"
        onClick={() => onOpen(src, alt, caption || alt)}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB]"
        aria-label={`Enlarge ${caption || alt}`}
      >
        <ResilientImage
          src={src}
          alt={alt}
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
      <figcaption className="mt-2.5 flex items-center justify-between gap-3">
        {caption ? (
          <span className="text-[13px] font-medium text-[#5B5F63]">{caption}</span>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={() => onOpen(src, alt, caption || alt)}
          aria-label={`Enlarge ${caption || alt}`}
          title={`Enlarge ${caption || alt}`}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#5B5F63] transition-colors hover:bg-[#F0F1F3] hover:text-[#04111F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
        >
          <Expand className="h-4 w-4" aria-hidden="true" />
        </button>
      </figcaption>
    </figure>
  );
}

/* ==================== KURO ==================== */
function KuroBody({
  onOpenMedia,
}: {
  onOpenMedia: (src: string, alt: string, title?: string) => void;
}) {
  const data = KURO_CASE_STUDY;

  return (
    <>
      <section id="overview" className="scroll-mt-24">
        <p className="text-[13px] font-semibold text-[#4513EB]">01 · Overview</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.overview.heading}
        </h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-[#3B4248]">
          {data.overview.body}
        </p>
      </section>

      <section id="problem" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">02 · Problem</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.problem.heading}
        </h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-[#3B4248]">
          {data.problem.body}
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {data.problem.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl bg-[#F0F1F3] p-5"
            >
              <h3 className="font-display text-[17px] font-semibold text-[#04111F]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#5B5F63]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="research" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">03 · Research</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.research.heading}
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          {data.research.cards.map((card) => (
            <div
              key={card.number}
              className="rounded-2xl bg-[#F0F1F3] p-6"
            >
              <span className="text-[13px] font-semibold text-[#4513EB] tabular-nums">
                {card.number}
              </span>
              <h3 className="mt-2 font-display text-[18px] font-semibold text-[#04111F]">
                {card.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#5B5F63]">{card.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-[#F0F1F3] p-6">
          <p className="text-[13px] font-semibold text-[#4513EB]">Key Insight</p>
          <p className="mt-2 text-[16px] font-medium leading-[1.65] text-[#04111F]">
            {data.research.keyInsight}
          </p>
        </div>
      </section>

      <section id="approach" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">04 · Approach</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.approach.heading}
        </h2>

        <div className="mt-8">
          <ApproachShowcase
            onOpenMedia={onOpenMedia}
            slides={[
              {
                id: 'kuro-ia',
                label: 'Information Architecture',
                description: data.approach.iaIntro,
                customContent: (
                  <BeforeAfterSlider
                    before={{
                      image: data.approach.iaDiagrams[0].image,
                      label: 'Initial Information architecture',
                      alt: 'KURO Initial Information architecture diagram',
                    }}
                    after={{
                      image: data.approach.iaDiagrams[1].image,
                      label: 'Revised Information Architecture',
                      alt: 'KURO Revised Information Architecture diagram',
                    }}
                  />
                ),
              },
              {
                id: 'kuro-wireframes',
                label: 'Wireframes',
                description: data.approach.wireframesIntro,
                image: {
                  src: data.approach.wireframesImage,
                  alt: 'KURO Wireframes exploring hierarchy and content flow',
                  label: 'Wireframes',
                },
              },
              {
                id: 'kuro-design-systems',
                label: 'Design Systems',
                images: data.approach.designSystem.map((ds) => ({
                  src: ds.image,
                  alt: `KURO ${ds.label}`,
                  label: ds.label,
                })),
              },
            ]}
          />
        </div>
      </section>

      <section id="outcome" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">05 · Outcome</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.outcome.heading}
        </h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-[#3B4248]">
          {data.outcome.body}
        </p>

        <div className="mt-8">
          <ResponsiveShowcase
            title="KURO — Bespoke Builds. Custom Crafted."
            category="WEB DESIGN / RESPONSIVE SYSTEM"
            defaultPages={KURO_SHOWCASE_PAGES}
          />
        </div>
      </section>

      <section id="reflection" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">06 · Reflection</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.reflection.heading}
        </h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-[#3B4248]">
          {data.reflection.body}
        </p>
        <div className="mt-6 rounded-2xl bg-[#F0F1F3] p-6">
          <p className="text-[13px] font-semibold text-[#4513EB]">Key takeaway</p>
          <p className="mt-1.5 text-[16px] font-medium text-[#04111F]">
            {data.reflection.takeaway}
          </p>
        </div>
      </section>
    </>
  );
}

/* ==================== EASEBUS ==================== */
function EaseBusBody({
  onOpenMedia,
}: {
  onOpenMedia: (src: string, alt: string, title?: string) => void;
}) {
  const data = EASEBUS_CASE_STUDY;

  return (
    <>
      <section id="overview" className="scroll-mt-24">
        <p className="text-[13px] font-semibold text-[#4513EB]">01 · Overview</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.overview.heading}
        </h2>
        <div className="mt-4 flex flex-col gap-4">
          {data.overview.paragraphs.map((p) => (
            <p key={p} className="max-w-[68ch] text-[16px] leading-[1.7] text-[#3B4248]">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section id="problem" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">02 · Problem</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.problem.heading}
        </h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-[#3B4248]">
          {data.problem.body}
        </p>

        <div className="mt-6">
          <MediaFigure
            src={data.problem.processDiagram}
            alt="EaseBus Design process diagram"
            caption="Design process"
            onOpen={onOpenMedia}
          />
        </div>

        <h3 className="mt-10 font-display text-[19px] font-semibold text-[#04111F]">
          Key Challenges
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {data.problem.challenges.map((ch) => (
            <div
              key={ch.title}
              className="rounded-2xl bg-[#F0F1F3] p-5"
            >
              <h4 className="font-display text-[17px] font-semibold text-[#04111F]">
                {ch.title}
              </h4>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#5B5F63]">
                {ch.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-[#F0F1F3] p-6">
          <p className="text-[13px] font-semibold text-[#4513EB]">Design Question</p>
          <p className="mt-1.5 font-display text-[18px] font-medium leading-[1.45] text-[#04111F]">
            {data.problem.designQuestion}
          </p>
        </div>
      </section>

      <section id="research" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">03 · Research</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.research.heading}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <MediaFigure
            src={data.research.quantitativeDiagram}
            alt="EaseBus Primary Quantitative Research"
            caption="Primary Research · Quantitative Research"
            onOpen={onOpenMedia}
          />
          <MediaFigure
            src={data.research.qualitativeDiagram}
            alt="EaseBus Primary Qualitative Research"
            caption="Primary Research · Qualitative Research"
            onOpen={onOpenMedia}
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-12">
          <div className="rounded-2xl bg-[#04111F] p-6 text-white md:col-span-5">
            <p className="text-[13px] font-semibold text-white/70">Key Insight</p>
            <p className="mt-2.5 font-display text-[20px] font-semibold leading-[1.35]">
              {data.research.keyInsight}
            </p>
          </div>

          <div className="rounded-2xl bg-[#F0F1F3] p-6 md:col-span-7">
            <p className="text-[13px] font-semibold text-[#04111F]">What I Found</p>
            <p className="mt-2 text-[15px] leading-[1.65] text-[#5B5F63]">
              {data.research.whatIFound}
            </p>
            <a
              href={data.research.detailedResearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#4513EB] hover:underline"
            >
              <span>View Detailed Research</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="approach" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">04 · Approach</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.approach.heading}
        </h2>

        <h3 className="mt-8 font-display text-[19px] font-semibold text-[#04111F]">
          Design Principles
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.approach.principles.map((p) => (
            <div
              key={p.number}
              className="rounded-2xl bg-[#F0F1F3] p-5"
            >
              <span className="text-[13px] font-semibold text-[#4513EB] tabular-nums">
                {p.number}
              </span>
              <h4 className="mt-1.5 font-display text-[17px] font-semibold text-[#04111F]">
                {p.title}
              </h4>
              <p className="mt-2 text-[14px] leading-[1.55] text-[#5B5F63]">
                {p.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <ApproachShowcase
            onOpenMedia={onOpenMedia}
            slides={[
              {
                id: 'easebus-ia',
                label: 'Information Architecture',
                image: {
                  src: data.approach.iaImage,
                  alt: 'EaseBus Information Architecture',
                  label: 'Information Architecture',
                },
              },
              {
                id: 'easebus-wireframes',
                label: 'Wireframes',
                image: {
                  src: data.approach.wireframesImage,
                  alt: 'EaseBus Wireframes and Explorations',
                  label: 'Wireframes & Explorations',
                },
              },
              {
                id: 'easebus-design-system',
                label: 'Design System',
                image: {
                  src: data.approach.designSystemImage,
                  alt: 'EaseBus Design System',
                  label: 'Design System',
                },
              },
            ]}
          />
        </div>
      </section>

      <section id="outcome" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">05 · Outcome</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.outcome.heading}
        </h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-[#3B4248]">
          {data.outcome.intro}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {data.outcome.highlights.map((h) => (
            <div
              key={h.title}
              className="rounded-2xl bg-[#F0F1F3] p-5"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#4513EB]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-[17px] font-semibold text-[#04111F]">
                  {h.title}
                </h3>
              </div>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#5B5F63]">
                {h.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <MediaFigure
            src={data.outcome.finalImage}
            alt="EaseBus final kiosk interface outcomes"
            onOpen={onOpenMedia}
          />
        </div>
      </section>

      <section id="reflection" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">06 · Reflection</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.reflection.heading}
        </h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-[#3B4248]">
          {data.reflection.body}
        </p>
      </section>
    </>
  );
}

/* ==================== CIFER ==================== */
function CiferBody({
  onOpenMedia,
}: {
  onOpenMedia: (src: string, alt: string, title?: string) => void;
}) {
  const data = CIFER_CASE_STUDY;

  return (
    <>
      <section id="overview" className="scroll-mt-24">
        <p className="text-[13px] font-semibold text-[#4513EB]">01 · Overview</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.overview.heading}
        </h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-[#3B4248]">
          {data.overview.body}
        </p>
      </section>

      <section id="problem" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">02 · Problem</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.problem.heading}
        </h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-[#3B4248]">
          {data.problem.body}
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {data.problem.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl bg-[#F0F1F3] p-5"
            >
              <h3 className="font-display text-[17px] font-semibold text-[#04111F]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#5B5F63]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="research" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">03 · Research</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.research.heading}
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-[#F0F1F3] p-6">
            <h3 className="font-display text-[18px] font-semibold text-[#04111F]">
              Primary Research
            </h3>
            <ul className="mt-3 space-y-2.5 text-[15px] leading-[1.6] text-[#5B5F63]">
              {data.research.primaryPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4513EB]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#F0F1F3] p-6">
            <h3 className="font-display text-[18px] font-semibold text-[#04111F]">
              Secondary Research
            </h3>
            <ul className="mt-3 space-y-2.5 text-[15px] leading-[1.6] text-[#5B5F63]">
              {data.research.secondaryPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4513EB]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-[#F0F1F3] p-6">
          <h3 className="font-display text-[18px] font-semibold text-[#04111F]">
            Key Research Themes
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-2.5 text-[15px] leading-[1.6] text-[#5B5F63] sm:grid-cols-2">
            {data.research.themes.map((theme) => (
              <li key={theme} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4513EB]" />
                <span>{theme}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-2xl bg-[#F0F1F3] p-6">
          <p className="text-[13px] font-semibold text-[#4513EB]">Research Takeaway</p>
          <p className="mt-2 text-[16px] font-medium leading-[1.65] text-[#04111F]">
            {data.research.takeaway}
          </p>
          <a
            href={data.research.detailedResearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#4513EB] hover:underline"
          >
            <span>View Detailed Research</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="approach" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">04 · Approach</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.approach.heading}
        </h2>

        <div className="mt-7">
          <ApproachShowcase
            onOpenMedia={onOpenMedia}
            slides={[
              {
                id: 'cifer-ia',
                label: 'Information Architecture',
                image: {
                  src: data.approach.iaImage,
                  alt: 'CIFER Information Architecture',
                  label: 'Information Architecture',
                },
              },
              {
                id: 'cifer-wireframes',
                label: 'Wireframes',
                image: {
                  src: data.approach.wireframesImage,
                  alt: 'CIFER Wireframes',
                  label: 'Wireframes',
                },
              },
              {
                id: 'cifer-design-system',
                label: 'Design System',
                image: {
                  src: data.approach.designSystemImage,
                  alt: 'CIFER Design System',
                  label: 'Design System',
                },
              },
            ]}
          />
        </div>
      </section>

      <section id="outcome" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">05 · Outcome</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.outcome.heading}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.outcome.features.map((feat, idx) => (
            <div
              key={feat}
              className="rounded-2xl bg-[#F0F1F3] p-5"
            >
              <span className="text-[13px] font-semibold text-[#4513EB] tabular-nums">
                0{idx + 1}
              </span>
              <p className="mt-1.5 text-[15px] font-medium text-[#04111F]">{feat}</p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <MediaFigure
            src={data.outcome.finalImage}
            alt="CIFER final personal finance dashboard screens"
            onOpen={onOpenMedia}
          />
        </div>

        <div className="mt-8">
          <FigmaPrototypeEmbed
            title="Cifer Interactive Prototype"
            embedUrl={data.outcome.prototypeEmbedUrl}
            prototypeUrl={data.outcome.prototypeUrl}
          />
        </div>
      </section>

      <section id="reflection" className="scroll-mt-24 border-t border-[#E8EAED] pt-12">
        <p className="text-[13px] font-semibold text-[#4513EB]">06 · Reflection</p>
        <h2 className="mt-2 font-display text-[26px] font-semibold tracking-tight text-[#04111F] sm:text-[30px]">
          {data.reflection.heading}
        </h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-[#3B4248]">
          {data.reflection.body}
        </p>
      </section>
    </>
  );
}
