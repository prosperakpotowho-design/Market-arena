import { AnimatePresence, motion } from 'framer-motion';
import type { FighterAction, ModeTheme, Phase } from '@/types';

interface Props {
  phase: Phase;
  step: number;
  bull: number;
  bear: number;
  bullAction: FighterAction;
  bearAction: FighterAction;
  theme: ModeTheme;
}

function MomentumBar({ value, color, label }: { value: number; color: string; label: string }) {
  return (
    <div className="w-full">
      <div className="mb-1 flex justify-between text-[10px] uppercase tracking-wider text-zinc-500">
        <span>{label}</span>
        <span>{Math.round(value)}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-800 ring-1 ring-white/5">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={false}
          animate={{ width: `${value}%` }}
          transition={{ type: 'spring', stiffness: 60, damping: 15 }}
        />
      </div>
    </div>
  );
}

function FighterCard({
  side,
  name,
  role,
  Art,
  accent,
  cardCls,
  barColor,
  value,
  action,
}: {
  side: 'left' | 'right';
  name: string;
  role: string;
  Art: ModeTheme['bullArt'];
  accent: string;
  cardCls: string;
  barColor: string;
  value: number;
  action: FighterAction;
}) {
  const offset =
    action === 'lunge' ? (side === 'left' ? 30 : -30) : action === 'strike' ? (side === 'left' ? -18 : 18) : 0;

  return (
    <div className="flex w-[42%] flex-col items-center gap-2">
      <motion.div
        className={`relative flex h-32 w-full items-center justify-center overflow-hidden rounded-2xl border ${cardCls}`}
        initial={false}
        animate={{
          x: offset,
          filter:
            action === 'strike'
              ? ['drop-shadow(0 0 0px rgba(248,113,113,0))', 'drop-shadow(0 0 18px rgba(248,113,113,0.95))', 'drop-shadow(0 0 0px rgba(248,113,113,0))']
              : action === 'lunge'
                ? ['drop-shadow(0 0 0px rgba(251,191,36,0))', 'drop-shadow(0 0 18px rgba(251,191,36,0.9))', 'drop-shadow(0 0 0px rgba(251,191,36,0))']
                : 'drop-shadow(0 0 0px rgba(0,0,0,0))',
        }}
        transition={action === 'strike' || action === 'lunge' ? { duration: 0.9, repeat: 2 } : { type: 'spring', stiffness: 200, damping: 14 }}
      >
        <motion.div
          className="h-[86%] w-[86%]"
          initial={false}
          animate={{
            y: action === 'charge' ? [0, -4, 0] : 0,
            scale: action === 'lunge' ? [1, 1.12, 1.06] : action === 'strike' ? [1, 1.08, 1.04] : 1,
          }}
          transition={
            action === 'charge'
              ? { duration: 1.4, repeat: Infinity }
              : { duration: 0.5, times: [0, 0.5, 1] }
          }
        >
          <Art action={action} accent={accent} />
        </motion.div>

        {action === 'charge' && (
          <motion.div
            className="pointer-events-none absolute inset-0"
            animate={{ opacity: [0.15, 0.5, 0.15] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            style={{ background: `radial-gradient(circle at 50% 85%, ${accent}26, transparent 70%)` }}
          />
        )}
        {action === 'lunge' && (
          <motion.div
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2"
            initial={{ opacity: 0.9, x: '100%' }}
            animate={{ opacity: [0.9, 0], x: 0 }}
            transition={{ duration: 0.5, repeat: 2 }}
            style={{ background: `linear-gradient(to left, ${accent}55, transparent)` }}
          />
        )}
        {action === 'strike' && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            animate={{ opacity: [0.95, 0] }}
            transition={{ duration: 0.6, repeat: 2 }}
            style={{ boxShadow: `inset 0 0 30px ${accent}` }}
          />
        )}
      </motion.div>
      <p className="text-xs font-semibold text-zinc-100">{name}</p>
      <p className="-mt-1 text-[10px] font-medium text-zinc-500">{role}</p>
      <MomentumBar value={value} color={barColor} label="Momentum" />
    </div>
  );
}

export default function EntertainmentArena({
  phase,
  step,
  bull,
  bear,
  bullAction,
  bearAction,
  theme,
}: Props) {
  const shake = phase === 'reversal' && (bearAction === 'strike' || bullAction === 'strike');

  return (
    <section className="rounded-3xl border border-emerald-900/40 bg-zinc-900/80 p-4 shadow-lg shadow-black/40 backdrop-blur">
      <header className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-zinc-100">Entertainment Arena</h2>
          <p className="text-[11px] text-zinc-500">{theme.label}</p>
        </div>
        <AnimatePresence mode="wait">
          <motion.span
            key={theme.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className={`rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wider ${theme.badgeClasses}`}
          >
            {theme.badge} · {step}
          </motion.span>
        </AnimatePresence>
      </header>

      <motion.div
        className={`relative h-64 overflow-hidden rounded-2xl border border-zinc-800 ${theme.stageBg}`}
        animate={shake ? { x: [0, -4, 4, -2, 0] } : { x: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className={`pointer-events-none absolute inset-0 ${theme.stageOverlay}`} />
        {/* floor line */}
        <div className="pointer-events-none absolute inset-x-6 bottom-8 h-px bg-white/10" />

        <div className="relative flex h-full items-start justify-between gap-2 px-3 pt-4">
          <FighterCard
            side="left"
            name={theme.bullTitle}
            role={theme.bullRole}
            Art={theme.bullArt}
            accent={theme.bullAccent}
            cardCls={theme.bullCard}
            barColor={theme.bullBar}
            value={bull}
            action={bullAction}
          />
          <div className="flex flex-col items-center justify-center pt-2">
            <AnimatePresence mode="wait">
              <motion.span
                key={theme.vsLabel}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                className={`text-xl font-black ${
                  theme.id === 'detective' ? 'text-zinc-500' : 'text-zinc-600'
                }`}
              >
                {theme.vsLabel}
              </motion.span>
            </AnimatePresence>
          </div>
          <FighterCard
            side="right"
            name={theme.bearTitle}
            role={theme.bearRole}
            Art={theme.bearArt}
            accent={theme.bearAccent}
            cardCls={theme.bearCard}
            barColor={theme.bearBar}
            value={bear}
            action={bearAction}
          />
        </div>

        <div className="absolute inset-x-0 bottom-2.5 h-6 px-3">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${theme.id}-${phase}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className={`text-center text-[11px] font-medium ${
                phase === 'fakeout' ? 'text-amber-300' : phase === 'reversal' ? 'text-red-300' : 'text-emerald-300'
              }`}
            >
              {theme.statusByPhase[phase]}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
