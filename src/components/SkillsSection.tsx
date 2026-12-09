import {
  Briefcase,
  Car,
  CheckCircle2,
  FileSpreadsheet,
  Globe,
  Laptop,
  Mail,
  Monitor,
  MousePointerClick,
  MessageSquare,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import {
  digitalSkills,
  drivingCategories,
  languageSkills,
  leadershipAndCivic,
  skillsSectionCopy,
} from '../data/cvData';
import { RevealBlock, RevealListItem } from './MotionPrimitives';
import { SpotlightCard } from './SpotlightCard';

const digitalSkillIcons = [
  FileSpreadsheet,
  Monitor,
  MousePointerClick,
  Mail,
  Globe,
  Share2,
  Video,
  Sparkles,
  MessageSquare,
  Users,
];

export function SkillsSection() {
  return (
    <section
      id="competencias"
      className="border-b border-[#1481BA]/18 bg-[#D7ECF7]/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealBlock>
          <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#034748]">
            <Laptop className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            <span>{skillsSectionCopy.kicker}</span>
          </div>

          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-3xl font-normal tracking-tight text-[#001021] sm:text-4xl lg:text-[2.75rem]">
              {skillsSectionCopy.heading}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#034748]">
              {skillsSectionCopy.subtitle}
            </p>
          </div>
        </RevealBlock>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <RevealListItem className="lg:col-span-7">
            <SpotlightCard className="h-full rounded-2xl border border-[#1481BA]/32 bg-white/92 p-6 shadow-xs transition-colors hover:border-[#1481BA]/65 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-[#1481BA]/18 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#1481BA]">
                    Tecnologia & Comunicação
                  </span>
                  <h3 className="mt-0.5 font-display text-2xl font-normal text-[#001021]">
                    Competências Digitais e Sociais
                  </h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1481BA]/30 bg-[#E6F4FB] text-[#1481BA]">
                  <Laptop className="h-5 w-5" strokeWidth={1.5} />
                </span>
              </div>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {digitalSkills.map((skill, idx) => {
                  const Icon = digitalSkillIcons[idx] || CheckCircle2;
                  return (
                    <li
                      key={skill}
                      className="flex items-start gap-3 rounded-xl border border-[#1481BA]/18 bg-[#E6F4FB]/55 p-3 text-sm text-[#001021]/90 transition-colors hover:border-[#1481BA]/45 hover:bg-[#E6F4FB]"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-white text-[#1481BA]">
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </span>
                      <span className="leading-snug">{skill}</span>
                    </li>
                  );
                })}
              </ul>
            </SpotlightCard>
          </RevealListItem>

          <RevealListItem delay={0.06} className="lg:col-span-5">
            <SpotlightCard className="h-full rounded-2xl border border-[#1481BA]/32 bg-white/92 p-6 shadow-xs transition-colors hover:border-[#1481BA]/65 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-[#1481BA]/18 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#034748]">
                    Gestão & Organização
                  </span>
                  <h3 className="mt-0.5 font-display text-2xl font-normal text-[#001021]">
                    Competências Organizacionais
                  </h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1481BA]/30 bg-[#E6F4FB] text-[#034748]">
                  <ShieldCheck className="h-5 w-5" strokeWidth={1.5} />
                </span>
              </div>

              <div className="mt-5 space-y-4 text-sm text-[#001021]/90">
                <div className="flex items-start gap-3 rounded-xl border border-[#1481BA]/18 bg-[#E6F4FB]/55 p-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-white text-[#034748]">
                    <Briefcase className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#034748]">
                      Liderança Empresarial
                    </p>
                    <p className="mt-1 leading-relaxed">{leadershipAndCivic.management}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-[#1481BA]/18 bg-[#E6F4FB]/55 p-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-white text-[#1481BA]">
                    <Users className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#034748]">
                      Competências Sociais e Cívicas
                    </p>
                    <p className="mt-1 leading-relaxed">{leadershipAndCivic.socialPolitical}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-[#1481BA]/18 bg-[#E6F4FB]/55 p-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-white text-[#1481BA]">
                    <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#034748]">
                      Outros Registos
                    </p>
                    <p className="mt-1 leading-relaxed">{leadershipAndCivic.other}</p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </RevealListItem>

          <RevealListItem delay={0.1} className="lg:col-span-8">
            <SpotlightCard className="h-full rounded-2xl border border-[#1481BA]/32 bg-white/92 p-6 shadow-xs transition-colors hover:border-[#1481BA]/65 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-[#1481BA]/18 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#1481BA]">
                    Quadro Europeu Comum
                  </span>
                  <h3 className="mt-0.5 font-display text-2xl font-normal text-[#001021]">
                    Competências Linguísticas
                  </h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1481BA]/30 bg-[#E6F4FB] text-[#1481BA]">
                  <Globe className="h-5 w-5" strokeWidth={1.5} />
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:hidden">
                {languageSkills.map((lang) => (
                  <div
                    key={lang.language}
                    className="rounded-xl border border-[#1481BA]/22 bg-[#E6F4FB]/60 p-4"
                  >
                    <div className="flex items-center justify-between border-b border-[#1481BA]/18 pb-2">
                      <span className="font-display text-lg font-medium text-[#001021]">
                        {lang.language}
                      </span>
                      <span className="font-mono text-xs text-[#034748]">
                        {lang.isNative ? 'Língua Materna' : 'Nível A1'}
                      </span>
                    </div>
                    <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                      <div>
                        <dt className="text-[#034748]/80">Compreensão Oral</dt>
                        <dd className="font-mono font-medium text-[#001021]">{lang.listening}</dd>
                      </div>
                      <div>
                        <dt className="text-[#034748]/80">Leitura</dt>
                        <dd className="font-mono font-medium text-[#001021]">{lang.reading}</dd>
                      </div>
                      <div>
                        <dt className="text-[#034748]/80">Interação Oral</dt>
                        <dd className="font-mono font-medium text-[#001021]">
                          {lang.spokenInteraction}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#034748]/80">Produção Oral</dt>
                        <dd className="font-mono font-medium text-[#001021]">
                          {lang.spokenProduction}
                        </dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="text-[#034748]/80">Escrita</dt>
                        <dd className="font-mono font-medium text-[#001021]">{lang.writing}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>

              <div className="mt-5 hidden overflow-x-auto sm:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#1481BA]/25 text-xs uppercase tracking-wider text-[#034748]">
                      <th className="py-3 pr-4 font-medium">Língua</th>
                      <th className="px-3 py-3 font-medium">Compreensão Oral</th>
                      <th className="px-3 py-3 font-medium">Leitura</th>
                      <th className="px-3 py-3 font-medium">Interação Oral</th>
                      <th className="px-3 py-3 font-medium">Produção Oral</th>
                      <th className="py-3 pl-3 font-medium">Escrita</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1481BA]/15">
                    {languageSkills.map((lang) => (
                      <tr
                        key={lang.language}
                        className="transition-colors hover:bg-[#E6F4FB]/55"
                      >
                        <td className="py-3.5 pr-4 font-medium text-[#001021]">
                          {lang.language}
                        </td>
                        <td className="px-3 py-3.5 font-mono text-xs text-[#034748]">
                          {lang.listening}
                        </td>
                        <td className="px-3 py-3.5 font-mono text-xs text-[#034748]">
                          {lang.reading}
                        </td>
                        <td className="px-3 py-3.5 font-mono text-xs text-[#034748]">
                          {lang.spokenInteraction}
                        </td>
                        <td className="px-3 py-3.5 font-mono text-xs text-[#034748]">
                          {lang.spokenProduction}
                        </td>
                        <td className="py-3.5 pl-3 font-mono text-xs text-[#034748]">
                          {lang.writing}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SpotlightCard>
          </RevealListItem>

          <RevealListItem delay={0.14} className="lg:col-span-4">
            <SpotlightCard className="h-full rounded-2xl border border-[#1481BA]/32 bg-white/92 p-6 shadow-xs transition-colors hover:border-[#1481BA]/65 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-[#1481BA]/18 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#1481BA]">
                    Mobilidade
                  </span>
                  <h3 className="mt-0.5 font-display text-2xl font-normal text-[#001021]">
                    Carta de Condução
                  </h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1481BA]/30 bg-[#E6F4FB] text-[#034748]">
                  <Car className="h-5 w-5" strokeWidth={1.5} />
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#034748]">
                Habilitação legal ativa em 7 categorias de condução de veículos ligeiros e pesados:
              </p>

              <div className="mt-5 grid grid-cols-4 gap-2.5 sm:grid-cols-4">
                {drivingCategories.map((category) => (
                  <div
                    key={category}
                    className="flex flex-col items-center justify-center rounded-xl border border-[#1481BA]/30 bg-[#E6F4FB]/75 px-2 py-3 text-center transition-all hover:-translate-y-0.5 hover:border-[#1481BA] hover:bg-[#1481BA] hover:text-white group/tile"
                  >
                    <span className="font-mono text-sm font-medium text-[#001021] group-hover/tile:text-white">
                      {category}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </RevealListItem>
        </div>
      </div>
    </section>
  );
}
