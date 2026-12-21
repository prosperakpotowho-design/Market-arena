import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw } from 'lucide-react';
import { Candle, isBullish } from '@/types';

interface Props {
  candles: Candle[];
  visibleCount: number;
  isLast: boolean;
  isPlaying: boolean;
  keyLevel: number | null;
  keyLevelLabel: string;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onReset: () => void;
}

const CHART_MIN = 92;
const CHART_MAX = 112;
const W = 340;
const H = 240;
const PAD_X = 14;
const PAD_Y = 14;

function y(price: number): number {
  return PAD_Y + ((CHART_MAX - price) / (CHART_MAX - CHART_MIN)) * (H - 2 * PAD_Y);
}

function xSlot(i: number, total: number): number {
  const slot = (W - 2 * PAD_X) / total;
  return PAD_X + slot * i + slot / 2;
}

export default function MarketScreen({
  candles,
  visibleCount,
  isLast,
  isPlaying,
  keyLevel,
  keyLevelLabel,
  onPrev,
  onNext,
  onTogglePlay,
  onReset,
}: Props) {
  const total = candles.length;
  const shown = candles.slice(0, visibleCount);
  const current = shown[shown.length - 1];

  return (
    <section className="rounded-3xl border border-emerald-900/40 bg-zinc-900/80 p-4 shadow-lg shadow-black/40 backdrop-blur">
      <header className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-zinc-100">Market Screen</h2>
          <p className="text-[11px] text-zinc-500">Step through the story candle by candle</p>
        </div>
        <span className="rounded-full border border-emerald-700/50 bg-emerald-950/60 px-3 py-1 text-[11px] font-medium text-emerald-300">
          Candle {Math.min(visibleCount, total)} / {total}
        </span>
      </header>

      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/70">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Candlestick chart">
          {[94, 98, 102, 106, 109].map((p) => (
            <line
              key={p}
              x1={PAD_X}
              x2={W - PAD_X}
              y1={y(p)}
              y2={y(p)}
              stroke="#27272a"
              strokeWidth="0.6"
              strokeDasharray="3 4"
            />
          ))}

          {keyLevel !== null && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: visibleCount > 3 ? 1 : 0.35 }}
              transition={{ duration: 0.6 }}
            >
              <line
                x1={PAD_X}
                x2={W - PAD_X}
                y1={y(keyLevel)}
                y2={y(keyLevel)}
                stroke="#f0b429"
                strokeWidth="1"
                strokeDasharray="6 5"
              />
              <text x={PAD_X + 2} y={y(keyLevel) - 4} fill="#f0b429" fontSize="8">
                {keyLevelLabel}
              </text>
            </motion.g>
          )}

          {candles.map((c, i) => {
            const cx = xSlot(i, total);
            const isShown = i < visibleCount;
            const up = isBullish(c);
            const color = up ? '#34d399' : '#f87171';
            const bodyTop = y(Math.max(c.open, c.close));
            const bodyBottom = y(Math.min(c.open, c.close));
            const bodyH = Math.max(bodyBottom - bodyTop, 1.5);
            const isCurrent = i === visibleCount - 1;

            return (
              <motion.g
                key={i}
                initial={false}
                animate={{ opacity: isShown ? 1 : 0 }}
                transition={{ duration: 0.35 }}
              >
                <line x1={cx} x2={cx} y1={y(c.high)} y2={y(c.low)} stroke={color} strokeWidth="1.4" />
                <rect
                  x={cx - 6}
                  y={bodyTop}
                  width={12}
                  height={bodyH}
                  rx="2"
                  fill={up ? '#10b98133' : '#ef444433'}
                  stroke={color}
                  strokeWidth="1.2"
                />
                {isCurrent && isShown && (
                  <motion.circle
                    cx={cx}
                    cy={y(c.high) - 8}
                    r="2.5"
                    fill="#f0b429"
                    animate={{ opacity: [1, 0.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                  />
                )}
              </motion.g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button
          onClick={onPrev}
          disabled={visibleCount <= 1}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800/80 px-3 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" /> Previous Candle
        </button>
        <button
          onClick={onNext}
          disabled={isLast}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-semibold text-white shadow shadow-emerald-900/50 transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-35"
        >
          Next Candle <ChevronRight className="h-4 w-4" />
        </button>
        <button
          onClick={onTogglePlay}
          disabled={isLast && !isPlaying}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-600/60 bg-amber-500/10 px-3 py-2.5 text-xs font-medium text-amber-300 transition hover:bg-amber-500/20 disabled:cursor-not-allowed disabled:opacity-35"
        >
          {isPlaying ? (
            <>
              <Pause className="h-4 w-4" /> Pause
            </>
          ) : (
            <>
              <Play className="h-4 w-4" /> Auto-Play
            </>
          )}
        </button>
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800/80 px-3 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-500 hover:bg-zinc-700"
        >
          <RotateCcw className="h-4 w-4" /> Reset
        </button>
      </div>
    </section>
  );
}
