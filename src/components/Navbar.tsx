import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PORTFOLIO_PROFILE, type RoutePath } from '../data/portfolio';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onContactClick: () => void;
}

export function Navbar({ currentPath, onNavigate, onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isProjectsActive =
    currentPath === '/' || currentPath.startsWith('/case-studies');

  const navItems: { label: string; path?: RoutePath; href?: string; active: boolean }[] = [
    { label: 'Projects', path: '/', active: isProjectsActive },
    { label: 'Experiments', path: '/experiments', active: currentPath === '/experiments' },
    { label: 'About', path: '/about', active: currentPath === '/about' },
    { label: 'Resume', href: PORTFOLIO_PROFILE.resumeUrl, active: false },
  ];

  const handleLinkClick = (path: RoutePath) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8EAED] bg-[#FAFAFA]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8 lg:px-12">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="shrink-0 whitespace-nowrap font-display text-[17px] font-semibold tracking-tight text-[#04111F] transition-colors hover:text-[#4513EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB] cursor-pointer"
        >
          {PORTFOLIO_PROFILE.name}
        </button>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) =>
            item.href ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 whitespace-nowrap text-[14px] font-medium text-[#5B5F63] transition-colors duration-150 hover:text-[#04111F] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB]"
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                type="button"
                onClick={() => item.path && handleLinkClick(item.path)}
                className={`shrink-0 whitespace-nowrap text-[14px] font-medium transition-colors duration-150 underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4513EB] ${
                  item.active
                    ? 'text-[#04111F] underline decoration-[#4513EB] decoration-2'
                    : 'text-[#5B5F63] hover:text-[#04111F] hover:underline'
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
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E8EAED] bg-white text-[#04111F] transition-colors hover:bg-[#F0F1F3] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#E8EAED] bg-[#FAFAFA] px-5 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {navItems.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-[#5B5F63] hover:bg-[#F0F1F3] hover:text-[#04111F]"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => item.path && handleLinkClick(item.path)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-left text-[15px] font-medium cursor-pointer ${
                    item.active
                      ? 'bg-[#F0F1F3] text-[#04111F]'
                      : 'text-[#5B5F63] hover:bg-[#F0F1F3] hover:text-[#04111F]'
                  }`}
                >
                  {item.label}
                </button>
              ),
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onContactClick();
              }}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-full bg-[#04111F] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#4513EB] cursor-pointer"
            >
              Get in touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
