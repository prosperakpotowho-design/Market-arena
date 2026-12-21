import type { Scenario } from '@/types';

export const RANGE_TRAP: Scenario = {
  id: 'range-trap',
  name: 'Range Consolidation Trap',
  shortLabel: 'Range Trap',
  keyLevel: 103.0,
  keyLevelLabel: 'range top',
  steps: [
    {
      candle: { open: 100.0, high: 100.8, low: 99.4, close: 100.3 },
      phase: 'consolidation',
      bull: 40,
      bear: 39,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'Two equally matched warriors lock into a stalemate! Blade meets blade — but neither gives ground. This... will be a war of patience!',
        sports:
          'A tight, tactical opening from both teams. No risks, no mistakes — they cancel each other out completely.',
        detective:
          'A quiet scene, but look carefully: price swings back and forth between two invisible walls. Ranges are where most traps are set.',
      },
    },
    {
      candle: { open: 100.3, high: 101.2, low: 99.5, close: 100.9 },
      phase: 'consolidation',
      bull: 44,
      bear: 40,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'Bull Vanguard pushes up... but is thrown back at the same spot AGAIN! The invisible barrier above refuses to break!',
        sports:
          'Team Bull pushes into the final third but runs into the same organized wall. No way through — for now.',
        detective:
          'First fact for the file: price touches the same upper zone and turns back down. One touch is noise — the detective waits for a second.',
      },
    },
    {
      candle: { open: 100.9, high: 101.4, low: 99.6, close: 100.1 },
      phase: 'consolidation',
      bull: 38,
      bear: 44,
      bullAction: 'charge',
      bearAction: 'charge',
      commentary: {
        anime:
          'And Bear Shadow slams the advance right back down! The pattern repeats like a training drill — up, rejected; down, rejected!',
        sports:
          'Team Bear absorbs the pressure and counters straight back. Both teams keep returning to midfield — nobody can break the pattern.',
        detective:
          'Second touch on top, third on the bottom. The range is real and well defined. A lazy trader now starts betting on breakouts of it.',
      },
    },
    {
      candle: { open: 100.1, high: 102.6, low: 99.8, close: 102.3 },
      phase: 'consolidation',
      bull: 52,
      bear: 38,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'A surprise assault! Bull Vanguard charges and this time the barrier TREMBLES! The crowd leans forward — is this the break?!',
        sports:
          'Team Bull surges forward and for the first time rattles the wall! The crowd senses a goal — the defense scrambles!',
        detective:
          'A strong push right to the top of the range — but here is what the crowd misses: the CLOSE is fading back down. Strong push, weak finish. Suspicious.',
      },
    },
    {
      candle: { open: 102.3, high: 102.8, low: 100.4, close: 100.8 },
      phase: 'fakeout',
      bull: 34,
      bear: 60,
      bullAction: 'idle',
      bearAction: 'strike',
      commentary: {
        anime:
          'IT WAS A FEINT!! Bear Shadow was waiting — and counters with brutal force, slamming Bull Vanguard back to the center of the ring!',
        sports:
          'The counter-attack is ruthless! Team Bull committed everyone forward and got caught — Team Bear races back the other way!',
        detective:
          'The trap, part one: a push toward the top of the range convinces breakout buyers to jump in — and sellers use their orders as fuel to fade it.',
      },
    },
    {
      candle: { open: 100.8, high: 101.0, low: 98.7, close: 99.1 },
      phase: 'fakeout',
      bull: 30,
      bear: 66,
      bullAction: 'idle',
      bearAction: 'strike',
      commentary: {
        anime:
          'Bear Shadow presses the assault! Bull Vanguard is driven all the way back to the floor of the arena — the crowd gasps: a break below?!',
        sports:
          'Team Bear smells blood now, driving deep into Team Bull territory. The home defense is stretched to its absolute limit!',
        detective:
          'Now the mirror trap: the fall to the bottom of the range tempts breakdown sellers to short it. Both sides of the range are being fished.',
      },
    },
    {
      candle: { open: 99.1, high: 101.8, low: 98.5, close: 101.4 },
      phase: 'reversal',
      bull: 58,
      bear: 44,
      bullAction: 'strike',
      bearAction: 'idle',
      commentary: {
        anime:
          'A stunning reversal! Bull Vanguard plants his feet at the floor and SPRINGS upward! The feint below was the real trap!',
        sports:
          'What a turnaround! Team Bear over-committed at the bottom end and Team Bull counters right through the middle of the pitch!',
        detective:
          'The floor holds and price snaps back up — the breakdown sellers are now trapped below the range. Their exit pushes price up. Part two of the trap.',
      },
    },
    {
      candle: { open: 101.4, high: 102.9, low: 101.0, close: 102.5 },
      phase: 'reversal',
      bull: 64,
      bear: 40,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'Riding the momentum of the counter, Bull Vanguard storms toward the barrier once more! The arena shakes with anticipation!',
        sports:
          'Team Bull surges back upfield with the counter still rolling! The same old wall looms ahead — third time lucky?',
        detective:
          'Back at the top of the range. The detective notes: every trip to the edge of a range traps one more group of eager traders.',
      },
    },
    {
      candle: { open: 102.5, high: 103.6, low: 102.2, close: 102.9 },
      phase: 'fakeout',
      bull: 55,
      bear: 50,
      bullAction: 'lunge',
      bearAction: 'idle',
      commentary: {
        anime:
          'A pierce through the barrier — but it trembles and does not shatter! Bull Vanguard hangs in enemy territory, exposed!',
        sports:
          'Team Bull briefly poke through the line — but the flag stays down and the attack fizzles at the very edge!',
        detective:
          'A poke just above the range top that closes weak. Ranges rarely break on the third obvious attempt — that is exactly when the trap snaps shut.',
      },
    },
    {
      candle: { open: 102.9, high: 103.2, low: 100.2, close: 100.6 },
      phase: 'reversal',
      bull: 34,
      bear: 68,
      bullAction: 'idle',
      bearAction: 'strike',
      commentary: {
        anime:
          'And Bear Shadow UNLEASHES the true counter! The glowing strike sends everything crashing back to the heart of the ring! The trap completes!',
        sports:
          'Team Bear counters with everything! The ball crashes back to midfield — everyone who attacked at the edge is caught out of position!',
        detective:
          'The final proof: the false break above sucked in the last buyers, and their stop-outs fuel the drop straight back through the range.',
      },
    },
    {
      candle: { open: 100.6, high: 100.9, low: 99.0, close: 99.4 },
      phase: 'reversal',
      bull: 30,
      bear: 74,
      bullAction: 'idle',
      bearAction: 'strike',
      commentary: {
        anime:
          'The arena floor cracks under the force! Bear Shadow dominates the center — every retreat by Bull Vanguard is cut short!',
        sports:
          'Team Bear is firmly in control of the midfield now. Team Bull keeps giving the ball away — the wheels have come off.',
        detective:
          'The range is still in charge. Both edge-traps have sprung, and each failed breakout makes the next rejection even more violent.',
      },
    },
    {
      candle: { open: 99.4, high: 99.8, low: 98.9, close: 99.6 },
      phase: 'reversal',
      bull: 32,
      bear: 70,
      bullAction: 'idle',
      bearAction: 'strike',
      commentary: {
        anime:
          'The duel settles — the lesson is carved into the arena floor: most range breaks are feints. Wait for the TRUE close beyond the walls!',
        sports:
          'Full time in a tactical battle: two feints, two counters, and a draw that could have been a disaster for the over-eager. Patience wins.',
        detective:
          'Case closed: two failed escapes, two traps sprung. The discipline is simple — trade the edges of a range only with confirmation, or not at all.',
      },
    },
  ],
  quiz: [
    {
      question: 'Price pushes to the top of a range with a strong-looking candle but closes weak, then falls back. What most likely happened?',
      options: [
        { text: 'A real breakout that needs one more candle to confirm', correct: false },
        { text: 'A trap: breakout buyers were used as exit liquidity for sellers', correct: true },
        { text: 'The range was invalid and no longer matters', correct: false },
      ],
    },
    {
      question: 'What is the disciplined way to treat breakouts from a well-established range?',
      options: [
        { text: 'Buy the very first touch of the edge every time', correct: false },
        { text: 'Wait for a candle to CLOSE beyond the range and ideally a retest', correct: true },
        { text: 'Assume the third attempt at a level always succeeds', correct: false },
      ],
    },
  ],
};
