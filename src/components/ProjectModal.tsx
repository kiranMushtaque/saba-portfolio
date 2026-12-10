import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import PhotoPlaceholder from './PhotoPlaceholder';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0D]/85 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl border border-[#FAF8F5]/15 bg-[#141417] text-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center border border-[#FAF8F5]/20 bg-[#0B0B0D]/85 text-[#FAF8F5] transition-colors duration-150 hover:border-[#C69583] hover:text-[#C69583]"
          aria-label="Close project details"
        >
          <X className="h-4 w-4" />
        </button>

        <PhotoPlaceholder
          src={project.image}
          alt={project.title}
          label={project.imageLabel}
          aspectClass="aspect-[16/10]"
          variant="dark"
        />

        <div className="p-6 sm:p-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C69583]">
            {project.category}
          </p>
          <h3
            id="project-modal-title"
            className="mt-2 font-serif text-3xl font-medium text-[#FAF8F5]"
          >
            {project.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-[#D7CFC7]">
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
}
