import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { EventItem } from '../data/portfolioData';
import PhotoPlaceholder from './PhotoPlaceholder';

interface EventModalProps {
  eventItem: EventItem | null;
  roleSummary: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function EventModal({
  eventItem,
  roleSummary,
  onClose,
  onPrev,
  onNext,
}: EventModalProps) {
  useEffect(() => {
    if (!eventItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [eventItem, onClose, onPrev, onNext]);

  if (!eventItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0D]/85 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl border border-[#FAF8F5]/15 bg-[#141417] text-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center border border-[#FAF8F5]/20 bg-[#0B0B0D]/85 text-[#FAF8F5] transition-colors duration-150 hover:border-[#C69583] hover:text-[#C69583]"
          aria-label="Close event preview"
        >
          <X className="h-4 w-4" />
        </button>

        <PhotoPlaceholder
          src={eventItem.image}
          alt={eventItem.title}
          label={`${eventItem.title} · Event Photo (16:10)`}
          aspectClass="aspect-[16/10]"
          variant="dark"
        />

        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold tracking-[0.18em] tabular-nums text-[#C69583]">
              Event {eventItem.index}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#FAF8F5]/15 text-[#E5DACD] transition-colors hover:border-[#C69583] hover:text-[#C69583]"
                aria-label="Previous event"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#FAF8F5]/15 text-[#E5DACD] transition-colors hover:border-[#C69583] hover:text-[#C69583]"
                aria-label="Next event"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <h3
            id="event-modal-title"
            className="mt-3 font-serif text-2xl font-medium text-[#FAF8F5] sm:text-3xl"
          >
            {eventItem.title}
          </h3>
          <p className="mt-3 text-xs tracking-wide text-[#CFC8C0]">
            {roleSummary}
          </p>
        </div>
      </div>
    </div>
  );
}
