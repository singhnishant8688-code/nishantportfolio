import { Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { CanvasBlock, type CursorProfile } from './CanvasDirector';

const SKILL_CURSORS: CursorProfile['id'][] = ['design', 'code', 'deploy'];
const STEP_CURSORS: CursorProfile['id'][] = ['layout', 'grid', 'visual', 'motion'];

export function AboutSection() {
  const { skillGroups, processSteps, brand } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative border-t border-white/[0.06] bg-[#08080a] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Row: Giant Headline + Intro Copy */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <CanvasBlock delayMs={200} cursor="nishant" label="H2 // ABOUT ME">
              <h2 className="font-display text-5xl leading-[0.92] tracking-wide text-white sm:text-6xl lg:text-7xl">
                MORE THAN CODE.
                <br />
                <span className="text-red-600">LEARNING &amp; BUILDING.</span>
              </h2>
            </CanvasBlock>
          </div>

          <CanvasBlock delayMs={360} cursor="brand" label="COPY // SUMMARY" className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
              I&apos;m a web development and data science enthusiast with frontend skills in HTML,
              CSS, and JavaScript, currently learning React and Python to build modern web apps and
              explore data-driven problem solving.
            </p>
          </CanvasBlock>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Skills */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101014] p-7 lg:col-span-4">
            <div>
              <CanvasBlock delayMs={460} cursor="code" label="CARD // SKILLS">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl tracking-wider text-white">
                    SKILLS &amp; INTERESTS
                  </h3>
                  <Terminal className="h-4 w-4 text-red-500" />
                </div>
              </CanvasBlock>

              <div className="mt-6 space-y-6">
                {skillGroups.map((group, idx) => (
                  <CanvasBlock
                    key={group.title}
                    delayMs={600 + idx * 180}
                    cursor={SKILL_CURSORS[idx % SKILL_CURSORS.length]}
                    label={`SKILL // 0${idx + 1}`}
                  >
                    <div className="border-b border-white/[0.06] pb-5 last:border-none last:pb-0">
                      <h4 className="font-grotesk text-sm font-bold text-white">{group.title}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {group.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {group.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CanvasBlock>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Column: Numbered Red Square Badges 01-04 */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-7 lg:col-span-4">
            <CanvasBlock delayMs={660} cursor="layout" label="CARD // WORKFLOW">
              <h3 className="font-display text-xl tracking-wider text-white">
                LEARNING &amp; BUILD FLOW
              </h3>
            </CanvasBlock>

            <div className="mt-6 space-y-5">
              {processSteps.map((step, idx) => (
                <CanvasBlock
                  key={step.number}
                  delayMs={800 + idx * 170}
                  cursor={STEP_CURSORS[idx % STEP_CURSORS.length]}
                  label={`STEP // ${step.number}`}
                >
                  <div className="group flex items-start gap-4 rounded-xl border border-white/[0.05] bg-white/[0.02] p-3.5 transition-colors hover:border-red-600/40">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-red-600 font-mono text-xs font-bold text-white shadow-[0_0_16px_rgba(220,38,38,0.4)]">
                      {step.number}
                    </span>
                    <div>
                      <h4 className="font-display text-lg tracking-wider text-white">
                        {step.title}
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </CanvasBlock>
              ))}
            </div>
          </div>

          {/* Right Column: Crimson Statement Card + Core Focus */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <CanvasBlock delayMs={960} cursor="nishant" label="CARD // MINDSET" className="flex-1">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-red-600 via-red-600 to-red-800 p-7 text-white shadow-[0_20px_60px_rgba(220,38,38,0.3)]">
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-black/20 blur-2xl" />
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-red-100/80">
                  Mindset
                </p>
                <blockquote className="font-grotesk my-6 text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
                  &ldquo;Curious about the web, building frontend skills, and learning React &amp;
                  Python.&rdquo;
                </blockquote>
                <div className="flex items-center justify-between border-t border-white/20 pt-4">
                  <span className="font-script text-2xl text-white">{brand.logoText}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-red-100">
                    Frontend · React · Python
                  </span>
                </div>
              </div>
            </CanvasBlock>

            <CanvasBlock delayMs={1240} cursor="deploy" label="CARD // CORE FOCUS">
              <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-6">
                <div className="font-display text-2xl tracking-wide text-white">
                  LEARN. <span className="text-red-600">BUILD.</span> GROW.
                </div>
                <p className="mt-1.5 text-xs text-zinc-400">
                  Turning curiosity in web development and data science into real, hands-on skills.
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] py-2">
                    <div className="font-display text-lg text-white">HTML/CSS/JS</div>
                    <div className="text-[9px] uppercase tracking-wider text-zinc-500">Frontend</div>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] py-2">
                    <div className="font-display text-lg text-red-500">REACT</div>
                    <div className="text-[9px] uppercase tracking-wider text-zinc-500">
                      Learning
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] py-2">
                    <div className="font-display text-lg text-white">PYTHON</div>
                    <div className="text-[9px] uppercase tracking-wider text-zinc-500">
                      Learning
                    </div>
                  </div>
                </div>
              </div>
            </CanvasBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
