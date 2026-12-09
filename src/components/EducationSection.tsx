import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Clock,
  GraduationCap,
  HeartHandshake,
  Layers,
  ListChecks,
  MonitorSmartphone,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  educationSectionCopy,
  formationCategories,
  formations,
  type FormationCategory,
  type FormationItem,
} from '../data/cvData';
import { RevealBlock, RevealListItem } from './MotionPrimitives';
import { SpotlightCard } from './SpotlightCard';

function getCategoryIcon(category: FormationCategory | 'todas') {
  switch (category) {
    case 'funeraria':
      return HeartHandshake;
    case 'gestao-digital':
      return MonitorSmartphone;
    case 'seguranca-qualidade':
      return ShieldAlert;
    case 'base':
      return GraduationCap;
    default:
      return Layers;
  }
}

export function EducationSection() {
  const [selectedCategory, setSelectedCategory] = useState<'todas' | FormationCategory>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalItem, setActiveModalItem] = useState<FormationItem | null>(null);

  const featuredFormations = useMemo(
    () => formations.filter((item) => item.featured),
    []
  );

  const filteredFormations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return formations.filter((item) => {
      const matchesCategory =
        selectedCategory === 'todas' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.institution.toLowerCase().includes(query) ||
        item.year.toLowerCase().includes(query) ||
        (item.level && item.level.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    if (!activeModalItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModalItem]);

  return (
    <section
      id="formacao"
      className="border-b border-[#1481BA]/18 bg-white/84 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealBlock>
          <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#034748]">
            <GraduationCap className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            <span>{educationSectionCopy.kicker}</span>
          </div>

          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-3xl font-normal tracking-tight text-[#001021] sm:text-4xl lg:text-[2.75rem]">
              {educationSectionCopy.heading}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#034748]">
              {educationSectionCopy.subtitle}
            </p>
          </div>
        </RevealBlock>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {featuredFormations.map((item, idx) => {
            const Icon = getCategoryIcon(item.category);
            return (
              <RevealListItem key={item.id} delay={idx * 0.05}>
                <SpotlightCard className="h-full rounded-2xl border border-[#1481BA]/32 bg-[#E6F4FB]/72 p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1481BA]/65">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1481BA]/30 bg-white text-[#1481BA]">
                          <Icon className="h-5 w-5" strokeWidth={1.5} />
                        </span>

                        <div className="text-right font-mono text-xs text-[#034748] tabular-nums">
                          <span className="font-medium text-[#1481BA]">{item.year}</span>
                          {item.level && (
                            <span className="ml-2 font-medium text-[#034748]">· {item.level}</span>
                          )}
                          {item.hours && (
                            <span className="ml-2 text-[#001021]/75">· {item.hours}</span>
                          )}
                        </div>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-normal leading-snug text-[#001021] sm:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-2 flex items-start gap-1.5 text-sm text-[#034748]">
                        <Building2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1481BA]"
                          strokeWidth={1.5}
                        />
                        <span>{item.institution}</span>
                      </p>
                    </div>

                    {item.modules && item.modules.length > 0 && (
                      <div className="border-t border-[#1481BA]/18 pt-3.5">
                        <button
                          type="button"
                          onClick={() => setActiveModalItem(item)}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#1481BA]/35 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#034748] transition-colors hover:border-[#1481BA] hover:bg-[#1481BA] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA]"
                        >
                          <ListChecks className="h-3.5 w-3.5" strokeWidth={1.6} />
                          Consultar {item.modules.length} UFCD / Módulos
                        </button>
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </RevealListItem>
            );
          })}
        </div>

        <RevealBlock delay={0.12} className="mt-12">
          <div className="flex flex-col gap-4 border-y border-[#1481BA]/18 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar formações">
              {formationCategories.map((cat) => {
                const Icon = getCategoryIcon(cat.id);
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA] sm:text-sm ${
                      isActive
                        ? 'border-[#034748] bg-[#034748] text-white shadow-xs'
                        : 'border-[#1481BA]/30 bg-white/90 text-[#034748] hover:border-[#1481BA] hover:bg-[#E6F4FB]'
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 ${isActive ? 'text-[#11B5E4]' : 'text-[#1481BA]'}`}
                      strokeWidth={1.6}
                    />
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1481BA]"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar curso, UFCD ou ano..."
                aria-label="Pesquisar formação"
                className="min-h-[42px] w-full rounded-xl border border-[#1481BA]/30 bg-white py-2 pr-9 pl-10 text-sm text-[#001021] placeholder:text-[#034748]/55 focus:border-[#1481BA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA]/40"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar pesquisa"
                  className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#034748] hover:bg-[#E6F4FB]"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              )}
            </div>
          </div>

          {filteredFormations.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#1481BA]/25 bg-[#E6F4FB]/60 p-8 text-center">
              <p className="text-sm text-[#034748]">
                Nenhuma formação encontrada para os critérios selecionados.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('todas');
                  setSearchQuery('');
                }}
                className="mt-3 inline-flex min-h-[40px] items-center rounded-lg bg-[#034748] px-4 py-2 text-xs font-medium text-white hover:bg-[#1481BA]"
              >
                Repor filtros
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredFormations.map((item) => {
                const Icon = getCategoryIcon(item.category);
                return (
                  <SpotlightCard
                    key={item.id}
                    className="rounded-xl border border-[#1481BA]/25 bg-white/92 p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1481BA]/60"
                  >
                    <div className="flex h-full flex-col justify-between gap-3.5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-[#E6F4FB] text-[#1481BA]">
                            <Icon className="h-4 w-4" strokeWidth={1.5} />
                          </span>

                          <div className="flex items-center gap-2 font-mono text-xs text-[#034748] tabular-nums">
                            <span className="font-medium text-[#1481BA]">{item.year}</span>
                            {item.hours && (
                              <span className="inline-flex items-center gap-1 text-[#001021]/75">
                                <Clock className="h-3 w-3 text-[#1481BA]" strokeWidth={1.6} />
                                {item.hours}
                              </span>
                            )}
                          </div>
                        </div>

                        <h4 className="mt-3 font-display text-lg font-medium leading-snug text-[#001021]">
                          {item.title}
                        </h4>

                        <p className="mt-1.5 text-xs leading-relaxed text-[#034748]/90">
                          {item.institution}
                        </p>
                      </div>

                      {item.modules && item.modules.length > 0 && (
                        <div className="border-t border-[#1481BA]/15 pt-3">
                          <button
                            type="button"
                            onClick={() => setActiveModalItem(item)}
                            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#1481BA] transition-colors hover:text-[#034748] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA]"
                          >
                            <ListChecks className="h-3.5 w-3.5" strokeWidth={1.6} />
                            Ver {item.modules.length} módulos
                          </button>
                        </div>
                      )}
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          )}
        </RevealBlock>
      </div>

      {activeModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-formation-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#001021]/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#1481BA]/40 bg-white p-6 shadow-xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#1481BA]/20 pb-4">
              <div>
                <span className="font-mono text-xs font-medium text-[#1481BA] tabular-nums">
                  {activeModalItem.year}
                  {activeModalItem.level ? ` · ${activeModalItem.level}` : ''}
                  {activeModalItem.hours ? ` · ${activeModalItem.hours}` : ''}
                </span>
                <h3
                  id="modal-formation-title"
                  className="mt-1 font-display text-2xl font-normal text-[#001021]"
                >
                  {activeModalItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#034748]">{activeModalItem.institution}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                aria-label="Fechar detalhes dos módulos"
                className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-[#1481BA]/25 bg-[#E6F4FB] text-[#001021] transition-colors hover:bg-[#1481BA] hover:text-white"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="mt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-[#034748]">
                Módulos e Unidades Curriculares
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#001021]/90">
                {activeModalItem.modules?.map((mod, index) => (
                  <li
                    key={mod}
                    className="flex items-start gap-3 rounded-lg border border-[#1481BA]/18 bg-[#E6F4FB]/60 px-3.5 py-2.5"
                  >
                    <span className="mt-0.5 font-mono text-xs font-medium text-[#1481BA] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
