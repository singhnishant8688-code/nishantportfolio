import { ArrowDown, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { CanvasBlock, type CursorProfile } from './CanvasDirector';

const BIO_CURSORS: CursorProfile['id'][] = ['code', 'motion', 'design'];

export function Hero() {
  const { brand } = PORTFOLIO_DATA;

  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#08080a] pt-24 pb-8">
      {/* Subtle blueprint grid & duotone ambient lighting */}
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-50" />
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:64px_64px]" />
      <div className="pointer-events-none absolute top-1/4 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-red-600/20 blur-[140px]" />
      <div className="pointer-events-none absolute top-1/3 left-[44%] h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-[130px]" />

      {/* Main Hero Stage */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-6 pt-4 pb-6 md:pt-6 lg:px-10">
        {/* Layer 1: Massive Background Watermark "PORTFOLIO" */}
        <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center px-4 pb-6 sm:px-8">
          <CanvasBlock
            immediate
            delayMs={120}
            cursor="layout"
            label="DISPLAY // PORTFOLIO"
            offset={{ xRatio: 0.25, yRatio: 0.35 }}
            className="w-full"
          >
            <h1
              aria-hidden="true"
              className="font-display w-full select-none whitespace-nowrap text-center text-[15.5vw] leading-[0.82] tracking-[0.02em] text-red-600/90 sm:text-[15vw] lg:text-[13.5vw] xl:text-[13.5rem] 2xl:text-[15.5rem]"
            >
              PORTFOLIO
            </h1>
          </CanvasBlock>
        </div>

        {/* Layer 2: Center Studio Portrait */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[82%] max-h-[650px] items-end justify-center">
          <CanvasBlock
            immediate
            delayMs={480}
            cursor="visual"
            label="IMG // PORTRAIT.JPG"
            offset={{ xRatio: 0.54, yRatio: 0.32 }}
            className="h-full w-full max-w-[620px]"
          >
            {brand.portraitUrl ? (
              <div className="relative flex h-full w-full items-end justify-center">
                <div className="pointer-events-none absolute bottom-16 left-8 h-64 w-48 rounded-full bg-sky-500/25 blur-[85px]" />
                <div className="pointer-events-none absolute bottom-16 right-8 h-64 w-48 rounded-full bg-red-600/30 blur-[85px]" />

                <img
                  src={brand.portraitUrl}
                  alt={brand.fullName}
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 46% 52% at 51% 47%, #000 50%, rgba(0,0,0,0.6) 72%, transparent 94%)',
                    maskImage:
                      'radial-gradient(ellipse 46% 52% at 51% 47%, #000 50%, rgba(0,0,0,0.6) 72%, transparent 94%)',
                  }}
                  className="relative h-full w-auto object-cover object-top brightness-105 contrast-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#08080a] via-[#08080a]/75 to-transparent" />
              </div>
            ) : (
              <StudioPortraitArtwork />
            )}
          </CanvasBlock>
        </div>

        {/* Layer 3: Foreground Top-Left Identity + Bottom-Right Bio & CTAs */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between py-2">
          {/* Top-Left Identity (above P) */}
          <div className="max-w-md self-start">
            <CanvasBlock
              immediate
              delayMs={820}
              cursor="type"
              label="SCRIPT // INTRO"
              offset={{ xRatio: 0.72, yRatio: 0.5 }}
            >
              <p className="font-script text-3xl text-white sm:text-4xl">
                {brand.greeting}
              </p>
            </CanvasBlock>

            <CanvasBlock
              immediate
              delayMs={1060}
              cursor="nishant"
              label="H2 // NAME"
              offset={{ xRatio: 0.65, yRatio: 0.48 }}
            >
              <h2 className="font-display mt-1 text-5xl tracking-wide text-white sm:text-6xl lg:text-7xl">
                {brand.displayName}
              </h2>
            </CanvasBlock>

            <CanvasBlock
              immediate
              delayMs={1300}
              cursor="brand"
              label="TAG // ROLE"
              offset={{ xRatio: 0.7, yRatio: 0.5 }}
            >
              <p className="font-grotesk mt-2 text-xs font-bold uppercase tracking-[0.26em] text-red-500">
                {brand.roleTitle}
              </p>
            </CanvasBlock>
          </div>

          {/* Bottom-Right Bio & Buttons (below O) */}
          <div className="mt-auto max-w-md self-end pt-44 text-left md:pt-0 md:text-right">
            <div className="rounded-2xl border border-white/10 bg-[#08080a]/75 p-5 backdrop-blur-md md:border-none md:bg-transparent md:p-0 md:backdrop-blur-none">
              <div className="space-y-1.5 text-sm leading-relaxed text-zinc-300">
                {brand.bioLines.map((line, idx) => (
                  <CanvasBlock
                    key={line}
                    immediate
                    delayMs={1520 + idx * 200}
                    cursor={BIO_CURSORS[idx % BIO_CURSORS.length]}
                    label={`TEXT // LINE 0${idx + 1}`}
                    offset={{ xRatio: 0.35, yRatio: 0.5 }}
                  >
                    <p>{line}</p>
                  </CanvasBlock>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 md:justify-end">
                <CanvasBlock
                  immediate
                  delayMs={2140}
                  cursor="deploy"
                  label="BTN // PRIMARY"
                  offset={{ xRatio: 0.5, yRatio: 0.5 }}
                >
                  <a
                    href="#work"
                    className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-red-600 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:bg-red-500 hover:shadow-[0_0_28px_rgba(220,38,38,0.5)]"
                  >
                    <span>Explore Work</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </CanvasBlock>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Bar */}
      <CanvasBlock
        immediate
        delayMs={2560}
        cursor="code"
        label="BAR // FOOTER"
        offset={{ xRatio: 0.5, yRatio: 0.5 }}
        className="relative z-20 mx-auto w-full max-w-7xl px-6 lg:px-10"
      >
        <div className="flex items-center justify-between border-t border-white/[0.08] pt-5 text-[11px] uppercase tracking-[0.2em] text-zinc-500">
          <span>{brand.location}</span>
          <a
            href="#work"
            className="inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-red-500"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-red-500" />
          </a>
          <span className="hidden sm:inline">{brand.availability}</span>
        </div>
      </CanvasBlock>
    </section>
  );
}

function StudioPortraitArtwork() {
  return (
    <div className="relative flex h-full w-[340px] items-end justify-center sm:w-[420px] lg:w-[460px]">
      <div className="absolute bottom-24 -left-4 h-64 w-44 rounded-full bg-sky-500/35 blur-[70px]" />
      <div className="absolute bottom-20 -right-4 h-72 w-48 rounded-full bg-red-600/45 blur-[75px]" />

      <svg
        viewBox="0 0 420 520"
        className="relative h-full w-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="rimBody" x1="60" y1="120" x2="350" y2="500" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="22%" stopColor="#1e293b" />
            <stop offset="52%" stopColor="#09090b" />
            <stop offset="82%" stopColor="#450a0a" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="rimStroke" x1="110" y1="70" x2="300" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#27272a" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
          <linearGradient id="fadeBottom" x1="0" y1="390" x2="0" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#08080a" stopOpacity="0" />
            <stop offset="100%" stopColor="#08080a" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M62 515 C68 400, 96 340, 152 318 L166 278 L254 278 L268 318 C326 340, 352 400, 358 515 Z"
          fill="url(#rimBody)"
          stroke="url(#rimStroke)"
          strokeWidth="2"
        />
        <rect x="0" y="380" width="420" height="140" fill="url(#fadeBottom)" />
      </svg>
    </div>
  );
}
