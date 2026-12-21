import type { Scenario, ScenarioStep } from '@/types';

const liquiditySweep: { steps: ScenarioStep[]; quiz: Scenario['quiz'] } = {
  steps: [
    {
      candle: { open: 100.0, high: 101.0, low: 98.6, close: 100.4 },
      phase: 'consolidation',
      bull: 38,
      bear: 36,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'The arena falls silent... Bull Vanguard and Bear Shadow circle each other, auras flickering. Neither warrior dares strike first!',
        sports:
          'Both teams settle into a tight defensive shape early on. No real chances yet — the crowd waits for an opening.',
        detective:
          'Our first look at the scene. Price is coiled in a narrow range — two sides are in a standoff, and the chart shows no fingerprints yet.',
      },
    },
    {
      candle: { open: 100.4, high: 101.2, low: 99.2, close: 99.6 },
      phase: 'consolidation',
      bull: 34,
      bear: 39,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'A probing jab from Bear Shadow! Bull Vanguard absorbs it — every small candle closes near where it opened. The duel is even.',
        sports:
          'A quick counter by the away side, but no damage done. Possession changes hands, the scoreboard barely moves.',
        detective:
          'A minor pullback, nothing dramatic. Note the pattern: every candle closes where it started. Someone is keeping the price pinned on purpose.',
      },
    },
    {
      candle: { open: 99.6, high: 100.8, low: 99.0, close: 100.2 },
      phase: 'consolidation',
      bull: 40,
      bear: 38,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'The ring trembles with held-back power! Observant fighters now see it clearly — a hard barrier looms overhead. Remember it well.',
        sports:
          'The pattern of this match is becoming obvious to everyone watching. There is a hard ceiling above — mark that level down, coach.',
        detective:
          'The plot thickens. Price keeps knocking on the same ceiling and getting rejected. Every knock leaves a mark — the stops above it are piling up.',
      },
    },
    {
      candle: { open: 100.2, high: 101.4, low: 99.6, close: 100.8 },
      phase: 'consolidation',
      bull: 45,
      bear: 36,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'Bull Vanguard presses forward, inch by inch! You can feel the pressure building against the great barrier above the arena.',
        sports:
          'Team Bull pushes higher, testing the resistance line again and again. Each attempt gets closer — a goal feels inevitable.',
        detective:
          'The Bull Gang keeps pressing upward toward the ceiling. Each attempt looks harmless... but every failed test leaves sell orders stacked above.',
      },
    },
    {
      candle: { open: 100.8, high: 101.6, low: 100.0, close: 101.2 },
      phase: 'consolidation',
      bull: 48,
      bear: 35,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'Another rise! The barrier is right there. Whispers spread through the crowd: a breakout is coming, a breakout is coming...',
        sports:
          'One more push toward the ceiling. The stadium is buzzing — everyone expects the attacking side to break through.',
        detective:
          'Notice how everyone in the crowd now expects a breakout? When the whole room agrees on one trade... the detective gets suspicious.',
      },
    },
    {
      candle: { open: 101.2, high: 102.2, low: 100.6, close: 101.6 },
      phase: 'consolidation',
      bull: 52,
      bear: 33,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'The final breath before the storm! Both fighters dig in. This quiet... is the loudest moment of the entire battle.',
        sports:
          'The last play before the break. Tight range, rising tension — everyone in the arena can feel something big is being set up.',
        detective:
          'The last quiet moment before the trap springs. Somewhere above that line, a pile of sell-stop orders waits like an unlocked safe.',
      },
    },
    {
      candle: { open: 101.6, high: 106.8, low: 101.2, close: 101.9 },
      phase: 'fakeout',
      bull: 70,
      bear: 30,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'UNBELIEVABLE!! Bull Vanguard erupts in a blinding lunge, shattering the barrier! The crowd roars — but a true warrior watches the feet, not the flash!',
        sports:
          'GOAL?! It looks like Team Bull has smashed through the line! The stadium erupts... but the referee is still checking this one.',
        detective:
          'A violent spike above the ceiling! To the untrained eye, a breakout. To the detective: exactly the move that triggers every buy stop sitting above it.',
      },
    },
    {
      candle: { open: 101.9, high: 106.9, low: 101.5, close: 101.7 },
      phase: 'fakeout',
      bull: 62,
      bear: 40,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'But wait — the blade stops mid-air! Bull Vanguard hangs above the barrier, unable to advance. The glow begins to fade...',
        sports:
          'The play is reviewed and the momentum stalls. Team Bull pushed past the line but nobody follows up — the attack is losing steam.',
        detective:
          'Here is the clue that cracks the case: price is NOT moving higher. A real breakout attracts followers. This one only collected the stop orders.',
      },
    },
    {
      candle: { open: 101.7, high: 107.0, low: 100.9, close: 101.0 },
      phase: 'reversal',
      bull: 45,
      bear: 55,
      bullAction: 'idle',
      bearAction: 'strike',
      commentary: {
        anime:
          'Bear Shadow seizes the opening and strikes! The wound opens — price collapses back inside the barrier. The trap is sprung!',
        sports:
          'And Team Bear counters instantly! The ball turns over and Team Bull is caught upfield. Back inside their own half in seconds.',
        detective:
          'The fall back inside the range is the confession. Everyone who bought the breakout is trapped above the level — and trapped traders sell at a loss.',
      },
    },
    {
      candle: { open: 101.0, high: 101.2, low: 97.8, close: 98.2 },
      phase: 'reversal',
      bull: 30,
      bear: 72,
      bullAction: 'idle',
      bearAction: 'strike',
      commentary: {
        anime:
          'Now Bear Shadow goes all out, glowing with terrifying power! The counter-attack sweeps across the whole arena floor!',
        sports:
          'This counter-run is devastating — Team Bear sweeps down the field with no answer. The momentum has completely flipped.',
        detective:
          'Now the real move. Sellers step in with force — the stops above resistance were the fuel, and this breakdown is the getaway.',
      },
    },
    {
      candle: { open: 98.2, high: 98.6, low: 95.9, close: 96.3 },
      phase: 'reversal',
      bull: 22,
      bear: 80,
      bullAction: 'idle',
      bearAction: 'strike',
      commentary: {
        anime:
          'Bull Vanguard staggers, guards failing! The power that drove the breakout is gone — Bear Shadow dominates the field completely!',
        sports:
          'The away side is completely dominant now. What looked like a famous home win has turned into a heavy defeat in minutes.',
        detective:
          'Bear momentum is overwhelming and sustained — the exact opposite of the fake push just a few candles ago. The case is nearly closed.',
      },
    },
    {
      candle: { open: 96.3, high: 96.6, low: 94.5, close: 94.8 },
      phase: 'reversal',
      bull: 18,
      bear: 85,
      bullAction: 'idle',
      bearAction: 'strike',
      commentary: {
        anime:
          'The battle ends! The sweep is complete: a fake strike above the barrier, then a devastating counter. That... is the Liquidity Sweep technique!',
        sports:
          'Full time! The story of the match: a fake breakthrough that grabbed the crowd, then a ruthless counter-attack. That is the sweep pattern.',
        detective:
          'Case closed. Price ran above resistance, collected the resting liquidity, and reversed hard. The whole crime scene fits the Liquidity Sweep.',
      },
    },
  ],
  quiz: [
    {
      question: 'Price spiked above resistance, then fell back inside the range. What was that spike really doing?',
      options: [
        { text: 'Confirming a strong breakout to the upside', correct: false },
        { text: 'Grabbing liquidity by triggering stops above resistance', correct: true },
        { text: 'A random move with no meaning', correct: false },
      ],
    },
    {
      question: 'After the fakeout failed and price reversed, what gave the sellers their fuel?',
      options: [
        { text: 'News that just came out', correct: false },
        { text: 'Breakout buyers exiting at a loss plus earlier sellers re-entering', correct: true },
        { text: 'The market simply ran out of buyers forever', correct: false },
      ],
    },
  ],
};

export const LIQUIDITY_SWEEP: Scenario = {
  id: 'liquidity-sweep',
  name: 'Liquidity Sweep (Fakeout)',
  shortLabel: 'The Sweep',
  keyLevel: 105.4,
  keyLevelLabel: 'resistance',
  steps: liquiditySweep.steps,
  quiz: liquiditySweep.quiz,
};
