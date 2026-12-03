import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Linkedin, Github, Send, ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { CanvasBlock, type CursorProfile } from './CanvasDirector';

interface ContactFooterProps {
  onOpenContactModal: () => void;
}

const SOCIAL_CURSORS: CursorProfile['id'][] = ['design', 'code', 'brand', 'motion', 'visual'];

export function ContactFooter({ onOpenContactModal }: ContactFooterProps) {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const handleCopy = (val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedValue(val);
    setTimeout(() => setCopiedValue(null), 2000);
  };

  return (
    <footer id="contact" className="relative border-t border-white/[0.06] bg-[#08080a] pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Headline + Copy + CTAs placed one by one */}
          <div className="lg:col-span-5">
            <CanvasBlock delayMs={200} cursor="nishant" label="H2 // LET'S BUILD">
              <h2 className="font-display text-5xl leading-[0.9] tracking-wide text-white sm:text-6xl lg:text-7xl">
                LET&apos;S BUILD
                <br />
                <span className="text-red-600">TOGETHER.</span>
              </h2>
            </CanvasBlock>

            <CanvasBlock delayMs={360} cursor="brand" label="COPY // INVITE">
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
                Interested in frontend web development, Python learning, or collaborating on a
                project? Feel free to reach out anytime.
              </p>
            </CanvasBlock>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <CanvasBlock delayMs={520} cursor="deploy" label="BTN // MESSAGE">
                <button
                  type="button"
                  onClick={onOpenContactModal}
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:bg-red-500 hover:shadow-[0_0_28px_rgba(220,38,38,0.45)]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send a Message</span>
                </button>
              </CanvasBlock>

              <CanvasBlock delayMs={680} cursor="grid" label="BTN // COPY EMAIL">
                <button
                  type="button"
                  onClick={() => handleCopy(PORTFOLIO_DATA.brand.email)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-3 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  {copiedValue === PORTFOLIO_DATA.brand.email ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied Email!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-red-500" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </CanvasBlock>
            </div>
          </div>

          {/* Middle Column: Individual Social Link Cards */}
          <div className="space-y-3 lg:col-span-4">
            {PORTFOLIO_DATA.socials.map((social, idx) => (
              <CanvasBlock
                key={social.label}
                delayMs={420 + idx * 140}
                cursor={SOCIAL_CURSORS[idx % SOCIAL_CURSORS.length]}
                label={`LINK // ${social.label.toUpperCase()}`}
              >
                <div className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#101014] px-4 py-3.5 transition-colors hover:border-red-600/50">
                  <a
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex flex-1 items-center gap-3.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-600 text-white">
                      {social.label === 'LinkedIn' ? (
                        <Linkedin className="h-3.5 w-3.5" />
                      ) : social.label === 'GitHub' ? (
                        <Github className="h-3.5 w-3.5" />
                      ) : (
                        <Mail className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                        {social.label}
                      </div>
                      <div className="text-sm font-medium text-zinc-200 transition-colors group-hover:text-white">
                        {social.value}
                      </div>
                    </div>
                  </a>

                  {social.copyable ? (
                    <button
                      type="button"
                      onClick={() => handleCopy(social.value)}
                      aria-label={`Copy ${social.label}`}
                      className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {copiedValue === social.value ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  ) : (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="rounded-lg p-2 text-zinc-500 transition-colors group-hover:text-red-500"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </CanvasBlock>
            ))}
          </div>

          {/* Right Column: Mini Brand Card */}
          <CanvasBlock delayMs={940} cursor="layout" label="CARD // STATUS" className="lg:col-span-3">
            <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#101015] p-6">
              <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-red-600/30 blur-2xl" />
              <div className="pointer-events-none absolute -left-8 bottom-0 h-32 w-32 rounded-full bg-sky-500/15 blur-2xl" />

              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-zinc-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Open to Learn &amp; Collaborate
                </span>
              </div>

              <div className="relative mt-6">
                <div className="font-display text-3xl leading-none text-white">
                  LEARN.
                  <br />
                  <span className="text-red-600">BUILD. GROW.</span>
                </div>
                <p className="mt-2 text-xs text-zinc-400">
                  Web development &amp; data science enthusiast · HTML, CSS, JS, React &amp; Python.
                </p>
              </div>
            </div>
          </CanvasBlock>
        </div>

        {/* Bottom Legal / Back to top */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.brand.fullName}. Frontend Developer · React
            &amp; Python Learner.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 font-medium uppercase tracking-widest text-zinc-400 transition-colors hover:text-red-500"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
