import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData, type EventItem } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

type EventFilter = 'all' | 'expos' | 'universities' | 'civic';

function matchesFilter(ev: EventItem, filter: EventFilter): boolean {
  if (filter === 'all') return true;
  const t = ev.title.toLowerCase();
  if (filter === 'expos') {
    return t.includes('expo') || t.includes('fair');
  }
  if (filter === 'universities') {
    return (
      t.includes('university') ||
      t.includes('iba') ||
      t.includes('iqra') ||
      t.includes('ziauddin')
    );
  }
  if (filter === 'civic') {
    return (
      t.includes('governor house') ||
      t.includes('cricket') ||
      t.includes('blood') ||
      t.includes('economic')
    );
  }
  return true;
}

export default function EventsSection() {
  const { events } = portfolioData;
  const [filter, setFilter] = useState<EventFilter>('all');
  const prefersReducedMotion = useReducedMotion();

  const filteredEvents = useMemo(
    () => events.selectedEvents.filter((ev) => matchesFilter(ev, filter)),
    [events.selectedEvents, filter],
  );

  const filterTabs: Array<{ id: EventFilter; label: string }> = [
    { id: 'all', label: 'All Events' },
    { id: 'expos', label: 'Expos & Fairs' },
    { id: 'universities', label: 'Universities & Campus' },
    { id: 'civic', label: 'Governor House & League' },
  ];

  return (
    <section
      id="events"
      className="border-t border-[#FAF8F5]/8 bg-[#151518] py-20 text-[#FAF8F5] sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            title={events.heading}
            subtitle={events.roleSummary}
            theme="dark"
          />
        </Reveal>

        {/* Subheading & Interactive Filter Controls */}
        <Reveal className="mb-8 flex flex-col justify-between gap-4 border-b border-[#FAF8F5]/10 pb-6 md:flex-row md:items-center">
          <h3 className="font-serif text-2xl font-medium text-[#E5DACD]">
            {events.listTitle}
          </h3>

          <div
            className="flex flex-wrap items-center gap-1.5 bg-[#0B0B0D] p-1 border border-[#FAF8F5]/10"
            role="tablist"
            aria-label="Filter events by category"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? 'bg-[#C69583] text-[#0B0B0D] font-semibold'
                      : 'text-[#CFC8C0] hover:text-[#FAF8F5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Selected Events Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((eventItem) => (
            <motion.article
              key={eventItem.id}
              layout={!prefersReducedMotion}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between border border-[#FAF8F5]/10 bg-[#1B1B1F] p-5 transition-colors duration-150 hover:border-[#C69583]/50"
            >
              {eventItem.image && (
                <div className="mb-4 aspect-[16/10] overflow-hidden border border-[#FAF8F5]/10">
                  <img
                    src={eventItem.image}
                    alt={eventItem.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.18em] tabular-nums text-[#C69583]">
                    {eventItem.index}
                  </span>
                  <span
                    className="h-px w-6 bg-[#FAF8F5]/15 transition-colors duration-150 group-hover:bg-[#C69583]/60"
                    aria-hidden="true"
                  />
                </div>
                <h4 className="mt-3 font-serif text-xl font-medium leading-snug text-[#FAF8F5] group-hover:text-[#DDB6A7] transition-colors duration-150">
                  {eventItem.title}
                </h4>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Event Management & Execution Lifecycle */}
        <Reveal delay={0.1} className="mt-16 border border-[#FAF8F5]/12 bg-[#0E0E11] p-7 sm:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C69583]">
                {events.execution.keyAreasTitle}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#FAF8F5] sm:text-3xl">
                {events.execution.heading}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#CFC8C0] sm:text-base">
                {events.execution.intro}
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 gap-x-8 gap-y-3.5 text-sm leading-relaxed text-[#E5DACD] sm:grid-cols-2">
                {events.execution.keyAreas.map((area, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C69583]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
