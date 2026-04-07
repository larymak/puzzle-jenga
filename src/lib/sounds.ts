// ─── Web Audio sound engine ──────────────────────────────────────────────────
// All sounds are synthesized — no audio files needed.

export type SoundName =
  | 'click'
  | 'blockSelect'
  | 'correct'
  | 'wrong'
  | 'blockRemove'
  | 'hint'
  | 'win'
  | 'lose'
  | 'difficultyUp'
  | 'difficultyDown';

// ─── Primitive builders ───────────────────────────────────────────────────────

function note(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  gain = 0.25,
  type: OscillatorType = 'sine'
) {
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();
  osc.connect(gainNode);
  gainNode.connect(ctx.destination);
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  gainNode.gain.setValueAtTime(0, startTime);
  gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.05);
}

function ramp(
  ctx: AudioContext,
  startFreq: number,
  endFreq: number,
  startTime: number,
  duration: number,
  gain = 0.2,
  type: OscillatorType = 'sine'
) {
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();
  osc.connect(gainNode);
  gainNode.connect(ctx.destination);
  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, startTime);
  osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
  gainNode.gain.setValueAtTime(gain, startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.05);
}

// ─── Sound definitions ────────────────────────────────────────────────────────

const SOUND_FNS: Record<SoundName, (ctx: AudioContext) => void> = {
  click: (ctx) => {
    note(ctx, 780, ctx.currentTime, 0.07, 0.1);
  },

  blockSelect: (ctx) => {
    ramp(ctx, 420, 520, ctx.currentTime, 0.14, 0.18);
  },

  correct: (ctx) => {
    const t = ctx.currentTime;
    note(ctx, 523.25, t,       0.28, 0.22); // C5
    note(ctx, 659.25, t + 0.1, 0.28, 0.22); // E5
    note(ctx, 783.99, t + 0.2, 0.4,  0.28); // G5
  },

  wrong: (ctx) => {
    const t = ctx.currentTime;
    ramp(ctx, 280, 110, t, 0.5, 0.22, 'sawtooth');
  },

  blockRemove: (ctx) => {
    ramp(ctx, 620, 180, ctx.currentTime, 0.22, 0.18);
  },

  hint: (ctx) => {
    const t = ctx.currentTime;
    note(ctx, 760,  t,        0.14, 0.14);
    note(ctx, 1020, t + 0.12, 0.12, 0.12);
  },

  win: (ctx) => {
    const t = ctx.currentTime;
    note(ctx, 523.25, t,       0.4, 0.25); // C5
    note(ctx, 659.25, t + 0.1, 0.4, 0.25); // E5
    note(ctx, 783.99, t + 0.2, 0.4, 0.25); // G5
    note(ctx, 1046.5, t + 0.3, 0.8, 0.3);  // C6 — sustained
  },

  lose: (ctx) => {
    const t = ctx.currentTime;
    note(ctx, 440,    t,       0.35, 0.2, 'triangle'); // A4
    note(ctx, 349.23, t + 0.2, 0.35, 0.2, 'triangle'); // F4
    note(ctx, 293.66, t + 0.4, 0.55, 0.25, 'triangle'); // D4
  },

  difficultyUp: (ctx) => {
    const t = ctx.currentTime;
    note(ctx, 523.25, t,        0.1, 0.2); // C5
    note(ctx, 659.25, t + 0.09, 0.1, 0.2); // E5
    note(ctx, 783.99, t + 0.18, 0.18, 0.28); // G5
  },

  difficultyDown: (ctx) => {
    const t = ctx.currentTime;
    note(ctx, 392,    t,        0.1, 0.15); // G4
    note(ctx, 329.63, t + 0.09, 0.1, 0.15); // E4
    note(ctx, 261.63, t + 0.18, 0.18, 0.18); // C4
  },
};

// ─── Singleton engine ─────────────────────────────────────────────────────────

let _ctx: AudioContext | null = null;
let _muted = false;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!_ctx) {
      _ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (_ctx.state === 'suspended') void _ctx.resume();
    return _ctx;
  } catch {
    return null;
  }
}

export function playSound(name: SoundName): void {
  if (_muted) return;
  try {
    const ctx = getCtx();
    if (ctx) SOUND_FNS[name](ctx);
  } catch {
    // Audio API unavailable
  }
}

export function setSoundMuted(muted: boolean): void {
  _muted = muted;
}

export function isSoundMuted(): boolean {
  return _muted;
}
