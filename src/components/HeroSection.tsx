import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { usePortfolioData } from '../context/PortfolioOverridesContext';
import HeroSculpture3D from './HeroSculpture3D';

interface HeroSectionProps {
  onOpenCv: () => void;
}

export default function HeroSection({ onOpenCv }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { effectiveData } = usePortfolioData();
  const { profile } = effectiveData;

  const handleCvAction = () => {
    if (profile.cvUrl && profile.cvUrl.trim().length > 0) {
      const a = document.createElement('a');
      a.href = profile.cvUrl;
      a.download = 'Saba-Shah-CV.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
    onOpenCv();
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B0B0D] pt-24 pb-14 text-[#FAF8F5] sm:pt-28 sm:pb-20 lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center"
    >
      {/* Soft couture rose-gold ambient halo behind the 3D sculpture */}
      <div
        className="pointer-events-none absolute top-1/2 right-[-6%] h-[540px] w-[540px] -translate-y-1/2 rounded-full bg-[#C69583]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Typography & Primary Actions */}
          <div className="relative z-10 flex flex-col justify-center lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-[0.16em] uppercase text-[#C69583]"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-serif text-5xl font-medium tracking-tight text-[#FAF8F5] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.03]"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-serif text-2xl font-normal italic leading-snug text-[#E5DACD] sm:text-3xl"
            >
              {profile.tagline}
            </motion.p>

            {/* Unboxed discipline line with typographic separators */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#C69583] sm:text-sm"
            >
              {profile.disciplines.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  <span>{item}</span>
                  {idx < profile.disciplines.length - 1 && (
                    <span className="text-[#FAF8F5]/25" aria-hidden="true">
                      |
                    </span>
                  )}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-xl space-y-4 text-[15px] leading-relaxed text-[#CFC8C0] sm:text-base"
            >
              {profile.homeIntro.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={handleCvAction}
                className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#C69583] px-6 py-3 text-xs font-semibold tracking-wider uppercase text-[#0B0B0D] whitespace-nowrap transition-colors duration-150 hover:bg-[#DDB6A7] focus-visible:outline-2 focus-visible:outline-[#C69583]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </button>

              <a
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('portfolio')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#FAF8F5]/20 px-6 py-3 text-xs font-semibold tracking-wider uppercase text-[#FAF8F5] whitespace-nowrap transition-colors duration-150 hover:border-[#C69583] hover:text-[#C69583] focus-visible:outline-2 focus-visible:outline-[#C69583]"
              >
                <span>View Portfolio</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Seamless Floating 3D Sculpture (no rigid box frame) */}
          <div className="lg:col-span-6">
            <HeroSculpture3D />
          </div>
        </div>
      </div>
    </section>
  );
}
