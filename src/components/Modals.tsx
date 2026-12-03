import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA, type Project } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onBookSimilar: () => void;
}

export function ProjectModal({ project, onClose, onBookSimilar }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101015] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/60 text-zinc-300 transition-colors hover:bg-red-600 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10">
              <ProjectMockup project={project} />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded bg-red-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                  {project.index}
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-red-500">
                  {project.category}
                </span>
                <span className="text-xs text-zinc-500">· {project.year}</span>
              </div>

              <h3 className="font-display mt-3 text-4xl tracking-wide text-white">
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-zinc-300">{project.tagline}</p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 sm:grid-cols-2">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-zinc-500">Focus</div>
                  <div className="mt-1 text-xs font-semibold text-white">{project.focus}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-zinc-500">Role</div>
                  <div className="mt-1 text-xs font-semibold text-white">{project.role}</div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-red-500"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookSimilar();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-300 transition-colors hover:text-white"
                  >
                    <span>Contact</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Frontend Web Project');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-[#101015] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close contact modal"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-zinc-400 hover:bg-red-600 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-600/20 text-red-500">
                  <Sparkles className="h-7 w-7" />
                </div>
                <h3 className="font-display mt-4 text-3xl text-white">MESSAGE READY!</h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Thanks {name || 'there'}! Launch your mail app directly to send this message to{' '}
                  <span className="text-white">{PORTFOLIO_DATA.brand.email}</span>.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={`mailto:${PORTFOLIO_DATA.brand.email}?subject=${encodeURIComponent(
                      `Portfolio Inquiry (${scope}) from ${name}`
                    )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-500"
                  >
                    <span>Open Email App</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-red-500">
                  // START A CONVERSATION
                </p>
                <h3 className="font-display mt-2 text-4xl text-white">LET&apos;S CONNECT.</h3>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-red-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-red-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400">
                      Topic
                    </label>
                    <select
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0b0b0e] px-4 py-2.5 text-sm text-white focus:border-red-600 focus:outline-none"
                    >
                      <option>Frontend Web Project</option>
                      <option>HTML / CSS / JavaScript Collaboration</option>
                      <option>Data Science / Python Learning</option>
                      <option>Internship / Opportunity</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-red-600 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-red-600 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:bg-red-500 hover:shadow-[0_0_24px_rgba(220,38,38,0.45)]"
                  >
                    Send Message
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
