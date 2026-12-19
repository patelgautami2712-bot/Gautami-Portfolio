import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PORTFOLIO_PROFILE, type RoutePath } from '../data/portfolio';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onContactClick: () => void;
}

export function Navbar({ currentPath, onNavigate, onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const isProjectsActive =
    currentPath === '/' || currentPath.startsWith('/case-studies');

  const navItems: { label: string; path?: RoutePath; href?: string; active: boolean }[] = [
    { label: 'Projects', path: '/', active: isProjectsActive },
    { label: 'Experiments', path: '/experiments', active: currentPath === '/experiments' },
    { label: 'About', path: '/about', active: currentPath === '/about' },
    { label: 'Resume', href: PORTFOLIO_PROFILE.resumeUrl, active: false },
  ];

  const activeLabel = navItems.find((item) => item.active)?.label ?? 'Projects';

  const measureIndicator = () => {
    const container = navRef.current;
    const activeEl = itemRefs.current[activeLabel];
    if (!container || !activeEl) return;
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    measureIndicator();
  }, [activeLabel]);

  useEffect(() => {
    const container = navRef.current;
    if (!container) return;
    const handleResize = () => measureIndicator();
    window.addEventListener('resize', handleResize);
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(handleResize);
      ro.observe(container);
    }
    return () => {
      window.removeEventListener('resize', handleResize);
      ro?.disconnect();
    };
  }, [activeLabel]);

  const handleLinkClick = (path: RoutePath) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8EAED] bg-[#FAFAFA]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 lg:px-12">
        {/* Zone 1: Dinosaur Emblem Mark */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          aria-label={`${PORTFOLIO_PROFILE.name} — Home`}
          className="group shrink-0 rounded-full transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB] cursor-pointer"
        >
          <img
            src="/assets/dino-favicon.png"
            alt={PORTFOLIO_PROFILE.name}
            className="h-10 w-10 rounded-full object-contain"
          />
        </button>

        {/* Zone 2: Segmented Pill Navigation */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="relative hidden md:inline-flex items-center gap-0.5 rounded-full bg-[#E9E9F0] p-1"
        >
          {/* Sliding active pill indicator */}
          {indicator.ready && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[#FFFFFF] shadow-[0_1px_2px_rgba(4,17,31,0.04)] transition-[transform,width] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
              }}
            />
          )}

          {navItems.map((item) =>
            item.href ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-[14px] font-medium text-[#5B5F63] transition-colors duration-150 hover:text-[#04111F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                ref={(el) => {
                  itemRefs.current[item.label] = el;
                }}
                type="button"
                aria-current={item.active ? 'page' : undefined}
                onClick={() => item.path && handleLinkClick(item.path)}
                className={`relative z-10 shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB] ${
                  item.active
                    ? indicator.ready
                      ? 'text-[#04111F]'
                      : 'bg-[#FFFFFF] text-[#04111F] shadow-[0_1px_2px_rgba(4,17,31,0.04)]'
                    : 'text-[#5B5F63] hover:text-[#04111F]'
                }`}
              >
                {item.label}
              </button>
            ),
          )}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onContactClick();
            }}
            className="group hidden sm:inline-flex min-h-[38px] shrink-0 whitespace-nowrap items-center rounded-full bg-[#04111F] px-4 py-2 text-[13px] font-medium text-white transition-all duration-200 ease-out hover:bg-[#0B1A2B] hover:pr-2 focus-visible:bg-[#0B1A2B] focus-visible:pr-2 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
          >
            <span>Get in touch</span>
            <span
              aria-hidden="true"
              className="flex h-6 w-0 items-center justify-center overflow-hidden rounded-full bg-white text-[#04111F] opacity-0 transition-all duration-200 ease-out group-hover:ml-2 group-hover:w-6 group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:w-6 group-focus-visible:opacity-100"
            >
              <ArrowUpRight className="h-3 w-3 shrink-0" />
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full bg-[#E9E9F0] text-[#04111F] transition-colors hover:bg-[#DEDEE7] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#E8EAED] bg-[#FAFAFA] px-5 py-4 md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 rounded-2xl bg-[#E9E9F0] p-1.5"
          >
            {navItems.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[42px] items-center rounded-full px-4 text-[15px] font-medium text-[#5B5F63] hover:text-[#04111F]"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  aria-current={item.active ? 'page' : undefined}
                  onClick={() => item.path && handleLinkClick(item.path)}
                  className={`flex min-h-[42px] items-center rounded-full px-4 text-left text-[15px] font-medium transition-colors cursor-pointer ${
                    item.active
                      ? 'bg-[#FFFFFF] text-[#04111F] shadow-[0_1px_2px_rgba(4,17,31,0.04)]'
                      : 'text-[#5B5F63] hover:text-[#04111F]'
                  }`}
                >
                  {item.label}
                </button>
              ),
            )}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onContactClick();
            }}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#04111F] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#0B1A2B] cursor-pointer"
          >
            Get in touch
          </button>
        </div>
      )}
    </header>
  );
}
