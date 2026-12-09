import { Award, Calendar, Compass, Flag, MapPin, UserCheck, Users } from 'lucide-react';
import { aboutSectionCopy, leadershipAndCivic, personalInfo } from '../data/cvData';
import { RevealBlock, RevealListItem } from './MotionPrimitives';
import { SpotlightCard } from './SpotlightCard';

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="border-b border-[#1481BA]/18 bg-white/84 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <RevealBlock className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#034748]">
              <UserCheck className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
              <span>{aboutSectionCopy.kicker}</span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-[#001021] sm:text-4xl lg:text-[2.75rem]">
              {aboutSectionCopy.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#001021]/85 sm:text-[1.0625rem]">
              {aboutSectionCopy.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </RevealBlock>

          <RevealListItem delay={0.08} className="lg:col-span-5">
            <SpotlightCard className="h-full rounded-2xl border border-[#1481BA]/30 bg-[#E6F4FB]/88 p-6 shadow-xs transition-colors hover:border-[#1481BA]/60 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#1481BA]/20 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#034748]">
                    Ficha Biográfica
                  </span>
                  <h3 className="mt-0.5 font-display text-2xl font-normal text-[#001021]">
                    Dados & Liderança
                  </h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1481BA]/30 bg-white text-[#1481BA]">
                  <Award className="h-5 w-5" strokeWidth={1.5} />
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-white text-[#1481BA]">
                    <Calendar className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#034748]/80">
                      Data de nascimento
                    </dt>
                    <dd className="mt-0.5 font-mono text-sm font-medium text-[#001021] tabular-nums">
                      {personalInfo.birthDate}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-white text-[#1481BA]">
                    <Flag className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#034748]/80">
                      Nacionalidade
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#001021]">
                      {personalInfo.nationality}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-white text-[#1481BA]">
                    <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#034748]/80">
                      Morada
                    </dt>
                    <dd className="mt-0.5 text-sm leading-snug text-[#001021]">
                      {personalInfo.address.street}
                      <br />
                      <span className="text-[#034748]">{personalInfo.address.postalCity}</span>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 space-y-3.5 border-t border-[#1481BA]/20 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-white text-[#034748]">
                    <Award className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#034748]">
                      Direção e Gerência
                    </p>
                    <p className="mt-0.5 leading-relaxed text-[#001021]/90">
                      {leadershipAndCivic.management}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-white text-[#1481BA]">
                    <Users className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#034748]">
                      Participação Associativa
                    </p>
                    <p className="mt-0.5 leading-relaxed text-[#001021]/90">
                      {leadershipAndCivic.socialPolitical}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-white text-[#1481BA]">
                    <Compass className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#034748]">
                      Experiência Cívica
                    </p>
                    <p className="mt-0.5 leading-relaxed text-[#001021]/90">
                      {leadershipAndCivic.other}
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </RevealListItem>
        </div>
      </div>
    </section>
  );
}
