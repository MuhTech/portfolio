import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import {SITE_INFO} from '../data/portfolioData';
import {SafeImage} from './SafeImage';

interface HeroSectionProps {
  onExploreWork: () => void;
  onLetsTalk: () => void;
}

const DISCIPLINES = [
  'Web Design',
  'UI/UX Design',
  'Graphic Design',
  'Brand Identity',
  'Digital Products',
];

export function HeroSection({onExploreWork, onLetsTalk}: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden bg-[#0B0B0D] pt-28 pb-16 md:pt-36 md:pb-24"
    >
      {/* Subtle animated ambient background glow & architectural lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-ambient absolute -top-28 right-[8%] h-[420px] w-[420px] rounded-full bg-[#C9A45C]/[0.07] blur-[110px]" />
        <div className="animate-ambient-delayed absolute bottom-0 left-[-6%] h-[360px] w-[360px] rounded-full bg-[#C9A45C]/[0.05] blur-[120px]" />
        <div className="absolute inset-x-0 top-[72px] h-px bg-[#F5F3EF]/[0.05]" />
        <div className="mx-auto hidden h-full max-w-[1240px] border-x border-[#F5F3EF]/[0.035] md:block" />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="animate-fade-up lg:col-span-7">
            <p className="mb-6 text-sm font-medium tracking-[0.04em] text-[#C9A45C]">
              {SITE_INFO.fullName}
              <span className="mx-2.5 text-[#A1A1AA]/50" aria-hidden="true">
                ·
              </span>
              <span className="text-[#A1A1AA]">{SITE_INFO.title}</span>
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#F5F3EF]">
              Designing Digital Experiences That Make Brands{' '}
              <em className="text-gold-gradient font-normal italic">Stand Out.</em>
            </h1>

            <p className="mt-7 max-w-[58ch] text-base leading-[1.7] text-[#A1A1AA] md:text-[17px]">
              {SITE_INFO.heroSupportingText}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#C9A45C] px-7 py-3 text-sm font-semibold text-[#0B0B0D] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#E2C686] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onLetsTalk}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-[#F5F3EF]/20 bg-transparent px-7 py-3 text-sm font-medium text-[#F5F3EF] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#C9A45C] hover:text-[#C9A45C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] cursor-pointer"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 h-px w-full max-w-md overflow-hidden bg-[#F5F3EF]/[0.08]">
              <div className="animate-line-shimmer h-full w-1/2 bg-gradient-to-r from-transparent via-[#C9A45C]/80 to-transparent" />
            </div>

            <p className="mt-4 text-xs tracking-[0.02em] text-[#A1A1AA]">
              {SITE_INFO.locationLabel}
            </p>
          </div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-5">
            <figure className="relative mx-auto max-w-[440px] lg:ml-auto lg:mr-0">
              {/* Subtle architectural offset corner rule */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -right-3 hidden h-24 w-24 border-t border-r border-[#C9A45C]/45 sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -left-3 hidden h-24 w-24 border-b border-l border-[#C9A45C]/45 sm:block"
              />

              <div className="relative overflow-hidden rounded-sm border border-[#F5F3EF]/10 bg-[#151519]">
                <SafeImage
                  src={SITE_INFO.portraitImage}
                  alt={SITE_INFO.portraitAlt}
                  fallbackTitle={SITE_INFO.fullName}
                  loading="eager"
                  className="aspect-square w-full"
                  imgClassName="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0B0B0D]/90 via-[#0B0B0D]/35 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                  <div>
                    <p className="font-display text-lg font-medium text-[#F5F3EF]">
                      {SITE_INFO.fullName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#A1A1AA]">{SITE_INFO.title}</p>
                  </div>
                  <span className="font-display text-sm tracking-[0.14em] text-[#C9A45C]">
                    {SITE_INFO.initials}
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* Full-width quiet discipline strip below hero split */}
        <div className="mt-16 border-t border-[#F5F3EF]/[0.08] pt-6 md:mt-20">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-xs tracking-[0.04em] text-[#A1A1AA] sm:text-[13px]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {DISCIPLINES.map((discipline, index) => (
                <span key={discipline} className="inline-flex items-center gap-5">
                  <span className="text-[#F5F3EF]/85">{discipline}</span>
                  {index < DISCIPLINES.length - 1 && (
                    <span className="text-[#C9A45C]/60" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
            <span className="text-[#A1A1AA]">Freelance · Remote · Partnerships</span>
          </div>
        </div>
      </div>
    </section>
  );
}
