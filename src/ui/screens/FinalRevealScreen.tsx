import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardList,
  Home,
  Luggage,
  MapPin,
  Radio,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import { REVEAL_CONFIG } from '../../data/revealConfig';
import { useGameStore } from '../../store/useGameStore';

type RevealPhase =
  | 'status'
  | 'freeze'
  | 'blackout'
  | 'voice'
  | 'transition'
  | 'invitation';
type ActivePanel = 'itinerary' | 'packing' | 'details';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

const CONFETTI_MOTES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 5) % 96}%`,
  delay: (i % 8) * 0.35,
  duration: 5 + (i % 5) * 1.1,
  width: i % 4 === 0 ? 6 : 3,
  height: i % 3 === 0 ? 10 : 4,
  gold: i % 2 === 0,
}));

function computeCountdown(targetIso: string): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, reached: false };
}

export function FinalRevealScreen() {
  const revealName = REVEAL_CONFIG.recipientName;
  const missionAccepted = useGameStore((s) => s.missionAccepted);
  const packedItemIds = useGameStore((s) => s.packedItemIds);
  const acceptFinalMission = useGameStore((s) => s.acceptFinalMission);
  const togglePackedItem = useGameStore((s) => s.togglePackedItem);
  const returnToLanding = useGameStore((s) => s.returnToLanding);
  const isMuted = useGameStore((s) => s.isMuted);
  const toggleMute = useGameStore((s) => s.toggleMute);

  const [phase, setPhase] = useState<RevealPhase>(
    missionAccepted ? 'invitation' : 'status',
  );
  const [statusStep, setStatusStep] = useState(0);
  const [blackoutStage, setBlackoutStage] = useState(0);
  const [voiceStep, setVoiceStep] = useState(0);
  const [senderRevealed, setSenderRevealed] = useState(false);
  const [activePanel, setActivePanel] = useState<ActivePanel>('itinerary');
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(REVEAL_CONFIG.countdownTargetIso),
  );

  // Live dynamic browser countdown to 26 December 2026
  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeCountdown(REVEAL_CONFIG.countdownTargetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Prevent accidental ESC / back navigation during reveal cinematic
  useEffect(() => {
    const blockEscape = (e: KeyboardEvent) => {
      if (e.code === 'Escape' && phase !== 'invitation') {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener('keydown', blockEscape);
    return () => window.removeEventListener('keydown', blockEscape);
  }, [phase]);

  // Cleanup dramatic audio if reveal unmounts early
  useEffect(() => {
    return () => {
      soundManager.stopRevealAudio();
    };
  }, []);

  // Choreographed Part A cinematic sequence:
  // status -> scary screen freeze -> pitch blackout + slow Happy Birthday -> voice -> transition -> invitation
  useEffect(() => {
    if (phase === 'invitation') {
      soundManager.fadeInCelebrationMusic(1600);
      return;
    }

    const timers: number[] = [];

    if (phase === 'status') {
      soundManager.stopSuspenseMusic();
      soundManager.stopDramaticSequenceAudio();
      timers.push(
        window.setTimeout(() => {
          soundManager.play('cipher_tick');
          setStatusStep(1);
        }, 450),
        window.setTimeout(() => {
          soundManager.play('cipher_tick');
          setStatusStep(2);
        }, 1200),
        window.setTimeout(() => {
          soundManager.play('success');
          setStatusStep(3);
        }, 1950),
        window.setTimeout(() => {
          setPhase('freeze');
        }, 2800),
      );
    } else if (phase === 'freeze') {
      soundManager.playScaryFreezeSound();
      timers.push(
        window.setTimeout(() => {
          setBlackoutStage(0);
          setPhase('blackout');
        }, 2500),
      );
    } else if (phase === 'blackout') {
      timers.push(
        window.setTimeout(() => {
          soundManager.playSlowHappyBirthday({ softerUnderVoice: true });
        }, 1350),
        window.setTimeout(() => {
          setBlackoutStage(1);
        }, 1750),
        window.setTimeout(() => {
          setPhase('voice');
        }, 4500),
      );
    } else if (phase === 'voice') {
      soundManager.startFinalCinematicAudio();
      REVEAL_CONFIG.finalVoiceTranscript.forEach((entry, idx) => {
        timers.push(
          window.setTimeout(() => {
            setVoiceStep(idx + 1);
          }, entry.atMs),
        );
      });

      timers.push(
        window.setTimeout(() => {
          setSenderRevealed(true);
        }, 11500),
        window.setTimeout(() => {
          soundManager.fadeOutRadioStatic(1100);
          setPhase('transition');
        }, 15600),
      );
    } else if (phase === 'transition') {
      soundManager.fadeInCelebrationMusic(1800);
      soundManager.play('reveal_chime');
      timers.push(
        window.setTimeout(() => {
          setPhase('invitation');
        }, 1800),
      );
    }

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [phase]);

  const handleMuteToggle = () => {
    const next = !isMuted;
    soundManager.setMuted(next);
    toggleMute();
    if (!next && phase === 'invitation') {
      soundManager.fadeInCelebrationMusic(900);
    }
  };

  const handleReplayCinematic = () => {
    soundManager.play('ui_click');
    soundManager.stopRevealAudio();
    setStatusStep(0);
    setBlackoutStage(0);
    setVoiceStep(0);
    setSenderRevealed(false);
    setPhase('status');
  };

  const handleAcceptMission = () => {
    soundManager.play('reveal_chime');
    acceptFinalMission();
  };

  const handleReturnTitle = () => {
    soundManager.play('ui_click');
    soundManager.stopRevealAudio();
    soundManager.setAmbientMode('off');
    returnToLanding();
  };

  const personalParagraphs = REVEAL_CONFIG.getPersonalMessage(revealName);

  return (
    <div className="relative h-screen w-screen overflow-x-hidden overflow-y-auto bg-[#05070a] text-[#e6dfd3]">
      <AnimatePresence mode="wait">
        {/* PART A: STATUS + SCREEN FREEZE + PITCH BLACKOUT + VOICE + WARM TRANSITION */}
        {phase !== 'invitation' ? (
          <motion.div
            key={`cinematic-${phase}`}
            initial={{ opacity: phase === 'freeze' || phase === 'blackout' ? 1 : 0 }}
            animate={{
              opacity: 1,
              x: phase === 'freeze' ? [0, -10, 12, -4, 8, -2, 0] : 0,
              filter:
                phase === 'freeze'
                  ? [
                      'contrast(1.4) brightness(1.1)',
                      'contrast(1.9) hue-rotate(-18deg) saturate(1.8)',
                      'contrast(1.5) brightness(0.85)',
                      'contrast(2.1) hue-rotate(15deg) brightness(1.3)',
                      'contrast(1.6)',
                    ]
                  : 'none',
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: phase === 'freeze' ? 0.55 : phase === 'blackout' ? 0.15 : 0.75,
              repeat: phase === 'freeze' ? 3 : 0,
              repeatType: 'mirror',
            }}
            className={`relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden p-8 text-center transition-colors duration-1000 select-none ${
              phase === 'transition'
                ? 'bg-gradient-to-b from-[#17111b] via-[#261a16] to-[#120d14]'
                : phase === 'blackout'
                  ? 'bg-black cursor-none'
                  : phase === 'freeze'
                    ? 'bg-[#090406] pointer-events-none cursor-wait'
                    : 'bg-[#040608]'
            }`}
          >
            {/* Fading dark investigation map SVG (hidden during total blackout) */}
            {phase !== 'blackout' && (
              <svg
                viewBox="0 0 1000 580"
                className={`pointer-events-none absolute inset-0 h-full w-full transition-all duration-1000 ${
                  phase === 'transition'
                    ? 'scale-105 opacity-25'
                    : phase === 'freeze'
                      ? 'opacity-15'
                      : 'opacity-10'
                }`}
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <path
                  d="M 172 428 Q 370 350 585 318 T 874 208"
                  fill="none"
                  stroke={
                    phase === 'transition'
                      ? '#e5b869'
                      : phase === 'freeze'
                        ? '#b83232'
                        : '#42556b'
                  }
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <circle cx="565" cy="372" r="5" fill="#d4a259" />
                <circle cx="172" cy="428" r="5" fill="#d4a259" />
                <circle cx="585" cy="318" r="5" fill="#d4a259" />
                <circle cx="874" cy="208" r="9" fill="#e5b869" />
              </svg>
            )}

            {/* Scary Screen Freeze Corruption Overlay */}
            {phase === 'freeze' && (
              <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                {/* Crimson peripheral threat vignette */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at center, transparent 28%, rgba(155, 16, 16, 0.42) 82%, rgba(90, 0, 0, 0.78) 100%)',
                  }}
                />
                {/* Harsh frozen horizontal tear bars */}
                <div className="absolute top-[18%] right-0 left-0 h-1.5 bg-[#ff4b4b]/45" />
                <div className="absolute top-[42%] right-0 left-0 h-6 bg-white/10 backdrop-invert" />
                <div className="absolute top-[63%] right-0 left-0 h-2 bg-[#4de1ff]/35" />
                <div className="absolute top-[79%] right-0 left-0 h-1 bg-[#ff3b3b]/60" />
                <div className="scanline-overlay absolute inset-0 opacity-90" />
              </div>
            )}

            {/* Part A1: Decryption Status & Scary Screen Freeze Corruption */}
            {(phase === 'status' || phase === 'freeze') && (
              <div className="relative z-10 max-w-2xl space-y-4 font-mono-code">
                <div
                  className={`text-xs tracking-[0.35em] uppercase ${
                    phase === 'freeze' ? 'text-[#ff6b6b]' : 'text-[#6d7a8a]'
                  }`}
                >
                  {phase === 'freeze'
                    ? 'CRITICAL INTERRUPT // SIGNAL HIJACKED'
                    : 'FINAL NODE // SIGNAL ZERO'}
                </div>

                <div className="relative space-y-3 text-2xl font-semibold tracking-[0.22em] sm:text-3xl">
                  {/* Chromatic RGB ghost shadow during freeze */}
                  {phase === 'freeze' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 translate-x-1.5 -translate-y-0.5 space-y-3 text-[#ff2a2a]/65 blur-[0.5px]"
                    >
                      <p>TRANSMISSION DECRYPTED.</p>
                      <p>SUBJECT: CONFIRMED.</p>
                      <p>MISSION: COMPLETE.</p>
                    </div>
                  )}

                  <p
                    className={`transition-opacity duration-300 ${
                      statusStep >= 1 || phase === 'freeze'
                        ? phase === 'freeze'
                          ? 'text-[#f8e7e7] opacity-100'
                          : 'text-[#d4a259] opacity-100'
                        : 'opacity-0'
                    }`}
                  >
                    TRANSMISSION DECRYPTED.
                  </p>
                  <p
                    className={`transition-opacity duration-300 ${
                      statusStep >= 2 || phase === 'freeze'
                        ? 'text-[#f4ede2] opacity-100'
                        : 'opacity-0'
                    }`}
                  >
                    SUBJECT: CONFIRMED.
                  </p>
                  <p
                    className={`transition-opacity duration-300 ${
                      statusStep >= 3 || phase === 'freeze'
                        ? phase === 'freeze'
                          ? 'text-[#ff5757] opacity-100'
                          : 'text-[#7cc2a1] opacity-100'
                        : 'opacity-0'
                    }`}
                  >
                    {phase === 'freeze' ? 'SYSTEM FROZEN // OVERRIDE ACTIVE' : 'MISSION: COMPLETE.'}
                  </p>
                </div>

                {phase === 'freeze' && (
                  <div className="mt-6 inline-block border border-[#ff4d4d]/60 bg-[#2b0707]/85 px-4 py-1.5 font-mono-code text-xs tracking-[0.25em] text-[#ff9b9b] uppercase">
                    ERR_FRAME_LOCK // DO NOT DISCONNECT
                  </div>
                )}
              </div>
            )}

            {/* Part A1.5: CRT Power-Off Snap -> Total Black -> Slow Happy Birthday */}
            {phase === 'blackout' && (
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center">
                {/* Brief CRT horizontal collapse line */}
                <motion.div
                  initial={{ scaleX: 1, scaleY: 0.08, opacity: 0.95 }}
                  animate={{ scaleX: [1, 0.45, 0], scaleY: [0.06, 0.015, 0], opacity: [0.95, 0.7, 0] }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                  className="pointer-events-none absolute h-8 w-full bg-[#ffe6e6]"
                />

                {/* Soft candle-amber glow emerging gently out of pitch darkness */}
                {blackoutStage >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 2.2, ease: 'easeOut' }}
                    className="flex flex-col items-center space-y-5"
                  >
                    <div
                      className="h-24 w-24 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(229,184,105,0.42) 0%, rgba(229,184,105,0.12) 45%, rgba(0,0,0,0) 75%)',
                      }}
                    />
                    <p className="font-display text-2xl tracking-wider text-[#e5b869]/85 italic">
                      ...just listen.
                    </p>
                  </motion.div>
                )}
              </div>
            )}

            {/* Part A2: Final Voice Recording & Sender Identity Reveal */}
            {phase === 'voice' && (
              <div className="relative z-10 max-w-2xl space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono-code text-[10px] tracking-[0.26em] text-[#9aa5b4] uppercase">
                  <Radio className="h-3.5 w-3.5 animate-pulse text-[#d4a259]" />
                  <span>INCOMING VOICE RECORDING · {revealName.toUpperCase()}</span>
                </div>

                <div className="space-y-3.5 text-lg leading-relaxed sm:text-xl">
                  {REVEAL_CONFIG.finalVoiceTranscript.map((item, idx) => {
                    const visible = voiceStep >= idx + 1;
                    const text = item.line.replace(/\{\{NAME\}\}/g, revealName);
                    const isYou = item.line === 'YOU.';
                    return (
                      <motion.p
                        key={item.atMs}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 6 }}
                        transition={{ duration: 0.45 }}
                        className={
                          isYou
                            ? 'pt-1 font-display text-4xl font-semibold tracking-[0.18em] text-[#e5b869]'
                            : item.line === '...'
                              ? 'font-mono-code text-sm tracking-[0.4em] text-[#6d7a8a]'
                              : 'text-[#e8e1d5]'
                        }
                      >
                        {text}
                      </motion.p>
                    );
                  })}
                </div>

                {senderRevealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mx-auto mt-6 max-w-md rounded-sm border border-[#e5b869]/35 bg-[#120f16]/90 px-5 py-3.5 font-mono-code text-xs"
                  >
                    <div className="text-[10px] tracking-[0.22em] text-[#9aa5b4] uppercase">
                      SENDER IDENTITY UNMASKED
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#e5b869]">
                      {REVEAL_CONFIG.senderName}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#b4ab9f]">
                      {REVEAL_CONFIG.senderRoleNote}
                    </div>
                  </motion.div>
                )}
              </div>
            )}

            {/* Part A3: Warm Celebration Morph */}
            {phase === 'transition' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9 }}
                className="relative z-10 space-y-3"
              >
                <Sparkles className="mx-auto h-10 w-10 text-[#e5b869]" />
                <div className="font-mono-code text-xs tracking-[0.34em] text-[#e5b869] uppercase">
                  SIGNAL INTERFERENCE CLEARED
                </div>
                <div className="font-display text-4xl font-semibold text-[#fbf5ea]">
                  Opening Final Dispatch for {revealName}...
                </div>
              </motion.div>
            )}
          </motion.div>
        ) : (
          /* PART B: ILLUSTRATED CELEBRATORY BIRTHDAY INVITATION */
          <motion.div
            key="part-b-invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85 }}
            className="relative flex min-h-screen w-full flex-col justify-between overflow-x-hidden bg-gradient-to-b from-[#17111a] via-[#241915] to-[#110d13] px-5 py-7 sm:px-10"
          >
            {/* Warm Ambient Glow & Illustrated Hills Horizon SVG */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="warmCelebrationGlow" cx="50%" cy="22%" r="60%">
                  <stop offset="0%" stopColor="#e5b869" stopOpacity="0.28" />
                  <stop offset="55%" stopColor="#8d5538" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#110d13" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1440" height="900" fill="url(#warmCelebrationGlow)" />
              <path
                d="M 0 760 Q 260 660 560 720 T 1080 650 T 1440 700 L 1440 900 L 0 900 Z"
                fill="#181219"
                fillOpacity="0.7"
              />
              <path
                d="M 0 810 Q 340 720 680 780 T 1200 720 T 1440 760 L 1440 900 L 0 900 Z"
                fill="#110c12"
                fillOpacity="0.85"
              />
              {/* Trail route transformed into golden arc */}
              <path
                d="M 160 640 Q 480 480 860 440 T 1240 280"
                fill="none"
                stroke="#e5b869"
                strokeOpacity="0.35"
                strokeWidth="1.6"
                strokeDasharray="6 8"
              />
            </svg>

            {/* Tasteful Warm Gold Confetti / Particle Drift */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {CONFETTI_MOTES.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ y: '-8vh', opacity: 0, rotate: 0 }}
                  animate={{
                    y: '108vh',
                    opacity: [0, 0.75, 0.5, 0],
                    rotate: [0, 120, 260],
                  }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{ left: p.left, width: p.width, height: p.height }}
                  className={`absolute rounded-xs ${
                    p.gold ? 'bg-[#e5b869]/75' : 'bg-[#f4e5c8]/55'
                  }`}
                />
              ))}
            </div>

            {/* Header (Replay Cinematic + Audio Toggle; no accidental back-to-map) */}
            <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between border-b border-[#e5b869]/20 pb-4">
              <div className="flex items-center gap-2 font-mono-code text-xs tracking-[0.24em] text-[#e5b869] uppercase">
                <Sparkles className="h-4 w-4" />
                <span>DECLASSIFIED DISPATCH · {revealName}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleReplayCinematic}
                  className="flex cursor-pointer items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-3 py-1.5 font-mono-code text-xs text-[#dfd7ca] transition hover:border-[#e5b869]/55"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>REPLAY REVEAL</span>
                </button>

                <button
                  type="button"
                  onClick={handleMuteToggle}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className="flex cursor-pointer items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-3 py-1.5 font-mono-code text-xs text-[#dfd7ca] transition hover:border-[#e5b869]/55"
                >
                  {isMuted ? (
                    <VolumeX className="h-3.5 w-3.5 text-[#d97777]" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 text-[#e5b869]" />
                  )}
                </button>
              </div>
            </header>

            {/* Main Invitation Card */}
            <main className="relative z-10 mx-auto my-6 w-full max-w-5xl rounded-md border border-[#e5b869]/40 bg-[#140f17]/92 p-7 shadow-[0_32px_110px_rgba(0,0,0,0.8)] backdrop-blur-md sm:p-10">
              {/* Main Heading */}
              <div className="text-center">
                <div className="font-mono-code text-xs font-semibold tracking-[0.3em] text-[#e5b869] uppercase">
                  CASE CLOSED. · NEW MISSION UNLOCKED.
                </div>

                <h1 className="mt-3 font-display text-5xl font-semibold tracking-wide text-[#fbf5ea] sm:text-6xl">
                  YOU ARE INVITED, {revealName.toUpperCase()}!
                </h1>

                <p className="mt-2 font-display text-2xl text-[#e7d4b3] italic">
                  A birthday celebration and surprise getaway.
                </p>
              </div>

              {/* Dynamic Countdown to 26 December 2026 */}
              <div className="mx-auto mt-6 max-w-2xl rounded-sm border border-[#e5b869]/30 bg-[#1b141e]/90 px-5 py-4">
                <div className="text-center font-mono-code text-[10px] tracking-[0.26em] text-[#d6b782] uppercase">
                  {countdown.reached
                    ? 'GETAWAY LAUNCH WINDOW ACTIVE'
                    : 'COUNTDOWN TO 26 DECEMBER 2026'}
                </div>
                <div className="mt-2.5 grid grid-cols-4 gap-3 text-center">
                  {[
                    { label: 'DAYS', val: countdown.days },
                    { label: 'HOURS', val: countdown.hours },
                    { label: 'MINUTES', val: countdown.minutes },
                    { label: 'SECONDS', val: countdown.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-sm border border-white/10 bg-[#120d15] py-2.5"
                    >
                      <div className="font-mono-code text-2xl font-bold text-[#fbf5ea] sm:text-3xl">
                        {String(unit.val).padStart(2, '0')}
                      </div>
                      <div className="mt-0.5 font-mono-code text-[10px] tracking-[0.2em] text-[#9e948a]">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Event Details */}
              <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-sm border border-[#e5b869]/25 bg-[#1a141d] p-4">
                  <div className="flex items-center gap-2 font-mono-code text-[10px] tracking-[0.18em] text-[#e5b869] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>BIRTHDAY</span>
                  </div>
                  <div className="mt-1.5 font-display text-xl font-semibold text-[#fbf5ea]">
                    27 December 2026
                  </div>
                </div>

                <div className="rounded-sm border border-[#e5b869]/25 bg-[#1a141d] p-4">
                  <div className="flex items-center gap-2 font-mono-code text-[10px] tracking-[0.18em] text-[#e5b869] uppercase">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>GETAWAY</span>
                  </div>
                  <div className="mt-1.5 font-display text-xl font-semibold text-[#fbf5ea]">
                    26–27 December 2026
                  </div>
                </div>

                <div className="rounded-sm border border-[#e5b869]/25 bg-[#1a141d] p-4">
                  <div className="flex items-center gap-2 font-mono-code text-[10px] tracking-[0.18em] text-[#e5b869] uppercase">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>DESTINATION</span>
                  </div>
                  <div className="mt-1.5 font-display text-xl font-semibold text-[#fbf5ea]">
                    {REVEAL_CONFIG.destination}
                  </div>
                </div>

                <div className="rounded-sm border border-[#e5b869]/25 bg-[#1a141d] p-4">
                  <div className="flex items-center gap-2 font-mono-code text-[10px] tracking-[0.18em] text-[#e5b869] uppercase">
                    <Home className="h-3.5 w-3.5" />
                    <span>VILLA</span>
                  </div>
                  <div className="mt-1.5 font-mono-code text-xs leading-snug text-[#f2e8d6]">
                    {REVEAL_CONFIG.villa.name}
                  </div>
                </div>
              </div>

              {/* Personal Message from Sender */}
              <div className="mt-7 rounded-sm border border-[#e5b869]/25 bg-[#18121b] p-6">
                <div className="font-mono-code text-[10px] tracking-[0.24em] text-[#e5b869] uppercase">
                  PERSONAL DISPATCH FROM {REVEAL_CONFIG.senderName}
                </div>
                <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#e6ddd0] sm:text-base">
                  {personalParagraphs.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>

              {/* Interactive Action Controls: ACCEPT MISSION, VIEW ITINERARY, PACKING CHECKLIST */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                {missionAccepted ? (
                  <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center gap-2.5 rounded-sm border border-[#7cc2a1]/70 bg-[#7cc2a1]/15 px-6 py-3 font-mono-code text-xs font-bold tracking-[0.18em] text-[#a6e3c6] uppercase"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>MISSION ACCEPTED. SEE YOU THERE.</span>
                  </motion.div>
                ) : (
                  <button
                    type="button"
                    onClick={handleAcceptMission}
                    className="cursor-pointer rounded-sm border border-[#e5b869] bg-[#e5b869] px-7 py-3 font-mono-code text-xs font-bold tracking-[0.2em] text-[#140f17] uppercase shadow-[0_0_28px_rgba(229,184,105,0.35)] transition hover:scale-[1.02] hover:bg-[#f2cc85]"
                  >
                    ACCEPT MISSION
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    soundManager.play('ui_click');
                    setActivePanel('itinerary');
                  }}
                  className={`flex cursor-pointer items-center gap-2 rounded-sm border px-5 py-3 font-mono-code text-xs tracking-[0.16em] uppercase transition ${
                    activePanel === 'itinerary'
                      ? 'border-[#e5b869] bg-[#e5b869]/20 text-[#fbf5ea]'
                      : 'border-white/15 bg-[#1a141d] text-[#d6cec2] hover:border-[#e5b869]/50'
                  }`}
                >
                  <CalendarClock className="h-4 w-4 text-[#e5b869]" />
                  <span>VIEW ITINERARY</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.play('ui_click');
                    setActivePanel('packing');
                  }}
                  className={`flex cursor-pointer items-center gap-2 rounded-sm border px-5 py-3 font-mono-code text-xs tracking-[0.16em] uppercase transition ${
                    activePanel === 'packing'
                      ? 'border-[#e5b869] bg-[#e5b869]/20 text-[#fbf5ea]'
                      : 'border-white/15 bg-[#1a141d] text-[#d6cec2] hover:border-[#e5b869]/50'
                  }`}
                >
                  <ClipboardList className="h-4 w-4 text-[#7cc2a1]" />
                  <span>PACKING CHECKLIST</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.play('ui_click');
                    setActivePanel('details');
                  }}
                  className={`flex cursor-pointer items-center gap-2 rounded-sm border px-5 py-3 font-mono-code text-xs tracking-[0.16em] uppercase transition ${
                    activePanel === 'details'
                      ? 'border-[#e5b869] bg-[#e5b869]/20 text-[#fbf5ea]'
                      : 'border-white/15 bg-[#1a141d] text-[#d6cec2] hover:border-[#e5b869]/50'
                  }`}
                >
                  <Home className="h-4 w-4 text-[#e5b869]" />
                  <span>VENUE & TRAVEL</span>
                </button>
              </div>

              {/* Expandable Interactive Section */}
              <div className="mt-6">
                {activePanel === 'itinerary' && (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {REVEAL_CONFIG.itinerary.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-sm border border-white/10 bg-[#1a141d] p-5"
                      >
                        <div className="font-mono-code text-[10px] tracking-[0.2em] text-[#e5b869] uppercase">
                          {item.dateLabel}
                        </div>
                        <h3 className="mt-1 font-display text-xl font-semibold text-[#fbf5ea]">
                          {item.title}
                        </h3>
                        <p className="mt-2 font-mono-code text-xs leading-relaxed text-[#b7ada0]">
                          {item.details}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {activePanel === 'packing' && (
                  <div className="rounded-sm border border-white/10 bg-[#1a141d] p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-mono-code text-xs font-semibold tracking-[0.18em] text-[#e5b869] uppercase">
                        <Luggage className="h-4 w-4" />
                        <span>Packing Checklist (Click to Mark Packed)</span>
                      </div>
                      <span className="font-mono-code text-xs text-[#b5aa9d]">
                        {packedItemIds.length}/{REVEAL_CONFIG.packingChecklist.length}{' '}
                        PACKED
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {REVEAL_CONFIG.packingChecklist.map((item) => {
                        const packed = packedItemIds.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              soundManager.play('ui_click');
                              togglePackedItem(item.id);
                            }}
                            className={`flex cursor-pointer items-center gap-3 rounded-sm border px-4 py-3 text-left text-sm transition ${
                              packed
                                ? 'border-[#7cc2a1]/50 bg-[#7cc2a1]/12 text-[#c8ebd9] line-through'
                                : 'border-white/10 bg-[#120d15] text-[#e6ddd0] hover:border-[#e5b869]/45'
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-xs border ${
                                packed
                                  ? 'border-[#7cc2a1] bg-[#7cc2a1] text-[#0f1312]'
                                  : 'border-white/35'
                              }`}
                            >
                              {packed && <Check className="h-3 w-3" />}
                            </span>
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activePanel === 'details' && (
                  <div className="rounded-sm border border-white/10 bg-[#1a141d] p-5 font-mono-code text-xs text-[#d6cec2]">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <div className="text-[10px] tracking-[0.2em] text-[#e5b869] uppercase">
                          VILLA NAME
                        </div>
                        <div className="mt-1">{REVEAL_CONFIG.villa.name}</div>
                      </div>
                      <div>
                        <div className="text-[10px] tracking-[0.2em] text-[#e5b869] uppercase">
                          ADDRESS / PIN
                        </div>
                        <div className="mt-1">{REVEAL_CONFIG.villa.address}</div>
                      </div>
                      <div>
                        <div className="text-[10px] tracking-[0.2em] text-[#e5b869] uppercase">
                          BOOKING / CHECK-IN DETAILS
                        </div>
                        <div className="mt-1">{REVEAL_CONFIG.villa.bookingDetails}</div>
                      </div>
                      <div>
                        <div className="text-[10px] tracking-[0.2em] text-[#e5b869] uppercase">
                          TRAVEL ARRANGEMENTS
                        </div>
                        <div className="mt-1">
                          {REVEAL_CONFIG.villa.travelArrangements}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between font-mono-code text-[11px] tracking-[0.18em] text-[#8f8479]">
              <span>THE LAST TRANSMISSION · KARJAT · 26–27 DECEMBER 2026</span>
              <button
                type="button"
                onClick={handleReturnTitle}
                className="cursor-pointer underline decoration-white/25 underline-offset-4 hover:text-[#e5b869]"
              >
                Exit to Title Screen
              </button>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
