import { ArrowUpRight, CheckCircle2, MapPin, Menu } from 'lucide-react';
import { type ShowcaseDevice } from '../utils/scrollStorage';

interface KuroPagePreviewProps {
  pageId: string;
  device: ShowcaseDevice;
  onSelectPage?: (pageId: string) => void;
}

const KURO_PROJECTS = [
  {
    id: 'toorak-house',
    name: 'TOORAK HOUSE',
    category: 'CUSTOM HOMES',
    location: 'Toorak, VIC',
    area: '480 sqm',
    year: '2025',
    summary:
      'Open-plan timber and limestone residence designed around natural courtyard light and bespoke joinery.',
  },
  {
    id: 'eaglemont-house',
    name: 'EAGLEMONT HOUSE',
    category: 'CUSTOM HOMES',
    location: 'Eaglemont, VIC',
    area: '410 sqm',
    year: '2025',
    summary:
      'Elevated family home balancing cantilevered rooflines with warm spotted-gum interiors.',
  },
  {
    id: 'ivanhoe-house',
    name: 'IVANHOE HOUSE',
    category: 'RENOVATIONS',
    location: 'Ivanhoe, VIC',
    area: '340 sqm',
    year: '2025',
    summary:
      'Contemporary rear extension and heritage restoration seamlessly connecting indoor living with the pool terrace.',
  },
  {
    id: 'kew-house',
    name: 'KEW HOUSE',
    category: 'RENOVATIONS',
    location: 'Kew, VIC',
    area: '295 sqm',
    year: '2024',
    summary:
      'Refined kitchen, cabinetry, and structural reconfiguration bringing calm symmetry to a classic family home.',
  },
  {
    id: 'thornbury-house',
    name: 'THORNBURY HOUSE',
    category: 'EXTENSIONS',
    location: 'Thornbury, VIC',
    area: '260 sqm',
    year: '2024',
    summary:
      'Double-height living pavilion with acoustic oak battens and effortless backyard flow.',
  },
  {
    id: 'bulleen-house',
    name: 'BULLEEN HOUSE',
    category: 'CUSTOM HOMES',
    location: 'Bulleen, VIC',
    area: '445 sqm',
    year: '2025',
    summary:
      'Architectural staircase focal point, custom hearth, and high-thermal glazing tailored to a sloped site.',
  },
];

function KuroTopNav({
  device,
  activePageId,
  onSelectPage,
  dark = false,
}: {
  device: ShowcaseDevice;
  activePageId: string;
  onSelectPage?: (pageId: string) => void;
  dark?: boolean;
}) {
  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT US' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'services', label: 'SERVICES' },
    { id: 'process', label: 'PROCESS' },
    { id: 'contact', label: 'CONTACT' },
  ];

  return (
    <header
      className={`flex items-center justify-between border-b px-4 py-3 ${
        dark
          ? 'border-white/15 bg-[#2B2825]/90 text-white'
          : 'border-[#E2DFDA] bg-[#F5F4F1] text-[#23201E]'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelectPage?.('home')}
        className="text-[14px] font-bold tracking-[0.22em] cursor-pointer"
      >
        KURō
      </button>

      {device === 'desktop' ? (
        <nav className="flex items-center gap-4 text-[10px] font-medium tracking-[0.12em]">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPage?.(item.id)}
              className={`cursor-pointer transition-opacity hover:opacity-100 ${
                activePageId === item.id
                  ? 'underline underline-offset-4 opacity-100'
                  : 'opacity-70'
              }`}
            >
              {item.label}
            </button>
          ))}
          <span
            className={`border px-2.5 py-1 text-[9px] tracking-[0.14em] ${
              dark ? 'border-white/50' : 'border-[#23201E]/35'
            }`}
          >
            LOGIN
          </span>
        </nav>
      ) : (
        <div className="flex items-center gap-2.5">
          {device === 'tablet' && (
            <div className="flex items-center gap-3 text-[9px] font-medium tracking-[0.12em]">
              {navItems.slice(0, 4).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPage?.(item.id)}
                  className={`cursor-pointer ${
                    activePageId === item.id ? 'underline underline-offset-4' : 'opacity-70'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
          <Menu className="h-4 w-4 opacity-80" aria-hidden="true" />
        </div>
      )}
    </header>
  );
}

function KuroFooter({
  device,
  onSelectPage,
}: {
  device: ShowcaseDevice;
  onSelectPage?: (pageId: string) => void;
}) {
  const isMobile = device === 'mobile';
  return (
    <footer className="bg-[#272421] px-5 py-8 text-[#F5F4F1]">
      <div
        className={`grid gap-6 ${
          isMobile ? 'grid-cols-1' : device === 'tablet' ? 'grid-cols-2' : 'grid-cols-5'
        }`}
      >
        <div className={isMobile ? '' : 'col-span-2'}>
          <p className="text-[24px] font-bold leading-none tracking-[0.06em]">
            KU
            <br />
            Rō
          </p>
          <p className="mt-2 text-[9px] uppercase tracking-[0.16em] text-white/70">
            BESPOKE BUILDS. CUSTOM CRAFTED.
          </p>
        </div>
        <div>
          <p className="text-[9px] font-semibold tracking-[0.14em] text-white/60">
            NAVIGATION
          </p>
          <ul className="mt-2 space-y-1 text-[10px] text-white/85">
            {['home', 'about', 'projects', 'services', 'process', 'contact'].map((id) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onSelectPage?.(id)}
                  className="capitalize hover:underline cursor-pointer"
                >
                  {id}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[9px] font-semibold tracking-[0.14em] text-white/60">
            SERVICES
          </p>
          <ul className="mt-2 space-y-1 text-[10px] text-white/85">
            <li>Custom Homes</li>
            <li>Renovations</li>
            <li>Extensions</li>
            <li>Pre-Contract Services</li>
          </ul>
        </div>
        <div>
          <p className="text-[9px] font-semibold tracking-[0.14em] text-white/60">
            CONTACT
          </p>
          <p className="mt-2 text-[10px] text-white/85">Warrandyte VIC 3113</p>
          <p className="mt-1 text-[10px] text-white/70">info@kuro.com.au</p>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4 text-[9px] text-white/55">
        <span>2026 © KURO. All rights reserved.</span>
        <span>Privacy Policy · Terms</span>
      </div>
    </footer>
  );
}

export function KuroPagePreview({
  pageId,
  device,
  onSelectPage,
}: KuroPagePreviewProps) {
  const isMobile = device === 'mobile';
  const isTablet = device === 'tablet';

  if (pageId === 'home') {
    return (
      <div className="bg-[#F5F4F1] text-[#23201E]">
        <KuroTopNav device={device} activePageId="home" onSelectPage={onSelectPage} dark />
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#2F2924] text-white">
          <img
            src="/assets/JKLa2Jkw7VYYxWZxdlo93iNT6U4.png"
            alt="KURO home hero"
            referrerPolicy="no-referrer"
            className="h-[260px] w-full object-cover opacity-85"
          />
          <div className="bg-[#292623] px-5 py-6">
            <p className="text-[11px] uppercase tracking-[0.16em] text-white/70">
              Architectural Builder · Melbourne
            </p>
            <h4 className="mt-2 text-[20px] font-semibold leading-tight tracking-tight">
              BESPOKE BUILDS. CUSTOM CRAFTED.
            </h4>
            <p className="mt-2 text-[12px] leading-relaxed text-white/80">
              KURO is a detail-driven architectural builder specialising in custom homes,
              renovations and extensions, delivered with professionalism and clear communication.
            </p>
          </div>
        </section>

        {/* Statement */}
        <section className="px-5 py-8 text-center">
          <p className="text-[12px] italic text-[#5E5852]">
            And for those who believe how something is built matters just as much as what is built.
          </p>
          <p className="mt-3 text-[13px] font-medium text-[#23201E]">
            We&apos;re for you. Kurō. Custom Builds. Built on Trust.
          </p>
        </section>

        {/* Dark Craftsmanship intro */}
        <section className="bg-[#292623] px-5 py-8 text-white">
          <p className="text-[10px] tracking-[0.16em] text-white/60">ABOUT KURO</p>
          <h5 className="mt-1.5 text-[18px] font-semibold">
            CUSTOM BUILDS. BUILT ON TRUST.
          </h5>
          <p className="mt-2.5 text-[12px] leading-relaxed text-white/80">
            Kuro was formed to bring clarity, structure and professionalism to the building
            process through considered planning and hands-on craft.
          </p>
          <button
            type="button"
            onClick={() => onSelectPage?.('about')}
            className="mt-4 bg-white px-3.5 py-2 text-[10px] font-semibold tracking-[0.12em] text-[#23201E] cursor-pointer"
          >
            READ MORE
          </button>
        </section>

        {/* Projects */}
        <section className="px-5 py-8">
          <div className="flex items-center justify-between">
            <h5 className="text-[14px] font-semibold tracking-[0.06em]">OUR PROJECTS</h5>
            <button
              type="button"
              onClick={() => onSelectPage?.('projects')}
              className="bg-[#292623] px-2.5 py-1 text-[9px] font-medium tracking-[0.12em] text-white cursor-pointer"
            >
              VIEW ALL
            </button>
          </div>
          <div className={`mt-4 grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
            {KURO_PROJECTS.slice(0, 4).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPage?.('project-detail')}
                className="group border border-[#E2DFDA] bg-white p-3 text-left transition-colors hover:border-[#23201E] cursor-pointer"
              >
                <div className="aspect-[16/10] w-full bg-[#DDD8D0] p-3 flex items-end">
                  <span className="text-[9px] font-semibold tracking-[0.14em] text-[#4C4742]">
                    {p.category}
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[10px] font-semibold">
                  <span>{p.name}</span>
                  <span className="text-[#6B655E] group-hover:text-[#23201E]">VIEW ↗</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="border-t border-[#E2DFDA] bg-[#ECE9E3] px-5 py-8">
          <div className="flex items-center justify-between">
            <h5 className="text-[14px] font-semibold tracking-[0.06em]">OUR PROCESS</h5>
            <button
              type="button"
              onClick={() => onSelectPage?.('process')}
              className="bg-[#292623] px-2.5 py-1 text-[9px] font-medium tracking-[0.12em] text-white cursor-pointer"
            >
              VIEW PROCESS
            </button>
          </div>
          <div className={`mt-4 grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
            {['Initial Consultation', 'Pre-Contract & Feasibility', 'Construction & Craft', 'Handover & Care'].map(
              (step, idx) => (
                <div key={step} className="bg-white p-3.5 border border-[#E2DFDA]">
                  <span className="text-[10px] font-semibold text-[#7A746D]">0{idx + 1}</span>
                  <p className="mt-1 text-[12px] font-semibold">{step}</p>
                </div>
              ),
            )}
          </div>
        </section>

        <KuroFooter device={device} onSelectPage={onSelectPage} />
      </div>
    );
  }

  if (pageId === 'about') {
    return (
      <div className="bg-[#F5F4F1] text-[#23201E]">
        <KuroTopNav device={device} activePageId="about" onSelectPage={onSelectPage} />
        <section className="px-5 py-8 sm:px-8 sm:py-10">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-[#7A746D]">
            ABOUT KURO
          </p>
          <h4 className="mt-2 max-w-xl text-[24px] font-semibold leading-[1.2] tracking-tight sm:text-[28px]">
            Built on clarity, accountability, and enduring architectural craft.
          </h4>
          <p className="mt-3 max-w-2xl text-[12.5px] leading-[1.65] text-[#5E5852]">
            Founded by experienced residential builders in Melbourne, KURO exists to turn
            complex bespoke builds into calm, transparent partnerships between homeowner,
            architect, and site team.
          </p>

          <div
            className={`mt-6 grid gap-4 ${
              isMobile ? 'grid-cols-1' : 'grid-cols-3'
            }`}
          >
            {[
              { metric: '15+ Years', label: 'Residential Construction Leadership' },
              { metric: '100%', label: 'Transparent Cost & Schedule Reporting' },
              { metric: 'Bespoke', label: 'Dedicated Project Supervision' },
            ].map((stat) => (
              <div key={stat.metric} className="border border-[#E2DFDA] bg-white p-4">
                <p className="text-[20px] font-semibold">{stat.metric}</p>
                <p className="mt-1 text-[11px] text-[#6B655E]">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#292623] px-5 py-8 text-white sm:px-8">
          <p className="text-[10px] tracking-[0.16em] text-white/60">OUR PRINCIPLES</p>
          <div className={`mt-4 grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
            {[
              {
                title: 'Considered Pre-Construction',
                desc: 'We resolve engineering, material selections, and budget assumptions before site works start.',
              },
              {
                title: 'Direct Communication',
                desc: 'Weekly site milestones, client portal visibility, and zero surprise variations.',
              },
              {
                title: 'Architectural Fidelity',
                desc: 'Clean shadow lines, natural timber joinery, and uncompromising structural finish.',
              },
              {
                title: 'Long-Term Care',
                desc: 'Every home is backed by post-handover inspections and detailed maintenance guides.',
              },
            ].map((item) => (
              <div key={item.title} className="border border-white/15 bg-white/5 p-4">
                <p className="text-[13px] font-semibold">{item.title}</p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/75">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 py-8 sm:px-8">
          <p className="text-[10px] font-semibold tracking-[0.16em] text-[#7A746D]">
            CLIENT CONFIDENCE
          </p>
          <blockquote className="mt-3 border-l-2 border-[#23201E] pl-4 text-[13px] italic leading-relaxed text-[#3D3935]">
            “KURO made what is usually a stressful build feel structured, collaborative, and
            genuinely enjoyable from initial feasibility through handover.”
          </blockquote>
          <p className="mt-2 pl-4 text-[11px] font-medium text-[#7A746D]">
            — Homeowners, Toorak Residence
          </p>
        </section>
        <KuroFooter device={device} onSelectPage={onSelectPage} />
      </div>
    );
  }

  if (pageId === 'projects') {
    return (
      <div className="bg-[#F5F4F1] text-[#23201E]">
        <KuroTopNav device={device} activePageId="projects" onSelectPage={onSelectPage} />
        <section className="px-5 py-8 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E2DFDA] pb-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#7A746D]">
                PORTFOLIO
              </p>
              <h4 className="mt-1 text-[24px] font-semibold tracking-tight">
                SELECTED PROJECTS
              </h4>
            </div>
            <div className="flex flex-wrap gap-2 text-[9px] font-semibold tracking-[0.12em]">
              <span className="bg-[#23201E] px-2.5 py-1 text-white">ALL</span>
              <span className="border border-[#D5D0C8] px-2.5 py-1 text-[#5E5852]">
                CUSTOM HOMES
              </span>
              <span className="border border-[#D5D0C8] px-2.5 py-1 text-[#5E5852]">
                RENOVATIONS
              </span>
              <span className="border border-[#D5D0C8] px-2.5 py-1 text-[#5E5852]">
                EXTENSIONS
              </span>
            </div>
          </div>

          <div
            className={`mt-6 grid gap-4 ${
              isMobile ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {KURO_PROJECTS.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onSelectPage?.('project-detail')}
                className="group flex flex-col justify-between border border-[#E2DFDA] bg-white p-3.5 text-left transition-colors hover:border-[#23201E] cursor-pointer"
              >
                <div>
                  <div className="flex aspect-[4/3] items-end justify-between bg-[#DFDAD1] p-3">
                    <span className="bg-white/90 px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em]">
                      {proj.category}
                    </span>
                    <span className="text-[10px] font-medium text-[#4C4742]">
                      {proj.year}
                    </span>
                  </div>
                  <h5 className="mt-3 text-[13px] font-semibold tracking-wide">
                    {proj.name}
                  </h5>
                  <p className="mt-1 text-[11px] text-[#6B655E]">
                    {proj.location} · {proj.area}
                  </p>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-[#5E5852]">
                    {proj.summary}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.12em] text-[#23201E]">
                  VIEW PROJECT <ArrowUpRight className="h-3 w-3" />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="border-t border-[#E2DFDA] bg-[#ECE9E3] px-5 py-8 sm:px-8">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em]">
            <MapPin className="h-3.5 w-3.5" />
            <span>WHERE WE&apos;VE BUILT · MELBOURNE INNER EAST</span>
          </div>
          <p className="mt-2 text-[12px] text-[#5E5852]">
            Toorak · Eaglemont · Ivanhoe · Kew · Thornbury · Bulleen · Warrandyte
          </p>
        </section>
        <KuroFooter device={device} onSelectPage={onSelectPage} />
      </div>
    );
  }

  if (pageId === 'project-detail') {
    return (
      <div className="bg-[#F5F4F1] text-[#23201E]">
        <KuroTopNav device={device} activePageId="projects" onSelectPage={onSelectPage} />
        <section className="px-5 py-7 sm:px-8">
          <button
            type="button"
            onClick={() => onSelectPage?.('projects')}
            className="text-[10px] font-semibold tracking-[0.14em] text-[#7A746D] hover:text-[#23201E] cursor-pointer"
          >
            ← BACK TO PROJECTS
          </button>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] text-[#7A746D]">
                CUSTOM HOMES · TOORAK VIC
              </p>
              <h4 className="mt-1 text-[24px] font-semibold tracking-tight sm:text-[28px]">
                TOORAK HOUSE
              </h4>
            </div>
            <span className="border border-[#23201E] px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em]">
              COMPLETED 2025
            </span>
          </div>

          <div className="mt-5 overflow-hidden bg-[#292623]">
            <img
              src="/assets/JKLa2Jkw7VYYxWZxdlo93iNT6U4.png"
              alt="Toorak House architectural interior"
              referrerPolicy="no-referrer"
              className="h-[220px] w-full object-cover"
            />
          </div>

          <dl
            className={`mt-5 grid gap-3 border-y border-[#E2DFDA] py-4 ${
              isMobile ? 'grid-cols-2' : 'grid-cols-4'
            }`}
          >
            {[
              ['CATEGORY', 'Custom Home'],
              ['FLOOR AREA', '480 sqm'],
              ['DURATION', '14 Months'],
              ['ARCHITECT', 'Studio K'],
            ].map(([label, val]) => (
              <div key={label}>
                <dt className="text-[9px] font-semibold tracking-[0.14em] text-[#7A746D]">
                  {label}
                </dt>
                <dd className="mt-0.5 text-[12px] font-semibold">{val}</dd>
              </div>
            ))}
          </dl>

          <div className={`mt-6 grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
            <div className={isMobile ? '' : 'col-span-7'}>
              <h5 className="text-[14px] font-semibold tracking-wide">PROJECT BRIEF</h5>
              <p className="mt-2 text-[12.5px] leading-[1.65] text-[#5E5852]">
                Designed around quiet acoustic zones and warm Victorian Ash timber joinery,
                Toorak House balances generous entertaining spaces with low-maintenance natural
                stone surfaces and seamless garden thresholds.
              </p>
              <h5 className="mt-5 text-[14px] font-semibold tracking-wide">
                CONSTRUCTION HIGHLIGHTS
              </h5>
              <ul className="mt-2 space-y-2 text-[12px] text-[#3D3935]">
                {[
                  'Full-height concealed steel portal frame for uninterrupted glazing',
                  'Custom fluted timber island and integrated pantry cabinetry',
                  'Hydronic slab heating with double-glazed thermally broken frames',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#23201E]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`space-y-3 ${isMobile ? '' : 'col-span-5'}`}>
              <div className="border border-[#E2DFDA] bg-white p-4">
                <p className="text-[10px] font-semibold tracking-[0.14em] text-[#7A746D]">
                  MATERIALS PALETTE
                </p>
                <div className="mt-3 flex gap-2">
                  {['#9B673E', '#DFDBD3', '#2B2825', '#F5F4F1'].map((hex) => (
                    <div
                      key={hex}
                      className="h-8 flex-1 border border-black/10"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
              <div className="bg-[#292623] p-4 text-white">
                <p className="text-[12px] font-semibold">Planning a similar build?</p>
                <p className="mt-1 text-[11px] text-white/75">
                  Speak with our team about feasibility and timelines.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPage?.('contact')}
                  className="mt-3 bg-white px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-[#23201E] cursor-pointer"
                >
                  START ENQUIRY
                </button>
              </div>
            </div>
          </div>
        </section>
        <KuroFooter device={device} onSelectPage={onSelectPage} />
      </div>
    );
  }

  if (pageId === 'services' || pageId === 'process') {
    const isProcess = pageId === 'process';
    return (
      <div className="bg-[#F5F4F1] text-[#23201E]">
        <KuroTopNav device={device} activePageId={pageId} onSelectPage={onSelectPage} />
        <section className="px-5 py-8 sm:px-8">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-[#7A746D]">
            {isProcess ? 'HOW WE BUILD' : 'CAPABILITIES'}
          </p>
          <h4 className="mt-1.5 text-[24px] font-semibold tracking-tight sm:text-[28px]">
            {isProcess ? 'A CLEAR, STRUCTURED PROCESS' : 'OUR CRAFTSMANSHIP & SERVICES'}
          </h4>
          <p className="mt-2.5 max-w-2xl text-[12.5px] leading-[1.65] text-[#5E5852]">
            {isProcess
              ? 'From early feasibility studies to key handover, every stage has defined deliverables, transparent budgets, and dedicated site leadership.'
              : 'Every KURO engagement is tailored to architectural complexity—combining refined structural craft with disciplined project management.'}
          </p>

          <div className={`mt-6 grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
            {(isProcess
              ? [
                  ['01', 'Initial Consultation & Brief', 'Align on architectural vision, site constraints, and target budget range.'],
                  ['02', 'Pre-Contract & Feasibility', 'Detailed cost breakdown, engineering review, and fixed construction schedule.'],
                  ['03', 'Construction & Quality Control', 'Weekly client walkthroughs, portal photo updates, and artisan trade execution.'],
                  ['04', 'Handover & Ongoing Care', 'Comprehensive commissioning, manuals, and scheduled 12-month care check.'],
                ]
              : [
                  ['01', 'Custom Homes', 'Architectural new builds crafted from the ground up with bespoke joinery and detailing.'],
                  ['02', 'Renovations', 'Refined structural and interior transformations that elevate everyday functionality.'],
                  ['03', 'Extensions', 'Seamless architectural additions designed to respect and enhance existing character.'],
                  ['04', 'Pre-Contract Services', 'Collaborative budgeting, buildability reviews, and risk removal prior to tender.'],
                ]
            ).map(([num, title, desc]) => (
              <div key={num} className="border border-[#E2DFDA] bg-white p-5">
                <span className="text-[11px] font-semibold text-[#7A746D]">{num}</span>
                <h5 className="mt-1.5 text-[15px] font-semibold">{title}</h5>
                <p className="mt-2 text-[12px] leading-relaxed text-[#5E5852]">{desc}</p>
              </div>
            ))}
          </div>
        </section>
        <KuroFooter device={device} onSelectPage={onSelectPage} />
      </div>
    );
  }

  // Contact page fallback
  return (
    <div className="bg-[#F5F4F1] text-[#23201E]">
      <KuroTopNav device={device} activePageId="contact" onSelectPage={onSelectPage} />
      <section className="px-5 py-8 sm:px-8">
        <p className="text-[10px] font-semibold tracking-[0.18em] text-[#7A746D]">
          ENQUIRE
        </p>
        <h4 className="mt-1 text-[24px] font-semibold tracking-tight">
          START THE CONVERSATION
        </h4>
        <p className="mt-2 max-w-xl text-[12.5px] leading-relaxed text-[#5E5852]">
          Share your site location, project type, and timeline. Our team responds within two
          business days to arrange an initial consultation.
        </p>

        <div className={`mt-6 grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {['Full Name', 'Phone (Optional)', 'Email Address', 'Project Type'].map((field) => (
            <div key={field} className="border-b border-[#CFCAC2] pb-2">
              <p className="text-[10px] text-[#7A746D]">{field}</p>
              <p className="mt-1 text-[12px] text-[#23201E]/40">—</p>
            </div>
          ))}
        </div>
        <div className="mt-4 border border-[#CFCAC2] bg-white p-3">
          <p className="text-[10px] text-[#7A746D]">Message / Architectural Plans</p>
          <div className="h-14" />
        </div>
        <button
          type="button"
          className="mt-4 bg-[#292623] px-4 py-2 text-[10px] font-semibold tracking-[0.14em] text-white"
        >
          SUBMIT ENQUIRY
        </button>

        <div className="mt-8 border-t border-[#E2DFDA] pt-6">
          <h5 className="text-[13px] font-semibold">ANY QUESTIONS? WE GOT YOU.</h5>
          <div className="mt-3 space-y-2 text-[11.5px]">
            {[
              'What types of projects do you take on?',
              'How do I start a project with you?',
              'Can changes be made during the build?',
              'How long does a typical project take?',
            ].map((q) => (
              <div key={q} className="flex items-center justify-between border-b border-[#E2DFDA] py-2">
                <span>{q}</span>
                <span className="text-[#7A746D]">+</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <KuroFooter device={device} onSelectPage={onSelectPage} />
    </div>
  );
}
