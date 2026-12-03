import { Howl, Howler } from 'howler';
import type { SoundKey } from '../bridge/gameEvents';
import { PRERECORDED_AUDIO_TRACKS } from './audioConfig';

type AmbientMode = 'off' | 'mystery' | 'reveal';

class SoundManager {
  private muted = false;
  private ambientMode: AmbientMode = 'off';

  private prologueVoiceHowl: Howl | null = null;
  private voiceHowl: Howl | null = null;
  private staticHowl: Howl | null = null;
  private suspenseHowl: Howl | null = null;
  private celebrationHowl: Howl | null = null;
  private interactionHowl: Howl | null = null;

  private ambientNodes: {
    masterGain: GainNode;
    stopCallbacks: Array<() => void>;
  } | null = null;
  private dramaticTimers: number[] = [];
  private dramaticStoppers: Array<() => void> = [];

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
    this.prologueVoiceHowl = this.createSafeHowl(
      PRERECORDED_AUDIO_TRACKS.prologueTransmissionVoice,
      { loop: false, volume: 0.95 },
    );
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
      this.stopDramaticSequenceAudio();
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
      this.staticHowl.volume(0.18);
      this.staticHowl.play();
    }
    if (this.voiceHowl) {
      this.voiceHowl.stop();
      this.voiceHowl.play();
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

  playPrologueTransmission(onEnd?: () => void): void {
    if (this.prologueVoiceHowl && this.prologueVoiceHowl.state() !== 'unloaded') {
      try {
        this.prologueVoiceHowl.off('end');
        this.prologueVoiceHowl.off('loaderror');
        this.prologueVoiceHowl.off('playerror');
        this.prologueVoiceHowl.stop();
        if (onEnd) {
          this.prologueVoiceHowl.once('end', onEnd);
          this.prologueVoiceHowl.once('loaderror', onEnd);
          this.prologueVoiceHowl.once('playerror', onEnd);
        }
        if (!this.muted) {
          this.prologueVoiceHowl.play();
        } else if (onEnd) {
          window.setTimeout(onEnd, 350);
        }
        return;
      } catch {
        // fallback below if Howler playback fails
      }
    }

    this.play('radio_static');
    window.setTimeout(() => this.play('clue'), 220);
    if (onEnd) {
      window.setTimeout(onEnd, 1200);
    }
  }

  stopPrologueTransmission(): void {
    if (!this.prologueVoiceHowl) return;
    try {
      this.prologueVoiceHowl.off('end');
      this.prologueVoiceHowl.off('loaderror');
      this.prologueVoiceHowl.off('playerror');
      this.prologueVoiceHowl.stop();
    } catch {
      // safe cleanup
    }
  }

  getPrologueDurationSeconds(): number {
    const raw = this.prologueVoiceHowl?.duration() ?? 0;
    return raw > 0 && Number.isFinite(raw) ? Math.round(raw) : 11;
  }

  /**
   * Plays a jarring horror screen-freeze soundscape:
   * electrical glitch tear, deep sub-bass drop, dissonant metallic sting, and abrupt power-cut snap.
   */
  playScaryFreezeSound(): void {
    this.stopSuspenseMusic();
    this.stopDramaticSequenceAudio();
    if (this.muted) return;

    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.42, now);
      // Abrupt terrifying cut at 2.45s into the blackout
      master.gain.setValueAtTime(0.42, now + 2.38);
      master.gain.exponentialRampToValueAtTime(0.001, now + 2.48);
      master.connect(ctx.destination);

      const stopCallbacks: Array<() => void> = [];

      // 1. Sub-bass impact slam (68Hz -> 27Hz)
      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(72, now);
      subOsc.frequency.exponentialRampToValueAtTime(26, now + 1.8);
      subGain.gain.setValueAtTime(0.75, now);
      subGain.gain.exponentialRampToValueAtTime(0.05, now + 2.35);
      subOsc.connect(subGain);
      subGain.connect(master);
      subOsc.start(now);
      subOsc.stop(now + 2.5);
      stopCallbacks.push(() => {
        try {
          subOsc.stop();
        } catch {
          // ignore
        }
      });

      // 2. Dissonant metallic horror drone (minor second + tritone beating)
      const screechFreqs = [146.83, 155.56, 207.65, 622.25];
      screechFreqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = idx === 3 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.linearRampToValueAtTime(freq * (idx === 3 ? 0.86 : 0.97), now + 2.4);
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(idx === 3 ? 1650 : 480, now);
        filter.Q.setValueAtTime(idx === 3 ? 4.5 : 2.2, now);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(idx === 3 ? 0.16 : 0.22, now + 0.14);
        g.gain.setValueAtTime(idx === 3 ? 0.14 : 0.2, now + 2.2);
        osc.connect(filter);
        filter.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + 2.5);
        stopCallbacks.push(() => {
          try {
            osc.stop();
          } catch {
            // ignore
          }
        });
      });

      // 3. Harsh corrupted white-noise tear bursts during screen freeze
      const noiseLen = Math.floor(ctx.sampleRate * 2.4);
      const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < noiseLen; i += 1) {
        // Stuttered digital freeze envelope
        const stutter = i % 3400 < 1900 ? 1 : 0.22;
        data[i] = (Math.random() * 2 - 1) * stutter;
      }
      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime(2100, now);
      noiseFilter.frequency.linearRampToValueAtTime(880, now + 2.3);
      noiseFilter.Q.setValueAtTime(2.5, now);
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.28, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.06, now + 0.7);
      noiseGain.gain.setValueAtTime(0.2, now + 1.55);
      noiseGain.gain.exponentialRampToValueAtTime(0.02, now + 2.38);
      noiseSrc.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(master);
      noiseSrc.start(now);
      noiseSrc.stop(now + 2.45);
      stopCallbacks.push(() => {
        try {
          noiseSrc.stop();
        } catch {
          // ignore
        }
      });

      // 4. Slow eerie heartbeat thumps before total blackout snap
      [0.85, 1.08, 1.65, 1.88].forEach((offset, idx) => {
        const beatOsc = ctx.createOscillator();
        const beatGain = ctx.createGain();
        beatOsc.type = 'sine';
        beatOsc.frequency.setValueAtTime(idx % 2 === 0 ? 64 : 52, now + offset);
        beatOsc.frequency.exponentialRampToValueAtTime(30, now + offset + 0.18);
        beatGain.gain.setValueAtTime(0.45, now + offset);
        beatGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.2);
        beatOsc.connect(beatGain);
        beatGain.connect(master);
        beatOsc.start(now + offset);
        beatOsc.stop(now + offset + 0.22);
      });

      // 5. Sharp CRT power-off snap click right as screen collapses to black
      const snapOsc = ctx.createOscillator();
      const snapGain = ctx.createGain();
      snapOsc.type = 'square';
      snapOsc.frequency.setValueAtTime(2800, now + 2.38);
      snapOsc.frequency.exponentialRampToValueAtTime(95, now + 2.46);
      snapGain.gain.setValueAtTime(0.22, now + 2.38);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + 2.48);
      snapOsc.connect(snapGain);
      snapGain.connect(ctx.destination);
      snapOsc.start(now + 2.38);
      snapOsc.stop(now + 2.49);

      this.dramaticStoppers.push(...stopCallbacks, () => {
        try {
          master.disconnect();
        } catch {
          // ignore
        }
      });
    } catch {
      // safe fallback if Web Audio unavailable
    }
  }

  /**
   * Slowly plays a gentle, warm music-box / celesta rendition of "Happy Birthday"
   * fading in softly out of total blackout.
   */
  playSlowHappyBirthday(options?: { softerUnderVoice?: boolean }): void {
    this.stopDramaticSequenceAudio();
    if (this.muted) return;

    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      const targetVol = options?.softerUnderVoice ? 0.2 : 0.26;
      master.gain.setValueAtTime(0.001, now);
      master.gain.linearRampToValueAtTime(targetVol, now + 2.6);

      // Warm lowpass filter gives crystalline music-box warmth without harsh highs
      const toneFilter = ctx.createBiquadFilter();
      toneFilter.type = 'lowpass';
      toneFilter.frequency.setValueAtTime(2600, now);
      toneFilter.connect(master);
      master.connect(ctx.destination);

      const stopCallbacks: Array<() => void> = [];

      const scheduleBellNote = (
        freq: number,
        startSec: number,
        durationSec: number,
        amp: number,
      ) => {
        const oscMain = ctx.createOscillator();
        const oscOver = ctx.createOscillator();
        const g = ctx.createGain();
        const overG = ctx.createGain();

        oscMain.type = 'sine';
        oscMain.frequency.setValueAtTime(freq, now + startSec);

        // Subtle 2x music-box bell shimmer that decays quickly
        oscOver.type = 'triangle';
        oscOver.frequency.setValueAtTime(freq * 2, now + startSec);
        overG.gain.setValueAtTime(0.16, now + startSec);
        overG.gain.exponentialRampToValueAtTime(0.001, now + startSec + Math.min(0.45, durationSec * 0.6));

        g.gain.setValueAtTime(0.001, now + startSec);
        g.gain.linearRampToValueAtTime(amp, now + startSec + 0.025);
        g.gain.exponentialRampToValueAtTime(0.001, now + startSec + durationSec + 0.35);

        oscMain.connect(g);
        oscOver.connect(overG);
        overG.connect(g);
        g.connect(toneFilter);

        oscMain.start(now + startSec);
        oscOver.start(now + startSec);
        oscMain.stop(now + startSec + durationSec + 0.4);
        oscOver.stop(now + startSec + durationSec + 0.4);

        stopCallbacks.push(() => {
          try {
            oscMain.stop();
            oscOver.stop();
          } catch {
            // ignore
          }
        });
      };

      const scheduleWarmPad = (freqs: number[], startSec: number, durationSec: number, amp = 0.085) => {
        freqs.forEach((f) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + startSec);
          g.gain.setValueAtTime(0.001, now + startSec);
          g.gain.linearRampToValueAtTime(amp, now + startSec + 0.45);
          g.gain.exponentialRampToValueAtTime(0.001, now + startSec + durationSec);
          osc.connect(g);
          g.connect(toneFilter);
          osc.start(now + startSec);
          osc.stop(now + startSec + durationSec + 0.08);
          stopCallbacks.push(() => {
            try {
              osc.stop();
            } catch {
              // ignore
            }
          });
        });
      };

      // Slow tender "Happy Birthday to You" in G major (~64 BPM)
      const melody: Array<[number, number, number, number]> = [
        // Phrase 1: Hap-py birth-day to you
        [293.66, 0.0, 0.42, 0.24],
        [293.66, 0.46, 0.26, 0.22],
        [329.63, 0.75, 0.78, 0.3],
        [293.66, 1.56, 0.78, 0.28],
        [392.0, 2.38, 0.78, 0.34],
        [369.99, 3.2, 1.55, 0.34],

        // Phrase 2: Hap-py birth-day to you
        [293.66, 4.95, 0.42, 0.28],
        [293.66, 5.41, 0.26, 0.25],
        [329.63, 5.7, 0.78, 0.33],
        [293.66, 6.51, 0.78, 0.31],
        [440.0, 7.33, 0.78, 0.36],
        [392.0, 8.15, 1.55, 0.36],

        // Phrase 3: Hap-py birth-day dear ...
        [293.66, 9.9, 0.42, 0.3],
        [293.66, 10.36, 0.26, 0.28],
        [587.33, 10.65, 0.82, 0.4],
        [493.88, 11.5, 0.78, 0.36],
        [392.0, 12.32, 0.78, 0.34],
        [369.99, 13.14, 0.78, 0.34],
        [329.63, 13.96, 1.5, 0.35],

        // Phrase 4: Hap-py birth-day to you
        [523.25, 15.65, 0.42, 0.36],
        [523.25, 16.11, 0.26, 0.32],
        [493.88, 16.4, 0.78, 0.36],
        [392.0, 17.22, 0.78, 0.34],
        [440.0, 18.04, 0.78, 0.36],
        [392.0, 18.86, 2.75, 0.4],
      ];

      melody.forEach(([freq, t, dur, amp]) => scheduleBellNote(freq, t, dur, amp));

      // Gentle warm chord pads entering beneath Phrases 1–4
      scheduleWarmPad([98.0, 146.83], 0.75, 2.45, 0.055);
      scheduleWarmPad([146.83, 220.0], 3.2, 4.9, 0.075);
      scheduleWarmPad([98.0, 123.47, 146.83], 8.15, 4.2, 0.085);
      scheduleWarmPad([130.81, 164.81, 196.0], 13.96, 2.4, 0.085);
      scheduleWarmPad([98.0, 146.83, 246.94], 16.4, 1.6, 0.085);
      scheduleWarmPad([146.83, 220.0], 18.04, 0.85, 0.075);
      scheduleWarmPad([98.0, 146.83, 196.0, 246.94], 18.86, 3.2, 0.1);

      this.dramaticStoppers.push(...stopCallbacks, () => {
        try {
          master.disconnect();
        } catch {
          // ignore
        }
      });
    } catch {
      // safe fallback
    }
  }

  stopDramaticSequenceAudio(): void {
    this.dramaticTimers.forEach((t) => window.clearTimeout(t));
    this.dramaticTimers = [];
    this.dramaticStoppers.forEach((fn) => fn());
    this.dramaticStoppers = [];
  }

  stopRevealAudio(): void {
    this.stopDramaticSequenceAudio();
    this.stopPrologueTransmission();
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
        // Warm G-major pad harmonizing seamlessly with Happy Birthday cadence
        const freqs = [196.0, 293.66, 392.0, 493.88];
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
