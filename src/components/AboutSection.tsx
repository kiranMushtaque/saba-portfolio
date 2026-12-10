import { usePortfolioData } from '../context/PortfolioOverridesContext';
import PhotoPlaceholder from './PhotoPlaceholder';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import Tilt3DCard from './Tilt3DCard';

export default function AboutSection() {
  const { effectiveData } = usePortfolioData();
  const { about, profile } = effectiveData;

  return (
    <section
      id="about"
      className="bg-[#FAF8F5] py-20 text-[#141416] sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Profile Photo Placeholder with 3D Tilt */}
          <Reveal className="lg:col-span-5">
            <Tilt3DCard className="h-full max-w-md lg:max-w-none" maxTilt={4}>
              <PhotoPlaceholder
                src={profile.profileImage}
                alt={`${profile.name} portrait`}
                label={profile.profileImageLabel}
                aspectClass="aspect-[3/4] lg:h-full lg:min-h-[440px]"
                variant="light"
              />
            </Tilt3DCard>
          </Reveal>

          {/* Right Column: About Narrative */}
          <Reveal delay={0.08} className="flex flex-col justify-center lg:col-span-7">
            <SectionHeading index="01" title={about.heading} theme="light" />

            <div className="space-y-5 text-base leading-relaxed text-[#3D3935] sm:text-[17px]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#1C1C1F]/12 pt-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9D6F5E]">
                  Based In
                </p>
                <p className="mt-1.5 font-serif text-xl font-medium text-[#141416]">
                  {profile.location}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9D6F5E]">
                  Core Focus
                </p>
                <p className="mt-1.5 font-serif text-xl font-medium text-[#141416]">
                  Brand Management &amp; Marketing
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
