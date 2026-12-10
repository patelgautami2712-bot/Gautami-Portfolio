import { useState } from 'react';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROFILE, type RoutePath } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2200);
  };

  return (
    <footer
      id="contact-footer"
      className="mt-20 border-t border-[#E8EAED] bg-[#F0F1F3]/50"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Identity column */}
          <div className="md:col-span-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#E8EAED] bg-white p-1">
                <ResilientImage
                  src={PORTFOLIO_PROFILE.footerAvatar}
                  alt="Cartoon dinosaur study illustration"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-display text-[18px] font-semibold text-[#04111F]">
                  {PORTFOLIO_PROFILE.name}
                </h2>
                <p className="mt-1.5 max-w-sm text-[14px] leading-[1.55] text-[#5B5F63]">
                  {PORTFOLIO_PROFILE.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Links column */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-[13px] font-semibold text-[#04111F]">Links</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-[14px] text-[#5B5F63]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="transition-colors hover:text-[#04111F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
                >
                  Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/experiments')}
                  className="transition-colors hover:text-[#04111F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
                >
                  Experiments
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="transition-colors hover:text-[#04111F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
                >
                  About
                </button>
              </li>
              <li>
                <a
                  href={PORTFOLIO_PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#04111F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#717880]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div className="md:col-span-3">
            <h3 className="text-[13px] font-semibold text-[#04111F]">Contact</h3>
            <div className="mt-4 flex flex-col items-start gap-2.5 text-[14px] text-[#5B5F63]">
              <button
                type="button"
                onClick={() => handleCopy(PORTFOLIO_PROFILE.email, 'email')}
                className="group inline-flex min-h-[36px] items-center gap-2 rounded-lg px-1 -mx-1 transition-colors hover:text-[#04111F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
              >
                <span className="break-all">{PORTFOLIO_PROFILE.email}</span>
                {copiedField === 'email' ? (
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#4513EB]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied!
                  </span>
                ) : (
                  <Copy
                    className="h-3.5 w-3.5 text-[#717880] opacity-60 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy(PORTFOLIO_PROFILE.phone, 'phone')}
                className="group inline-flex min-h-[36px] items-center gap-2 rounded-lg px-1 -mx-1 tabular-nums transition-colors hover:text-[#04111F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
              >
                <span>{PORTFOLIO_PROFILE.phone}</span>
                {copiedField === 'phone' ? (
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#4513EB]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied!
                  </span>
                ) : (
                  <Copy
                    className="h-3.5 w-3.5 text-[#717880] opacity-60 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                )}
              </button>

              <div className="mt-2 flex items-center gap-4 pt-1 text-[13px] font-medium text-[#04111F]">
                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#4513EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span className="text-[#D4D4D4]" aria-hidden="true">
                  ·
                </span>
                <a
                  href={PORTFOLIO_PROFILE.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#4513EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4513EB]"
                >
                  <span>Behance</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E8EAED] pt-6 text-[12px] text-[#717880] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PORTFOLIO_PROFILE.name}. All rights reserved.</p>
          <a
            href={`mailto:${PORTFOLIO_PROFILE.email}`}
            className="font-medium text-[#04111F] transition-colors hover:text-[#4513EB]"
          >
            Send an email directly →
          </a>
        </div>
      </div>
    </footer>
  );
}
