import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import PhotoPlaceholder from './PhotoPlaceholder';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function BeyondWorkSection() {
  const { beyondWork, sectionVisibility } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const sectionNumber = sectionVisibility.education ? '07' : '06';

  return (
    <section
      id="beyond-work"
      className="border-t border-[#1C1C1F]/8 bg-[#F3ECE4] py-20 text-[#141416] sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index={sectionNumber}
            title={beyondWork.heading}
            subtitle={beyondWork.intro}
            theme="light"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {beyondWork.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="group flex h-full flex-col border border-[#1C1C1F]/12 bg-[#FAF8F5]"
              >
                <PhotoPlaceholder
                  src={item.image}
                  alt={item.title}
                  label={`${item.title} · 4:5`}
                  aspectClass="aspect-[4/5]"
                  variant="light"
                />
                <div className="flex flex-1 items-center justify-between px-4 py-4">
                  <h3 className="font-serif text-lg font-medium text-[#141416] transition-colors duration-150 group-hover:text-[#9D6F5E]">
                    {item.title}
                  </h3>
                  <span className="text-[11px] font-semibold tabular-nums text-[#9D6F5E]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
