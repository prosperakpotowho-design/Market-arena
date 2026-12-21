/** Tiny synthesized SFX engine using the Web Audio API — no audio files needed. */

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

interface ToneOpts {
  freq: number;
  endFreq?: number;
  dur: number;
  type?: OscillatorType;
  gain?: number;
  delay?: number;
}

function tone({ freq, endFreq, dur, type = 'sine', gain = 0.12, delay = 0 }: ToneOpts) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (endFreq !== undefined) osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 1), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise(dur: number, gain = 0.14, hp = 400, delay = 0) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = hp;
  const g = ac.createGain();
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(g).connect(ac.destination);
  src.start(t0);
}

export type SfxName = 'step' | 'lunge' | 'strike' | 'mode' | 'scenario' | 'unlock' | 'correct' | 'wrong' | 'check';

export function playSfx(name: SfxName, muted: boolean) {
  if (muted) return;
  switch (name) {
    case 'step': // soft tick as a candle appears
      tone({ freq: 520, endFreq: 640, dur: 0.09, type: 'triangle', gain: 0.05 });
      break;
    case 'lunge': // rising heroic charge
      tone({ freq: 300, endFreq: 760, dur: 0.32, type: 'sawtooth', gain: 0.09 });
      tone({ freq: 450, endFreq: 1140, dur: 0.32, type: 'square', gain: 0.045, delay: 0.06 });
      noise(0.18, 0.05, 1600, 0.02);
      break;
    case 'strike': // heavy descending hit + whoosh
      noise(0.22, 0.12, 900);
      tone({ freq: 220, endFreq: 70, dur: 0.4, type: 'sawtooth', gain: 0.14 });
      tone({ freq: 110, endFreq: 40, dur: 0.5, type: 'sine', gain: 0.16, delay: 0.04 });
      break;
    case 'mode': // quick UI zap
      tone({ freq: 660, endFreq: 990, dur: 0.12, type: 'square', gain: 0.06 });
      tone({ freq: 990, dur: 0.1, type: 'square', gain: 0.05, delay: 0.1 });
      break;
    case 'scenario': // page flip / level select
      tone({ freq: 440, endFreq: 330, dur: 0.14, type: 'triangle', gain: 0.07 });
      tone({ freq: 550, endFreq: 440, dur: 0.14, type: 'triangle', gain: 0.07, delay: 0.1 });
      break;
    case 'unlock': // fanfare when quiz unlocks
      [523, 659, 784, 1047].forEach((f, i) =>
        tone({ freq: f, dur: 0.18, type: 'triangle', gain: 0.09, delay: i * 0.11 }),
      );
      break;
    case 'correct':
      [659, 880].forEach((f, i) => tone({ freq: f, dur: 0.16, type: 'sine', gain: 0.1, delay: i * 0.1 }));
      break;
    case 'wrong':
      tone({ freq: 180, endFreq: 110, dur: 0.3, type: 'square', gain: 0.08 });
      break;
    case 'check':
      tone({ freq: 780, dur: 0.07, type: 'triangle', gain: 0.05 });
      break;
  }
}
