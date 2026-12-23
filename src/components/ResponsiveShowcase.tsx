import { useEffect, useRef, useState } from 'react';
import {
  Expand,
  Monitor,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import { KuroPagePreview } from './KuroPagePreview';
import type { ShowcaseDevice } from '../utils/scrollStorage';

export interface ShowcasePageConfig {
  id: string;
  label: string;
  path: string;
  description: string;
  scrolls?: Partial<Record<ShowcaseDevice, string>>;
}

interface ResponsiveShowcaseProps {
  title?: string;
  category?: string;
  defaultPages: ShowcasePageConfig[];
}

const DEVICES: { id: ShowcaseDevice; label: string }[] = [
  { id: 'desktop', label: 'Desktop' },
  { id: 'tablet', label: 'Tablet' },
  { id: 'mobile', label: 'Mobile' },
];

const DESKTOP_ONLY_PAGE_IDS = new Set(['services', 'process', 'contact']);

function DeviceIcon({ device }: { device: ShowcaseDevice }) {
  if (device === 'desktop') {
    return <Monitor className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  if (device === 'tablet') {
    return <Tablet className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  return <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />;
}

export function ResponsiveShowcase({
  title = 'KURO — Custom Builds. Built on Trust.',
  defaultPages,
}: ResponsiveShowcaseProps) {
  const [activePageId, setActivePageId] = useState<string>(
    defaultPages[0]?.id ?? 'home',
  );
  const [device, setDevice] = useState<ShowcaseDevice>('desktop');
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerActualSize, setViewerActualSize] = useState(false);

  const screenRef = useRef<HTMLDivElement>(null);
  const viewerScrollRef = useRef<HTMLDivElement>(null);

  const activePage =
    defaultPages.find((p) => p.id === activePageId) ?? defaultPages[0];
  const isDesktopOnly = DESKTOP_ONLY_PAGE_IDS.has(activePage?.id ?? '');
  const availableDevices = isDesktopOnly
    ? DEVICES.filter((d) => d.id === 'desktop')
    : DEVICES;
  const activeScrollSrc = activePage?.scrolls?.[device];

  // Force desktop viewport when switching to desktop-only pages
  useEffect(() => {
    if (isDesktopOnly && device !== 'desktop') {
      setDevice('desktop');
    }
  }, [isDesktopOnly, device]);

  // Reset scroll top when switching device or page
  useEffect(() => {
    if (screenRef.current) screenRef.current.scrollTop = 0;
    if (viewerScrollRef.current) viewerScrollRef.current.scrollTop = 0;
  }, [activePageId, device, viewerOpen]);

  // Keyboard ESC handler for enlarged viewer modal
  useEffect(() => {
    if (!viewerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setViewerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [viewerOpen]);

  const frameWidthClass =
    device === 'desktop'
      ? 'max-w-[960px] w-full'
      : device === 'tablet'
        ? 'max-w-[780px] w-full'
        : 'max-w-[290px] w-full';

  const frameRadiusClass =
    device === 'mobile'
      ? 'rounded-[28px] border-[6px] border-[#04111F]'
      : device === 'tablet'
        ? 'rounded-[18px] border border-[#1E2936] px-2.5 pt-1.5 pb-1.5 sm:px-3 sm:pt-2 sm:pb-1.5'
        : 'rounded-[16px] border-[5px] border-[#04111F]';

  const renderScreenContent = (targetDevice: ShowcaseDevice, actualSize = false) => {
    const src = activePage?.scrolls?.[targetDevice];
    if (src && src.length > 0) {
      return (
        <img
          src={src}
          alt={`${title} — ${activePage.label} (${targetDevice})`}
          referrerPolicy="no-referrer"
          draggable={false}
          className={
            actualSize
              ? 'block h-auto w-auto max-w-none select-none'
              : 'block h-auto w-full select-none'
          }
        />
      );
    }
    return (
      <KuroPagePreview
        pageId={activePage?.id ?? 'home'}
        device={targetDevice}
        onSelectPage={(nextId) => setActivePageId(nextId)}
      />
    );
  };

  return (
    <section
      aria-label={`${title} interactive responsive showcase`}
      className="w-full overflow-hidden rounded-[20px] bg-[#F0F1F3] text-[#04111F]"
    >
      {/* Top Toolbar: Centered Device Switcher + Enlarge */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-5 pb-3 sm:px-6 sm:pt-6">
        <div className="hidden h-10 w-10 shrink-0 sm:block" aria-hidden="true" />

        {/* Desktop / Tablet / Mobile Segmented Pill Switcher */}
        <div
          role="group"
          aria-label="Choose device viewport"
          className="flex items-center gap-1 rounded-[22px] border border-[#E8EAED] bg-white/80 p-1"
        >
          {availableDevices.map((d) => {
            const isActive = device === d.id;
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setDevice(d.id)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-[18px] px-3 py-1.5 text-[12px] font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB] sm:px-3.5 ${
                  isActive
                    ? 'bg-[#4513EB] text-white shadow-xs'
                    : 'text-[#5B5F63] hover:bg-[#F0F1F3] hover:text-[#04111F]'
                }`}
              >
                <DeviceIcon device={d.id} />
                <span>{d.label}</span>
              </button>
            );
          })}
        </div>

        {/* Enlarge Screenshot Button */}
        <button
          type="button"
          onClick={() => {
            setViewerActualSize(false);
            setViewerOpen(true);
          }}
          aria-label="Enlarge screenshot viewer"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E8EAED] bg-white text-[#04111F] transition-colors hover:border-[#D4D4D4] hover:bg-[#FAFAFA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
        >
          <Expand className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Page Switcher Bar (Home, About, Projects, Project Detail, Services, Process, Contact) */}
      <div className="px-4 pb-5 sm:px-6">
        <div
          role="tablist"
          aria-label="Select KURO website page"
          className="mx-auto flex max-w-full flex-wrap items-center justify-center gap-1.5"
        >
          {defaultPages.map((page) => {
            const isActive = page.id === activePage?.id;
            return (
              <button
                key={page.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePageId(page.id)}
                className={`inline-flex min-h-[32px] items-center rounded-full px-3 py-1 text-[12px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB] ${
                  isActive
                    ? 'bg-[#04111F] text-white'
                    : 'border border-[#E8EAED] bg-white text-[#5B5F63] hover:border-[#D4D4D4] hover:text-[#04111F]'
                }`}
              >
                <span>{page.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Frame Stage */}
      <div className="flex justify-center px-4 pb-5 sm:px-6">
        <div
          className={`overflow-hidden bg-[#04111F] shadow-[0_18px_40px_0_rgba(4,17,31,0.12)] transition-[max-width] duration-200 ease-out ${frameWidthClass} ${frameRadiusClass}`}
        >
          {/* Browser Chrome for Desktop, Thin Camera Bezel for Landscape Tablet, Notch for Mobile */}
          {device === 'mobile' && (
            <div
              aria-hidden="true"
              className="flex h-[18px] items-center justify-center bg-[#04111F]"
            >
              <span className="h-[5px] w-[44px] rounded-full bg-[#717880]/55" />
            </div>
          )}

          {device === 'tablet' && (
            <div
              aria-hidden="true"
              className="mb-1.5 flex items-center justify-center"
            >
              <span className="h-1 w-1 rounded-full bg-[#3A4756]" />
            </div>
          )}

          {device === 'desktop' && (
            <div
              aria-hidden="true"
              className="flex h-[30px] items-center justify-between gap-3 border-b border-[#E8EAED] bg-[#FAFAFA] px-3 text-[10px] text-[#5B5F63]"
            >
              <span className="text-[6px] tracking-[2px]">● ● ●</span>
              <span className="truncate font-medium">
                Project preview · {activePage?.label} ({device})
              </span>
              <span className="text-[11px]">↗</span>
            </div>
          )}

          {/* Scrollable Viewport */}
          <div
            ref={screenRef}
            tabIndex={0}
            aria-label={`${activePage?.label} ${device} scrollable preview`}
            className={`w-full overflow-x-hidden overflow-y-auto bg-white [scrollbar-width:thin] ${
              device === 'tablet'
                ? 'h-[360px] rounded-[10px] sm:h-[430px]'
                : 'h-[440px] sm:h-[520px]'
            }`}
          >
            {renderScreenContent(device, false)}
          </div>

          {device === 'tablet' && (
            <div
              aria-hidden="true"
              className="mt-1.5 flex items-center justify-center"
            >
              <span className="h-[2.5px] w-14 rounded-full bg-[#3A4756]/80" />
            </div>
          )}
        </div>
      </div>

      {/* Footer Meta Row inside Showcase */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8EAED] bg-white/60 px-5 py-4 sm:px-6">
        <p className="text-[17px] font-medium tracking-tight text-[#04111F]">
          {title} — {activePage?.label}
        </p>
      </div>

      {/* ==================== ENLARGED FULL-PAGE VIEWER ==================== */}
      {viewerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} full-page viewer`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setViewerOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#FAFAFA]/80 p-3 backdrop-blur-md sm:p-6"
        >
          <div className="flex h-[90dvh] w-full max-w-[1280px] flex-col overflow-hidden rounded-[18px] bg-[#FAFAFA] text-[#04111F] shadow-[0_20px_60px_rgba(4,17,31,0.12)]">
            {/* Dialog Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#E8EAED] bg-white px-4 py-3.5 sm:px-6">
              <strong className="truncate text-[14px] font-semibold">
                {title} · {activePage?.label} ({device})
              </strong>
              <button
                type="button"
                onClick={() => setViewerOpen(false)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[9px] border border-[#E8EAED] bg-[#FAFAFA] px-3 py-1.5 text-[12px] font-medium hover:bg-[#F0F1F3] cursor-pointer"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Dialog Toolbar: Pages + Devices + Fit/Actual */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EAED] bg-[#F0F1F3]/70 px-4 py-2.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-1.5">
                {defaultPages.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePageId(p.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      p.id === activePage?.id
                        ? 'bg-[#04111F] text-white'
                        : 'border border-[#E8EAED] bg-white text-[#5B5F63] hover:text-[#04111F]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 rounded-[20px] border border-[#E8EAED] bg-white p-0.5">
                  {availableDevices.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setDevice(d.id);
                        setViewerActualSize(false);
                      }}
                      className={`inline-flex items-center gap-1 rounded-[16px] px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        device === d.id
                          ? 'bg-[#4513EB] text-white'
                          : 'text-[#5B5F63] hover:text-[#04111F]'
                      }`}
                    >
                      <DeviceIcon device={d.id} />
                      <span>{d.label}</span>
                    </button>
                  ))}
                </div>

                {activeScrollSrc && (
                  <div className="flex items-center gap-1 rounded-[9px] border border-[#E8EAED] bg-white p-0.5">
                    <button
                      type="button"
                      onClick={() => setViewerActualSize(false)}
                      className={`rounded-[6px] px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                        !viewerActualSize
                          ? 'bg-[#4513EB] text-white'
                          : 'text-[#5B5F63] hover:text-[#04111F]'
                      }`}
                    >
                      Fit width
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewerActualSize(true)}
                      className={`rounded-[6px] px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                        viewerActualSize
                          ? 'bg-[#4513EB] text-white'
                          : 'text-[#5B5F63] hover:text-[#04111F]'
                      }`}
                    >
                      Actual size
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Dialog Scroll Region */}
            <div
              ref={viewerScrollRef}
              className="flex-1 overflow-auto bg-[#F0F1F3] p-4 sm:p-6"
            >
              <div
                className="mx-auto overflow-hidden rounded-xl border border-[#E8EAED] bg-white shadow-lg"
                style={{
                  maxWidth: viewerActualSize
                    ? 'none'
                    : device === 'mobile'
                      ? '420px'
                      : device === 'tablet'
                        ? '820px'
                        : '100%',
                  width: viewerActualSize ? 'max-content' : '100%',
                }}
              >
                {renderScreenContent(device, viewerActualSize)}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
