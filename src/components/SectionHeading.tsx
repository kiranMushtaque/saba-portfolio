interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  theme?: 'dark' | 'light';
}

export default function SectionHeading({
  index,
  title,
  subtitle,
  theme = 'light',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';

  return (
    <div className="mb-10 sm:mb-14">
      <div className="mb-3 flex items-center gap-3">
        <span className="text-xs font-semibold tracking-[0.2em] tabular-nums text-[#C69583]">
          {index}
        </span>
        <span
          className={`h-px w-10 ${isDark ? 'bg-[#C69583]/50' : 'bg-[#C69583]/70'}`}
          aria-hidden="true"
        />
      </div>
      <h2
        className={`font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          isDark ? 'text-[#FAF8F5]' : 'text-[#141416]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed ${
            isDark ? 'text-[#C8BFB5]' : 'text-[#4F4A45]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
