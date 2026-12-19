import {ArrowUp} from 'lucide-react';
import {ACTIVE_SOCIAL_LINKS, SITE_INFO} from '../data/portfolioData';
import {MonogramLogo} from './MonogramLogo';
import {NAV_LINKS} from './Navbar';

export function Footer() {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth'});
  };

  return (
    <footer className="border-t border-[#F5F3EF]/[0.08] bg-[#0B0B0D]">
      <div className="mx-auto max-w-[1240px] px-6 py-14 md:px-10 md:py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
            >
              <MonogramLogo />
            </a>
            <p className="mt-4 text-sm leading-[1.7] text-[#A1A1AA]">
              {SITE_INFO.fullName} — {SITE_INFO.title}. Crafting modern websites, digital products, and cohesive brand identities.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-8">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.04em] text-[#C9A45C]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#F5F3EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.04em] text-[#C9A45C]">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
                {ACTIVE_SOCIAL_LINKS.map((link) => {
                  const isExternal = link.href.startsWith('http');
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="transition-colors hover:text-[#F5F3EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F5F3EF]/[0.08] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#A1A1AA]">
            © {SITE_INFO.copyrightYear} {SITE_INFO.fullName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#F5F3EF]/12 px-4 py-2 text-xs font-medium text-[#F5F3EF] transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
