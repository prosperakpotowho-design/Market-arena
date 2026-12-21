import type { ComponentType } from 'react';
import type { CharProps } from '@/components/characters';
import {
  AnimeBull,
  AnimeBear,
  SportsBull,
  SportsBear,
  DetectiveBull,
  DetectiveBear,
} from '@/components/characters';

export interface Candle {
  open: number;
  high: number;
  low: number;
  close: number;
}

export type Phase = 'consolidation' | 'fakeout' | 'reversal';
export type FighterAction = 'charge' | 'lunge' | 'strike' | 'idle';

export interface ScenarioStep {
  candle: Candle;
  phase: Phase;
  /** 0..100 momentum for the Bull (buyers) side */
  bull: number;
  /** 0..100 momentum for the Bear (sellers) side */
  bear: number;
  /** What each fighter does on this step */
  bullAction: FighterAction;
  bearAction: FighterAction;
  /** Per entertainment mode */
  commentary: {
    anime: string;
    sports: string;
    detective: string;
  };
}

export interface QuizOption {
  text: string;
  correct: boolean;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
}

export interface Scenario {
  id: string;
  name: string;
  shortLabel: string;
  /** Price level for the dashed gold line, null hides it */
  keyLevel: number | null;
  keyLevelLabel: string;
  steps: ScenarioStep[];
  quiz: QuizQuestion[];
}

export type ModeId = 'anime' | 'sports' | 'detective';

export interface ModeTheme {
  id: ModeId;
  label: string;
  badge: string;
  bullTitle: string;
  bullRole: string;
  bearTitle: string;
  bearRole: string;
  bullArt: ComponentType<CharProps>;
  bearArt: ComponentType<CharProps>;
  bullAccent: string;
  bearAccent: string;
  bullBar: string;
  bearBar: string;
  bullCard: string;
  bearCard: string;
  /** Stage background layers, per mode */
  stageBg: string;
  /** Decorative overlay lines/elements class, per mode */
  stageOverlay: string;
  badgeClasses: string;
  vsLabel: string;
  statusByPhase: Record<Phase, string>;
}

export const MODES: ModeTheme[] = [
  {
    id: 'anime',
    label: 'Anime Battle',
    badge: 'EPISODE',
    bullTitle: 'Bull Vanguard',
    bullRole: 'Sword Saint',
    bearTitle: 'Bear Shadow',
    bearRole: 'Blade of the Deep',
    bullArt: AnimeBull,
    bearArt: AnimeBear,
    bullAccent: '#34d399',
    bearAccent: '#f87171',
    bullBar: 'bg-gradient-to-r from-emerald-400 to-amber-300',
    bearBar: 'bg-gradient-to-r from-red-400 to-rose-600',
    bullCard: 'border-emerald-500/60 bg-gradient-to-b from-emerald-950/80 to-zinc-950/90 shadow-[0_0_24px_rgba(16,185,129,0.25)]',
    bearCard: 'border-red-500/60 bg-gradient-to-b from-red-950/80 to-zinc-950/90 shadow-[0_0_24px_rgba(239,68,68,0.25)]',
    stageBg: 'bg-[radial-gradient(ellipse_at_center,rgba(120,20,20,0.35),rgba(9,9,11,1)_70%)]',
    stageOverlay: 'bg-[repeating-linear-gradient(105deg,transparent_0px,transparent_46px,rgba(255,255,255,0.03)_46px,rgba(255,255,255,0.03)_48px)]',
    badgeClasses: 'border-red-500/60 bg-red-500/15 text-red-300 shadow-[0_0_12px_rgba(239,68,68,0.35)]',
    vsLabel: 'VS',
    statusByPhase: {
      consolidation: 'Both fighters charge their auras — tension fills the arena!',
      fakeout: 'Bull Vanguard unleashes a rising slash above the barrier!',
      reversal: 'Bear Shadow answers with a devastating counter-attack!',
    },
  },
  {
    id: 'sports',
    label: 'Sports Broadcast',
    badge: 'LIVE MATCH',
    bullTitle: 'Team Bull',
    bullRole: 'Home · #9 Strike',
    bearTitle: 'Team Bear',
    bearRole: 'Away · #4 Counter',
    bullArt: SportsBull,
    bearArt: SportsBear,
    bullAccent: '#34d399',
    bearAccent: '#f87171',
    bullBar: 'bg-emerald-500',
    bearBar: 'bg-red-500',
    bullCard: 'border-emerald-600/50 bg-zinc-950/90',
    bearCard: 'border-red-600/50 bg-zinc-950/90',
    stageBg: 'bg-[linear-gradient(180deg,rgba(6,78,59,0.5),rgba(9,9,11,1))]',
    stageOverlay:
      'bg-[repeating-linear-gradient(90deg,transparent_0px,transparent_38px,rgba(255,255,255,0.045)_38px,rgba(255,255,255,0.045)_40px)]',
    badgeClasses: 'border-amber-500/60 bg-amber-500/15 text-amber-300',
    vsLabel: '–',
    statusByPhase: {
      consolidation: 'Both teams feel each other out in a tight first quarter.',
      fakeout: 'Team Bull drives hard past the line — the crowd is on its feet!',
      reversal: 'Team Bear with a huge counter-run, flipping the momentum!',
    },
  },
  {
    id: 'detective',
    label: 'Market Detective',
    badge: 'CASE FILE',
    bullTitle: 'Det. Adam Bull',
    bullRole: 'Market Forensics',
    bearTitle: 'The Bear',
    bearRole: 'Person of Interest',
    bullArt: DetectiveBull,
    bearArt: DetectiveBear,
    bullAccent: '#fbbf24',
    bearAccent: '#fb7185',
    bullBar: 'bg-amber-400',
    bearBar: 'bg-rose-500',
    bullCard: 'border-amber-600/50 bg-zinc-950/90',
    bearCard: 'border-zinc-600/60 bg-zinc-950/90',
    stageBg: 'bg-[radial-gradient(ellipse_at_top,rgba(120,113,108,0.25),rgba(9,9,11,1)_75%)]',
    stageOverlay: 'bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_30px,rgba(251,191,36,0.035)_30px,rgba(251,191,36,0.035)_31px)]',
    badgeClasses: 'border-zinc-500/60 bg-zinc-500/15 text-zinc-300',
    vsLabel: '&',
    statusByPhase: {
      consolidation: 'Two suspects circle each other — the scene is quiet, too quiet.',
      fakeout: 'Det. Bull makes a loud move above the line. But why so obvious?',
      reversal: 'The Bear reveals the trap. The evidence is all over the chart.',
    },
  },
];

export function isBullish(c: Candle): boolean {
  return c.close >= c.open;
}
