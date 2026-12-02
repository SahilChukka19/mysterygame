import { Howl, Howler } from 'howler';
import type { SoundKey } from '../bridge/gameEvents';
import { PRERECORDED_AUDIO_TRACKS } from './audioConfig';

type AmbientMode = 'off' | 'mystery' | 'reveal';

class SoundManager {
  private muted = false;
  private ambientMode: AmbientMode = 'off';

  private voiceHowl: Howl | null = null;
  private staticHowl: Howl | null = null;
  private suspenseHowl: Howl | null = null;
  private celebrationHowl: Howl | null = null;
  private interactionHowl: Howl | null = null;

  private ambientNodes: {
    masterGain: GainNode;
    stopCallbacks: Array<() => void>;
  } | null = null;

  constructor() {
    Howler.volume(0.68);
    this.initPrerecordedTracks();
  }

  private createSafeHowl(
    src: string | null,
    opts: { loop?: boolean; volume?: number },
  ): Howl | null {
    if (!src) return null;
    try {
      return new Howl({
        src: [src],
        loop: Boolean(opts.loop),
        volume: opts.volume ?? 0.6,
        preload: true,
        onloaderror: () => {
          // Audio unavailable: keep reveal & gameplay running cleanly
        },
        onplayerror: () => {
          // Browser autoplay block fallback
        },
      });
    } catch {
      return null;
    }
  }

  private initPrerecordedTracks(): void {
    this.voiceHowl = this.createSafeHowl(
      PRERECORDED_AUDIO_TRACKS.finalVoiceRecording,
      { loop: false, volume: 0.9 },
    );
    this.staticHowl = this.createSafeHowl(
      PRERECORDED_AUDIO_TRACKS.radioStaticLoop,
      { loop: true, volume: 0.28 },
    );
    this.suspenseHowl = this.createSafeHowl(
      PRERECORDED_AUDIO_TRACKS.suspenseMusic,
      { loop: true, volume: 0.45 },
    );
    this.celebrationHowl = this.createSafeHowl(
      PRERECORDED_AUDIO_TRACKS.celebrationMusic,
      { loop: true, volume: 0 },
    );
    this.interactionHowl = this.createSafeHowl(
      PRERECORDED_AUDIO_TRACKS.interactionSfx,
      { loop: false, volume: 0.5 },
    );
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    Howler.mute(muted);
    if (muted) {
      this.stopSynthAmbient();
    } else if (this.ambientMode !== 'off') {
      const mode = this.ambientMode;
      this.ambientMode = 'off';
      this.setAmbientMode(mode);
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  /**
   * Begins prerecorded final voice recording & faint radio static bed (if provided).
   * Never uses browser speech synthesis.
   */
  startFinalCinematicAudio(): void {
    this.stopSuspenseMusic();
    if (this.muted) return;

    if (this.staticHowl) {
      this.staticHowl.volume(0.26);
      this.staticHowl.play();
    }
    if (this.voiceHowl) {
      this.voiceHowl.stop();
      this.voiceHowl.play();
    } else {
      this.play('radio_static');
    }
  }

  fadeOutRadioStatic(durationMs = 1100): void {
    if (!this.staticHowl) return;
    try {
      const currentVol = this.staticHowl.volume();
      this.staticHowl.fade(currentVol, 0, durationMs);
      window.setTimeout(() => {
        this.staticHowl?.stop();
      }, durationMs + 50);
    } catch {
      this.staticHowl.stop();
    }
  }

  stopSuspenseMusic(): void {
    this.stopSynthAmbient();
    if (this.suspenseHowl?.playing()) {
      this.suspenseHowl.fade(this.suspenseHowl.volume(), 0, 700);
      window.setTimeout(() => this.suspenseHowl?.stop(), 750);
    }
  }

  fadeInCelebrationMusic(durationMs = 1800): void {
    this.fadeOutRadioStatic(900);
    this.setAmbientMode('reveal');
    if (this.muted || !this.celebrationHowl) return;
    try {
      if (!this.celebrationHowl.playing()) {
        this.celebrationHowl.volume(0);
        this.celebrationHowl.play();
      }
      this.celebrationHowl.fade(0, 0.55, durationMs);
    } catch {
      // safe fallback
    }
  }

  stopRevealAudio(): void {
    this.voiceHowl?.stop();
    this.staticHowl?.stop();
    this.celebrationHowl?.stop();
  }

  setAmbientMode(mode: AmbientMode): void {
    if (this.ambientMode === mode && (mode === 'off' || this.ambientNodes)) {
      return;
    }
    this.ambientMode = mode;
    this.stopSynthAmbient();

    if (mode === 'off' || this.muted) return;

    if (mode === 'mystery' && this.suspenseHowl) {
      this.celebrationHowl?.stop();
      if (!this.suspenseHowl.playing()) {
        this.suspenseHowl.volume(0.42);
        this.suspenseHowl.play();
      }
      return;
    }

    if (mode === 'reveal' && this.celebrationHowl) {
      this.suspenseHowl?.stop();
      if (!this.celebrationHowl.playing()) {
        this.celebrationHowl.volume(0.5);
        this.celebrationHowl.play();
      }
      return;
    }

    // Subtle Web Audio ambient tone fallback when no BGM mp3 is loaded
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(
        mode === 'mystery' ? 0.075 : 0.09,
        ctx.currentTime + 1.5,
      );
      masterGain.connect(ctx.destination);

      const stopCallbacks: Array<() => void> = [];

      if (mode === 'mystery') {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(55, ctx.currentTime);
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(82.41, ctx.currentTime);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(170, ctx.currentTime);
        const droneGain = ctx.createGain();
        droneGain.gain.setValueAtTime(0.45, ctx.currentTime);
        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(droneGain);
        droneGain.connect(masterGain);
        osc1.start();
        osc2.start();
        stopCallbacks.push(() => {
          osc1.stop();
          osc2.stop();
        });
      } else if (mode === 'reveal') {
        const freqs = [261.63, 329.63, 392.0, 587.33];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(f, ctx.currentTime);
          oscGain.gain.setValueAtTime(0.15, ctx.currentTime);
          osc.connect(oscGain);
          oscGain.connect(masterGain);
          osc.start();
          stopCallbacks.push(() => osc.stop());
        });
      }

      this.ambientNodes = { masterGain, stopCallbacks };
    } catch {
      // ignore if audio context blocked
    }
  }

  private stopSynthAmbient(): void {
    if (!this.ambientNodes) return;
    const { masterGain, stopCallbacks } = this.ambientNodes;
    this.ambientNodes = null;
    try {
      stopCallbacks.forEach((fn) => fn());
      masterGain.disconnect();
    } catch {
      // ignore cleanup errors
    }
  }

  play(key: SoundKey): void {
    if (this.muted) return;
    if (key === 'ui_click' && this.interactionHowl) {
      this.interactionHowl.play();
      return;
    }
    this.playSynthSfx(key);
  }

  private getAudioContext(): AudioContext | null {
    const ctx = Howler.ctx;
    if (!ctx) return null;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    return ctx;
  }

  private playSynthSfx(key: SoundKey): void {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      if (key === 'radio_static') {
        const len = Math.floor(ctx.sampleRate * 0.25);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i += 1) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / len);
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1500, now);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.11, now);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(now);
        return;
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      switch (key) {
        case 'ui_click': {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(260, now + 0.045);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
          osc.start(now);
          osc.stop(now + 0.055);
          break;
        }
        case 'step': {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(105, now);
          osc.frequency.exponentialRampToValueAtTime(58, now + 0.035);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
          osc.start(now);
          osc.stop(now + 0.045);
          break;
        }
        case 'interact': {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(360, now);
          osc.frequency.exponentialRampToValueAtTime(540, now + 0.09);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
          osc.start(now);
          osc.stop(now + 0.12);
          break;
        }
        case 'clue': {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.setValueAtTime(554.37, now + 0.08);
          osc.frequency.setValueAtTime(659.25, now + 0.16);
          gain.gain.setValueAtTime(0.09, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
          osc.start(now);
          osc.stop(now + 0.42);
          break;
        }
        case 'cipher_tick': {
          osc.type = 'square';
          osc.frequency.setValueAtTime(760, now);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
          osc.start(now);
          osc.stop(now + 0.035);
          break;
        }
        case 'alarm': {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(620, now);
          osc.frequency.setValueAtTime(440, now + 0.08);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
          osc.start(now);
          osc.stop(now + 0.2);
          break;
        }
        case 'locked':
        case 'error': {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(150, now);
          osc.frequency.linearRampToValueAtTime(92, now + 0.14);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          osc.start(now);
          osc.stop(now + 0.17);
          break;
        }
        case 'success': {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.09);
          osc.frequency.setValueAtTime(783.99, now + 0.18);
          gain.gain.setValueAtTime(0.09, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
          osc.start(now);
          osc.stop(now + 0.44);
          break;
        }
        case 'reveal_chime': {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(392.0, now);
          osc.frequency.setValueAtTime(493.88, now + 0.12);
          osc.frequency.setValueAtTime(587.33, now + 0.24);
          osc.frequency.setValueAtTime(783.99, now + 0.36);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
          osc.start(now);
          osc.stop(now + 0.92);
          break;
        }
      }
    } catch {
      // safe fallback
    }
  }
}

export const soundManager = new SoundManager();
