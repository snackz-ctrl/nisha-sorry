/**
 * Zero-dependency Web Audio romantic soundscape and interaction audio synthesizer.
 * Generates delicate acoustic piano-like harmonic tones and ethereal bells.
 */

class RomanticAudioSynthesizer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private isMuted = false;
  private volume = 0.45;
  private masterGain: GainNode | null = null;
  private sequenceTimer: number | null = null;
  private noteIndex = 0;

  // Romantic contemplative chord progression (Eb maj9, Cm9, Ab maj9, Bb sus4)
  private readonly melodyFrequencies = [
    // Eb maj9 arpeggios
    311.13, 392.00, 466.16, 587.33, 622.25, 466.16, 392.00,
    // Cm9
    261.63, 311.13, 392.00, 466.16, 523.25, 392.00, 311.13,
    // Ab maj9
    207.65, 261.63, 311.13, 415.30, 466.16, 415.30, 311.13,
    // Bb sus4 - Bb maj
    233.08, 293.66, 349.23, 466.16, 587.33, 466.16, 349.23,
    // Sweet high sparkle motifs
    622.25, 698.46, 783.99, 932.33, 783.99, 698.46, 622.25, 523.25
  ];

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public start() {
    if (this.isPlaying) return;
    this.initContext();
    this.isPlaying = true;

    const playNextNote = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;

      const freq = this.melodyFrequencies[this.noteIndex % this.melodyFrequencies.length];
      this.noteIndex++;

      this.triggerTone(freq, 2.8, 0.22);

      // Play soft bass root every 4 notes
      if (this.noteIndex % 4 === 1) {
        const bassFreq = freq / 4;
        this.triggerTone(bassFreq, 4.0, 0.18, 'sine');
      }

      // Variable rhythmic spacing for natural human rubato feel
      const delays = [650, 750, 850, 950, 1100, 700];
      const nextDelay = delays[Math.floor(Math.random() * delays.length)];
      this.sequenceTimer = window.setTimeout(playNextNote, nextDelay);
    };

    playNextNote();
  }

  public stop() {
    this.isPlaying = false;
    if (this.sequenceTimer) {
      clearTimeout(this.sequenceTimer);
      this.sequenceTimer = null;
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
    }
    return this.isMuted;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public playHeartChime() {
    this.initContext();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    // Sweet sparkling triple chime
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.triggerTone(freq, 1.8, 0.3, 'sine');
      }, idx * 100);
    });
  }

  public playWaxSealSound() {
    this.initContext();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    // Warm, soft acoustic seal resonance
    this.triggerTone(220, 1.2, 0.35, 'triangle');
    window.setTimeout(() => {
      this.triggerTone(440, 1.0, 0.25, 'sine');
    }, 80);
  }

  public playPetalPop() {
    this.initContext();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    this.triggerTone(880 + Math.random() * 200, 0.6, 0.15, 'sine');
  }

  private triggerTone(freq: number, duration: number, peakGain: number, type: OscillatorType = 'triangle') {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    // Warm low-pass filter to sound velvety and intimate like felted piano hammers
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, this.ctx.currentTime);

    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.08); // soft gentle attack
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration); // long romantic decay

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.1);
  }
}

export const romanticAudio = new RomanticAudioSynthesizer();
