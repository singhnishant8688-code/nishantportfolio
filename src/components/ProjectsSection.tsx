import { ArrowUpRight, Layers } from 'lucide-react';
import { PORTFOLIO_DATA, type Project } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';
import { CanvasBlock } from './CanvasDirector';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const project = PORTFOLIO_DATA.projects[0];

  return (
    <section id="work" className="relative border-t border-white/[0.06] bg-[#08080a] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <CanvasBlock delayMs={220} cursor="nishant" label="H2 // MY WORK">
              <h2 className="font-display text-5xl tracking-wide text-white sm:text-6xl lg:text-7xl">
                WORK THAT <span className="text-red-600">SPEAKS.</span>
              </h2>
            </CanvasBlock>
          </div>

          <CanvasBlock delayMs={320} cursor="design" label="BADGE // 01 PROJECT">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-600/40 bg-red-600/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-red-400">
              01 · Frontend Web Project
            </span>
          </CanvasBlock>
        </div>

        {/* Single Featured Project Editorial Card */}
        {project && (
          <div className="mt-12">
            <article
              onClick={() => onSelectProject(project)}
              className="group grid cursor-pointer grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014] transition-all duration-300 hover:-translate-y-1 hover:border-red-600/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)] lg:grid-cols-12"
            >
              {/* Visual Preview Window */}
              <CanvasBlock
                delayMs={460}
                cursor="visual"
                label={`MOCKUP // ${project.index}`}
                offset={{ xRatio: 0.5, yRatio: 0.45 }}
                className="lg:col-span-7"
              >
                <div className="relative aspect-[16/10] h-full w-full overflow-hidden border-b border-white/[0.08] lg:border-b-0 lg:border-r">
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                    <ProjectMockup project={project} />
                  </div>
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </CanvasBlock>

              {/* Card Copy & Stack */}
              <CanvasBlock
                delayMs={640}
                cursor="code"
                label={`COPY // ${project.title}`}
                offset={{ xRatio: 0.42, yRatio: 0.5 }}
                className="flex flex-col justify-between lg:col-span-5"
              >
                <div className="flex h-full flex-col justify-between p-7 sm:p-9">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded bg-red-600 font-mono text-xs font-bold text-white">
                          {project.index}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-widest text-red-500">
                          {project.category}
                        </span>
                      </div>
                      <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-3xl tracking-wide text-white transition-colors group-hover:text-red-500 sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-300">{project.tagline}</p>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-red-500"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-400 transition-colors group-hover:text-white">
                        <Layers className="h-3.5 w-3.5" />
                        <span>Details</span>
                      </span>
                    </div>
                  </div>
                </div>
              </CanvasBlock>
            </article>
          </div>
        )}
      </div>

      {/* Infinite Skills / Focus Marquee */}
      <CanvasBlock delayMs={860} cursor="layout" label="STRIP // SKILLS MARQUEE">
        <div className="mt-20 overflow-hidden border-y border-white/[0.07] bg-[#0c0c10] py-6">
          <div className="animate-marquee items-center gap-12">
            {[...PORTFOLIO_DATA.techPlatforms, ...PORTFOLIO_DATA.techPlatforms].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-3 text-zinc-500 transition-colors hover:text-white"
              >
                <span className="h-2 w-2 rounded-full bg-red-600/80" />
                <span className="font-display text-2xl uppercase tracking-wider">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </CanvasBlock>
    </section>
  );
}
