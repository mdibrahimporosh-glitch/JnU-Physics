class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine'
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore Web Audio errors in headless environments
    }
  }

  public playCorrect(): void {
    this.playTone(523.25, 0, 0.16, 0.09, 'sine');
    this.playTone(659.25, 0.08, 0.18, 0.09, 'sine');
    this.playTone(783.99, 0.16, 0.28, 0.1, 'triangle');
  }

  public playWrong(): void {
    this.playTone(260, 0, 0.18, 0.08, 'triangle');
    this.playTone(215, 0.12, 0.24, 0.08, 'triangle');
  }

  public playOvertimeAlert(): void {
    this.playTone(440, 0, 0.14, 0.06, 'sine');
    this.playTone(392, 0.14, 0.2, 0.06, 'sine');
  }

  public playClick(): void {
    this.playTone(600, 0, 0.05, 0.04, 'sine');
  }
}

export const soundEngine = new SoundEngine();
