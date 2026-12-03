import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface CursorProfile {
  id:
    | 'nishant'
    | 'design'
    | 'type'
    | 'visual'
    | 'motion'
    | 'code'
    | 'layout'
    | 'brand'
    | 'grid'
    | 'deploy';
  name: string;
  color: string;
}

export const CURSORS: Record<CursorProfile['id'], CursorProfile> = {
  nishant: { id: 'nishant', name: 'Nishant', color: '#ef4444' },
  design: { id: 'design', name: 'UI / Design', color: '#38bdf8' },
  type: { id: 'type', name: 'Typography', color: '#f59e0b' },
  visual: { id: 'visual', name: 'Visuals', color: '#a855f7' },
  motion: { id: 'motion', name: 'Motion', color: '#f43f5e' },
  code: { id: 'code', name: 'Code', color: '#10b981' },
  layout: { id: 'layout', name: 'Layout', color: '#06b6d4' },
  brand: { id: 'brand', name: 'Brand', color: '#fb923c' },
  grid: { id: 'grid', name: 'Grid', color: '#6366f1' },
  deploy: { id: 'deploy', name: 'Ship', color: '#84cc16' },
};

const ALL_CURSOR_IDS = Object.keys(CURSORS) as CursorProfile['id'][];

interface CursorTarget {
  x: number;
  y: number;
  active: boolean;
  clicking: boolean;
  lastMovedAt: number;
}

type CursorStateMap = Record<CursorProfile['id'], CursorTarget>;

interface CanvasDirectorContextValue {
  buildEpoch: number;
  cursorsEnabled: boolean;
  setCursorsEnabled: (v: boolean) => void;
  replayBuild: () => void;
  moveCursorToElement: (
    cursorId: CursorProfile['id'],
    el: HTMLElement | null,
    offset?: { xRatio?: number; yRatio?: number }
  ) => void;
}

const initialCursorMap = (): CursorStateMap => {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const h = typeof window !== 'undefined' ? window.innerHeight : 800;
  return {
    nishant: { x: w * 0.12, y: h * 0.25, active: true, clicking: false, lastMovedAt: 0 },
    design: { x: w * 0.78, y: h * 0.22, active: true, clicking: false, lastMovedAt: 0 },
    type: { x: w * 0.25, y: h * 0.72, active: true, clicking: false, lastMovedAt: 0 },
    visual: { x: w * 0.54, y: h * 0.18, active: true, clicking: false, lastMovedAt: 0 },
    motion: { x: w * 0.84, y: h * 0.68, active: true, clicking: false, lastMovedAt: 0 },
    code: { x: w * 0.18, y: h * 0.52, active: false, clicking: false, lastMovedAt: 0 },
    layout: { x: w * 0.66, y: h * 0.48, active: false, clicking: false, lastMovedAt: 0 },
    brand: { x: w * 0.38, y: h * 0.82, active: false, clicking: false, lastMovedAt: 0 },
    grid: { x: w * 0.88, y: h * 0.42, active: false, clicking: false, lastMovedAt: 0 },
    deploy: { x: w * 0.46, y: h * 0.62, active: false, clicking: false, lastMovedAt: 0 },
  };
};

const CanvasDirectorContext = createContext<CanvasDirectorContextValue | null>(null);

export function useCanvasDirector() {
  const ctx = useContext(CanvasDirectorContext);
  if (!ctx) {
    throw new Error('useCanvasDirector must be used inside CanvasDirectorProvider');
  }
  return ctx;
}

export function CanvasDirectorProvider({ children }: { children: ReactNode }) {
  const [buildEpoch, setBuildEpoch] = useState(0);
  const [cursorsEnabled, setCursorsEnabled] = useState(true);
  const [cursorMap, setCursorMap] = useState<CursorStateMap>(initialCursorMap);
  const idleTimers = useRef<Record<string, number>>({});

  const moveCursorToElement = useCallback(
    (
      cursorId: CursorProfile['id'],
      el: HTMLElement | null,
      offset: { xRatio?: number; yRatio?: number } = {}
    ) => {
      if (!el || !cursorsEnabled) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

      const xRatio = offset.xRatio ?? 0.45;
      const yRatio = offset.yRatio ?? 0.42;
      const x = Math.max(20, Math.min(window.innerWidth - 115, rect.left + rect.width * xRatio));
      const y = Math.max(20, Math.min(window.innerHeight - 48, rect.top + rect.height * yRatio));
      const now = Date.now();

      setCursorMap((prev) => ({
        ...prev,
        [cursorId]: { x, y, active: true, clicking: true, lastMovedAt: now },
      }));

      window.setTimeout(() => {
        setCursorMap((prev) => ({
          ...prev,
          [cursorId]: { ...prev[cursorId], clicking: false },
        }));
      }, 240);

      // Keep extra cursors around longer, only parking secondary ones after idle
      if (idleTimers.current[cursorId]) {
        window.clearTimeout(idleTimers.current[cursorId]);
      }
      idleTimers.current[cursorId] = window.setTimeout(() => {
        const keepRoaming = ['nishant', 'design', 'type', 'visual', 'motion'].includes(cursorId);
        if (!keepRoaming) {
          setCursorMap((prev) => ({
            ...prev,
            [cursorId]: { ...prev[cursorId], active: false },
          }));
        }
      }, 4200);
    },
    [cursorsEnabled]
  );

  // Ambient live collaboration drift for active cursors that aren't mid-click
  useEffect(() => {
    if (!cursorsEnabled) return;
    const interval = window.setInterval(() => {
      const now = Date.now();
      setCursorMap((prev) => {
        const next = { ...prev };
        ALL_CURSOR_IDS.forEach((id) => {
          const c = next[id];
          if (c.active && now - c.lastMovedAt > 1400) {
            const dx = (Math.random() - 0.5) * 70;
            const dy = (Math.random() - 0.5) * 52;
            next[id] = {
              ...c,
              x: Math.max(24, Math.min(window.innerWidth - 120, c.x + dx)),
              y: Math.max(68, Math.min(window.innerHeight - 60, c.y + dy)),
            };
          }
        });
        return next;
      });
    }, 1500);
    return () => window.clearInterval(interval);
  }, [cursorsEnabled]);

  const replayBuild = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCursorMap(initialCursorMap());
    window.setTimeout(() => {
      setBuildEpoch((e) => e + 1);
    }, 240);
  }, []);

  return (
    <CanvasDirectorContext.Provider
      value={{ buildEpoch, cursorsEnabled, setCursorsEnabled, replayBuild, moveCursorToElement }}
    >
      {children}

      {/* Floating Multiplayer Cursors Layer */}
      {cursorsEnabled && (
        <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
          {ALL_CURSOR_IDS.map((id) => {
            const profile = CURSORS[id];
            const target = cursorMap[id];
            return (
              <AnimatePresence key={id}>
                {target.active && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.65, x: target.x - 36, y: target.y + 24 }}
                    animate={{
                      opacity: 1,
                      scale: target.clicking ? 0.85 : 1,
                      x: target.x,
                      y: target.y,
                    }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={{
                      x: { type: 'spring', stiffness: 190, damping: 21, mass: 0.75 },
                      y: { type: 'spring', stiffness: 190, damping: 21, mass: 0.75 },
                      scale: { duration: 0.14 },
                      opacity: { duration: 0.22 },
                    }}
                    className="absolute top-0 left-0 will-change-transform"
                  >
                    {target.clicking && (
                      <motion.span
                        initial={{ scale: 0.35, opacity: 0.95 }}
                        animate={{ scale: 2.3, opacity: 0 }}
                        transition={{ duration: 0.42 }}
                        style={{ borderColor: profile.color }}
                        className="absolute -left-2 -top-2 h-5 w-5 rounded-full border-2"
                      />
                    )}

                    {/* Sharp Figma/Framer Vector Cursor */}
                    <svg
                      width="19"
                      height="21"
                      viewBox="0 0 20 22"
                      fill="none"
                      className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.75)]"
                    >
                      <path
                        d="M2.5 1.5L17.5 10.5L10.2 12.6L6.6 19.5L2.5 1.5Z"
                        fill={profile.color}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>

                    {/* Collaborator Badge */}
                    <div
                      style={{ backgroundColor: profile.color }}
                      className="ml-3.5 -mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wide text-white shadow-lg"
                    >
                      <span>{profile.name}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            );
          })}
        </div>
      )}

    </CanvasDirectorContext.Provider>
  );
}

interface CanvasBlockProps {
  children: ReactNode;
  cursor?: CursorProfile['id'];
  delayMs?: number;
  immediate?: boolean;
  label?: string;
  className?: string;
  offset?: { xRatio?: number; yRatio?: number };
}

/**
 * Wraps any individual text line, heading, image, button, or card so a
 * dedicated cursor lands on it, flashes a dashed selection frame, and generates it.
 */
export function CanvasBlock({
  children,
  cursor = 'nishant',
  delayMs = 0,
  immediate = false,
  label,
  className = '',
  offset,
}: CanvasBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { buildEpoch, cursorsEnabled, moveCursorToElement } = useCanvasDirector();
  const [phase, setPhase] = useState<'hidden' | 'selecting' | 'settled'>('hidden');
  const [inView, setInView] = useState(immediate);

  useEffect(() => {
    setPhase('hidden');
    setInView(immediate);
  }, [buildEpoch, immediate]);

  useEffect(() => {
    if (immediate) return;
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, buildEpoch]);

  useEffect(() => {
    if (!inView) return;

    const startTimer = window.setTimeout(() => {
      moveCursorToElement(cursor, ref.current, offset);
      setPhase('selecting');
    }, delayMs);

    const settleTimer = window.setTimeout(() => {
      setPhase('settled');
    }, delayMs + 520);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(settleTimer);
    };
  }, [inView, delayMs, cursor, moveCursorToElement, offset, buildEpoch]);

  const profile = CURSORS[cursor];
  const isVisible = phase !== 'hidden';
  const showFrame = cursorsEnabled && phase === 'selecting';

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        initial={false}
        animate={
          isVisible
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 12, scale: 0.97 }
        }
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="h-full w-full"
      >
        {children}
      </motion.div>

      <AnimatePresence>
        {showFrame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            style={{ borderColor: profile.color }}
            className="pointer-events-none absolute -inset-1 z-30 rounded-lg border border-dashed"
          >
            <span
              style={{ borderColor: profile.color }}
              className="absolute -top-1 -left-1 h-2 w-2 border bg-white"
            />
            <span
              style={{ borderColor: profile.color }}
              className="absolute -top-1 -right-1 h-2 w-2 border bg-white"
            />
            <span
              style={{ borderColor: profile.color }}
              className="absolute -bottom-1 -left-1 h-2 w-2 border bg-white"
            />
            <span
              style={{ borderColor: profile.color }}
              className="absolute -bottom-1 -right-1 h-2 w-2 border bg-white"
            />

            {label && (
              <span
                style={{ backgroundColor: profile.color }}
                className="absolute -top-5 left-0 whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white shadow"
              >
                {label}
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
