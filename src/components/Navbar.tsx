import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

export interface NavItem {
  id: string;
  label: string;
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'events', label: 'Events' },
    { id: 'skills', label: 'Skills' },
    ...(portfolioData.sectionVisibility.education
      ? [{ id: 'education', label: 'Education' }]
      : []),
    { id: 'beyond-work', label: 'Beyond Work' },
  ];

  useEffect(() => {
    const sectionIds = [...navItems.map((n) => n.id), 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [portfolioData.sectionVisibility.education]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="no-print fixed top-0 right-0 left-0 z-50 border-b border-[#FAF8F5]/10 bg-[#0B0B0D]/95">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-serif text-xl font-semibold tracking-tight text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#C69583]"
        >
          {portfolioData.profile.name}
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#C69583]'
                    : 'text-[#E5DACD]/80 hover:text-[#FAF8F5]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute right-0 bottom-0 left-0 h-px bg-[#C69583] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden sm:inline-flex items-center justify-center border border-[#C69583]/70 bg-[#C69583] px-4 py-2 text-xs font-semibold tracking-wide text-[#0B0B0D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DDB6A7] focus-visible:outline-2 focus-visible:outline-[#C69583]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#FAF8F5]/15 text-[#FAF8F5] transition-colors duration-150 hover:border-[#C69583] hover:text-[#C69583] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[#C69583]"
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-[#FAF8F5]/10 bg-[#0B0B0D] px-5 py-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col divide-y divide-[#FAF8F5]/8">
            {[...navItems, { id: 'contact', label: 'Contact' }].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium transition-colors duration-150 ${
                  activeId === item.id
                    ? 'text-[#C69583]'
                    : 'text-[#FAF8F5]/85 hover:text-[#C69583]'
                }`}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
