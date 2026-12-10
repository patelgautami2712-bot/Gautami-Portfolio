import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { EXPERIMENTS } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { Lightbox } from '../components/Lightbox';

const CATEGORIES = [
  'All',
  'Poster Design',
  'Visual Study',
  'Editorial & Print',
  'Illustration & Type',
  'Tactile Craft',
] as const;

export function ExperimentsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return EXPERIMENTS;
    return EXPERIMENTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeMedia =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? {
          src: filteredItems[lightboxIndex].image,
          alt: filteredItems[lightboxIndex].title,
          title: filteredItems[lightboxIndex].title,
          subtitle: filteredItems[lightboxIndex].category,
        }
      : null;

  return (
    <main className="mx-auto max-w-[1280px] px-5 pt-10 pb-8 sm:px-8 sm:pt-12 lg:px-12 lg:pt-14">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E8EAED] pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-[28px] font-semibold tracking-tight text-[#04111F] sm:text-[34px]">
            Visual Experiments
          </h1>
          <p className="mt-1 text-[15px] text-[#5B5F63]">
            Posters, photography, tactile craft, and graphic explorations.
          </p>
        </div>

        {/* Interactive filter controls */}
        <div
          role="tablist"
          aria-label="Filter experiments by medium"
          className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F0F1F3] p-1"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB] ${
                  active
                    ? 'bg-white text-[#04111F] shadow-sm'
                    : 'text-[#5B5F63] hover:text-[#04111F]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Gallery Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {filteredItems.map((item, idx) => (
          <article key={item.id} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="relative w-full overflow-hidden rounded-[20px] border border-[#E8EAED] bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4D4D4] hover:shadow-[0_10px_26px_rgba(4,17,31,0.06)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F0F1F3]">
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#04111F] opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="px-5 py-4">
                <h3 className="font-display text-[17px] font-semibold text-[#04111F] transition-colors group-hover:text-[#4513EB]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] text-[#717880]">{item.category}</p>
              </div>
            </button>
          </article>
        ))}
      </div>

      <Lightbox
        media={activeMedia}
        onClose={() => setLightboxIndex(null)}
        onPrev={
          filteredItems.length > 1
            ? () =>
                setLightboxIndex((prev) =>
                  prev === null
                    ? 0
                    : (prev - 1 + filteredItems.length) % filteredItems.length,
                )
            : undefined
        }
        onNext={
          filteredItems.length > 1
            ? () =>
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev + 1) % filteredItems.length,
                )
            : undefined
        }
      />
    </main>
  );
}
