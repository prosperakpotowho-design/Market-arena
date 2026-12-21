import { useCallback, useEffect, useRef, useState } from 'react';
import { Clapperboard, LineChart, Volume2, VolumeX } from 'lucide-react';
import MarketScreen from '@/components/MarketScreen';
import EntertainmentArena from '@/components/EntertainmentArena';
import IntelligenceTicker from '@/components/IntelligenceTicker';
import LearningCheck from '@/components/LearningCheck';
import { MODES, type ModeId, type Scenario } from '@/types';
import { SCENARIOS } from '@/scenarios';
import { playSfx, type SfxName } from '@/audio/sfx';

const AUTO_PLAY_MS = 2600;

export default function App() {
  const [scenario, setScenario] = useState<Scenario>(SCENARIOS[0]);
  const [modeId, setModeId] = useState<ModeId>('anime');
  const [visibleCount, setVisibleCount] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const theme = MODES.find((m) => m.id === modeId) ?? MODES[0];
  const total = scenario.steps.length;
  const isLast = visibleCount >= total;
  const current = scenario.steps[visibleCount - 1];

  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const play = useCallback((name: SfxName) => playSfx(name, mutedRef.current), []);

  const lastPhase = useRef(current.phase);
  useEffect(() => {
    if (visibleCount === 1 && !isPlaying) {
      lastPhase.current = current.phase;
      return;
    }
    if (current.phase !== lastPhase.current) {
      if (current.bearAction === 'strike' && lastPhase.current !== 'reversal') play('strike');
      else if (current.bullAction === 'lunge') play('lunge');
      else play('strike');
      lastPhase.current = current.phase;
    } else {
      play('step');
    }
  }, [visibleCount, current, isPlaying, play]);

  useEffect(() => {
    if (visibleCount === total) play('unlock');
  }, [visibleCount, total, play]);

  const next = useCallback(() => setVisibleCount((c) => Math.min(c + 1, total)), [total]);
  const prev = useCallback(() => setVisibleCount((c) => Math.max(c - 1, 1)), []);

  useEffect(() => {
    if (!isPlaying || isLast) return;
    const t = setInterval(next, AUTO_PLAY_MS);
    return () => clearInterval(t);
  }, [isPlaying, isLast, next]);

  useEffect(() => {
    if (isLast) setIsPlaying(false);
  }, [isLast]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setVisibleCount(1);
  }, []);

  const pickScenario = (id: string) => {
    const s = SCENARIOS.find((x) => x.id === id);
    if (!s || s.id === scenario.id) return;
    play('scenario');
    setScenario(s);
    reset();
  };

  const pickMode = (id: ModeId) => {
    if (id === modeId) return;
    play('mode');
    setModeId(id);
  };

  return (
    <div className="min-h-screen bg-zinc-950 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_60%)] text-zinc-100">
      <div className="mx-auto max-w-md space-y-4 px-4 py-6 sm:max-w-lg sm:py-10">
        <header className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-amber-400/80">
            Trade the story
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            The Market Arena
          </h1>
          <p className="mt-1 text-xs text-zinc-500">
            Learn market patterns candle by candle, three ways
          </p>
        </header>

        {/* Scenario selector */}
        <section className="rounded-3xl border border-emerald-900/40 bg-zinc-900/80 p-4 shadow-lg shadow-black/40 backdrop-blur">
          <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-zinc-200">
            <LineChart className="h-4 w-4 text-emerald-400" />
            Scenario
          </label>
          <div className="relative">
            <select
              value={scenario.id}
              onChange={(e) => pickScenario(e.target.value)}
              className="w-full appearance-none rounded-xl border border-zinc-700 bg-zinc-800/80 px-3.5 py-3 text-sm font-medium text-zinc-100 outline-none transition focus:border-emerald-500"
            >
              {SCENARIOS.map((s, i) => (
                <option key={s.id} value={s.id}>
                  {i + 1}. {s.name}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-zinc-500">
              ▾
            </span>
          </div>
        </section>

        {/* Entertainment mode switcher */}
        <section className="rounded-3xl border border-emerald-900/40 bg-zinc-900/80 p-4 shadow-lg shadow-black/40 backdrop-blur">
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clapperboard className="h-4 w-4 text-amber-400" />
              <p className="text-xs font-semibold text-zinc-200">Entertainment Mode</p>
            </div>
            <button
              onClick={() => {
                setMuted((m) => !m);
                if (muted) play('mode');
              }}
              aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
              className="flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-800/80 px-3 py-1.5 text-[11px] font-medium text-zinc-300 transition hover:border-zinc-500 hover:text-zinc-100"
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-emerald-400" />}
              {muted ? 'Muted' : 'Sound On'}
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-zinc-950/70 p-1.5">
            {MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => pickMode(m.id)}
                className={`rounded-xl px-2 py-2.5 text-[11px] font-semibold transition ${
                  modeId === m.id
                    ? 'bg-emerald-600 text-white shadow shadow-emerald-900/50'
                    : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </section>

        <MarketScreen
          candles={scenario.steps.map((s) => s.candle)}
          visibleCount={visibleCount}
          isLast={isLast}
          isPlaying={isPlaying}
          keyLevel={scenario.keyLevel}
          keyLevelLabel={scenario.keyLevelLabel}
          onPrev={prev}
          onNext={next}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onReset={reset}
        />

        <EntertainmentArena
          phase={current.phase}
          step={visibleCount}
          bull={current.bull}
          bear={current.bear}
          bullAction={current.bullAction}
          bearAction={current.bearAction}
          theme={theme}
        />

        <IntelligenceTicker
          text={current.commentary[modeId]}
          step={visibleCount}
          phase={current.phase}
          theme={theme}
        />

        <LearningCheck
          unlocked={visibleCount === total}
          questions={scenario.quiz}
          scenarioKey={scenario.id}
          onAnswer={(correct) => play(correct ? 'correct' : 'wrong')}
          onCheck={() => play('check')}
        />

        <footer className="pb-4 text-center text-[10px] leading-relaxed text-zinc-600">
          Educational simulation only — not financial advice.
        </footer>
      </div>
    </div>
  );
}
