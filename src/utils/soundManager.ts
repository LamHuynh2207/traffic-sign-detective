export interface SoundSettings {
  musicEnabled: boolean;
  effectsEnabled: boolean;
  musicVolume: number; // 0 - 100
  effectsVolume: number; // 0 - 100
}

export const SOUND_SETTINGS_STORAGE_KEY = 'tsd_sound_settings_v1';

export const DEFAULT_SOUND_SETTINGS: SoundSettings = {
  musicEnabled: true,
  effectsEnabled: true,
  musicVolume: 20,
  effectsVolume: 50,
};

const MELODY_NOTES: Array<{ freq: number; beats: number }> = [
  { freq: 523.25, beats: 1 }, // C5
  { freq: 659.25, beats: 1 }, // E5
  { freq: 783.99, beats: 1 }, // G5
  { freq: 659.25, beats: 1 }, // E5
  { freq: 587.33, beats: 1 }, // D5
  { freq: 698.46, beats: 1 }, // F5
  { freq: 880.0, beats: 1 }, // A5
  { freq: 783.99, beats: 1 }, // G5
  { freq: 523.25, beats: 1 }, // C5
  { freq: 659.25, beats: 1 }, // E5
  { freq: 783.99, beats: 1 }, // G5
  { freq: 1046.5, beats: 1 }, // C6
  { freq: 880.0, beats: 1 }, // A5
  { freq: 783.99, beats: 1 }, // G5
  { freq: 659.25, beats: 1 }, // E5
  { freq: 587.33, beats: 1 }, // D5
];

const BASS_NOTES: number[] = [
  130.81, // C3
  130.81,
  174.61, // F3
  196.0, // G3
];

function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function loadSoundSettings(storage?: Pick<Storage, 'getItem'>): SoundSettings {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!target) return { ...DEFAULT_SOUND_SETTINGS };
    const raw = target.getItem(SOUND_SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SOUND_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<SoundSettings>;
    return {
      musicEnabled:
        typeof parsed.musicEnabled === 'boolean'
          ? parsed.musicEnabled
          : DEFAULT_SOUND_SETTINGS.musicEnabled,
      effectsEnabled:
        typeof parsed.effectsEnabled === 'boolean'
          ? parsed.effectsEnabled
          : DEFAULT_SOUND_SETTINGS.effectsEnabled,
      musicVolume:
        typeof parsed.musicVolume === 'number'
          ? clampVolume(parsed.musicVolume)
          : DEFAULT_SOUND_SETTINGS.musicVolume,
      effectsVolume:
        typeof parsed.effectsVolume === 'number'
          ? clampVolume(parsed.effectsVolume)
          : DEFAULT_SOUND_SETTINGS.effectsVolume,
    };
  } catch {
    return { ...DEFAULT_SOUND_SETTINGS };
  }
}

export function saveSoundSettings(
  settings: SoundSettings,
  storage?: Pick<Storage, 'setItem'>,
): void {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!target) return;
    target.setItem(SOUND_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

class SoundManager {
  private settings: SoundSettings;
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private effectsGain: GainNode | null = null;
  private musicTimerId: number | null = null;
  private musicStep = 0;
  private musicPlaying = false;
  private lastClickAt = 0;
  private listeners = new Set<(settings: SoundSettings) => void>();

  constructor() {
    this.settings = loadSoundSettings();
  }

  public getSettings(): SoundSettings {
    return { ...this.settings };
  }

  public isAllMuted(): boolean {
    return (
      (!this.settings.musicEnabled || this.settings.musicVolume === 0) &&
      (!this.settings.effectsEnabled || this.settings.effectsVolume === 0)
    );
  }

  public subscribe(listener: (settings: SoundSettings) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    const snapshot = this.getSettings();
    this.listeners.forEach((cb) => cb(snapshot));
  }

  private persist(): void {
    saveSoundSettings(this.settings);
    this.updateGainNodes();
    this.notify();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();

        this.musicGain = this.ctx.createGain();
        this.effectsGain = this.ctx.createGain();
        this.musicGain.connect(this.ctx.destination);
        this.effectsGain.connect(this.ctx.destination);
        this.updateGainNodes();
      }

      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {
          // Ignore autoplay restriction errors silently
        });
      }

      return this.ctx;
    } catch {
      return null;
    }
  }

  private updateGainNodes(): void {
    if (!this.ctx || !this.musicGain || !this.effectsGain) return;
    const now = this.ctx.currentTime;
    const musicGainValue = this.settings.musicEnabled
      ? (this.settings.musicVolume / 100) * 0.25
      : 0;
    const effectsGainValue = this.settings.effectsEnabled
      ? (this.settings.effectsVolume / 100) * 0.55
      : 0;

    try {
      this.musicGain.gain.setTargetAtTime(musicGainValue, now, 0.03);
      this.effectsGain.gain.setTargetAtTime(effectsGainValue, now, 0.02);
    } catch {
      this.musicGain.gain.value = musicGainValue;
      this.effectsGain.gain.value = effectsGainValue;
    }
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType,
    peakVolume: number,
    target: 'effect' | 'music' = 'effect',
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const gainNodeDest = target === 'music' ? this.musicGain : this.effectsGain;
    if (!gainNodeDest) return;

    try {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      const startTime = ctx.currentTime + startOffset;
      const endTime = startTime + duration;

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(peakVolume, startTime + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, endTime);

      osc.connect(env);
      env.connect(gainNodeDest);

      osc.onended = () => {
        osc.disconnect();
        env.disconnect();
      };

      osc.start(startTime);
      osc.stop(endTime + 0.02);
    } catch {
      // Never let audio errors interrupt the game
    }
  }

  private canPlayEffects(): boolean {
    return this.settings.effectsEnabled && this.settings.effectsVolume > 0;
  }

  public playClick(): void {
    if (!this.canPlayEffects()) return;
    const now = Date.now();
    if (now - this.lastClickAt < 45) return;
    this.lastClickAt = now;
    this.playTone(740, 0, 0.055, 'triangle', 0.28, 'effect');
  }

  public playGameStart(): void {
    if (!this.canPlayEffects()) return;
    this.playTone(523.25, 0, 0.11, 'triangle', 0.35, 'effect'); // C5
    this.playTone(659.25, 0.09, 0.11, 'triangle', 0.35, 'effect'); // E5
    this.playTone(783.99, 0.18, 0.18, 'triangle', 0.4, 'effect'); // G5
  }

  public playCorrect(): void {
    if (!this.canPlayEffects()) return;
    // 3 ascending cheerful notes (~0.6s)
    this.playTone(523.25, 0, 0.16, 'triangle', 0.4, 'effect'); // C5
    this.playTone(659.25, 0.13, 0.16, 'triangle', 0.42, 'effect'); // E5
    this.playTone(783.99, 0.26, 0.32, 'sine', 0.48, 'effect'); // G5
  }

  public playWrong(): void {
    if (!this.canPlayEffects()) return;
    // Gentle soft downward two-note tone (~0.4s)
    this.playTone(349.23, 0, 0.18, 'sine', 0.3, 'effect'); // F4
    this.playTone(293.66, 0.16, 0.24, 'sine', 0.28, 'effect'); // D4
  }

  public playCombo(comboCount = 3): void {
    if (!this.canPlayEffects()) return;
    if (comboCount >= 5) {
      // Special reward at combo 5+
      this.playTone(523.25, 0.34, 0.12, 'triangle', 0.35, 'effect');
      this.playTone(659.25, 0.44, 0.12, 'triangle', 0.35, 'effect');
      this.playTone(783.99, 0.54, 0.14, 'triangle', 0.38, 'effect');
      this.playTone(1046.5, 0.66, 0.34, 'sine', 0.45, 'effect');
      return;
    }
    // Combo 3 reward
    this.playTone(783.99, 0.34, 0.12, 'triangle', 0.35, 'effect');
    this.playTone(987.77, 0.45, 0.12, 'triangle', 0.38, 'effect');
    this.playTone(1174.66, 0.56, 0.26, 'sine', 0.42, 'effect');
  }

  public playRoundComplete(): void {
    if (!this.canPlayEffects()) return;
    this.playTone(523.25, 0, 0.13, 'triangle', 0.38, 'effect'); // C5
    this.playTone(659.25, 0.12, 0.13, 'triangle', 0.4, 'effect'); // E5
    this.playTone(783.99, 0.24, 0.13, 'triangle', 0.42, 'effect'); // G5
    this.playTone(1046.5, 0.36, 0.38, 'triangle', 0.48, 'effect'); // C6
  }

  public playEngineStart(): void {
    if (!this.canPlayEffects()) return;
    const ctx = this.ensureContext();
    if (ctx && this.effectsGain) {
      try {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        const start = ctx.currentTime;
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(88, start);
        osc.frequency.exponentialRampToValueAtTime(196, start + 0.22);
        osc.frequency.exponentialRampToValueAtTime(132, start + 0.42);
        env.gain.setValueAtTime(0.0001, start);
        env.gain.linearRampToValueAtTime(0.18, start + 0.05);
        env.gain.exponentialRampToValueAtTime(0.0001, start + 0.44);
        osc.connect(env);
        env.connect(this.effectsGain);
        osc.onended = () => {
          osc.disconnect();
          env.disconnect();
        };
        osc.start(start);
        osc.stop(start + 0.46);
      } catch {
        // Ignore audio errors
      }
    }
    this.playTone(523.25, 0.18, 0.12, 'triangle', 0.35, 'effect');
    this.playTone(659.25, 0.28, 0.12, 'triangle', 0.38, 'effect');
    this.playTone(783.99, 0.38, 0.22, 'triangle', 0.42, 'effect');
  }

  public playBoost(level: 'speed_up' | 'turbo' = 'speed_up'): void {
    if (!this.canPlayEffects()) return;
    if (level === 'turbo') {
      this.playTone(587.33, 0.28, 0.1, 'triangle', 0.36, 'effect'); // D5
      this.playTone(783.99, 0.37, 0.1, 'triangle', 0.4, 'effect'); // G5
      this.playTone(987.77, 0.46, 0.11, 'triangle', 0.42, 'effect'); // B5
      this.playTone(1174.66, 0.56, 0.28, 'sine', 0.46, 'effect'); // D6
      return;
    }
    this.playTone(659.25, 0.28, 0.11, 'triangle', 0.34, 'effect'); // E5
    this.playTone(880.0, 0.39, 0.2, 'sine', 0.38, 'effect'); // A5
  }

  public playCollectItem(): void {
    if (!this.canPlayEffects()) return;
    this.playTone(880.0, 0.16, 0.09, 'sine', 0.28, 'effect');
    this.playTone(1174.66, 0.24, 0.16, 'sine', 0.32, 'effect');
  }

  public playShieldBlock(): void {
    if (!this.canPlayEffects()) return;
    this.playTone(659.25, 0.06, 0.14, 'sine', 0.32, 'effect');
    this.playTone(987.77, 0.18, 0.22, 'triangle', 0.34, 'effect');
  }

  public playVictory(): void {
    // Pause background loop gently and play celebratory victory cadence
    this.stopBackgroundMusic();
    if (!this.canPlayEffects()) return;
    const notes: Array<[number, number, number]> = [
      [523.25, 0, 0.14], // C5
      [659.25, 0.14, 0.14], // E5
      [783.99, 0.28, 0.14], // G5
      [1046.5, 0.44, 0.22], // C6
      [783.99, 0.68, 0.14], // G5
      [1046.5, 0.84, 0.52], // C6
    ];
    for (const [freq, offset, dur] of notes) {
      this.playTone(freq, offset, dur, 'triangle', 0.46, 'effect');
    }
  }

  public startBackgroundMusic(): void {
    if (!this.settings.musicEnabled || this.settings.musicVolume === 0) {
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (this.musicPlaying) return;
    this.musicPlaying = true;
    this.updateGainNodes();

    const stepMs = 380; // ~158 eighth/quarter friendly adventurous pulse
    const scheduleStep = () => {
      if (!this.musicPlaying || !this.settings.musicEnabled || this.settings.musicVolume === 0) {
        return;
      }
      const note = MELODY_NOTES[this.musicStep % MELODY_NOTES.length];
      this.playTone(note.freq, 0.02, 0.26, 'sine', 0.34, 'music');

      if (this.musicStep % 4 === 0) {
        const bassIdx = Math.floor(this.musicStep / 4) % BASS_NOTES.length;
        this.playTone(BASS_NOTES[bassIdx], 0.02, 0.48, 'triangle', 0.24, 'music');
      }

      this.musicStep = (this.musicStep + 1) % MELODY_NOTES.length;
    };

    scheduleStep();
    if (typeof window !== 'undefined') {
      this.musicTimerId = window.setInterval(scheduleStep, stepMs);
    }
  }

  public stopBackgroundMusic(): void {
    this.musicPlaying = false;
    if (this.musicTimerId !== null && typeof window !== 'undefined') {
      window.clearInterval(this.musicTimerId);
      this.musicTimerId = null;
    }
  }

  public setMusicEnabled(enabled: boolean, shouldPlayIfActive = false): void {
    this.settings = { ...this.settings, musicEnabled: enabled };
    this.persist();
    if (!enabled) {
      this.stopBackgroundMusic();
    } else if (shouldPlayIfActive) {
      this.startBackgroundMusic();
    }
  }

  public setEffectsEnabled(enabled: boolean): void {
    this.settings = { ...this.settings, effectsEnabled: enabled };
    this.persist();
  }

  public setMusicVolume(volume: number): void {
    const clamped = clampVolume(volume);
    this.settings = {
      ...this.settings,
      musicVolume: clamped,
      musicEnabled: clamped > 0 ? this.settings.musicEnabled : false,
    };
    this.persist();
    if (clamped === 0) {
      this.stopBackgroundMusic();
    }
  }

  public setEffectsVolume(volume: number): void {
    const clamped = clampVolume(volume);
    this.settings = {
      ...this.settings,
      effectsVolume: clamped,
      effectsEnabled: clamped > 0 ? this.settings.effectsEnabled : false,
    };
    this.persist();
  }

  public muteAll(): void {
    this.settings = {
      ...this.settings,
      musicEnabled: false,
      effectsEnabled: false,
    };
    this.stopBackgroundMusic();
    this.persist();
  }

  public unmuteAll(shouldStartMusic = false): void {
    this.settings = {
      musicEnabled: true,
      effectsEnabled: true,
      musicVolume: this.settings.musicVolume > 0 ? this.settings.musicVolume : 20,
      effectsVolume: this.settings.effectsVolume > 0 ? this.settings.effectsVolume : 50,
    };
    this.persist();
    if (shouldStartMusic) {
      this.startBackgroundMusic();
    }
  }
}

export const soundManager = new SoundManager();
