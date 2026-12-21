import { useState } from 'react';
import { GraduationCap, CheckCircle2, XCircle, ListChecks, Lock } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { QuizQuestion } from '@/types';

const CHECKLIST = [
  'I identified the key level before trading',
  'I waited for the candle to close, not just a wick',
  'I know where my stop loss goes if I enter',
  'I risk at most a small fixed % of my account',
  'I accept this trade idea could be wrong',
  'I am calm — if I feel FOMO, I skip the trade',
];

function ProgressRing({ done }: { done: number }) {
  const total = CHECKLIST.length;
  const pct = total === 0 ? 0 : done / total;
  const r = 22;
  const circ = 2 * Math.PI * r;
  return (
    <div className="relative h-16 w-16 shrink-0">
      <svg viewBox="0 0 56 56" className="h-16 w-16 -rotate-90">
        <circle cx="28" cy="28" r={r} fill="none" stroke="#27272a" strokeWidth="5" />
        <motion.circle
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke="#f0b429"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circ}
          animate={{ strokeDashoffset: circ * (1 - pct) }}
          transition={{ type: 'spring', stiffness: 60, damping: 16 }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-amber-300">
        {done}/{total}
      </span>
    </div>
  );
}

export default function LearningCheck({
  unlocked,
  questions,
  scenarioKey,
  onAnswer,
  onCheck,
}: {
  unlocked: boolean;
  questions: QuizQuestion[];
  scenarioKey: string;
  onAnswer?: (correct: boolean) => void;
  onCheck?: () => void;
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [answersKey, setAnswersKey] = useState(scenarioKey);
  const [checked, setChecked] = useState<boolean[]>(CHECKLIST.map(() => false));
  const done = checked.filter(Boolean).length;

  if (answersKey !== scenarioKey) {
    setAnswersKey(scenarioKey);
    setAnswers(questions.map(() => null));
  }

  return (
    <section className="rounded-3xl border border-emerald-900/40 bg-zinc-900/80 p-4 shadow-lg shadow-black/40 backdrop-blur">
      <header className="mb-3 flex items-center gap-2">
        <GraduationCap className="h-4 w-4 text-emerald-400" />
        <h2 className="text-sm font-semibold tracking-wide text-zinc-100">Learning &amp; Discipline Check</h2>
      </header>

      <div
        className={`space-y-4 transition-opacity duration-500 ${unlocked ? 'opacity-100' : 'opacity-45'}`}
      >
        <div className="space-y-3">
          {questions.map((q, qi) => {
            const chosen = answers[qi];
            return (
              <div key={qi} className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-3.5">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${scenarioKey}-${qi}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mb-2.5 text-xs font-medium leading-relaxed text-zinc-200"
                  >
                    {qi + 1}. {q.question}
                  </motion.p>
                </AnimatePresence>
                <div className="space-y-1.5">
                  {q.options.map((opt, oi) => {
                    const isChosen = chosen === oi;
                    const showState = chosen !== null;
                    const correct = opt.correct;
                    let cls =
                      'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-emerald-600 hover:text-zinc-100';
                    if (showState && isChosen && correct)
                      cls = 'border-emerald-500 bg-emerald-950/60 text-emerald-200';
                    else if (showState && isChosen && !correct)
                      cls = 'border-red-500 bg-red-950/60 text-red-200';
                    else if (showState && !isChosen && correct)
                      cls = 'border-emerald-800 bg-emerald-950/30 text-emerald-300/70';
                    else if (showState) cls = 'border-zinc-800 bg-zinc-900 text-zinc-500';

                    return (
                      <button
                        key={oi}
                        disabled={chosen !== null}
                        onClick={() => {
                          setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)));
                          if (!correct) onAnswer?.(false);
                          else onAnswer?.(true);
                        }}
                        className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition ${cls} disabled:cursor-default`}
                      >
                        <span className="flex-1">{opt.text}</span>
                        {showState && isChosen && correct && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
                        {showState && isChosen && !correct && <XCircle className="h-4 w-4 shrink-0 text-red-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-3.5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ListChecks className="h-4 w-4 text-amber-400" />
              <p className="text-xs font-semibold text-zinc-200">Pre-trade discipline checklist</p>
            </div>
            <ProgressRing done={done} />
          </div>
          <div className="space-y-1.5">
            {CHECKLIST.map((item, i) => (
              <button
                key={i}
                onClick={() => {
                  setChecked((c) => c.map((v, ci) => (ci === i ? !v : v)));
                  if (!checked[i]) onCheck?.();
                }}
                className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition ${
                  checked[i]
                    ? 'border-amber-600/60 bg-amber-500/10 text-amber-200'
                    : 'border-zinc-700 bg-zinc-900 text-zinc-400 hover:border-zinc-500'
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-bold ${
                    checked[i] ? 'border-amber-400 bg-amber-400 text-amber-950' : 'border-zinc-600'
                  }`}
                >
                  {checked[i] ? '✓' : ''}
                </span>
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!unlocked && (
        <p className="mt-3 rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-center text-[11px] text-zinc-500">
          Reach candle 12 to unlock the quiz.
        </p>
      )}
    </section>
  );
}
