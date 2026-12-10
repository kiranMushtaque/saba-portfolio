import { usePortfolioData } from '../context/PortfolioOverridesContext';
import PhotoPlaceholder from './PhotoPlaceholder';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import Tilt3DCard from './Tilt3DCard';

export default function BeyondWorkSection() {
  const { effectiveData } = usePortfolioData();
  const { beyondWork, sectionVisibility } = effectiveData;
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
              <Tilt3DCard className="h-full" maxTilt={6} glareOpacity={0.14}>
                <article className="group flex h-full flex-col border border-[#1C1C1F]/12 bg-[#FAF8F5]">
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
                </article>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
