import { AnimatePresence, motion } from 'framer-motion';
import { Radio } from 'lucide-react';
import type { ModeTheme, Phase } from '@/types';

interface Props {
  text: string;
  step: number;
  phase: Phase;
  theme: ModeTheme;
}

export default function IntelligenceTicker({ text, step, phase, theme }: Props) {
  return (
    <section className="rounded-3xl border border-emerald-900/40 bg-zinc-900/80 p-4 shadow-lg shadow-black/40 backdrop-blur">
      <header className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Radio className="h-4 w-4 text-emerald-400" />
          <h2 className="text-sm font-semibold tracking-wide text-zinc-100">
            {theme.id === 'anime' && 'Battle Commentary'}
            {theme.id === 'sports' && 'Play-by-Play Broadcast'}
            {theme.id === 'detective' && 'Case Notes'}
          </h2>
        </div>
        <span className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.4 }}
          />
          LIVE
        </span>
      </header>

      <div className="min-h-[72px] rounded-2xl border border-zinc-800 bg-zinc-950/70 p-3.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${theme.id}-${step}`}
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <p className="mb-1 text-[10px] uppercase tracking-wider text-zinc-500">
              Candle {step} · {theme.badge} · {phase}
            </p>
            <p className="text-sm leading-relaxed text-zinc-200">{text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
