import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PORTFOLIO_PROFILE, type RoutePath } from '../data/portfolio';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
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

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-center px-4 py-3.5 sm:px-8 lg:px-12">
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="relative inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full bg-[#E9E9F0] p-1"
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
                className="relative z-10 shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium text-[#5B5F63] transition-colors duration-150 hover:text-[#04111F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB] sm:px-4 sm:text-[14px]"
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
                onClick={() => item.path && onNavigate(item.path)}
                className={`relative z-10 shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB] sm:px-4 sm:text-[14px] ${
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
      </div>
    </header>
  );
}
