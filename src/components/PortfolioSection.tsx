import {useRef, useState, type KeyboardEvent} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {PROJECTS, type ProjectCategory, type ProjectItem} from '../data/portfolioData';
import {useScrollReveal} from '../hooks/useScrollReveal';
import {ProjectDetailModal} from './ProjectDetailModal';
import {SafeImage} from './SafeImage';

const FILTER_OPTIONS: {id: ProjectCategory; label: string}[] = [
  {id: 'all', label: 'All Projects'},
  {id: 'web', label: 'Web & Product'},
  {id: 'branding', label: 'Brand Identity'},
];

interface PortfolioSectionProps {
  onInquire: (subject: string) => void;
}

export function PortfolioSection({onInquire}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const {ref, isVisible} = useScrollReveal<HTMLElement>();

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = FILTER_OPTIONS.length - 1;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveFilter(FILTER_OPTIONS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="portfolio"
      ref={ref}
      aria-labelledby="portfolio-heading"
      className={`reveal-section border-t border-[#F5F3EF]/[0.07] bg-[#151519]/65 py-20 md:py-28 ${
        isVisible ? '' : 'is-pending'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F5F3EF]/[0.08] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#C9A45C]">03. Selected Work</p>
            <h2
              id="portfolio-heading"
              className="mt-4 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#F5F3EF]"
            >
              Featured Projects
            </h2>
          </div>

          {/* Interactive category filter controls (ARIA tabs pattern) */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-sm border border-[#F5F3EF]/10 bg-[#0B0B0D] p-1"
          >
            {FILTER_OPTIONS.map((option, index) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  id={`project-tab-${option.id}`}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="projects-panel"
                  tabIndex={isActive ? 0 : -1}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  onClick={() => setActiveFilter(option.id)}
                  className={`min-h-[36px] rounded-sm px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] cursor-pointer ${
                    isActive
                      ? 'bg-[#C9A45C] text-[#0B0B0D]'
                      : 'text-[#A1A1AA] hover:text-[#F5F3EF]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects showcase grid */}
        <div
          id="projects-panel"
          role="tabpanel"
          aria-labelledby={`project-tab-${activeFilter}`}
          className={`mt-12 grid gap-8 ${
            filteredProjects.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-2'
          }`}
        >
          {filteredProjects.map((project, index) => {
            const isFeaturedWide =
              (activeFilter === 'all' && index === 0) || filteredProjects.length === 1;

            return (
              <article
                key={project.id}
                className={`group overflow-hidden rounded-sm border border-[#F5F3EF]/[0.09] bg-[#0B0B0D] transition-colors duration-300 hover:border-[#C9A45C]/45 ${
                  isFeaturedWide ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch' : 'flex flex-col'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={`block overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A45C] cursor-pointer ${
                    isFeaturedWide ? 'lg:col-span-7' : 'w-full'
                  }`}
                  aria-label={`Inspect ${project.title} project details`}
                >
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className={
                      isFeaturedWide
                        ? 'aspect-[4/3] w-full lg:h-full lg:aspect-auto'
                        : 'aspect-[4/3] w-full'
                    }
                    imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                <div
                  className={`flex flex-1 flex-col justify-between p-7 md:p-9 ${
                    isFeaturedWide ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A1AA]">
                      <span className="text-[#C9A45C]">{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-medium text-[#F5F3EF] transition-colors duration-200 group-hover:text-[#E2C686] md:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-[1.7] text-[#A1A1AA]">
                      {project.summary}
                    </p>

                    <p className="mt-6 text-xs leading-[1.7] text-[#A1A1AA]/90">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#F5F3EF]/[0.08] pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:text-[#C9A45C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#C9A45C] transition-colors hover:text-[#E2C686] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                      >
                        <span>Live Website</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={onInquire}
      />
    </section>
  );
}
