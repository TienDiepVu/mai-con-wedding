/**
 * Bộ phát giai điệu hộp nhạc êm dịu bằng Web Audio API làm fallback
 * khi người dùng chưa cấu hình file MP3 nhạc nền trong weddingConfig.musicUrl.
 */
class AmbientWeddingMusicBox {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private playing = false;
  private step = 0;

  // Chuỗi nốt vòng hợp âm Canon in D dịu nhẹ (tần số Hz)
  private readonly notes = [
    587.33, 440.0, 493.88, 369.99, 392.0, 293.66, 392.0, 440.0,
    659.25, 554.37, 587.33, 493.88, 392.0, 369.99, 392.0, 440.0,
  ];

  public start() {
    if (this.playing) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.playing = true;
    this.playNextNote();
    this.timer = window.setInterval(() => {
      this.playNextNote();
    }, 680);
  }

  public stop() {
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
  }

  private playNextNote() {
    if (!this.playing || !this.ctx) return;
    const freq = this.notes[this.step % this.notes.length];
    this.step += 1;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.35);
  }
}

export const ambientMusicBox = new AmbientWeddingMusicBox();
