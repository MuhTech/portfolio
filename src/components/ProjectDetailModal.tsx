import {useEffect, useRef} from 'react';
import {ArrowUpRight, Check, X} from 'lucide-react';
import type {ProjectItem} from '../data/portfolioData';
import {SafeImage} from './SafeImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (subject: string) => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectDetailModal({project, onClose, onInquire}: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || !dialogRef.current.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !dialogRef.current.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B0B0D]/88 p-4 backdrop-blur-sm sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative max-h-[90vh] w-full max-w-[920px] overflow-y-auto rounded-sm border border-[#F5F3EF]/12 bg-[#151519] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#F5F3EF]/[0.08] bg-[#151519]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A1A1AA]">
            <span className="text-[#C9A45C]">{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.status}</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F5F3EF]/12 text-[#F5F3EF] transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <SafeImage
          src={project.image}
          alt={project.imageAlt}
          fallbackTitle={project.title}
          className="aspect-[16/9] w-full border-b border-[#F5F3EF]/[0.08]"
        />

        <div className="p-6 md:p-10">
          <h3
            id="project-modal-title"
            className="font-display text-3xl font-medium text-[#F5F3EF] md:text-4xl"
          >
            {project.title}
          </h3>

          <p className="mt-4 max-w-[68ch] text-[15px] leading-[1.75] text-[#A1A1AA] md:text-base">
            {project.fullDescription}
          </p>

          <div className="mt-8 grid gap-8 border-t border-[#F5F3EF]/[0.08] pt-8 md:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold tracking-[0.05em] text-[#C9A45C]">
                Key Focus Areas
              </h4>
              <ul className="mt-4 space-y-3">
                {project.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 text-sm leading-[1.6] text-[#F5F3EF]/90"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.05em] text-[#C9A45C]">
                Disciplines &amp; Stack
              </h4>
              <p className="mt-4 text-sm leading-[1.8] text-[#F5F3EF]/90">
                {project.technologies.join(' · ')}
              </p>

              <p className="mt-5 text-xs text-[#A1A1AA]">
                Status: <span className="text-[#F5F3EF]">{project.status}</span>
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#F5F3EF]/[0.08] pt-7">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#C9A45C] px-6 py-2.5 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E2C686] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
              >
                <span>Visit Live Website</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(`Project Inquiry: Inspired by ${project.title}`);
              }}
              className={`inline-flex min-h-[46px] items-center gap-2 rounded-sm px-6 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] cursor-pointer ${
                project.liveUrl
                  ? 'border border-[#F5F3EF]/20 text-[#F5F3EF] hover:border-[#C9A45C] hover:text-[#C9A45C]'
                  : 'bg-[#C9A45C] font-semibold text-[#0B0B0D] hover:bg-[#E2C686]'
              }`}
            >
              <span>Discuss a Similar Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
