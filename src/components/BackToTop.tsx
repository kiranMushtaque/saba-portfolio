import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="no-print fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center border border-[#C69583]/60 bg-[#0B0B0D]/95 text-[#C69583] shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#C69583] hover:text-[#0B0B0D] focus-visible:outline-2 focus-visible:outline-[#C69583]"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
