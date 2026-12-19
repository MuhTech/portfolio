import {SKILL_CATEGORIES} from '../data/portfolioData';
import {useScrollReveal} from '../hooks/useScrollReveal';

export function SkillsSection() {
  const {ref, isVisible} = useScrollReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-heading"
      className={`reveal-section border-t border-[#F5F3EF]/[0.07] bg-[#0B0B0D] py-20 md:py-28 ${
        isVisible ? '' : 'is-pending'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5F3EF]/[0.08] pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#C9A45C]">02. Capabilities</p>
            <h2
              id="skills-heading"
              className="mt-4 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#F5F3EF]"
            >
              Skills &amp; Creative Toolkit
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.7] text-[#A1A1AA] md:text-[15px]">
            A focused blend of interface design, visual branding, and modern web technologies applied across client and independent work.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="group flex flex-col border-t border-[#F5F3EF]/[0.1] pt-8 transition-colors duration-200 hover:border-[#C9A45C]/60"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-medium text-[#F5F3EF] transition-colors duration-200 group-hover:text-[#E2C686]">
                  {category.title}
                </h3>
                <span className="text-xs font-medium tabular-nums text-[#C9A45C]">
                  {category.index}
                </span>
              </div>

              <p className="mt-3 text-sm leading-[1.65] text-[#A1A1AA]">
                {category.description}
              </p>

              <ul className="mt-7 divide-y divide-[#F5F3EF]/[0.07] border-t border-[#F5F3EF]/[0.07]">
                {category.skills.map((skill, idx) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between gap-4 py-3.5 text-[15px] text-[#F5F3EF]/90 transition-colors duration-150 hover:text-[#E2C686]"
                  >
                    <span>{skill}</span>
                    <span className="text-[11px] tabular-nums text-[#A1A1AA]/70">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
