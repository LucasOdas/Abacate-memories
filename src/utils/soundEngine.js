// Web Audio API Synthesizer for Abacate sound effects (no external files required)

class AbacateSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  getContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(value) {
    this.muted = value;
  }

  // Synthesized Palio Fire ignition: starter cranking -> engine catch -> warm idle purr
  playIgnition() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Starter motor crank pulses ("tche-tche-tche")
    for (let i = 0; i < 4; i++) {
      const start = now + i * 0.17;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(68, start);
      osc.frequency.exponentialRampToValueAtTime(112, start + 0.09);
      osc.frequency.exponentialRampToValueAtTime(58, start + 0.15);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.22, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.01, start + 0.15);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + 0.16);
    }

    // 2. Engine catch & rev ("VRUMMM!")
    const catchStart = now + 0.7;
    const revOsc1 = ctx.createOscillator();
    const revOsc2 = ctx.createOscillator();
    const revFilter = ctx.createBiquadFilter();
    const revGain = ctx.createGain();

    revOsc1.type = 'sawtooth';
    revOsc2.type = 'triangle';

    // Pitch sweeps up when engine fires, then settles into smooth idle
    revOsc1.frequency.setValueAtTime(55, catchStart);
    revOsc1.frequency.exponentialRampToValueAtTime(145, catchStart + 0.35);
    revOsc1.frequency.exponentialRampToValueAtTime(64, catchStart + 1.35);

    revOsc2.frequency.setValueAtTime(110, catchStart);
    revOsc2.frequency.exponentialRampToValueAtTime(290, catchStart + 0.35);
    revOsc2.frequency.exponentialRampToValueAtTime(128, catchStart + 1.35);

    revFilter.type = 'lowpass';
    revFilter.frequency.setValueAtTime(320, catchStart);
    revFilter.frequency.exponentialRampToValueAtTime(980, catchStart + 0.35);
    revFilter.frequency.exponentialRampToValueAtTime(300, catchStart + 1.35);

    revGain.gain.setValueAtTime(0.001, catchStart);
    revGain.gain.linearRampToValueAtTime(0.26, catchStart + 0.18);
    revGain.gain.exponentialRampToValueAtTime(0.001, catchStart + 1.5);

    revOsc1.connect(revFilter);
    revOsc2.connect(revFilter);
    revFilter.connect(revGain);
    revGain.connect(ctx.destination);

    revOsc1.start(catchStart);
    revOsc2.start(catchStart);
    revOsc1.stop(catchStart + 1.55);
    revOsc2.stop(catchStart + 1.55);

    // 3. Cheerful short "bi-bi!" Fiat horn salute at the end
    this.playHornAt(now + 1.45, 0.11);
    this.playHornAt(now + 1.62, 0.16);
  }

  playHornAt(startTime, duration = 0.15) {
    const ctx = this.getContext();
    if (!ctx) return;

    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    // Classic dual-tone Brazilian compact horn interval
    oscA.type = 'sawtooth';
    oscB.type = 'sawtooth';
    oscA.frequency.setValueAtTime(415, startTime);
    oscB.frequency.setValueAtTime(523, startTime);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(920, startTime);
    filter.Q.setValueAtTime(1.4, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(0.14, startTime + 0.015);
    gain.gain.setValueAtTime(0.14, startTime + duration - 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    oscA.start(startTime);
    oscB.start(startTime);
    oscA.stop(startTime + duration + 0.02);
    oscB.stop(startTime + duration + 0.02);
  }

  playHorn() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playHornAt(now, 0.12);
    this.playHornAt(now + 0.17, 0.22);
  }

  playFlip() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.08);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playCheck() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.11);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  playCelebration() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.42);
    });
    this.playHornAt(now + 0.42, 0.12);
    this.playHornAt(now + 0.58, 0.25);
  }
}

export const soundEngine = new AbacateSoundEngine();
