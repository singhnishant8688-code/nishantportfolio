import { useState } from 'react';
import { Eye, Grid, Sparkles, ArrowRight } from 'lucide-react';
import { CanvasBlock } from './CanvasDirector';

export function WireframeToLive() {
  const [mode, setMode] = useState<'live' | 'wireframe'>('live');

  return (
    <section id="process" className="relative bg-[#08080a] py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
        {/* Left Stacked Words + Controls generated one by one */}
        <div className="lg:col-span-5">
          <div className="font-display text-5xl leading-[0.9] tracking-wide text-white sm:text-6xl lg:text-7xl">
            <CanvasBlock delayMs={200} cursor="layout" label="LINE 01 // FROM">
              <div>FROM</div>
            </CanvasBlock>
            <CanvasBlock delayMs={360} cursor="grid" label="LINE 02 // WIREFRAME">
              <div>WIREFRAME</div>
            </CanvasBlock>
            <CanvasBlock delayMs={520} cursor="nishant" label="LINE 03 // TO LIVE">
              <div className="text-red-600">TO LIVE.</div>
            </CanvasBlock>
          </div>

          <CanvasBlock delayMs={700} cursor="brand" label="COPY // DESCRIPTION">
            <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
              Every project begins with clean HTML structure and clear layout intent—then evolves
              through CSS styling and JavaScript interactivity into a responsive web experience.
            </p>
          </CanvasBlock>

          <CanvasBlock delayMs={880} cursor="motion" label="UI // MODE TOGGLE">
            <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#111116] p-1.5">
              <button
                type="button"
                onClick={() => setMode('wireframe')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                  mode === 'wireframe'
                    ? 'bg-zinc-100 text-zinc-950 shadow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Grid className="h-3.5 w-3.5" />
                <span>Wireframe</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('live')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                  mode === 'live'
                    ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.45)]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Live UI</span>
              </button>
            </div>
          </CanvasBlock>

          <CanvasBlock delayMs={1040} cursor="deploy" label="LINK // CTA">
            <div className="mt-8">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-200 transition-colors hover:text-red-500"
              >
                <span>Connect With Me</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </CanvasBlock>
        </div>

        {/* Right Interactive Showcase Canvas */}
        <CanvasBlock
          delayMs={560}
          cursor="visual"
          label="FRAME // INTERACTIVE PREVIEW"
          className="lg:col-span-7"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e13] shadow-[0_25px_70px_rgba(0,0,0,0.75)]">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#14141a] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-red-500">
                {mode === 'live' ? '● LIVE' : '◌ GRID'}
              </span>
            </div>

            {mode === 'live' ? (
              <div className="relative overflow-hidden bg-[#0a0a0d] p-6 sm:p-10">
                <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-red-600/25 blur-[90px]" />
                <div className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-sky-500/15 blur-[80px]" />

                <div className="relative grid grid-cols-1 items-center gap-8 sm:grid-cols-12">
                  <div className="sm:col-span-7">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-600/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-red-400">
                      <Sparkles className="h-3 w-3" />
                      <span>Frontend Craft</span>
                    </div>
                    <h3 className="font-display mt-4 text-4xl leading-[0.95] text-white sm:text-5xl">
                      Clean Code.
                      <br />
                      <span className="text-red-600">Real Learning.</span>
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      Focused on semantic HTML, responsive CSS layouts, interactive JavaScript, and
                      growing React &amp; Python skills.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      <span className="rounded-full bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white">
                        HTML · CSS · JS
                      </span>
                      <span className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-zinc-300">
                        React &amp; Python Learner
                      </span>
                    </div>
                  </div>

                  <div className="sm:col-span-5">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-zinc-400">
                        <span>Skill Focus</span>
                        <span className="text-red-400">Active</span>
                      </div>
                      <div className="mt-3 space-y-2.5 text-xs text-zinc-200">
                        <div className="rounded-lg border border-white/[0.06] bg-black/30 px-3 py-2">
                          HTML · CSS · JavaScript
                        </div>
                        <div className="rounded-lg border border-white/[0.06] bg-black/30 px-3 py-2">
                          React (Learning)
                        </div>
                        <div className="rounded-lg border border-white/[0.06] bg-black/30 px-3 py-2">
                          Python &amp; Data Science
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative bg-[#0c0c10] p-6 sm:p-10 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:24px_24px]">
                <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-12">
                  <div className="space-y-4 sm:col-span-7">
                    <div className="inline-block border border-dashed border-zinc-500 px-3 py-1 font-mono text-[10px] uppercase text-zinc-400">
                      [ &lt;header&gt; // BADGE ]
                    </div>
                    <div className="space-y-2">
                      <div className="h-9 w-4/5 border border-dashed border-zinc-500 bg-white/[0.02] p-2 font-mono text-xs text-zinc-400">
                        &lt;h1&gt; HEADLINE &lt;/h1&gt;
                      </div>
                      <div className="h-9 w-3/5 border border-dashed border-red-500/70 bg-red-500/[0.04] p-2 font-mono text-xs text-red-400">
                        &lt;span&gt; ACCENT &lt;/span&gt;
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-3 w-full border border-dashed border-zinc-700" />
                      <div className="h-3 w-5/6 border border-dashed border-zinc-700" />
                    </div>
                    <div className="flex gap-3 pt-2">
                      <div className="border border-dashed border-red-500 px-4 py-2 font-mono text-[10px] text-red-400">
                        [ HTML / CSS / JS ]
                      </div>
                      <div className="border border-dashed border-zinc-600 px-4 py-2 font-mono text-[10px] text-zinc-400">
                        [ PYTHON ]
                      </div>
                    </div>
                  </div>

                  <div className="sm:col-span-5">
                    <div className="border border-dashed border-zinc-500 p-4">
                      <div className="mb-3 flex justify-between font-mono text-[10px] text-zinc-400">
                        <span>[ &lt;aside&gt; ]</span>
                        <span>FLEX / GRID</span>
                      </div>
                      <div className="space-y-3">
                        <div className="h-6 border border-dashed border-zinc-600" />
                        <div className="h-6 border border-dashed border-zinc-600" />
                        <div className="h-6 border border-dashed border-zinc-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CanvasBlock>
      </div>
    </section>
  );
}
