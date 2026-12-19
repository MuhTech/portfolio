import {ABOUT_CONTENT} from '../data/portfolioData';
import {useScrollReveal} from '../hooks/useScrollReveal';

export function AboutSection() {
  const {ref, isVisible} = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className={`reveal-section border-t border-[#F5F3EF]/[0.07] bg-[#151519]/65 py-20 md:py-28 ${
        isVisible ? '' : 'is-pending'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Intro Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#C9A45C]">01. About Me</p>
            <h2
              id="about-heading"
              className="mt-4 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#F5F3EF]"
            >
              {ABOUT_CONTENT.heading}
            </h2>
            <div className="gold-rule mt-8 h-px w-24" aria-hidden="true" />
            <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-[#A1A1AA] md:text-base">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Strengths Column (hairline-separated rows, no card clutter) */}
          <div className="lg:col-span-7">
            <div className="grid gap-x-10 gap-y-2 sm:grid-cols-2">
              {ABOUT_CONTENT.pillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="group border-t border-[#F5F3EF]/[0.1] py-7 transition-colors duration-200 hover:border-[#C9A45C]/50"
                >
                  <span className="text-xs font-medium tabular-nums text-[#C9A45C]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em] text-[#F5F3EF] transition-colors duration-200 group-hover:text-[#E2C686]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#A1A1AA]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
