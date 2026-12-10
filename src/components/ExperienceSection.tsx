import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function ExperienceSection() {
  const { experience } = portfolioData;
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(experience.items.map((item) => [item.id, true])),
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="border-t border-[#1C1C1F]/8 bg-[#F3ECE4] py-20 text-[#141416] sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading index="02" title={experience.heading} theme="light" />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {experience.items.map((item, idx) => {
            const isPrimary = idx === 0;
            const isOpen = openIds[item.id] ?? true;

            return (
              <Reveal
                key={item.id}
                delay={idx * 0.08}
                className={isPrimary ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <article className="h-full border border-[#1C1C1F]/12 bg-[#FAF8F5] p-6 sm:p-9">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 border-b border-[#1C1C1F]/10 pb-5 text-left transition-colors hover:border-[#C69583]/60"
                  >
                    <div>
                      <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9D6F5E]">
                        {item.label}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl font-medium text-[#141416] sm:text-3xl">
                        {item.title}
                      </h3>
                    </div>
                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-[#1C1C1F]/12 text-[#5D5751] transition-colors hover:border-[#C69583] hover:text-[#9D6F5E]">
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <ul
                      className={`mt-6 grid gap-x-6 gap-y-3 text-sm leading-relaxed text-[#3D3935] ${
                        isPrimary ? 'sm:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {item.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C69583]"
                            aria-hidden="true"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
