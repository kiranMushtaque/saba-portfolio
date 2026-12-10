import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function EducationSection() {
  // Hidden until real academic/certification details are added in portfolioData.ts
  if (!portfolioData.sectionVisibility.education) {
    return null;
  }

  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="border-t border-[#1C1C1F]/8 bg-[#F3ECE4] py-20 text-[#141416] sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading index="06" title={education.heading} theme="light" />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {education.items.map((item) => (
            <article
              key={item.id}
              className="border border-[#1C1C1F]/12 bg-[#FAF8F5] p-6"
            >
              <h3 className="font-serif text-xl font-medium text-[#141416]">
                {item.title}
              </h3>
              {item.detail && (
                <p className="mt-2 text-sm text-[#4F4A45]">{item.detail}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
