import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../data/projects';
import { formatProjectMeta } from '../data/projects';
import type { SiteCopy } from '../data/i18n';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  copy: SiteCopy['projects']['modal'];
}

export function ProjectModal({ project, onClose, copy }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-xl bg-[#161618] border border-[#2D2A27] rounded-2xl p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#0E0E0F] border border-[#282624] overflow-hidden flex items-center justify-center shrink-0">
              <ProjectArtwork artwork={project.artwork} className="w-full h-full" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#C88C5D] tracking-wide">
                {formatProjectMeta(project)}
              </p>
              <h3
                id="project-modal-title"
                className="text-2xl font-semibold text-[#F4F1EC] tracking-tight mt-0.5"
              >
                {project.title}
              </h3>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={copy.closeAriaLabel}
            className="cursor-pointer inline-flex items-center justify-center w-10 h-10 -mr-1 -mt-1 text-[#A8A29A] hover:text-[#F4F1EC] hover:bg-[#232225] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <p className="text-[15px] leading-relaxed text-[#D6D0C8]">{project.details}</p>

          <div className="pt-5 border-t border-[#262422]">
            <h4 className="text-sm font-semibold text-[#F4F1EC] mb-3">{copy.highlightsHeading}</h4>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#A8A29A] leading-relaxed">
                  <span className="text-[#C88C5D] select-none shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#262422] flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#8C867E]">
            {copy.statusLabel}{' '}
            <span className="text-[#D4CEC6] font-medium">{project.status}</span>
          </p>

          <div className="flex items-center gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0E0E0F] bg-[#D96838] hover:bg-[#E3794B] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EC]"
              >
                <span>
                  {project.urlLabel ?? project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className={
                project.url
                  ? 'cursor-pointer px-4 py-2.5 text-sm font-medium text-[#D6D0C8] bg-[#201F22] hover:bg-[#29282C] border border-[#322F2C] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838]'
                  : 'cursor-pointer px-5 py-2.5 text-sm font-semibold text-[#0E0E0F] bg-[#D96838] hover:bg-[#E3794B] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EC]'
              }
            >
              {copy.closeButton}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
