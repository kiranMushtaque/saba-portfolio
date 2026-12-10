import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioOverridesContext';
import type { PortfolioProject } from '../data/portfolioData';
import PhotoPlaceholder from './PhotoPlaceholder';
import ProjectModal from './ProjectModal';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import Tilt3DCard from './Tilt3DCard';

export default function PortfolioSection() {
  const { effectiveData } = usePortfolioData();
  const { portfolio } = effectiveData;
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null,
  );

  return (
    <section
      id="portfolio"
      className="bg-[#0B0B0D] py-20 text-[#FAF8F5] sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading index="03" title={portfolio.heading} theme="dark" />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {portfolio.projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.07}>
              <Tilt3DCard className="h-full" maxTilt={5} glareOpacity={0.16}>
                <article className="group flex h-full flex-col border border-[#FAF8F5]/12 bg-[#141417] transition-colors duration-200 hover:border-[#C69583]/60">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-[#C69583]"
                  >
                    <PhotoPlaceholder
                      src={project.image}
                      alt={project.title}
                      label={project.imageLabel}
                      aspectClass="aspect-[4/3]"
                      variant="dark"
                    />

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C69583]">
                          {project.category}
                        </p>
                        <div className="mt-2.5 flex items-baseline justify-between gap-4">
                          <h3 className="font-serif text-2xl font-medium text-[#FAF8F5] transition-colors duration-150 group-hover:text-[#C69583] sm:text-3xl">
                            {project.title}
                          </h3>
                          <ArrowUpRight
                            className="h-5 w-5 shrink-0 text-[#A8A097] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C69583]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#CFC8C0] sm:text-[15px]">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  </button>
                </article>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
