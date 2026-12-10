import { portfolioData } from '../data/portfolioData';

export default function MarqueeRibbon() {
  const items = [
    ...portfolioData.portfolio.projects.map((p) => p.title),
    ...portfolioData.profile.disciplines,
  ];

  const track = [...items, ...items];

  return (
    <div
      className="no-print overflow-hidden border-y border-[#C69583]/20 bg-[#121215] py-3.5 text-[#E5DACD]"
      aria-label="Brands and core specialties"
    >
      <div className="group flex w-max animate-[marquee_34s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
        {track.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-6 px-3 text-xs font-medium tracking-[0.18em] uppercase whitespace-nowrap"
          >
            <span className="transition-colors duration-150 hover:text-[#C69583]">
              {label}
            </span>
            <span className="text-[#C69583]/60" aria-hidden="true">
              ◆
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
