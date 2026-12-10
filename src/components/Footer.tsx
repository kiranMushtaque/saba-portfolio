import { SlidersHorizontal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FooterProps {
  onOpenCustomize: () => void;
}

export default function Footer({ onOpenCustomize }: FooterProps) {
  const { profile, sectionVisibility } = portfolioData;

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'events', label: 'Events' },
    { id: 'skills', label: 'Skills' },
    ...(sectionVisibility.education
      ? [{ id: 'education', label: 'Education' }]
      : []),
    { id: 'beyond-work', label: 'Beyond Work' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="no-print border-t border-[#FAF8F5]/10 bg-[#08080A] py-10 text-[#A8A097]">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center">
        <div>
          <p className="font-serif text-xl font-medium text-[#FAF8F5]">
            {profile.name}
          </p>
          <p className="mt-1 text-xs text-[#8D857D]">
            {profile.location} · {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs"
          >
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById(link.id)
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="whitespace-nowrap transition-colors duration-150 hover:text-[#C69583]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenCustomize}
            className="inline-flex items-center gap-1.5 border border-[#FAF8F5]/15 px-3 py-1.5 text-xs text-[#E5DACD] whitespace-nowrap transition-colors duration-150 hover:border-[#C69583] hover:text-[#C69583]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Customize Photos &amp; Links</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
