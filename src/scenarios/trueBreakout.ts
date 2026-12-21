import type { Scenario } from '@/types';

export const TRUE_BREAKOUT: Scenario = {
  id: 'true-breakout',
  name: 'True Breakout & Retest',
  shortLabel: 'Breakout',
  keyLevel: 104.0,
  keyLevelLabel: 'breakout level',
  steps: [
    {
      candle: { open: 100.0, high: 100.9, low: 99.3, close: 100.5 },
      phase: 'consolidation',
      bull: 40,
      bear: 37,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'Two warriors face off beneath the Great Wall! Bull Vanguard trains in silence — today, the wall itself is the target!',
        sports:
          'Team Bull sets up camp outside the opposition box early. Patient build-up play as they probe for an opening.',
        detective:
          'The scene: price builds below a known level. This time, the detective studies the quality of each push, not just the direction.',
      },
    },
    {
      candle: { open: 100.5, high: 101.4, low: 100.1, close: 101.1 },
      phase: 'consolidation',
      bull: 46,
      bear: 34,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'Bull Vanguard advances step by step, feet planted firmly! Each advance holds its ground — no retreat, no fear!',
        sports:
          'Steady pressure from Team Bull. Every push forward holds its gains — this is controlled, committed attacking play.',
        detective:
          'First clue: unlike a fakeout setup, each push upward CLOSES strong and holds. Buyers are not just visiting — they are staying.',
      },
    },
    {
      candle: { open: 101.1, high: 102.2, low: 100.7, close: 101.8 },
      phase: 'consolidation',
      bull: 52,
      bear: 32,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'The aura intensifies! Bull Vanguard climbs higher and HIGHER — the Great Wall is within striking distance!',
        sports:
          'Team Bull is camped right on the edge of the final third now. The defense is backpedaling — a breakthrough feels close.',
        detective:
          'Higher lows, one after another. Someone is quietly absorbing all the selling. The Bull Gang is loading its move with patience.',
      },
    },
    {
      candle: { open: 101.8, high: 103.6, low: 101.4, close: 103.2 },
      phase: 'consolidation',
      bull: 60,
      bear: 28,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'A mighty surge! Bull Vanguard hammers the Wall with everything — the barrier CRACKS under the pressure... barely holding!',
        sports:
          'A huge attacking surge from Team Bull — they rattle the crossbar! The wall bends but somehow holds. Corner kick coming.',
        detective:
          'A powerful push right into the level. It does not break cleanly — but notice it closes near its high. That is strength, not a trap.',
      },
    },
    {
      candle: { open: 103.2, high: 105.8, low: 102.9, close: 105.2 },
      phase: 'fakeout',
      bull: 74,
      bear: 25,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'THE WALL SHATTERS!!! Bull Vanguard explodes through the barrier in a single decisive strike! A real breakthrough — power that does not fade!',
        sports:
          'GOOOAL! Team Bull breaks the line at last — and this one counts! The attack keeps rolling forward, wave after wave!',
        detective:
          'The break above the level — and here is the difference: the candle CLOSES beyond it, with strength. Real breakouts commit; fakes peek and run.',
      },
    },
    {
      candle: { open: 105.2, high: 106.6, low: 104.8, close: 106.1 },
      phase: 'fakeout',
      bull: 78,
      bear: 24,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'No hesitation! Bull Vanguard plants the flag BEYOND the Wall and holds the ground! The crowd rises to its feet!',
        sports:
          'Team Bull doubles the lead pressure — no letting up! They hold possession deep in the new territory they have won.',
        detective:
          'Second confirmation: price holds ABOVE the broken level. A fake would fall straight back. This move has followers — the crowd has joined.',
      },
    },
    {
      candle: { open: 106.1, high: 106.4, low: 103.9, close: 104.3 },
      phase: 'fakeout',
      bull: 60,
      bear: 42,
      bullAction: 'idle',
      bearAction: 'idle',
      commentary: {
        anime:
          'A brief retreat to regroup! Bull Vanguard pulls back toward the fallen Wall... The veterans know: a true warrior tests the ground twice.',
        sports:
          'Team Bull drops back to reset their shape. Everyone holds their breath — is this a retreat or just a regroup?',
        detective:
          'Now the critical moment of the case: price drifts back toward the broken level. The detective watches closely — is this an exit... or a return?',
      },
    },
    {
      candle: { open: 104.3, high: 105.6, low: 103.8, close: 105.4 },
      phase: 'reversal',
      bull: 72,
      bear: 30,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'THE RETEST! Bull Vanguard lands on the old Wall — now a floor! — and springs upward instantly! The ground itself fights for him!',
        sports:
          'The perfect counter — Team Bull returns to the old defensive line and it holds like a trampoline! Away they go again!',
        detective:
          'The retest! Price touches the old ceiling, now acting as a floor, and bounces. That single bounce is the signature of a TRUE breakout.',
      },
    },
    {
      candle: { open: 105.4, high: 107.4, low: 105.0, close: 107.0 },
      phase: 'reversal',
      bull: 82,
      bear: 26,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'The counter-charge becomes a victory march! Bull Vanguard surges to new heights — the broken Wall now shields his back!',
        sports:
          'Team Bull is unstoppable now, surging to new highs! The old wall that once stopped them now protects their lead.',
        detective:
          'New highs on strong candles. The case for a true breakout is now airtight: break, hold, retest, continue. All four pieces confirmed.',
      },
    },
    {
      candle: { open: 107.0, high: 108.9, low: 106.7, close: 108.5 },
      phase: 'reversal',
      bull: 86,
      bear: 22,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'Unstoppable! Each step forward is defended, each gain is kept! This is what a true offensive domination looks like!',
        sports:
          'One-way traffic now! Every push forward sticks — the defense has no answer. This is total domination by the home side.',
        detective:
          'Notice how every pullback is shallow and every close is strong. Buyers defend every inch. The evidence keeps stacking.',
      },
    },
    {
      candle: { open: 108.5, high: 110.4, low: 108.2, close: 110.0 },
      phase: 'reversal',
      bull: 90,
      bear: 20,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'Bull Vanguard reaches the peak of the arena, robes flowing in triumph! The Wall that caged him for so long is now a monument behind him!',
        sports:
          'Team Bull adds another! The scorer keeps piling on — the celebration has begun in the stands, but the players want more!',
        detective:
          'The trend continues with discipline. A true breakout rewards patience — and punishes those who sold the first push too early.',
      },
    },
    {
      candle: { open: 110.0, high: 111.2, low: 109.4, close: 110.8 },
      phase: 'reversal',
      bull: 92,
      bear: 18,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'VICTORY! The duel ends in triumph: breakout, hold, retest, and continuation. Remember this sequence — it is the mark of a TRUE breakout!',
        sports:
          'Full time! A complete performance: break the line, keep the ball, answer every counter. Textbook stuff from Team Bull.',
        detective:
          'Case closed. The break was real because it closed beyond the level, held, retested once, and continued. Four pieces of proof, one verdict.',
      },
    },
  ],
  quiz: [
    {
      question: 'What is the single strongest clue that a breakout above resistance is REAL and not a fakeout?',
      options: [
        { text: 'The candle closes beyond the level and holds, then price retests it as support', correct: true },
        { text: 'The wick spikes above resistance as fast as possible', correct: false },
        { text: 'A big red candle right after the spike', correct: false },
      ],
    },
    {
      question: 'After price breaks a level and comes back to touch it, what does that old level often become?',
      options: [
        { text: 'A ceiling again, forcing price straight down', correct: false },
        { text: 'Support (a floor) that price bounces from', correct: true },
        { text: 'Nothing — old levels are instantly forgotten', correct: false },
      ],
    },
  ],
};
