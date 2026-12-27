export interface RunwayTrack {
  id: string;
  title: string;
  artist: string;
  mood: string;
  bpm: number;
  notes: number[]; // Frequencies in Hz for luxury ambient synth progression
  bass: number[];
  durationLabel: string;
}

export const RUNWAY_TRACKS: RunwayTrack[] = [
  {
    id: 'golden-runway',
    title: 'Golden Runway Beat',
    artist: "Couture D'Or Ensemble",
    mood: 'Luxury Walk',
    bpm: 118,
    notes: [220, 261.63, 329.63, 392, 329.63, 293.66, 261.63, 329.63],
    bass: [110, 110, 87.31, 87.31, 98, 98, 110, 110],
    durationLabel: 'Loop · 118 BPM',
  },
  {
    id: 'parisian-strings',
    title: 'Parisian Couture Strings',
    artist: 'Maison Chamber',
    mood: 'Elegant',
    bpm: 84,
    notes: [261.63, 329.63, 392, 493.88, 440, 392, 329.63, 293.66],
    bass: [130.81, 130.81, 98, 98, 110, 110, 87.31, 87.31],
    durationLabel: 'Loop · 84 BPM',
  },
  {
    id: 'velvet-lounge',
    title: 'Velvet Lounge Chill',
    artist: 'Studio Noir',
    mood: 'Backstage',
    bpm: 96,
    notes: [196, 246.94, 293.66, 369.99, 329.63, 293.66, 246.94, 220],
    bass: [98, 98, 82.41, 82.41, 73.42, 73.42, 82.41, 82.41],
    durationLabel: 'Loop · 96 BPM',
  },
  {
    id: 'finale-fanfare',
    title: 'Grand Finale Fanfare',
    artist: 'Imperial Brass & Synth',
    mood: 'Crowns & Awards',
    bpm: 126,
    notes: [293.66, 369.99, 440, 587.33, 523.25, 440, 392, 440],
    bass: [146.83, 146.83, 110, 110, 130.81, 130.81, 146.83, 146.83],
    durationLabel: 'Loop · 126 BPM',
  },
  {
    id: 'deep-house',
    title: 'Midnight Atelier Pulse',
    artist: 'DJ Vikram Mix',
    mood: 'After Party',
    bpm: 124,
    notes: [174.61, 220, 261.63, 349.23, 329.63, 261.63, 220, 293.66],
    bass: [87.31, 87.31, 65.41, 65.41, 73.42, 73.42, 82.41, 82.41],
    durationLabel: 'Loop · 124 BPM',
  },
];

class RunwayAudioEngine {
  private ctx: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private currentVolume = 0.45;
  private customAudio: HTMLAudioElement | null = null;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = this.currentVolume;
      this.gainNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setVolume(vol: number) {
    this.currentVolume = Math.max(0, Math.min(1, vol));
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setTargetAtTime(this.currentVolume, this.ctx.currentTime, 0.04);
    }
    if (this.customAudio) {
      this.customAudio.volume = this.currentVolume;
    }
  }

  playTrack(track: RunwayTrack) {
    this.stop();
    this.ensureContext();
    if (!this.ctx || !this.gainNode) return;

    const beatMs = (60 / track.bpm) * 500;
    this.step = 0;

    const playStep = () => {
      if (!this.ctx || !this.gainNode) return;
      const now = this.ctx.currentTime;
      const noteFreq = track.notes[this.step % track.notes.length];
      const bassFreq = track.bass[this.step % track.bass.length];

      // Lush warm chord pad / chime
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      osc.type = track.id === 'parisian-strings' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(noteFreq, now);
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.16, now + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + beatMs / 1000 * 1.6);
      osc.connect(noteGain);
      noteGain.connect(this.gainNode);
      osc.start(now);
      osc.stop(now + beatMs / 1000 * 1.7);

      // Soft harmonic shimmer
      if (this.step % 2 === 0) {
        const sub = this.ctx.createOscillator();
        const subGain = this.ctx.createGain();
        sub.type = 'triangle';
        sub.frequency.setValueAtTime(bassFreq, now);
        subGain.gain.setValueAtTime(0.001, now);
        subGain.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        sub.connect(subGain);
        subGain.connect(this.gainNode);
        sub.start(now);
        sub.stop(now + 0.36);
      }

      // Subtle runway kick pulse on downbeats
      if (this.step % 2 === 0 && (track.id === 'golden-runway' || track.id === 'finale-fanfare' || track.id === 'deep-house')) {
        const kick = this.ctx.createOscillator();
        const kickGain = this.ctx.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(125, now);
        kick.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        kickGain.gain.setValueAtTime(0.28, now);
        kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        kick.connect(kickGain);
        kickGain.connect(this.gainNode);
        kick.start(now);
        kick.stop(now + 0.18);
      }

      this.step += 1;
    };

    playStep();
    this.timerId = window.setInterval(playStep, beatMs);
  }

  playCustomUrl(url: string) {
    this.stop();
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = this.currentVolume;
    audio.play().catch(() => {});
    this.customAudio = audio;
  }

  stop() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio.src = '';
      this.customAudio = null;
    }
  }
}

export const runwayAudio = new RunwayAudioEngine();
