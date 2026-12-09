import { ExternalLink, FolderKanban, CheckCircle2 } from 'lucide-react';
import { projects, projectsSectionCopy } from '../data/cvData';
import { RevealBlock, RevealListItem } from './MotionPrimitives';
import { SpotlightCard } from './SpotlightCard';

export function ProjectsSection() {
  if (!projects || projects.length === 0) {
    return null;
  }

  return (
    <section
      id="projetos"
      className="border-b border-[#1481BA]/18 bg-white/84 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealBlock>
          <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#034748]">
            <FolderKanban className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            <span>{projectsSectionCopy.kicker}</span>
          </div>

          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-3xl font-normal tracking-tight text-[#001021] sm:text-4xl lg:text-[2.75rem]">
              {projectsSectionCopy.heading}
            </h2>
            {projectsSectionCopy.subtitle && (
              <p className="max-w-md text-sm leading-relaxed text-[#034748]">
                {projectsSectionCopy.subtitle}
              </p>
            )}
          </div>
        </RevealBlock>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <RevealListItem key={project.id} delay={idx * 0.05}>
              <SpotlightCard className="h-full rounded-2xl border border-[#1481BA]/32 bg-[#E6F4FB]/60 p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1481BA]/65">
                <div className="flex h-full flex-col justify-between gap-4">
                  <div>
                    {project.image && (
                      <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#1481BA]/20 bg-[#D7ECF7]">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#034748] tabular-nums">
                      <span className="font-medium text-[#1481BA]">
                        {project.category || 'Projeto'}
                      </span>
                      {project.year && <span>{project.year}</span>}
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-normal text-[#001021]">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#001021]/85">
                      {project.summary}
                    </p>

                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-[#1481BA]/18 pt-3 text-xs text-[#001021]/85">
                        {project.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1481BA]"
                              strokeWidth={1.6}
                            />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {project.link && (
                    <div className="border-t border-[#1481BA]/18 pt-3">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#034748] transition-colors hover:text-[#1481BA]"
                      >
                        Consultar projeto
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </a>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </RevealListItem>
          ))}
        </div>
      </div>
    </section>
  );
}
