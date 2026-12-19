import {TIMELINE_ENTRIES} from '../data/portfolioData';
import {useScrollReveal} from '../hooks/useScrollReveal';

export function ExperienceSection() {
  const {ref, isVisible} = useScrollReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-heading"
      className={`reveal-section border-t border-[#F5F3EF]/[0.07] bg-[#151519]/65 py-20 md:py-28 ${
        isVisible ? '' : 'is-pending'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#C9A45C]">05. Background</p>
            <h2
              id="experience-heading"
              className="mt-4 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#F5F3EF]"
            >
              Experience &amp; Education
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#A1A1AA]">
              An overview of academic foundations, hands-on creative initiatives, and ongoing technical learning. All entries are structured for easy updates as milestones progress.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#F5F3EF]/[0.09] border-t border-b border-[#F5F3EF]/[0.09]">
              {TIMELINE_ENTRIES.map((entry, idx) => (
                <li
                  key={entry.id}
                  className="group grid gap-4 py-8 transition-colors duration-200 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <p className="text-xs font-medium tracking-[0.04em] text-[#C9A45C]">
                      0{idx + 1}. {entry.type}
                    </p>
                    <p className="mt-1.5 text-sm text-[#A1A1AA]">{entry.timeframe}</p>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="font-display text-2xl font-medium text-[#F5F3EF] transition-colors duration-200 group-hover:text-[#E2C686]">
                      {entry.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#F5F3EF]/80">
                      {entry.organization}
                    </p>
                    <p className="mt-3.5 text-[15px] leading-[1.7] text-[#A1A1AA]">
                      {entry.description}
                    </p>
                    {entry.isEditableNote && (
                      <p className="mt-3 text-xs text-[#A1A1AA]/75">
                        Note: {entry.isEditableNote}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
