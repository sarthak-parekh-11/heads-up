// Synthesized Web Audio API sound effects + upbeat Bollywood-inspired party loop
// Zero external audio asset failures, works 100% offline on iOS & Android!

class PartyAudioEngine {
  private ctx: AudioContext | null = null;
  private soundEnabled = true;
  private musicEnabled = false;
  private bgmTimer: number | null = null;
  private bgmStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    this.ensureContext();
  }

  public setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.startBgm();
    } else {
      this.stopBgm();
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    volume = 0.16,
    delay = 0,
    slideTo?: number
  ) {
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playTap() {
    this.playTone(540, 0.06, 'sine', 0.08, 0, 720);
  }

  public playCountdownTick(finalBeep = false) {
    if (finalBeep) {
      this.playTone(880, 0.28, 'triangle', 0.22, 0, 1046.5);
    } else {
      this.playTone(523.25, 0.1, 'sine', 0.16);
    }
  }

  public playGameStart() {
    // Festive ascending Bollywood-style chime
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, 'triangle', 0.16, idx * 0.08);
    });
  }

  public playCorrect() {
    // Bright cheerful double chime + sparkle
    this.playTone(587.33, 0.12, 'triangle', 0.18, 0);
    this.playTone(880, 0.14, 'triangle', 0.2, 0.07);
    this.playTone(1174.66, 0.24, 'sine', 0.18, 0.13);
  }

  public playSkip() {
    // Playful descending whoosh-boop
    this.playTone(420, 0.15, 'sawtooth', 0.06, 0, 210);
    this.playTone(300, 0.12, 'triangle', 0.09, 0.05, 190);
  }

  public playWarningTick() {
    // Urgent last-10-seconds tick
    this.playTone(987.77, 0.07, 'square', 0.07, 0, 880);
  }

  public playGameOver() {
    // Dramatic finish horn + resolution
    this.playTone(523.25, 0.16, 'triangle', 0.16, 0);
    this.playTone(493.88, 0.16, 'triangle', 0.16, 0.14);
    this.playTone(440, 0.18, 'triangle', 0.16, 0.28);
    this.playTone(392, 0.42, 'sawtooth', 0.08, 0.42, 330);
  }

  public playWinnerFanfare() {
    // Joyful celebratory fanfare
    const melody = [
      { f: 523.25, t: 0, d: 0.12 },
      { f: 659.25, t: 0.11, d: 0.12 },
      { f: 783.99, t: 0.22, d: 0.12 },
      { f: 1046.5, t: 0.34, d: 0.28 },
      { f: 880, t: 0.62, d: 0.14 },
      { f: 1046.5, t: 0.76, d: 0.45 },
    ];
    melody.forEach((m) => this.playTone(m.f, m.d, 'triangle', 0.18, m.t));
  }

  public startBgm() {
    if (!this.musicEnabled || this.bgmTimer !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Playful dhol-inspired + sitar-scale upbeat groove (Bhairav/Mixolydian party vibe)
    const scale = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 554.37, 587.33];
    const pattern = [0, -1, 2, 4, 3, -1, 2, 1, 0, -1, 4, 5, 4, 2, 3, -1];
    this.bgmStep = 0;

    this.bgmTimer = window.setInterval(() => {
      if (!this.musicEnabled) {
        this.stopBgm();
        return;
      }
      const c = this.ctx;
      if (!c || c.state !== 'running') return;
      const now = c.currentTime;
      const step = this.bgmStep % 16;

      // Soft dholak bass pulse on 0, 4, 8, 10, 12
      if (step === 0 || step === 4 || step === 8 || step === 10 || step === 12) {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(step % 8 === 0 ? 115 : 138, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.11);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(now);
        osc.stop(now + 0.14);
      }

      // Soft plucked melody
      const noteIdx = pattern[step];
      if (noteIdx >= 0) {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(scale[noteIdx], now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.032, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      }

      this.bgmStep++;
    }, 210);
  }

  public stopBgm() {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

export const audioEngine = new PartyAudioEngine();
