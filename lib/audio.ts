'use client';

// Procedural festive New Year chime synthesizer using Web Audio API
// Zero external audio file dependencies — works reliably offline and in all browsers.

const MELODY_NOTES: { freq: number; duration: number }[] = [
  // Warm Auld Lang Syne inspired festive bell progression (C major / pentatonic)
  { freq: 392.0, duration: 0.48 }, // G4
  { freq: 523.25, duration: 0.72 }, // C5
  { freq: 523.25, duration: 0.36 }, // C5
  { freq: 523.25, duration: 0.48 }, // C5
  { freq: 659.25, duration: 0.72 }, // E5
  { freq: 587.33, duration: 0.36 }, // D5
  { freq: 523.25, duration: 0.48 }, // C5
  { freq: 587.33, duration: 0.48 }, // D5
  { freq: 659.25, duration: 0.72 }, // E5
  { freq: 523.25, duration: 0.48 }, // C5
  { freq: 523.25, duration: 0.48 }, // C5
  { freq: 659.25, duration: 0.48 }, // E5
  { freq: 783.99, duration: 0.72 }, // G5
  { freq: 880.0, duration: 1.08 }, // A5
  { freq: 0, duration: 0.36 }, // rest
  { freq: 880.0, duration: 0.48 }, // A5
  { freq: 783.99, duration: 0.72 }, // G5
  { freq: 659.25, duration: 0.36 }, // E5
  { freq: 659.25, duration: 0.48 }, // E5
  { freq: 523.25, duration: 0.72 }, // C5
  { freq: 587.33, duration: 0.36 }, // D5
  { freq: 523.25, duration: 0.48 }, // C5
  { freq: 587.33, duration: 0.48 }, // D5
  { freq: 659.25, duration: 0.72 }, // E5
  { freq: 523.25, duration: 0.48 }, // C5
  { freq: 440.0, duration: 0.48 }, // A4
  { freq: 440.0, duration: 0.48 }, // A4
  { freq: 392.0, duration: 0.72 }, // G4
  { freq: 523.25, duration: 1.2 }, // C5
  { freq: 0, duration: 0.6 }, // rest
];

class CelebrationAudioEngine {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private noteIndex = 0;
  private playing = false;

  public start(): boolean {
    if (typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.playing = true;
    this.scheduleNext();
    return true;
  }

  public stop(): void {
    this.playing = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private playBellNote(freq: number, duration: number) {
    if (!this.ctx || freq <= 0) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const harmonicGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration * 1.15);

    harmonicGain.gain.setValueAtTime(0.001, now);
    harmonicGain.gain.exponentialRampToValueAtTime(0.02, now + 0.02);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0005, now + duration * 0.7);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    gain.connect(this.ctx.destination);
    harmonicGain.connect(this.ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration * 1.2);
    harmonic.stop(now + duration * 0.8);
  }

  private scheduleNext() {
    if (!this.playing) return;
    const step = MELODY_NOTES[this.noteIndex % MELODY_NOTES.length];
    this.noteIndex = (this.noteIndex + 1) % MELODY_NOTES.length;

    if (step.freq > 0) {
      this.playBellNote(step.freq, step.duration);
    }

    this.timer = window.setTimeout(() => {
      this.scheduleNext();
    }, step.duration * 1000);
  }
}

export const celebrationAudio = new CelebrationAudioEngine();
