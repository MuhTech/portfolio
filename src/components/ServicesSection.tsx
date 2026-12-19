import {ArrowUpRight} from 'lucide-react';
import {SERVICES} from '../data/portfolioData';
import {useScrollReveal} from '../hooks/useScrollReveal';

interface ServicesSectionProps {
  onInquire: (subject: string) => void;
}

export function ServicesSection({onInquire}: ServicesSectionProps) {
  const {ref, isVisible} = useScrollReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      aria-labelledby="services-heading"
      className={`reveal-section border-t border-[#F5F3EF]/[0.07] bg-[#0B0B0D] py-20 md:py-28 ${
        isVisible ? '' : 'is-pending'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5F3EF]/[0.08] pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#C9A45C]">04. What I Offer</p>
            <h2
              id="services-heading"
              className="mt-4 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#F5F3EF]"
            >
              Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.7] text-[#A1A1AA] md:text-[15px]">
            Tailored web design and visual identity services structured for startups, small businesses, and remote creative teams.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-[#F5F3EF]/[0.08] bg-[#F5F3EF]/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col justify-between bg-[#0B0B0D] p-7 transition-colors duration-200 hover:bg-[#151519] md:p-8"
            >
              <div>
                <span className="text-xs font-medium tabular-nums text-[#C9A45C]">
                  {service.index}
                </span>

                <h3 className="mt-4 font-display text-[22px] font-medium leading-[1.25] text-[#F5F3EF] transition-colors duration-200 group-hover:text-[#E2C686]">
                  {service.title}
                </h3>

                <p className="mt-3.5 text-sm leading-[1.7] text-[#A1A1AA]">
                  {service.description}
                </p>

                <p className="mt-5 text-xs leading-[1.6] text-[#A1A1AA]/80">
                  {service.deliverables}
                </p>
              </div>

              <div className="mt-8 border-t border-[#F5F3EF]/[0.07] pt-5">
                <button
                  type="button"
                  onClick={() => onInquire(service.inquirySubject)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#C9A45C] transition-colors hover:text-[#E2C686] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] cursor-pointer"
                >
                  <span>Inquire About This Service</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
