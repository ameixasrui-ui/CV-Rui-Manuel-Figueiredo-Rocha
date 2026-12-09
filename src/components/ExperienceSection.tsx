import { useState } from 'react';
import {
  Briefcase,
  Building2,
  CalendarRange,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileSpreadsheet,
  MapPin,
  PackageCheck,
  Shield,
  ShoppingBag,
  Store,
} from 'lucide-react';
import { experiences, experienceSectionCopy, type ExperienceItem } from '../data/cvData';
import { RevealBlock, RevealListItem } from './MotionPrimitives';
import { SpotlightCard } from './SpotlightCard';

function getExperienceIcon(id: string) {
  switch (id) {
    case 'agencia-funeraria':
      return Building2;
    case 'casa-figueiredo':
      return Store;
    case 'ricaves':
      return FileSpreadsheet;
    case 'exercito':
      return Shield;
    case 'flor-central-1':
    case 'flor-central-2':
      return ShoppingBag;
    default:
      return PackageCheck;
  }
}

export function ExperienceSection() {
  const currentRoles = experiences.filter((item) => item.current);
  const pastRoles = experiences.filter((item) => !item.current);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    ricaves: true,
  });

  const toggleRole = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="experiencia"
      className="border-b border-[#1481BA]/18 bg-[#D7ECF7]/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealBlock>
          <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#034748]">
            <Briefcase className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            <span>{experienceSectionCopy.kicker}</span>
          </div>

          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-3xl font-normal tracking-tight text-[#001021] sm:text-4xl lg:text-[2.75rem]">
              {experienceSectionCopy.heading}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#034748]">
              {experienceSectionCopy.subtitle}
            </p>
          </div>
        </RevealBlock>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {currentRoles.map((item: ExperienceItem, idx: number) => {
            const Icon = getExperienceIcon(item.id);
            return (
              <RevealListItem key={item.id} delay={idx * 0.06}>
                <SpotlightCard className="h-full rounded-2xl border border-[#1481BA]/35 bg-white/92 p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1481BA]/70 sm:p-7">
                  <div className="flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1481BA]/30 bg-[#E6F4FB] text-[#034748]">
                          <Icon className="h-5 w-5" strokeWidth={1.5} />
                        </span>

                        <div className="text-right">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#1481BA] tabular-nums">
                            <CalendarRange className="h-3.5 w-3.5" strokeWidth={1.6} />
                            {item.period}
                          </span>
                          <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-[#034748]/80">
                            Em exercício · {item.sector}
                          </p>
                        </div>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-normal text-[#001021] sm:text-[1.75rem]">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#034748]">{item.company}</p>

                      <p className="mt-2 flex items-center gap-1.5 text-xs text-[#034748]/85">
                        <MapPin className="h-3.5 w-3.5 text-[#1481BA]" strokeWidth={1.6} />
                        {item.location}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#001021]/85">
                        {item.summary}
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-[#1481BA]/18 pt-4 text-sm text-[#001021]/90">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#1481BA]"
                            strokeWidth={1.6}
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </RevealListItem>
            );
          })}
        </div>

        <RevealBlock delay={0.1} className="mt-12">
          <div className="mb-5 flex items-center justify-between border-b border-[#1481BA]/20 pb-3">
            <h3 className="font-display text-2xl font-normal text-[#001021]">
              Trajetória Anterior (1984 – 2012)
            </h3>
            <span className="font-mono text-xs text-[#034748] tabular-nums">
              {pastRoles.length} funções registadas
            </span>
          </div>

          <div className="space-y-3.5">
            {pastRoles.map((item, idx) => {
              const Icon = getExperienceIcon(item.id);
              const isOpen = !!expandedIds[item.id];

              return (
                <RevealListItem key={item.id} delay={idx * 0.04}>
                  <SpotlightCard className="rounded-xl border border-[#1481BA]/25 bg-white/88 shadow-xs transition-colors hover:border-[#1481BA]/55">
                    <button
                      type="button"
                      onClick={() => toggleRole(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA]"
                    >
                      <div className="flex items-start gap-3.5 sm:gap-4">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-[#E6F4FB] text-[#1481BA]">
                          <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
                        </span>

                        <div>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#034748]">
                            <span className="font-mono font-medium text-[#1481BA] tabular-nums">
                              {item.period}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.sector}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3 text-[#1481BA]" strokeWidth={1.6} />
                              {item.location}
                            </span>
                          </div>

                          <h4 className="mt-1 font-display text-xl font-normal text-[#001021]">
                            {item.role}{' '}
                            <span className="text-base font-sans font-normal text-[#034748]">
                              — {item.company}
                            </span>
                          </h4>
                        </div>
                      </div>

                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/20 bg-[#E6F4FB]/70 text-[#034748] transition-colors">
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" strokeWidth={1.6} />
                        ) : (
                          <ChevronDown className="h-4 w-4" strokeWidth={1.6} />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#1481BA]/15 px-5 pt-3.5 pb-5 pl-[4.25rem] sm:pl-[4.75rem]">
                        <p className="text-sm leading-relaxed text-[#001021]/85">{item.summary}</p>
                        <ul className="mt-3 space-y-1.5 text-sm text-[#001021]/85">
                          {item.highlights.map((highlight) => (
                            <li key={highlight} className="flex items-start gap-2">
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1481BA]"
                                strokeWidth={1.6}
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </SpotlightCard>
                </RevealListItem>
              );
            })}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
