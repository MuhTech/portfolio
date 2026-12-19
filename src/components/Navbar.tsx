import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {MonogramLogo} from './MonogramLogo';

interface NavLink {
  id: string;
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  {id: 'home', label: 'Home', href: '#home'},
  {id: 'about', label: 'About', href: '#about'},
  {id: 'skills', label: 'Skills', href: '#skills'},
  {id: 'portfolio', label: 'Portfolio', href: '#portfolio'},
  {id: 'services', label: 'Services', href: '#services'},
  {id: 'experience', label: 'Experience', href: '#experience'},
  {id: 'contact', label: 'Contact', href: '#contact'},
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface NavbarProps {
  onOpenInquiry: () => void;
}

export function Navbar({onOpenInquiry}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      const scrollPosition = window.scrollY + 180;
      let current = 'home';
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (section && section.offsetTop <= scrollPosition) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstMobileLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        return;
      }

      if (event.key === 'Tab' && headerRef.current) {
        const focusable = Array.from(
          headerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || !headerRef.current.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !headerRef.current.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleViewportChange);
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? 'border-b border-[#F5F3EF]/[0.08] bg-[#0B0B0D]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Personal Brand Monogram */}
        <a
          href="#home"
          onClick={handleNavClick}
          aria-label="Muharami Kapera — Home"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D]"
        >
          <MonogramLogo />
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`group relative py-1 text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                  isActive ? 'text-[#C9A45C]' : 'text-[#A1A1AA] hover:text-[#F5F3EF]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px bg-[#C9A45C] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenInquiry();
            }}
            className="hidden items-center gap-1.5 rounded-sm bg-[#C9A45C] px-5 py-2.5 text-[13px] font-semibold tracking-[0.01em] text-[#0B0B0D] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#E2C686] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] sm:inline-flex cursor-pointer"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#F5F3EF]/12 text-[#F5F3EF] transition-colors duration-200 hover:border-[#C9A45C]/60 hover:text-[#C9A45C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] lg:hidden cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-[#F5F3EF]/[0.08] bg-[#0B0B0D] lg:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex min-h-full max-w-[1240px] flex-col justify-between px-6 py-8"
          >
            <div className="flex flex-col divide-y divide-[#F5F3EF]/[0.07]">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    ref={idx === 0 ? firstMobileLinkRef : undefined}
                    href={link.href}
                    onClick={handleNavClick}
                    className={`flex min-h-[54px] items-center justify-between rounded-sm py-3 px-2 -mx-2 text-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                      isActive ? 'text-[#C9A45C]' : 'text-[#F5F3EF] hover:text-[#C9A45C]'
                    }`}
                  >
                    <span className="font-display text-2xl">{link.label}</span>
                    <span className="text-xs tabular-nums text-[#A1A1AA]">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-10 border-t border-[#F5F3EF]/[0.08] pt-6">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#C9A45C] px-6 py-3 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E2C686] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] cursor-pointer"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
