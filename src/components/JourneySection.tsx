import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { CanvasBlock, type CursorProfile } from './CanvasDirector';

const ROW_CURSORS: CursorProfile['id'][] = ['nishant', 'design', 'code', 'motion'];

export function JourneySection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="journey" className="relative border-t border-white/[0.06] bg-[#08080a] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div>
          <CanvasBlock delayMs={220} cursor="nishant" label="H2 // KEEP BUILDING">
            <h2 className="font-display text-5xl tracking-wide text-white sm:text-6xl lg:text-7xl">
              KEEP BUILDING. <span className="text-red-600">KEEP SHIPPING.</span>
            </h2>
          </CanvasBlock>
        </div>

        {/* Interactive Timeline Rows placed sequentially */}
        <div className="mt-14 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {PORTFOLIO_DATA.journey.map((item, idx) => {
            const isOpen = expandedIndex === idx;
            return (
              <CanvasBlock
                key={item.period + item.role}
                delayMs={380 + idx * 210}
                cursor={ROW_CURSORS[idx % ROW_CURSORS.length]}
                label={`MILESTONE // 0${idx + 1}`}
              >
                <div className="group">
                  <button
                    type="button"
                    onClick={() => setExpandedIndex(isOpen ? null : idx)}
                    className="grid w-full grid-cols-1 items-start gap-4 py-7 text-left transition-colors hover:bg-white/[0.015] md:grid-cols-12 md:items-center md:px-3"
                  >
                    <div className="font-mono text-xs font-semibold tracking-widest text-red-500 md:col-span-3">
                      {item.period}
                    </div>

                    <div className="md:col-span-8">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-grotesk text-lg font-bold text-white transition-colors group-hover:text-red-500 sm:text-xl">
                          {item.role}
                        </h3>
                        <span className="text-xs font-medium text-zinc-500">· {item.company}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                        {item.summary}
                      </p>

                      {isOpen && (
                        <ul className="mt-4 space-y-2 border-l-2 border-red-600/70 pl-4">
                          {item.highlights.map((hl) => (
                            <li key={hl} className="text-xs leading-relaxed text-zinc-300">
                              {hl}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="hidden justify-end md:col-span-1 md:flex">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-transform duration-300 group-hover:border-red-500/50 group-hover:text-white ${
                          isOpen ? 'rotate-180 border-red-600 bg-red-600 text-white' : ''
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                </div>
              </CanvasBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
