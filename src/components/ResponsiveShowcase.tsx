import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Expand,
  Monitor,
  Plus,
  RotateCcw,
  Smartphone,
  Tablet,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { KuroPagePreview } from './KuroPagePreview';
import {
  clearCustomPages,
  loadSavedCustomPages,
  readFileAsDataUrl,
  saveCustomPages,
  type CustomPageEntry,
  type ShowcaseDevice,
} from '../utils/scrollStorage';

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
  category = 'RESPONSIVE WEB DESIGN',
  defaultPages,
}: ResponsiveShowcaseProps) {
  const [pages, setPages] = useState<CustomPageEntry[]>(() =>
    defaultPages.map((p) => ({
      id: p.id,
      label: p.label,
      path: p.path,
      description: p.description,
      scrolls: { ...(p.scrolls ?? {}) },
    })),
  );
  const [activePageId, setActivePageId] = useState<string>(
    defaultPages[0]?.id ?? 'home',
  );
  const [device, setDevice] = useState<ShowcaseDevice>('desktop');
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerActualSize, setViewerActualSize] = useState(false);
  const [managerOpen, setManagerOpen] = useState(false);
  const [newPageName, setNewPageName] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);

  const screenRef = useRef<HTMLDivElement>(null);
  const viewerScrollRef = useRef<HTMLDivElement>(null);

  // Hydrate persisted user uploads from IndexedDB
  useEffect(() => {
    let active = true;
    loadSavedCustomPages().then((saved) => {
      if (!active || !saved || saved.length === 0) return;
      // Merge default scrolls if a default page doesn't have an override
      const merged = saved.map((sp) => {
        const def = defaultPages.find((d) => d.id === sp.id);
        return {
          ...sp,
          scrolls: {
            ...(def?.scrolls ?? {}),
            ...sp.scrolls,
          },
        };
      });
      // Append any newly added default pages missing from saved list
      for (const def of defaultPages) {
        if (!merged.some((m) => m.id === def.id)) {
          merged.push({
            id: def.id,
            label: def.label,
            path: def.path,
            description: def.description,
            scrolls: { ...(def.scrolls ?? {}) },
          });
        }
      }
      setPages(merged);
    });
    return () => {
      active = false;
    };
  }, [defaultPages]);

  const activePage =
    pages.find((p) => p.id === activePageId) ?? pages[0];
  const activeScrollSrc = activePage?.scrolls?.[device];

  // Reset scroll top when switching device or page
  useEffect(() => {
    if (screenRef.current) screenRef.current.scrollTop = 0;
    if (viewerScrollRef.current) viewerScrollRef.current.scrollTop = 0;
  }, [activePageId, device, viewerOpen]);

  // Keyboard ESC handler for modals
  useEffect(() => {
    if (!viewerOpen && !managerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setViewerOpen(false);
        setManagerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [viewerOpen, managerOpen]);

  const persistPages = (next: CustomPageEntry[]) => {
    setPages(next);
    void saveCustomPages(next);
  };

  const handleUploadScroll = async (
    pageId: string,
    targetDevice: ShowcaseDevice,
    file: File | undefined,
  ) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please upload a PNG, JPG, or WebP image file.');
      return;
    }
    try {
      setUploadError(null);
      const dataUrl = await readFileAsDataUrl(file);
      const next = pages.map((p) =>
        p.id === pageId
          ? {
              ...p,
              scrolls: { ...p.scrolls, [targetDevice]: dataUrl },
            }
          : p,
      );
      persistPages(next);
      setActivePageId(pageId);
      setDevice(targetDevice);
    } catch {
      setUploadError('Could not read the selected image. Please try another file.');
    }
  };

  const handleRemoveScroll = (pageId: string, targetDevice: ShowcaseDevice) => {
    const def = defaultPages.find((d) => d.id === pageId);
    const next = pages.map((p) => {
      if (p.id !== pageId) return p;
      const updatedScrolls = { ...p.scrolls };
      delete updatedScrolls[targetDevice];
      // If removing an override on a page that had a built-in default scroll, keep clear or restore?
      // Delete so user can inspect either built-in or empty cleanly.
      if (def?.scrolls?.[targetDevice] && updatedScrolls[targetDevice] === undefined) {
        // Explicit empty string means user cleared default; otherwise undefined falls back to KuroPagePreview
        updatedScrolls[targetDevice] = '';
      }
      return { ...p, scrolls: updatedScrolls };
    });
    persistPages(next);
  };

  const handleAddCustomPage = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newPageName.trim();
    if (!label) return;
    const slug = label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const id = `${slug || 'page'}-${Date.now().toString(36)}`;
    const entry: CustomPageEntry = {
      id,
      label,
      path: `/${slug || 'page'}`,
      description: `${label} page design`,
      scrolls: {},
    };
    const next = [...pages, entry];
    persistPages(next);
    setActivePageId(id);
    setNewPageName('');
  };

  const handleDeleteCustomPage = (pageId: string) => {
    const isDefault = defaultPages.some((d) => d.id === pageId);
    if (isDefault) return;
    const next = pages.filter((p) => p.id !== pageId);
    persistPages(next);
    if (activePageId === pageId && next[0]) {
      setActivePageId(next[0].id);
    }
  };

  const handleResetAll = async () => {
    await clearCustomPages();
    const reset = defaultPages.map((p) => ({
      id: p.id,
      label: p.label,
      path: p.path,
      description: p.description,
      scrolls: { ...(p.scrolls ?? {}) },
    }));
    setPages(reset);
    setActivePageId(reset[0]?.id ?? 'home');
    setUploadError(null);
  };

  const frameWidthClass =
    device === 'desktop'
      ? 'max-w-[960px] w-full'
      : device === 'tablet'
        ? 'max-w-[540px] w-full'
        : 'max-w-[290px] w-full';

  const frameRadiusClass =
    device === 'mobile'
      ? 'rounded-[28px] border-[6px]'
      : device === 'tablet'
        ? 'rounded-[20px] border-[5px]'
        : 'rounded-[16px] border-[5px]';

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
      className="w-full overflow-hidden rounded-[20px] border border-[#E8EAED] bg-[#F0F1F3]/80 text-[#04111F]"
    >
      {/* Top Toolbar: Input Scrolls + Desktop/Tablet/Mobile Switcher + Expand */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-5 pb-3 sm:px-6 sm:pt-6">
        <button
          type="button"
          onClick={() => setManagerOpen(true)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] border border-[#E8EAED] bg-white px-3 py-1.5 text-[12px] font-medium text-[#04111F] transition-colors hover:border-[#D4D4D4] hover:bg-[#FAFAFA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Input scrolls</span>
        </button>

        {/* Desktop / Tablet / Mobile Segmented Pill Switcher */}
        <div
          role="group"
          aria-label="Choose device viewport"
          className="flex items-center gap-1 rounded-[22px] border border-[#E8EAED] bg-white/80 p-1"
        >
          {DEVICES.map((d) => {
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

      {/* Page Switcher Bar (Home, About, Projects, Project Detail, Services, Process, Contact, ...) */}
      <div className="px-4 pb-5 sm:px-6">
        <div
          role="tablist"
          aria-label="Select KURO website page"
          className="mx-auto flex max-w-full flex-wrap items-center justify-center gap-1.5"
        >
          {pages.map((page) => {
            const isActive = page.id === activePage?.id;
            const hasUploadedImg = !!(
              page.scrolls?.desktop ||
              page.scrolls?.tablet ||
              page.scrolls?.mobile
            );
            return (
              <button
                key={page.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePageId(page.id)}
                className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB] ${
                  isActive
                    ? 'bg-[#04111F] text-white'
                    : 'border border-[#E8EAED] bg-white text-[#5B5F63] hover:border-[#D4D4D4] hover:text-[#04111F]'
                }`}
              >
                <span>{page.label}</span>
                {hasUploadedImg && (
                  <span
                    title="Custom long-scroll image loaded"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-white/80' : 'bg-[#4513EB]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Frame Stage */}
      <div className="flex justify-center px-4 pb-5 sm:px-6">
        <div
          className={`overflow-hidden border-[#04111F] bg-[#04111F] shadow-[0_18px_40px_0_rgba(4,17,31,0.12)] transition-[max-width] duration-200 ease-out ${frameWidthClass} ${frameRadiusClass}`}
        >
          {/* Browser Chrome for Desktop & Tablet, Phone Notch for Mobile */}
          {device === 'mobile' ? (
            <div
              aria-hidden="true"
              className="flex h-[18px] items-center justify-center bg-[#04111F]"
            >
              <span className="h-[5px] w-[44px] rounded-full bg-[#717880]/55" />
            </div>
          ) : (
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
            className="h-[440px] w-full overflow-x-hidden overflow-y-auto bg-white sm:h-[520px] [scrollbar-width:thin]"
          >
            {renderScreenContent(device, false)}
          </div>
        </div>
      </div>

      {/* Bottom Controls & Hint */}
      <div className="flex flex-col items-center gap-3 px-4 pb-6 sm:px-6">
        <p className="text-[11px] font-medium text-[#717880]">
          Scroll inside to explore ↓
        </p>

        <button
          type="button"
          onClick={() => {
            setViewerActualSize(false);
            setViewerOpen(true);
          }}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-[#E8EAED] bg-white px-4 py-2 text-[12px] font-medium text-[#04111F] transition-colors hover:border-[#4513EB] hover:bg-[#4513EB] hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
        >
          <span>Explore full website</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Footer Meta Row inside Showcase */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8EAED] bg-white/60 px-5 py-4 sm:px-6">
        <div>
          <p className="text-[10px] font-semibold tracking-[1.4px] uppercase text-[#717880]">
            {category} · {activePage?.path}
          </p>
          <p className="mt-1 text-[17px] font-medium tracking-tight text-[#04111F]">
            {title} — {activePage?.label}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setManagerOpen(true)}
          className="border-b border-[#04111F] py-1 text-[12px] font-medium text-[#04111F] transition-colors hover:border-[#4513EB] hover:text-[#4513EB] cursor-pointer"
        >
          {activeScrollSrc ? 'Replace this scroll' : 'Upload custom scroll'} ↗
        </button>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04111F]/80 p-3 backdrop-blur-sm sm:p-6"
        >
          <div className="flex h-[90dvh] w-full max-w-[1280px] flex-col overflow-hidden rounded-[18px] border border-[#E8EAED] bg-[#FAFAFA] text-[#04111F] shadow-2xl">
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
                {pages.map((p) => (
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
                  {DEVICES.map((d) => (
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

      {/* ==================== INPUT / MANAGE SCROLLS MODAL ==================== */}
      {managerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Manage responsive long-scroll designs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setManagerOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04111F]/80 p-3 backdrop-blur-sm sm:p-6"
        >
          <div className="flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[18px] border border-[#E8EAED] bg-white text-[#04111F] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E8EAED] px-5 py-4 sm:px-6">
              <div>
                <h3 className="font-display text-[18px] font-semibold">
                  Input KURO Responsive Scrolls
                </h3>
                <p className="mt-0.5 text-[13px] text-[#5B5F63]">
                  Upload your Desktop, Tablet, and Mobile long-scroll exports for any page, or add new pages.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setManagerOpen(false)}
                aria-label="Close scroll manager"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8EAED] text-[#5B5F63] hover:bg-[#F0F1F3] hover:text-[#04111F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
              {uploadError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] text-red-700">
                  {uploadError}
                </div>
              )}

              {/* Add new page */}
              <form
                onSubmit={handleAddCustomPage}
                className="flex flex-wrap items-center gap-2 rounded-xl border border-[#E8EAED] bg-[#FAFAFA] p-3"
              >
                <input
                  type="text"
                  value={newPageName}
                  onChange={(e) => setNewPageName(e.target.value)}
                  placeholder="Add another page (e.g., Testimonials, FAQs, Map)..."
                  className="min-w-[220px] flex-1 rounded-lg border border-[#E8EAED] bg-white px-3 py-2 text-[13px] text-[#04111F] placeholder:text-[#717880] focus:border-[#4513EB] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#04111F] px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#4513EB] cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add page</span>
                </button>
              </form>

              {/* Per-page Desktop / Tablet / Mobile upload slots */}
              <div className="space-y-4">
                {pages.map((page) => {
                  const isCustomPage = !defaultPages.some((d) => d.id === page.id);
                  return (
                    <div
                      key={page.id}
                      className="rounded-xl border border-[#E8EAED] bg-[#FAFAFA] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h4 className="font-display text-[15px] font-semibold text-[#04111F]">
                            {page.label}
                          </h4>
                          <p className="text-[12px] text-[#717880]">
                            {page.path} · {page.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setActivePageId(page.id);
                              setManagerOpen(false);
                            }}
                            className="rounded-lg border border-[#E8EAED] bg-white px-2.5 py-1 text-[12px] font-medium text-[#04111F] hover:border-[#4513EB] cursor-pointer"
                          >
                            Preview
                          </button>
                          {isCustomPage && (
                            <button
                              type="button"
                              onClick={() => handleDeleteCustomPage(page.id)}
                              aria-label={`Remove ${page.label} page`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8EAED] bg-white text-[#717880] hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {DEVICES.map((d) => {
                          const hasImg = !!(page.scrolls?.[d.id] && page.scrolls[d.id]!.length > 0);
                          return (
                            <div
                              key={d.id}
                              className="flex items-center justify-between gap-2 rounded-lg border border-[#E8EAED] bg-white px-3 py-2"
                            >
                              <div className="flex items-center gap-2 text-[12px] font-medium text-[#04111F]">
                                <DeviceIcon device={d.id} />
                                <span>{d.label}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <label className="cursor-pointer rounded-md bg-[#4513EB]/10 px-2.5 py-1 text-[11px] font-semibold text-[#4513EB] transition-colors hover:bg-[#4513EB] hover:text-white">
                                  {hasImg ? 'Replace' : 'Upload'}
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="sr-only"
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      void handleUploadScroll(page.id, d.id, file);
                                      e.target.value = '';
                                    }}
                                  />
                                </label>
                                {hasImg && (
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveScroll(page.id, d.id)}
                                    title={`Clear ${d.label} scroll`}
                                    className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[#717880] hover:bg-[#F0F1F3] hover:text-red-600 cursor-pointer"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EAED] bg-[#FAFAFA] px-5 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={() => void handleResetAll()}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#717880] hover:text-[#04111F] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset to defaults</span>
              </button>
              <button
                type="button"
                onClick={() => setManagerOpen(false)}
                className="rounded-full bg-[#04111F] px-5 py-2 text-[13px] font-medium text-white hover:bg-[#4513EB] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
