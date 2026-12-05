let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Synthesizes a quiet, private haptic-style chime (two soft sine partials + a subtle low tick)
 * meant to evoke an Apple Watch wrist notification audible only to the wearer.
 */
export function playDing(muted: boolean): void {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Two soft sine partials (~E6 and B6)
    const partials: Array<{ freq: number; peak: number; decay: number }> = [
      { freq: 1318.5, peak: 0.06, decay: 0.45 },
      { freq: 1975.5, peak: 0.032, decay: 0.38 },
    ];

    for (const p of partials) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(p.peak, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.008 + p.decay);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.01 + p.decay + 0.02);
    }

    // Subtle 140Hz haptic tick (~40ms)
    const tickOsc = ctx.createOscillator();
    const tickGain = ctx.createGain();
    tickOsc.type = 'sine';
    tickOsc.frequency.setValueAtTime(140, now + 0.015);

    tickGain.gain.setValueAtTime(0.0001, now + 0.015);
    tickGain.gain.linearRampToValueAtTime(0.05, now + 0.021);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    tickOsc.connect(tickGain);
    tickGain.connect(ctx.destination);

    tickOsc.start(now + 0.015);
    tickOsc.stop(now + 0.065);
  } catch {
    // Audio playback is optional polish; ignore if blocked by browser policy.
  }
}
