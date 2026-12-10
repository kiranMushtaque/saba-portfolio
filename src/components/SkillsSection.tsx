import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="bg-[#FAF8F5] py-20 text-[#141416] sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading index="05" title={skills.heading} theme="light" />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {skills.groups.map((group, gIdx) => (
            <Reveal
              key={group.id}
              delay={gIdx * 0.08}
              className={gIdx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
            >
              <div className="h-full border border-[#1C1C1F]/12 bg-[#F3ECE4]/55 p-7 sm:p-9">
                <h3 className="font-serif text-2xl font-medium text-[#141416]">
                  {group.title}
                </h3>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center border border-[#1C1C1F]/15 bg-[#FAF8F5] px-3.5 py-2 text-[13px] font-medium text-[#242429] whitespace-nowrap transition-colors duration-150 hover:border-[#C69583] hover:text-[#9D6F5E]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
