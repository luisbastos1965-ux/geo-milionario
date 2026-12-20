let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = "sine",
  gainPeak = 0.08,
  delay = 0
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.03);
}

export const sfx = {
  select: () => playTone(440, 0.14, "triangle", 0.06),
  lock: () => {
    playTone(220, 0.25, "sine", 0.07);
    playTone(330, 0.3, "triangle", 0.05, 0.05);
  },
  correct: () => {
    playTone(523.25, 0.22, "triangle", 0.09, 0);
    playTone(659.25, 0.22, "triangle", 0.09, 0.09);
    playTone(783.99, 0.35, "triangle", 0.1, 0.18);
    playTone(1046.5, 0.55, "sine", 0.08, 0.28);
  },
  wrong: () => {
    playTone(196, 0.35, "sawtooth", 0.07, 0);
    playTone(146.83, 0.55, "sawtooth", 0.08, 0.18);
  },
  lifeline: () => {
    playTone(600, 0.12, "sine", 0.06, 0);
    playTone(900, 0.2, "sine", 0.06, 0.07);
  },
};
